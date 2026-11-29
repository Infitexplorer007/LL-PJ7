import os
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

# create GitHub model client
client = OpenAI(
    base_url="https://models.inference.ai.azure.com",
    api_key=os.getenv("GITHUB_TOKEN")
)


def ask_question(vectorstore, question):

    # retrieve relevant docs
    docs = vectorstore.similarity_search(question)

    context = "\n".join([doc.page_content for doc in docs])

    prompt = f"""
Answer the question using the context below.

Context:
{context}

Question:
{question}
"""

    # call GitHub hosted model
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "user", "content": prompt}
        ]
    )

    return response.choices[0].message.content