# AAVA Demo Backend API

A small FastAPI backend for testing the Workflow 3 backend automation agent.

## Setup

```bash
python -m venv .venv
# Windows:
.venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

## Endpoints

- `GET /health` — health check
- `POST /api/login` — login

Interactive API documentation: http://127.0.0.1:8000/docs

## Demo credentials

- Username: `valid_user@example.com`
- Password: `ValidPassword123`

## Expected login behavior

- Valid credentials: HTTP 200 with `success`, `message`, and `token`.
- Invalid credentials: HTTP 401 with `detail`.
- Missing required fields / invalid email: HTTP 422.

This is a local demonstration only. It uses an in-memory demo user and simplified
SHA-256 password hashing. Do not deploy it or use real credentials.
