from fastapi import FastAPI
from contextlib import asynccontextmanager
import sys
from app.routes import incidents, stats
from app.database import Base
from app import models  # Import models to register them with Base
import app.database as database  # Import module to access engine dynamically


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Lifespan event handler - runs on startup and shutdown"""
    # Startup: Create database tables
    try:
        # Test database connection (use database.engine for test override support)
        with database.engine.connect() as conn:
            print("✅ Database connection successful")

        # Create tables (use database.engine for test override support)
        Base.metadata.create_all(bind=database.engine)
        print("✅ Database tables created")
    except Exception as e:
        print(f"❌ Database initialization failed: {e}")
        print("Exiting application...")
        sys.exit(1)

    yield

    # Shutdown: cleanup if needed
    print("👋 Shutting down")


app = FastAPI(title="Incidents Analytics API", lifespan=lifespan)

# Include routers
app.include_router(incidents.router)
app.include_router(stats.router)


@app.get("/health")
def health_check():
    """Health check endpoint"""
    return {"status": "healthy"}
