"""
Entry point for the FastAPI application.
This file imports the app from app/main.py for easier running with uvicorn.
"""
from app.main import app

__all__ = ["app"]
