import datetime
import random
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app import models, schemas
from app.routers.auth import get_current_user
from app.services.ocr import OCRService
from app.services.validation import ValidationService
from app.services.tampering import TamperingDetectionService
from app.services.face_verification import FaceVerificationService
from app.services.db_verification import DatabaseVerificationService
from app.services.risk_scoring import RiskScoringService

router = APIRouter(tags=["Screenings"])

def seed_screenings_if_empty(db: Session):
    if db.query(models.Screening).count() > 0:
        return
        
    # We will seed some mock data for standard demonstration
    mock_cases = [
        # Low risk - Cleared
        {
            "id": "SCR-20260826-1002",
            "created_at": datetime.datetime.utcnow() - datetime.timedelta(hours=2),
            "document_type": "PASSPORT",
            "document_number": "P87643210",
            "issuing_country": "USA",
            "expiry_date": "2031-04-12",
            "first_name": "EMILY",
            "last_name": "WATSON",
            "nationality": "USA",
            "date_of_birth": "1992-08-24",
            "gender": "F",
            "mrz_valid": True,
            "expired": False,
            "db_watchlist_match": False,
            "db_interpol_match": False,
            "db_stolen_match": False,
            "tampering_score": 5.0,
            "tampering_details": {"font_check": "PASSED", "photo_overlay_check": "PASSED", "uv_pattern_check": "PASSED", "hologram_check": "PASSED"},
            "face_match_score": 98.2,
            "risk_score": 6.2,
            "risk_level": "LOW",
            "status": "CLEARED"
        },
        # Medium Risk - Expired - Pending Review
        {
            "id": "SCR-20260826-1003",
            "created_at": datetime.datetime.utcnow() - datetime.timedelta(hours=4),
            "document_type": "PASSPORT",
            "document_number": "P45902138",
            "issuing_country": "DEU",
            "expiry_date": "2024-03-15",
            "first_name": "HANS",
            "last_name": "MULLER",
            "nationality": "DEU",
            "date_of_birth": "1978-11-05",
            "gender": "M",
            "mrz_valid": True,
            "expired": True,
            "db_watchlist_match": False,
            "db_interpol_match": False,
            "db_stolen_match": False,
            "tampering_score": 12.0,
            "tampering_details": {"font_check": "PASSED", "photo_overlay_check": "PASSED", "uv_pattern_check": "PASSED", "hologram_check": "PASSED"},
            "face_match_score": 92.0,
            "risk_score": 65.0,
            "risk_level": "MEDIUM",
            "status": "PENDING_REVIEW"
        },
        # High Risk - Stolen Notice - Pending Review
        {
            "id": "SCR-20260826-1004",
            "created_at": datetime.datetime.utcnow() - datetime.timedelta(hours=5),
            "document_type": "PASSPORT",
            "document_number": "P11111111",
            "issuing_country": "GBR",
            "expiry_date": "2030-09-22",
            "first_name": "WANTED",
            "last_name": "PERSON",
            "nationality": "GBR",
            "date_of_birth": "1980-01-01",
            "gender": "M",
            "mrz_valid": True,
            "expired": False,
            "db_watchlist_match": True,
            "db_interpol_match": True,
            "db_stolen_match": False,
            "tampering_score": 8.0,
            "tampering_details": {"font_check": "PASSED", "photo_overlay_check": "PASSED", "uv_pattern_check": "PASSED", "hologram_check": "PASSED"},
            "face_match_score": 88.0,
            "risk_score": 100.0,
            "risk_level": "HIGH",
            "status": "PENDING_REVIEW"
        },
        # High Risk - Tampered Document - Pending Review
        {
            "id": "SCR-20260826-1005",
            "created_at": datetime.datetime.utcnow() - datetime.timedelta(hours=6),
            "document_type": "PASSPORT",
            "document_number": "P22222222",
            "issuing_country": "CAN",
            "expiry_date": "2028-11-30",
            "first_name": "ALEXANDER",
            "last_name": "TAMPERED",
            "nationality": "CAN",
            "date_of_birth": "1990-06-15",
            "gender": "M",
            "mrz_valid": True,
            "expired": False,
            "db_watchlist_match": False,
            "db_interpol_match": False,
            "db_stolen_match": False,
            "tampering_score": 80.0,
            "tampering_details": {
                "font_check": "FAILED (Inconsistent typography in name field)",
                "photo_overlay_check": "WARNING (Overlay edges detected around portrait)",
                "uv_pattern_check": "PASSED",
                "hologram_check": "FAILED (Diffractive optical elements damaged)"
            },
            "face_match_score": 95.0,
            "risk_score": 80.0,
            "risk_level": "HIGH",
            "status": "PENDING_REVIEW"
        },
        # High Risk - Face Mismatch - Pending Review
        {
            "id": "SCR-20260826-1006",
            "created_at": datetime.datetime.utcnow() - datetime.timedelta(hours=7),
            "document_type": "PASSPORT",
            "document_number": "P44444444",
            "issuing_country": "FRA",
            "expiry_date": "2032-12-01",
            "first_name": "MARIA",
            "last_name": "MISMATCH",
            "nationality": "FRA",
            "date_of_birth": "1988-02-14",
            "gender": "F",
            "mrz_valid": True,
            "expired": False,
            "db_watchlist_match": False,
            "db_interpol_match": False,
            "db_stolen_match": False,
            "tampering_score": 10.0,
            "tampering_details": {"font_check": "PASSED", "photo_overlay_check": "PASSED", "uv_pattern_check": "PASSED", "hologram_check": "PASSED"},
            "face_match_score": 42.1,
            "risk_score": 57.9,
            "risk_level": "MEDIUM",
            "status": "PENDING_REVIEW"
        },
        # Cleared Past Case
        {
            "id": "SCR-20260825-1001",
            "created_at": datetime.datetime.utcnow() - datetime.timedelta(days=1, hours=3),
            "document_type": "PASSPORT",
            "document_number": "P90412895",
            "issuing_country": "AUS",
            "expiry_date": "2034-01-20",
            "first_name": "DAVID",
            "last_name": "WARNER",
            "nationality": "AUS",
            "date_of_birth": "1986-10-27",
            "gender": "M",
            "mrz_valid": True,
            "expired": False,
            "db_watchlist_match": False,
            "db_interpol_match": False,
            "db_stolen_match": False,
            "tampering_score": 3.0,
            "tampering_details": {"font_check": "PASSED", "photo_overlay_check": "PASSED", "uv_pattern_check": "PASSED", "hologram_check": "PASSED"},
            "face_match_score": 97.5,
            "risk_score": 4.5,
            "risk_level": "LOW",
            "status": "CLEARED"
        },
        # Rejected Past Case
        {
            "id": "SCR-20260825-0999",
            "created_at": datetime.datetime.utcnow() - datetime.timedelta(days=1, hours=8),
            "document_type": "PASSPORT",
            "document_number": "P99999999",
            "issuing_country": "RUS",
            "expiry_date": "2022-06-15",
            "first_name": "RODRIGO",
            "last_name": "MULTIFAILS",
            "nationality": "RUS",
            "date_of_birth": "1972-04-18",
            "gender": "M",
            "mrz_valid": False,
            "expired": True,
            "db_watchlist_match": True,
            "db_interpol_match": False,
            "db_stolen_match": True,
            "tampering_score": 95.0,
            "tampering_details": {
                "font_check": "FAILED",
                "photo_overlay_check": "FAILED",
                "uv_pattern_check": "FAILED",
                "hologram_check": "FAILED"
            },
            "face_match_score": 15.8,
            "risk_score": 98.0,
            "risk_level": "HIGH",
            "status": "REJECTED",
            "reviewed_by": "officer_smith",
            "reviewed_at": datetime.datetime.utcnow() - datetime.timedelta(days=1, hours=7),
            "review_notes": "Multiple validation & database watchlist failures. Document visual tampering verified. Denied entry and escalated to custom officers."
        }
    ]
    
    for case_data in mock_cases:
        screening = models.Screening(**case_data)
        db.add(screening)
    db.commit()

@router.get("/", response_model=List[schemas.ScreeningResponse])
def get_screenings(
    search: Optional[str] = Query(None, description="Search by holder name, document number, or country"),
    risk_level: Optional[str] = Query(None, description="Filter by risk level"),
    status_filter: Optional[str] = Query(None, alias="status", description="Filter by status"),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    seed_screenings_if_empty(db)
    
    query = db.query(models.Screening)
    
    if search:
        search_pattern = f"%{search}%"
        query = query.filter(
            (models.Screening.first_name.like(search_pattern)) |
            (models.Screening.last_name.like(search_pattern)) |
            (models.Screening.document_number.like(search_pattern)) |
            (models.Screening.nationality.like(search_pattern))
        )
        
    if risk_level:
        query = query.filter(models.Screening.risk_level == risk_level)
        
    if status_filter:
        query = query.filter(models.Screening.status == status_filter)
        
    # Sort by recent first
    return query.order_by(models.Screening.created_at.desc()).all()

@router.get("/review-queue", response_model=List[schemas.ScreeningResponse])
def get_review_queue(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    seed_screenings_if_empty(db)
    return db.query(models.Screening).filter(models.Screening.status == "PENDING_REVIEW").order_by(models.Screening.created_at.desc()).all()

@router.get("/{screening_id}", response_model=schemas.ScreeningResponse)
def get_screening_detail(screening_id: str, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    seed_screenings_if_empty(db)
    screening = db.query(models.Screening).filter(models.Screening.id == screening_id).first()
    if not screening:
        raise HTTPException(status_code=404, detail="Screening record not found")
    return screening

@router.post("/", response_model=schemas.ScreeningResponse)
def start_screening(
    payload: schemas.ScreeningCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    # Determine what triggers to check in payload (using document_image_base64 or document_number to simulate test scenarios)
    trigger_text = payload.face_image_base64 or payload.document_number or ""
    
    # 1. OCR Extraction (Mock)
    ocr_result = OCRService.extract_document_data(trigger_text, payload.document_type)
    
    # Override details if user supplied specific details in the request body
    if payload.first_name and payload.first_name != "string":
        ocr_result["first_name"] = payload.first_name
    if payload.last_name and payload.last_name != "string":
        ocr_result["last_name"] = payload.last_name
    if payload.document_number and payload.document_number != "string":
        ocr_result["document_number"] = payload.document_number
    if payload.nationality and payload.nationality != "string":
        ocr_result["nationality"] = payload.nationality
    if payload.expiry_date and payload.expiry_date != "string":
        ocr_result["expiry_date"] = payload.expiry_date
    if payload.date_of_birth and payload.date_of_birth != "string":
        ocr_result["date_of_birth"] = payload.date_of_birth
        
    # 2. Document validation checks
    val_result = ValidationService.validate_document(ocr_result)
    
    # 3. Tampering checks
    tamp_result = TamperingDetectionService.inspect_document(ocr_result, payload.document_image_base64 or "")
    
    # 4. Face verification checks
    face_result = FaceVerificationService.verify_faces(ocr_result, payload.document_image_base64 or "", payload.face_image_base64 or "")
    
    # 5. Database lookup checks
    db_result = DatabaseVerificationService.query_databases(ocr_result)
    
    # 6. Compute composite risk scoring
    risk_result = RiskScoringService.calculate_risk(val_result, tamp_result, face_result, db_result)
    
    # Generate random unique screening ID
    date_str = datetime.datetime.utcnow().strftime("%Y%m%d")
    random_suffix = random.randint(1000, 9999)
    screening_id = f"SCR-{date_str}-{random_suffix}"
    
    # Create DB entry
    db_screening = models.Screening(
        id=screening_id,
        document_type=payload.document_type,
        document_number=ocr_result["document_number"],
        issuing_country=ocr_result.get("issuing_country", payload.issuing_country),
        expiry_date=ocr_result["expiry_date"],
        first_name=ocr_result["first_name"],
        last_name=ocr_result["last_name"],
        nationality=ocr_result["nationality"],
        date_of_birth=ocr_result["date_of_birth"],
        gender=ocr_result["gender"],
        mrz_valid=val_result["mrz_valid"],
        expired=val_result["expired"],
        db_watchlist_match=db_result["db_watchlist_match"],
        db_interpol_match=db_result["db_interpol_match"],
        db_stolen_match=db_result["db_stolen_match"],
        tampering_score=tamp_result["tampering_score"],
        tampering_details=tamp_result,
        face_match_score=face_result["face_match_score"],
        risk_score=risk_result["risk_score"],
        risk_level=risk_result["risk_level"],
        status=risk_result["status"],
        ocr_raw_data=ocr_result
    )
    
    db.add(db_screening)
    
    # Audit log
    audit = models.AuditLog(
        username=current_user.username,
        action="SCREENING_RUN",
        details=f"Screening completed for {db_screening.first_name} {db_screening.last_name} ({db_screening.id}). Risk Level: {db_screening.risk_level}."
    )
    db.add(audit)
    db.commit()
    db.refresh(db_screening)
    
    return db_screening

@router.post("/{screening_id}/resolve", response_model=schemas.ScreeningResponse)
def resolve_screening(
    screening_id: str,
    payload: schemas.ScreeningResolve,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    seed_screenings_if_empty(db)
    screening = db.query(models.Screening).filter(models.Screening.id == screening_id).first()
    if not screening:
        raise HTTPException(status_code=404, detail="Screening record not found")
        
    if screening.status != "PENDING_REVIEW":
        raise HTTPException(status_code=400, detail="This screening has already been resolved or does not require review.")
        
    if payload.status not in ["CLEARED", "REJECTED"]:
        raise HTTPException(status_code=400, detail="Resolution status must be CLEARED or REJECTED")
        
    screening.status = payload.status
    screening.reviewed_by = current_user.username
    screening.reviewed_at = datetime.datetime.utcnow()
    screening.review_notes = payload.review_notes
    
    # Audit log
    audit = models.AuditLog(
        username=current_user.username,
        action="SCREENING_RESOLVED",
        details=f"Officer {current_user.username} resolved screening {screening_id} as {payload.status}. Notes: {payload.review_notes}"
    )
    db.add(audit)
    db.commit()
    db.refresh(screening)
    
    return screening
