from fastapi import FastAPI
from app.routes.auth import router as auth_router

app = FastAPI(
    title="AAVA Demo Backend API",
    description="Backend API for login automation testing",
    version="1.0.0",
)

app.include_router(auth_router, prefix="/api")


@app.get("/health")
def health_check():
    return {"status": "healthy", "message": "Backend API is running"}
