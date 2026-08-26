from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from jose import JWTError, jwt
from app.database import get_db
from app import models, schemas, utils_auth
from app.config import settings

router = APIRouter(tags=["Authentication"])
oauth2_scheme = OAuth2PasswordBearer(tokenUrl=f"{settings.API_V1_STR}/auth/login")

def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=["HS256"])
        username: str = payload.get("sub")
        if username is None:
            raise credentials_exception
        token_data = schemas.TokenData(username=username)
    except JWTError:
        raise credentials_exception
        
    user = db.query(models.User).filter(models.User.username == token_data.username).first()
    if user is None:
        raise credentials_exception
    return user

@router.post("/login", response_model=schemas.Token)
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    # Check if any users exist, if not create default mock users
    total_users = db.query(models.User).count()
    if total_users == 0:
        default_officer = models.User(
            username="officer_smith",
            full_name="Officer John Smith",
            role="OFFICER",
            hashed_password=utils_auth.get_password_hash("password123"),
            is_active=True
        )
        default_admin = models.User(
            username="admin_border",
            full_name="Supervisor Jane Doe",
            role="ADMIN",
            hashed_password=utils_auth.get_password_hash("admin123"),
            is_active=True
        )
        db.add(default_officer)
        db.add(default_admin)
        db.commit()

    user = db.query(models.User).filter(models.User.username == form_data.username).first()
    if not user or not utils_auth.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # Audit log entry
    audit = models.AuditLog(
        username=user.username,
        action="LOGIN",
        details="User logged in successfully"
    )
    db.add(audit)
    db.commit()
    
    access_token = utils_auth.create_access_token(data={"sub": user.username})
    return {"access_token": access_token, "token_type": "bearer"}

@router.get("/me", response_model=schemas.UserResponse)
def read_users_me(current_user: models.User = Depends(get_current_user)):
    return current_user
