import pytest
import pytest_asyncio
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from database import Base, get_db
from main import app
from models import User, Course, Chapter
from utils import hash_password

# Create test database
SQLALCHEMY_DATABASE_URL = "sqlite:///./test.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def override_get_db():
    try:
        db = TestingSessionLocal()
        yield db
    finally:
        db.close()

@pytest.fixture(scope="function")
def test_db():
    Base.metadata.create_all(bind=engine)
    yield
    Base.metadata.drop_all(bind=engine)

@pytest.fixture(scope="function")
def client(test_db):
    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as test_client:
        yield test_client
    app.dependency_overrides.clear()

@pytest.fixture
def test_user(test_db):
    db = TestingSessionLocal()
    user = User(
        email="test@example.com",
        username="testuser",
        password_hash=hash_password("testpassword"),
        full_name="Test User"
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    db.close()
    return user

@pytest.fixture
def test_course(test_db):
    db = TestingSessionLocal()
    course = Course(
        title="Test AI Course",
        description="A test course for AI learning",
        difficulty_level="beginner",
        duration_hours=10,
        price=0.0,
        is_published=True,
        instructor_id=1,
        category="AI"
    )
    db.add(course)
    db.commit()
    db.refresh(course)
    db.close()
    return course

def test_health_check(client):
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"

def test_user_registration(client):
    user_data = {
        "email": "newuser@example.com",
        "username": "newuser",
        "password": "NewPassword123!",
        "full_name": "New User"
    }
    response = client.post("/api/auth/register", json=user_data)
    assert response.status_code == 201
    data = response.json()
    assert data["email"] == user_data["email"]
    assert data["username"] == user_data["username"]

def test_user_login(client, test_user):
    login_data = {
        "email": "test@example.com",
        "password": "testpassword"
    }
    response = client.post("/api/auth/login", json=login_data)
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"

def test_get_courses(client, test_course):
    response = client.get("/api/courses")
    assert response.status_code == 200
    data = response.json()
    assert len(data) > 0
    assert data[0]["title"] == "Test AI Course"

def test_get_course_detail(client, test_course):
    response = client.get(f"/api/courses/{test_course.id}")
    assert response.status_code == 200
    data = response.json()
    assert data["title"] == "Test AI Course"
    assert data["description"] == "A test course for AI learning"

def test_enroll_course(client, test_user, test_course):
    # Login first
    login_data = {"email": "test@example.com", "password": "testpassword"}
    login_response = client.post("/api/auth/login", json=login_data)
    token = login_response.json()["access_token"]
    
    headers = {"Authorization": f"Bearer {token}"}
    response = client.post(f"/api/courses/{test_course.id}/enroll", headers=headers)
    assert response.status_code == 200
    data = response.json()
    assert data["message"] == "成功报名课程"

@pytest.mark.asyncio
async def test_ai_chat(client, test_user):
    # Login first
    login_data = {"email": "test@example.com", "password": "testpassword"}
    login_response = client.post("/api/auth/login", json=login_data)
    token = login_response.json()["access_token"]
    
    headers = {"Authorization": f"Bearer {token}"}
    chat_data = {
        "message": "What is machine learning?",
        "context_type": "general"
    }
    response = client.post("/api/ai/chat", json=chat_data, headers=headers)
    assert response.status_code == 200
    data = response.json()
    assert "response" in data

def test_password_validation():
    from utils import validate_password
    
    # Test weak password
    result = validate_password("weak")
    assert result["valid"] == False
    
    # Test strong password
    result = validate_password("StrongPass123!")
    assert result["valid"] == True

def test_email_validation():
    from utils import validate_email
    
    # Test valid email
    assert validate_email("test@example.com") == True
    
    # Test invalid email
    assert validate_email("invalid-email") == False