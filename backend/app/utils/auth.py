from typing import Any, Callable
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials


_security = HTTPBearer(auto_error=False)


def get_auth_dependency() -> Callable[[Any], Any]:
    def _dep(credentials: HTTPAuthorizationCredentials = Depends(_security)):
        if credentials is None:
            # Allow missing auth in MVP; switch to strict by raising 401 later
            return None
        token = credentials.credentials
        if token == "demo-token":
            return {"sub": "demo-user"}
        # Soft-auth for MVP
        return None

    return _dep


