from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.models import HeritageItem
from app.schemas import HeritageItemResponse

router = APIRouter()

@router.get("/", response_model=List[HeritageItemResponse])
def get_heritage_items(
    search: Optional[str] = Query(None),
    category: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    query = db.query(HeritageItem)
    
    if category and category != "All":
        query = query.filter(HeritageItem.category == category)
        
    if search:
        search_filter = f"%{search}%"
        query = query.filter(
            (HeritageItem.name.ilike(search_filter)) |
            (HeritageItem.location.ilike(search_filter)) |
            (HeritageItem.description.ilike(search_filter))
        )
        
    return query.all()

@router.get("/{item_id}", response_model=HeritageItemResponse)
def get_heritage_item(item_id: str, db: Session = Depends(get_db)):
    item = db.query(HeritageItem).filter(HeritageItem.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Heritage item not found")
    return item
