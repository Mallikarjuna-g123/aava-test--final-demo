import hashlib
import secrets

# Demo-only in-memory user store. Do not use this authentication
# implementation in production.
USERS = {
    "valid_user@example.com": hashlib.sha256(
        b"ValidPassword123"
    ).hexdigest()
}


def authenticate_user(username: str, password: str):
    stored_password = USERS.get(username)
    if stored_password is None:
        return None

    supplied_password = hashlib.sha256(password.encode()).hexdigest()
    if supplied_password != stored_password:
        return None

    return secrets.token_urlsafe(32)
