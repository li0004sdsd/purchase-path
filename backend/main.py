from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine
import models
from routers import auth, events, analysis

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Purchase Path Analysis API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3023"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(events.router)
app.include_router(analysis.router)


@app.get("/health")
def health():
    return {"status": "ok"}
