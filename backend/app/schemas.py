from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from datetime import datetime

# --- Common / Nested Schemas ---
class TimelineEventSchema(BaseModel):
  year: str
  event: str
  details: str

# --- Heritage Schemas ---
class HeritageItemBase(BaseModel):
    name: str
    category: str
    location: str
    latitude: float
    longitude: float
    image_url: str
    description: str
    history: str
    significance: str
    traditions: List[str]
    timeline: List[TimelineEventSchema]
    facts: List[str]

class HeritageItemCreate(HeritageItemBase):
    id: str

class HeritageItemResponse(HeritageItemBase):
    id: str
    created_at: datetime

    class Config:
        from_attributes = True

# --- Community Stories Schemas ---
class CommunityStoryBase(BaseModel):
    title: str
    author: str
    category: str
    content: str
    image_url: Optional[str] = None
    region: Optional[str] = None

class CommunityStoryCreate(CommunityStoryBase):
    pass

class CommunityStoryResponse(CommunityStoryBase):
    id: str
    likes: int
    created_at: datetime

    class Config:
        from_attributes = True

# --- Quiz Schemas ---
class QuizQuestionSchema(BaseModel):
    id: str
    question: str
    options: List[str]
    correctAnswer: int
    explanation: str
    category: Optional[str] = None
    region: Optional[str] = None

class QuizSubmit(BaseModel):
    score: int
    badges: List[str]

class QuizProfileResponse(BaseModel):
    username: str
    score: int
    badges: List[str]
    updated_at: datetime

    class Config:
        from_attributes = True

# --- AI Chat / Vision Schemas ---
class AIChatRequest(BaseModel):
    query: str
    context_id: Optional[str] = None

class AIChatResponse(BaseModel):
    response: str

class AIScanRequest(BaseModel):
    image_base64: str
    filename: str

class AIScanResponse(BaseModel):
    possibleIdentification: str
    regionOrigin: str
    culturalSignificance: str
    historicalContext: str
    relatedTraditions: List[str]
    interestingFacts: List[str]
    confidence: float
    artStyle: Optional[str] = None
    architectureStyle: Optional[str] = None
    craftType: Optional[str] = None
    culturalSymbol: Optional[str] = None

# --- AI Trip Planner Schemas ---
class TripPlannerRequest(BaseModel):
    location: str
    durationDays: int
    interests: List[str]
    budget: str
    travelStyle: str

class ItineraryItemSchema(BaseModel):
    placeName: str
    estimatedTime: str
    culturalExplanation: str
    foodRecommendation: Optional[str] = None
    traditionHighlight: Optional[str] = None
    location: Optional[str] = None

class ItineraryDaySchema(BaseModel):
    dayNumber: int
    title: str
    items: List[ItineraryItemSchema]

class TripItineraryResponse(BaseModel):
    destination: str
    durationDays: int
    days: List[ItineraryDaySchema]
    summary: str
    budgetNotes: str

# --- AI Storyteller Schemas ---
class StoryRequest(BaseModel):
    heritageName: str
    historyContext: str
    audience: str  # 'Children' | 'Students' | 'Tourists' | 'General'
    style: str     # 'Fairytale' | 'Historical Narrative' | 'Interactive Adventure' | 'Casual Travelogue'

class StoryResponse(BaseModel):
    title: str
    story: str
    moralOrTakeaway: str

# --- Cultural Translator Schemas ---
class TranslationRequest(BaseModel):
    text: str
    targetLanguage: str
    preserveContext: bool = True

class TranslationResponse(BaseModel):
    translatedText: str
    culturalNotes: List[str]
    languageName: str

