from fastapi import APIRouter, HTTPException
from app.models.schemas import LoginRequest
from app.services.auth_service import authenticate_user

router = APIRouter()


@router.post("/login")
def login(request: LoginRequest):
    token = authenticate_user(request.username, request.password)

    if token is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid username or password",
        )

    return {
        "success": True,
        "message": "Login successful",
        "token": token,
    }
