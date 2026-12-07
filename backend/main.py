from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

TODOS = [
    {"id": 1, "title": "Test Greta import", "done": False},
    {"id": 2, "title": "Check backend detection", "done": True},
]


@app.get("/api/health")
def health():
    return {"status": "ok", "backend": "python-fastapi"}


@app.get("/api/todos")
def list_todos():
    return TODOS
