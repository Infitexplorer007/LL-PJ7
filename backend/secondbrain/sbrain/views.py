import os
import threading
from pathlib import Path

from django.conf import settings
from rest_framework.decorators import api_view
from rest_framework.response import Response
from openai import OpenAI
from dotenv import load_dotenv

from .models import Document, ChatMessage

load_dotenv()

# ---------------------------------------------------------------------------
# AI Client — supports free Groq, OpenAI, Gemini, or OpenRouter
# ---------------------------------------------------------------------------
def _get_ai_config():
    api_key = os.getenv("OPENAI_API_KEY") or os.getenv("GROQ_API_KEY") or os.getenv("AI_API_KEY")
    base_url = os.getenv("OPENAI_BASE_URL")
    model = os.getenv("AI_MODEL")

    if not api_key:
        raise ValueError("No AI API key set. Please set OPENAI_API_KEY or GROQ_API_KEY.")

    # Auto-detect Groq free tier keys (starts with gsk_)
    if api_key.startswith("gsk_"):
        if not base_url:
            base_url = "https://api.groq.com/openai/v1"
        if not model:
            model = "llama-3.3-70b-versatile"

    # Auto-detect OpenRouter keys (starts with sk-or-)
    elif api_key.startswith("sk-or-"):
        if not base_url:
            base_url = "https://openrouter.ai/api/v1"
        if not model:
            model = "meta-llama/llama-3.3-70b-instruct:free"

    # Default to standard OpenAI
    else:
        if not model:
            model = "gpt-4o-mini"

    client = OpenAI(api_key=api_key, base_url=base_url)
    return client, model

# In-memory cache  {session_id: chromadb.Collection}
_collections: dict = {}
_lock = threading.Lock()


# ---------------------------------------------------------------------------
# RAG pipeline helpers (using native chromadb 1.5+ API)
# ---------------------------------------------------------------------------

def _get_embeddings():
    """Return a SentenceTransformer model (downloaded on first use)."""
    from sentence_transformers import SentenceTransformer
    return SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2")


def _get_chroma_client(session_id: str):
    """Return a persistent ChromaDB client for the given session."""
    import chromadb
    persist_dir = str(settings.CHROMA_ROOT / session_id)
    Path(persist_dir).mkdir(parents=True, exist_ok=True)
    return chromadb.PersistentClient(path=persist_dir)


def _process_document(document_id: int, file_path: str, session_id: str):
    """
    Background thread: chunk → embed → index a PDF into ChromaDB.
    Updates Document.status at each stage.
    """
    from pypdf import PdfReader

    try:
        doc = Document.objects.get(id=document_id)

        # Stage 1 — Chunking
        doc.status = "chunking"
        doc.save(update_fields=["status", "updated_at"])

        # Read PDF text
        reader = PdfReader(file_path)
        full_text = "\n".join(page.extract_text() or "" for page in reader.pages)

        # Chunk into 500-char pieces with 50-char overlap
        chunks = []
        step = 450
        size = 500
        for i in range(0, max(1, len(full_text) - size + step), step):
            chunk = full_text[i : i + size].strip()
            if chunk:
                chunks.append(chunk)

        if not chunks:
            raise ValueError("No text could be extracted from the PDF.")

        # Stage 2 — Embedding
        doc.status = "embedding"
        doc.save(update_fields=["status", "updated_at"])

        model = _get_embeddings()
        embeddings = model.encode(chunks, show_progress_bar=False).tolist()

        # Stage 3 — Indexing
        doc.status = "indexing"
        doc.save(update_fields=["status", "updated_at"])

        chroma = _get_chroma_client(session_id)
        # Delete existing collection to allow re-upload
        try:
            chroma.delete_collection("documents")
        except Exception:
            pass

        collection = chroma.create_collection("documents")
        collection.add(
            documents=chunks,
            embeddings=embeddings,
            ids=[f"chunk_{i}" for i in range(len(chunks))],
        )

        with _lock:
            _collections[session_id] = collection

        # Done
        doc.status = "ready"
        doc.save(update_fields=["status", "updated_at"])

    except Exception as exc:
        try:
            doc = Document.objects.get(id=document_id)
            doc.status = "error"
            doc.error_message = str(exc)
            doc.save(update_fields=["status", "error_message", "updated_at"])
        except Exception:
            pass


def _get_collection(session_id: str):
    """Load collection from disk if not already cached."""
    import chromadb

    with _lock:
        if session_id in _collections:
            return _collections[session_id]

    persist_dir = str(settings.CHROMA_ROOT / session_id)
    if not os.path.exists(persist_dir):
        return None

    try:
        chroma = _get_chroma_client(session_id)
        collection = chroma.get_collection("documents")
        with _lock:
            _collections[session_id] = collection
        return collection
    except Exception:
        return None


# ---------------------------------------------------------------------------
# API Views
# ---------------------------------------------------------------------------

@api_view(["POST"])
def upload_document(request):
    """
    POST /api/upload/
    Accepts: multipart/form-data with 'file', 'chat_name', 'session_id'
    Returns: { document_id, session_id, status }
    """
    file = request.FILES.get("file")
    chat_name = request.data.get("chat_name", "Untitled")
    session_id = request.data.get("session_id", "default")

    if not file:
        return Response({"error": "No file provided."}, status=400)

    # Save to uploads directory
    settings.MEDIA_ROOT.mkdir(parents=True, exist_ok=True)
    file_path = settings.MEDIA_ROOT / file.name

    with open(file_path, "wb") as f:
        for chunk in file.chunks():
            f.write(chunk)

    # Create DB record
    doc = Document.objects.create(
        filename=file.name,
        chat_name=chat_name,
        session_id=session_id,
        status="processing",
    )

    # Kick off background processing
    thread = threading.Thread(
        target=_process_document,
        args=(doc.id, str(file_path), session_id),
        daemon=True,
    )
    thread.start()

    return Response({"document_id": doc.id, "session_id": session_id, "status": "processing"})


@api_view(["GET"])
def pipeline_status(request):
    """
    GET /api/pipeline/status/?session_id=<id>
    Returns: { status, filename, document_id }
    """
    session_id = request.GET.get("session_id", "default")
    try:
        doc = Document.objects.filter(session_id=session_id).latest("created_at")
        return Response({
            "status": doc.status,
            "filename": doc.filename,
            "document_id": doc.id,
            "error": doc.error_message,
        })
    except Document.DoesNotExist:
        return Response({"status": "not_found"})


@api_view(["POST"])
def chat(request):
    """
    POST /api/chat/
    Body: { question: str, session_id: str }
    Returns: { answer: str }
    """
    question = request.data.get("question", "").strip()
    session_id = request.data.get("session_id", "default")

    if not question:
        return Response({"error": "No question provided."}, status=400)

    # Persist user message
    ChatMessage.objects.create(session_id=session_id, role="user", content=question)

    # Try RAG if document is available
    collection = _get_collection(session_id)

    if collection:
        # Embed question and retrieve relevant chunks
        model = _get_embeddings()
        q_embedding = model.encode([question]).tolist()
        results = collection.query(query_embeddings=q_embedding, n_results=4)
        context_chunks = results["documents"][0] if results["documents"] else []
        context = "\n\n".join(context_chunks)

        prompt = (
            "You are a helpful AI assistant. Answer the question using the context below. "
            "If the context doesn't have enough information, use your general knowledge.\n\n"
            f"Context:\n{context}\n\n"
            f"Question: {question}"
        )
    else:
        # No document — plain AI chat
        prompt = question

    try:
        ai_client, ai_model = _get_ai_config()
        response = ai_client.chat.completions.create(
            model=ai_model,
            messages=[{"role": "user", "content": prompt}],
        )
        answer = response.choices[0].message.content
    except Exception as e:
        answer = f"Error communicating with AI: {str(e)}"

    # Persist AI message
    ChatMessage.objects.create(session_id=session_id, role="ai", content=answer)

    return Response({"answer": answer})


@api_view(["GET"])
def get_documents(request):
    """
    GET /api/documents/
    Returns list of all uploaded documents.
    """
    documents = Document.objects.all()
    data = [
        {
            "id": d.id,
            "filename": d.filename,
            "chat_name": d.chat_name,
            "status": d.status,
            "session_id": d.session_id,
            "created_at": d.created_at.isoformat(),
        }
        for d in documents
    ]
    return Response(data)


@api_view(["GET"])
def chat_history(request):
    """
    GET /api/chat/history/?session_id=<id>
    Returns ordered message history for the session.
    """
    session_id = request.GET.get("session_id", "default")
    messages = ChatMessage.objects.filter(session_id=session_id)
    data = [
        {
            "role": m.role,
            "content": m.content,
            "created_at": m.created_at.isoformat(),
        }
        for m in messages
    ]
    return Response(data)