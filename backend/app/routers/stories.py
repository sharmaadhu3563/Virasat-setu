import uuid
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models import CommunityStory
from app.schemas import CommunityStoryCreate, CommunityStoryResponse

router = APIRouter()

@router.get("/", response_model=List[CommunityStoryResponse])
def get_stories(db: Session = Depends(get_db)):
    # Return stories ordered by most recent
    return db.query(CommunityStory).order_by(CommunityStory.created_at.desc()).all()

@router.post("/", response_model=CommunityStoryResponse)
def create_story(story_in: CommunityStoryCreate, db: Session = Depends(get_db)):
    story_id = f"STO-{str(uuid.uuid4().int)[:6]}"
    db_story = CommunityStory(
        id=story_id,
        title=story_in.title,
        author=story_in.author,
        category=story_in.category,
        content=story_in.content,
        image_url=story_in.image_url,
        region=story_in.region,
        likes=0
    )
    db.add(db_story)
    db.commit()
    db.refresh(db_story)
    return db_story

@router.post("/{story_id}/like")
def like_story(story_id: str, db: Session = Depends(get_db)):
    db_story = db.query(CommunityStory).filter(CommunityStory.id == story_id).first()
    if not db_story:
        raise HTTPException(status_code=404, detail="Story not found")
    
    db_story.likes += 1
    db.commit()
    db.refresh(db_story)
    return {"likes": db_story.likes}
