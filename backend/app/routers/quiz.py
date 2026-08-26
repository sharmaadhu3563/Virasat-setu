import random
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.models import QuizProfile, HeritageItem
from app.schemas import QuizQuestionSchema, QuizSubmit, QuizProfileResponse

router = APIRouter()

# Fixed pool of trivia questions to serve as fallback
TRIVIA_QUESTIONS = [
    {
      "id": "Q-001",
      "question": "Which monument is famous for its 56 musical pillars that emit musical notes when tapped?",
      "options": ["Konark Sun Temple", "Vittala Temple, Hampi", "Taj Mahal", "Ajanta Caves"],
      "correctAnswer": 1,
      "explanation": "The Vittala Temple in Hampi contains 56 musical pillars, also known as SA-RE-GA-MA pillars, which emit musical notes when tapped gently.",
      "category": "Architecture",
      "region": "Karnataka"
    },
    {
      "id": "Q-002",
      "question": "Which traditional folk painting style from Maharashtra uses only white paint made of rice paste on mud walls?",
      "options": ["Madhubani Art", "Warli Art", "Pattachitra", "Kalamkari"],
      "correctAnswer": 1,
      "explanation": "Warli art utilizes basic geometric shapes (circle, triangle, square) painted in white rice paste on cow-dung and clay backgrounds.",
      "category": "Art",
      "region": "Maharashtra"
    },
    {
      "id": "Q-003",
      "question": "What natural friction material is used to polish Channapatna wooden toys to give them a glossy look?",
      "options": ["Sandpaper", "Screw-pine leaves", "Beeswax", "Coconut husk"],
      "correctAnswer": 1,
      "explanation": "Screw-pine (Pandanus) leaves are rubbed against the spinning wooden toy on the lathe. The friction-generated heat melts the applied lacquer, creating a glossy finish.",
      "category": "Crafts",
      "region": "Karnataka"
    },
    {
      "id": "Q-004",
      "question": "How is the raw meat and rice cooked in a traditional Hyderabadi Dum Biryani pot?",
      "options": ["By boiling them in water", "By frying them in ghee first", "Slowly under steam in a dough-sealed pot", "Baking them in a clay oven"],
      "correctAnswer": 2,
      "explanation": "The cooking method is 'Dum', where marinated meat and rice are layered in a pot sealed with wheat dough, cooking slowly in their own juices under high-pressure steam.",
      "category": "Cuisine",
      "region": "Telangana"
    },
    {
      "id": "Q-005",
      "question": "Which Keralan classical dance-drama features green makeup ('Paccha') for noble heroes?",
      "options": ["Bharatanatyam", "Kathakali", "Mohiniyattam", "Odissi"],
      "correctAnswer": 1,
      "explanation": "In Kathakali, characters wear green makeup (Paccha) to represent virtuous kings, gods, and heroes like Krishna, Arjuna, and Rama.",
      "category": "Dance",
      "region": "Kerala"
    }
]

@router.get("/questions", response_model=List[QuizQuestionSchema])
def get_quiz_questions(
    category: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    # Retrieve questions. If a category is requested, filter them.
    questions = TRIVIA_QUESTIONS
    if category and category != "All":
        questions = [q for q in TRIVIA_QUESTIONS if q["category"].lower() == category.lower()]
    
    # Return up to 5 random questions
    sample_size = min(len(questions), 5)
    return random.sample(questions, sample_size)

@router.post("/submit", response_model=QuizProfileResponse)
def submit_score(
    score_in: QuizSubmit,
    username: str = Query("CultureExplorer"),
    db: Session = Depends(get_db)
):
    profile = db.query(QuizProfile).filter(QuizProfile.username == username).first()
    if not profile:
        profile = QuizProfile(username=username, score=0, badges=[])
        db.add(profile)
        
    profile.score += score_in.score
    profile.badges = list(set(profile.badges + score_in.badges)) # union of badges
    
    db.commit()
    db.refresh(profile)
    return profile
