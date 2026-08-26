from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.database import engine, Base, SessionLocal
from app.routers import heritage, stories, quiz, ai
from app.services.seed import seed_db

# Initialize DB Tables
Base.metadata.create_all(bind=engine)

# Seed database on startup
db = SessionLocal()
try:
    seed_db(db)
finally:
    db.close()

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="Backend API for VirasatSetu Cultural Heritage Platform",
    version="1.0.0"
)

# Enable CORS for frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(heritage.router, prefix=f"{settings.API_V1_STR}/heritage", tags=["Heritage"])
app.include_router(stories.router, prefix=f"{settings.API_V1_STR}/stories", tags=["Stories"])
app.include_router(quiz.router, prefix=f"{settings.API_V1_STR}/quiz", tags=["Quiz"])
app.include_router(ai.router, prefix=f"{settings.API_V1_STR}/ai", tags=["AI Integration"])

@app.get("/")
def read_root():
    return {
        "status": "online",
        "app_name": settings.PROJECT_NAME,
        "docs_url": "/docs"
    }
