from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app import models, schemas
from app.routers.auth import get_current_user
from app.config import settings

router = APIRouter(tags=["Settings"])

def seed_settings_if_empty(db: Session):
    if db.query(models.SystemSetting).count() > 0:
        return
        
    default_settings = [
        {"key": "FACE_MATCH_THRESHOLD", "value": "75.0", "description": "Minimum biometric match score (0-100) before auto-flagging mismatch."},
        {"key": "TAMPERING_THRESHOLD", "value": "10.0", "description": "Max acceptable document tampering anomaly score before warning."},
        {"key": "HIGH_RISK_THRESHOLD", "value": "70.0", "description": "Border screening composite risk score above which document is categorized as HIGH risk."},
        {"key": "MEDIUM_RISK_THRESHOLD", "value": "40.0", "description": "Border screening composite risk score above which document is categorized as MEDIUM risk."}
    ]
    
    for s in default_settings:
        setting = models.SystemSetting(**s)
        db.add(setting)
    db.commit()

@router.get("/", response_model=List[schemas.SettingResponse])
def get_settings(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    seed_settings_if_empty(db)
    return db.query(models.SystemSetting).all()

@router.put("/{key}", response_model=schemas.SettingResponse)
def update_setting(
    key: str,
    payload: schemas.SettingUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    seed_settings_if_empty(db)
    
    # Audit log
    audit = models.AuditLog(
        username=current_user.username,
        action="SETTINGS_CHANGED",
        details=f"Updated settings key '{key}' to value '{payload.value}'."
    )
    db.add(audit)
    
    setting = db.query(models.SystemSetting).filter(models.SystemSetting.key == key).first()
    if not setting:
        raise HTTPException(status_code=404, detail="Setting configuration not found.")
        
    setting.value = payload.value
    db.commit()
    db.refresh(setting)
    
    # Dynamically update local settings object if needed (optional)
    if hasattr(settings, key):
        try:
            val_type = type(getattr(settings, key))
            setattr(settings, key, val_type(payload.value))
        except Exception:
            pass
            
    return setting
