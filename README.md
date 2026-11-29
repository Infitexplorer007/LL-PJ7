# AI Second Brain 🧠

A full-stack AI-powered knowledge management system. Upload PDF documents and chat with an AI that answers questions using your own documents as context (Retrieval-Augmented Generation).

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19 + Vite + Tailwind CSS |
| Backend | Django 5.2 + Django REST Framework |
| AI | OpenAI GPT-4o-mini |
| Vector DB | ChromaDB |
| Embeddings | sentence-transformers/all-MiniLM-L6-v2 |

## Project Structure

```
ai-second-brain/
├── backend/secondbrain/     ← Django REST API
│   ├── sbrain/              ← Main app (views, models, urls)
│   ├── secondbrain/         ← Django config
│   ├── .env                 ← API keys (not committed)
│   └── requirements.txt
├── javis/                   ← React frontend
│   ├── src/
│   │   ├── components/      ← All UI screens
│   │   └── api.js           ← Centralized API service
│   └── vercel.json          ← Vercel deployment config
└── data/
    └── uploads/             ← Uploaded PDFs
```

## Running Locally

### Backend (Django)
```bash
# Activate virtual environment
venv\Scripts\activate   # Windows
source venv/bin/activate # Mac/Linux

# Navigate to backend
cd backend/secondbrain

# Create .env file with your API keys
cp .env.example .env
# Edit .env and add your OPENAI_API_KEY

# Run migrations
python manage.py migrate

# Start server (port 8000)
python manage.py runserver
```

### Frontend (React)
```bash
cd javis
npm install
npm run dev    # Runs on http://localhost:5173
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/upload/` | Upload PDF document |
| GET | `/api/pipeline/status/` | Check processing status |
| POST | `/api/chat/` | Send message to AI |
| GET | `/api/chat/history/` | Get chat history |
| GET | `/api/documents/` | List all documents |

## Deployment

- **Frontend**: Deploy `javis/` to [Vercel](https://vercel.com) — connect GitHub repo, set root directory to `javis/`
- **Backend**: Deploy `backend/secondbrain/` to [Railway](https://railway.app) — set `OPENAI_API_KEY` in env vars

## Environment Variables

```
OPENAI_API_KEY=sk-...    # Required: OpenAI API key
GITHUB_TOKEN=...          # Optional: GitHub token for GitHub Models
```
