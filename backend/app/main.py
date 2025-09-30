from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .routes.predict import router as predict_router
from .utils.auth import get_auth_dependency


def create_app() -> FastAPI:
    app = FastAPI(title="PowerPredict API", version="0.1.0")

    # CORS configuration for frontend-backend communication
    app.add_middleware(
        CORSMiddleware,
        allow_origins=["http://localhost:5173", "http://localhost:3000", "*"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.get("/health")
    def health_check():
        return {"status": "ok"}

    # Auth dependency is defined but optional for MVP; can be added to routes.
    _ = get_auth_dependency()

    app.include_router(predict_router)
    return app


app = create_app()


