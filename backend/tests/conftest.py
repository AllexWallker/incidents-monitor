import pytest
from datetime import datetime
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.main import app
from app.database import Base, get_db
from app.models import Incident

TEST_DATABASE_URL = "sqlite:///:memory:"

# StaticPool ensures all sessions share one connection — required for in-memory SQLite
# so that seeded data is visible across sessions.
engine = create_engine(
    TEST_DATABASE_URL,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


def override_get_db():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()


@pytest.fixture(autouse=True)
def setup_database():
    Base.metadata.create_all(bind=engine)
    yield
    Base.metadata.drop_all(bind=engine)


@pytest.fixture
def client():
    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as c:
        yield c
    app.dependency_overrides.clear()


# Plain data — no SQLAlchemy session attachment
SEED_DATA = [
    dict(
        id="inc-001",
        timestamp=datetime(2024, 1, 3, 12, 0, 0),
        type="Fire",
        severity="High",
        response_time_seconds=300,
        call_answer_time_seconds=10,
        ai_summary="Fire at warehouse",
    ),
    dict(
        id="inc-002",
        timestamp=datetime(2024, 1, 2, 10, 0, 0),
        type="Medical",
        severity="Critical",
        response_time_seconds=200,
        call_answer_time_seconds=20,
        ai_summary="Cardiac arrest",
    ),
    dict(
        id="inc-003",
        timestamp=datetime(2024, 1, 1, 8, 0, 0),
        type="Fire",
        severity="Low",
        response_time_seconds=100,
        call_answer_time_seconds=30,
        ai_summary="Small brush fire",
    ),
    dict(
        id="inc-004",
        timestamp=datetime(2024, 1, 4, 9, 0, 0),
        type="Police",
        severity="Medium",
        response_time_seconds=150,
        call_answer_time_seconds=15,
        ai_summary="Robbery in progress",
    ),
]


@pytest.fixture
def seeded_client():
    """TestClient backed by the in-memory DB pre-populated with SEED_DATA."""
    db = TestingSessionLocal()
    db.add_all([Incident(**row) for row in SEED_DATA])
    db.commit()
    db.close()

    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as c:
        yield c
    app.dependency_overrides.clear()
