from fastapi import FastAPI, UploadFile, File
import shutil
import os

from rag_pipeline import process_pdf
from chat_service import ask_question

app = FastAPI()

vectorstore = None


@app.get("/")
def home():
    return {"message": "AI Second Brain API running"}


@app.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):

    file_path = f"../data/uploads/{file.filename}"

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    global vectorstore
    vectorstore = process_pdf(file_path)

    return {"message": "PDF uploaded and indexed successfully"}


@app.get("/chat")
def chat(question: str):

    global vectorstore

    if vectorstore is None:
        return {"error": "Please upload a PDF first."}

    answer = ask_question(vectorstore, question)

    return {"answer": answer}