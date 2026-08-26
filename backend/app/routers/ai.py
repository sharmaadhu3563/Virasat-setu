from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import HeritageItem
from app.services.ai_service import AIService
from app.schemas import (
    AIChatRequest, AIChatResponse, 
    AIScanRequest, AIScanResponse,
    TripPlannerRequest, TripItineraryResponse,
    StoryRequest, StoryResponse,
    TranslationRequest, TranslationResponse
)

router = APIRouter()

@router.post("/chat", response_model=AIChatResponse)
def ask_assistant(payload: AIChatRequest, db: Session = Depends(get_db)):
    context_item = None
    if payload.context_id:
        item = db.query(HeritageItem).filter(HeritageItem.id == payload.context_id).first()
        if item:
            context_item = {
                "name": item.name,
                "category": item.category,
                "location": item.location,
                "description": item.description,
                "history": item.history,
                "significance": item.significance,
                "traditions": item.traditions,
                "facts": item.facts
            }

    ai_reply = AIService.ask_ai(payload.query, context_item)
    return AIChatResponse(response=ai_reply)

@router.post("/scan", response_model=AIScanResponse)
def scan_artifact(payload: AIScanRequest):
    if not payload.image_base64:
        raise HTTPException(status_code=400, detail="Image data is required")
        
    analysis = AIService.scan_artifact(payload.image_base64, payload.filename)
    return AIScanResponse(**analysis)

@router.post("/itinerary", response_model=TripItineraryResponse)
def generate_itinerary(payload: TripPlannerRequest):
    result = AIService.generate_itinerary(
        location=payload.location,
        duration=payload.durationDays,
        interests=payload.interests,
        budget=payload.budget,
        travel_style=payload.travelStyle
    )
    return TripItineraryResponse(**result)

@router.post("/story", response_model=StoryResponse)
def generate_story(payload: StoryRequest):
    result = AIService.generate_story(
        heritage_name=payload.heritageName,
        history_context=payload.historyContext,
        audience=payload.audience,
        style=payload.style
    )
    return StoryResponse(**result)

@router.post("/translate", response_model=TranslationResponse)
def translate_culture(payload: TranslationRequest):
    result = AIService.translate_cultural_text(
        text=payload.text,
        target_language=payload.targetLanguage,
        preserve_context=payload.preserveContext
    )
    return TranslationResponse(**result)

