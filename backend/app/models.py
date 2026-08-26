import datetime
from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, Text, JSON
from app.database import Base

class HeritageItem(Base):
    __tablename__ = "heritage_items"
    
    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    category = Column(String, nullable=False)
    location = Column(String, nullable=False)
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    image_url = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    history = Column(Text, nullable=False)
    significance = Column(Text, nullable=False)
    
    # Store lists as JSON (compatible with SQLite)
    traditions = Column(JSON, nullable=False) # Array of strings
    timeline = Column(JSON, nullable=False)   # Array of objects {"year": "...", "event": "...", "details": "..."}
    facts = Column(JSON, nullable=False)      # Array of strings
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class CommunityStory(Base):
    __tablename__ = "community_stories"
    
    id = Column(String, primary_key=True, index=True)
    title = Column(String, nullable=False)
    author = Column(String, nullable=False)
    category = Column(String, nullable=False) # e.g. "Recipe", "Local History"
    content = Column(Text, nullable=False)
    image_url = Column(String, nullable=True)
    region = Column(String, nullable=True)
    likes = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class QuizProfile(Base):
    __tablename__ = "quiz_profiles"
    
    username = Column(String, primary_key=True, index=True)
    score = Column(Integer, default=0)
    badges = Column(JSON, default=list) # Array of strings
    updated_at = Column(DateTime, default=datetime.datetime.utcnow, onupdate=datetime.datetime.utcnow)
