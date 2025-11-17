from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel, EmailStr
from typing import List, Optional, Dict, Any
from datetime import datetime, timedelta
import jwt
import bcrypt
from sqlalchemy import create_engine, Column, String, Integer, DateTime, Boolean, Text, ForeignKey, Table
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session, relationship
from sqlalchemy.sql import func
import os
from dotenv import load_dotenv
import redis
import json
from typing import Union

# 加载环境变量
load_dotenv()

# 数据库配置
DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://user:password@localhost/ai_learning")
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# Redis配置
redis_client = redis.Redis(
    host=os.getenv("REDIS_HOST", "localhost"),
    port=int(os.getenv("REDIS_PORT", 6379)),
    db=int(os.getenv("REDIS_DB", 0)),
    decode_responses=True
)

# JWT配置
SECRET_KEY = os.getenv("SECRET_KEY", "your-secret-key-here")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

# FastAPI应用
app = FastAPI(
    title="AI大模型学习平台API",
    description="提供AI大模型学习的完整API服务",
    version="1.0.0"
)

# CORS配置
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 安全方案
security = HTTPBearer()

# 数据库模型
class User(Base):
    __tablename__ = "users"
    
    id = Column(String, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    password_hash = Column(String)
    avatar = Column(String, nullable=True)
    level = Column(Integer, default=1)
    learning_goals = Column(Text, nullable=True)  # JSON字符串
    created_at = Column(DateTime, default=func.now())
    updated_at = Column(DateTime, default=func.now(), onupdate=func.now())
    
    # 关系
    progress = relationship("UserProgress", back_populates="user")
    discussions = relationship("Discussion", back_populates="user")
    ai_conversations = relationship("AIConversation", back_populates="user")

class Course(Base):
    __tablename__ = "courses"
    
    id = Column(String, primary_key=True, index=True)
    title = Column(String, index=True)
    description = Column(Text)
    difficulty = Column(String)  # beginner, intermediate, advanced
    duration = Column(Integer)  # 分钟
    tags = Column(Text)  # JSON字符串
    instructor = Column(String)
    rating = Column(Integer, default=0)
    enrolled_count = Column(Integer, default=0)
    thumbnail = Column(String, nullable=True)
    category = Column(String)
    created_at = Column(DateTime, default=func.now())
    updated_at = Column(DateTime, default=func.now(), onupdate=func.now())
    
    # 关系
    chapters = relationship("Chapter", back_populates="course")
    progress = relationship("UserProgress", back_populates="course")

class Chapter(Base):
    __tablename__ = "chapters"
    
    id = Column(String, primary_key=True, index=True)
    course_id = Column(String, ForeignKey("courses.id"))
    title = Column(String)
    content = Column(Text)
    video_url = Column(String, nullable=True)
    duration = Column(Integer)  # 分钟
    order = Column(Integer)
    created_at = Column(DateTime, default=func.now())
    
    # 关系
    course = relationship("Course", back_populates="chapters")
    progress = relationship("UserProgress", back_populates="chapter")

class UserProgress(Base):
    __tablename__ = "user_progress"
    
    id = Column(String, primary_key=True, index=True)
    user_id = Column(String, ForeignKey("users.id"))
    course_id = Column(String, ForeignKey("courses.id"))
    chapter_id = Column(String, ForeignKey("chapters.id"), nullable=True)
    completed = Column(Boolean, default=False)
    study_time = Column(Integer, default=0)  # 分钟
    last_studied_at = Column(DateTime, default=func.now())
    created_at = Column(DateTime, default=func.now())
    
    # 关系
    user = relationship("User", back_populates="progress")
    course = relationship("Course", back_populates="progress")
    chapter = relationship("Chapter", back_populates="progress")

class AIConversation(Base):
    __tablename__ = "ai_conversations"
    
    id = Column(String, primary_key=True, index=True)
    user_id = Column(String, ForeignKey("users.id"))
    message = Column(Text)
    response = Column(Text)
    related_course = Column(String, nullable=True)
    related_chapter = Column(String, nullable=True)
    created_at = Column(DateTime, default=func.now())
    
    # 关系
    user = relationship("User", back_populates="ai_conversations")

class Discussion(Base):
    __tablename__ = "discussions"
    
    id = Column(String, primary_key=True, index=True)
    user_id = Column(String, ForeignKey("users.id"))
    title = Column(String)
    content = Column(Text)
    category = Column(String)  # discussion, question, share, news
    tags = Column(Text)  # JSON字符串
    likes = Column(Integer, default=0)
    replies = Column(Integer, default=0)
    views = Column(Integer, default=0)
    is_pinned = Column(Boolean, default=False)
    created_at = Column(DateTime, default=func.now())
    updated_at = Column(DateTime, default=func.now(), onupdate=func.now())
    
    # 关系
    user = relationship("User", back_populates="discussions")

# Pydantic模型
class UserCreate(BaseModel):
    username: str
    email: EmailStr
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: str
    username: str
    email: str
    avatar: Optional[str]
    level: int
    learning_goals: Optional[List[str]]
    created_at: datetime

class CourseResponse(BaseModel):
    id: str
    title: str
    description: str
    difficulty: str
    duration: int
    tags: List[str]
    instructor: str
    rating: int
    enrolled_count: int
    thumbnail: Optional[str]
    category: str
    created_at: datetime

class ChapterResponse(BaseModel):
    id: str
    title: str
    content: str
    video_url: Optional[str]
    duration: int
    order: int

class AIRequest(BaseModel):
    message: str
    course_id: Optional[str]
    chapter_id: Optional[str]

class AIResponse(BaseModel):
    message: str
    suggestions: Optional[List[str]]

# 数据库依赖
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# JWT工具函数
def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def verify_token(token: str):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except jwt.PyJWTError:
        return None

# 认证依赖
async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security), db: Session = Depends(get_db)):
    token = credentials.credentials
    payload = verify_token(token)
    if payload is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="无效的认证凭据",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    user = db.query(User).filter(User.id == payload.get("sub")).first()
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="用户不存在",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return user

# API路由
@app.post("/api/auth/register", response_model=UserResponse)
async def register(user: UserCreate, db: Session = Depends(get_db)):
    # 检查用户是否已存在
    existing_user = db.query(User).filter((User.email == user.email) | (User.username == user.username)).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="用户已存在")
    
    # 创建新用户
    hashed_password = bcrypt.hashpw(user.password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
    new_user = User(
        id=str(uuid.uuid4()),
        username=user.username,
        email=user.email,
        password_hash=hashed_password,
        learning_goals=json.dumps([])
    )
    
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    return UserResponse(
        id=new_user.id,
        username=new_user.username,
        email=new_user.email,
        avatar=new_user.avatar,
        level=new_user.level,
        learning_goals=json.loads(new_user.learning_goals or "[]"),
        created_at=new_user.created_at
    )

@app.post("/api/auth/login")
async def login(user: UserLogin, db: Session = Depends(get_db)):
    db_user = db.query(User).filter(User.email == user.email).first()
    if not db_user or not bcrypt.checkpw(user.password.encode('utf-8'), db_user.password_hash.encode('utf-8')):
        raise HTTPException(status_code=401, detail="邮箱或密码错误")
    
    # 创建访问令牌
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": db_user.id}, expires_delta=access_token_expires
    )
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": UserResponse(
            id=db_user.id,
            username=db_user.username,
            email=db_user.email,
            avatar=db_user.avatar,
            level=db_user.level,
            learning_goals=json.loads(db_user.learning_goals or "[]"),
            created_at=db_user.created_at
        )
    }

@app.get("/api/auth/me", response_model=UserResponse)
async def get_current_user_info(current_user: User = Depends(get_current_user)):
    return UserResponse(
        id=current_user.id,
        username=current_user.username,
        email=current_user.email,
        avatar=current_user.avatar,
        level=current_user.level,
        learning_goals=json.loads(current_user.learning_goals or "[]"),
        created_at=current_user.created_at
    )

@app.get("/api/courses", response_model=List[CourseResponse])
async def get_courses(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    courses = db.query(Course).offset(skip).limit(limit).all()
    return [
        CourseResponse(
            id=course.id,
            title=course.title,
            description=course.description,
            difficulty=course.difficulty,
            duration=course.duration,
            tags=json.loads(course.tags or "[]"),
            instructor=course.instructor,
            rating=course.rating,
            enrolled_count=course.enrolled_count,
            thumbnail=course.thumbnail,
            category=course.category,
            created_at=course.created_at
        )
        for course in courses
    ]

@app.get("/api/courses/{course_id}", response_model=CourseResponse)
async def get_course(course_id: str, db: Session = Depends(get_db)):
    course = db.query(Course).filter(Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="课程不存在")
    
    return CourseResponse(
        id=course.id,
        title=course.title,
        description=course.description,
        difficulty=course.difficulty,
        duration=course.duration,
        tags=json.loads(course.tags or "[]"),
        instructor=course.instructor,
        rating=course.rating,
        enrolled_count=course.enrolled_count,
        thumbnail=course.thumbnail,
        category=course.category,
        created_at=course.created_at
    )

@app.post("/api/ai/assistant")
async def ai_assistant(request: AIRequest, current_user: User = Depends(get_current_user)):
    # 这里应该集成实际的AI服务，如OpenAI或Claude
    # 现在返回模拟响应
    
    context = ""
    if request.course_id:
        context += f"课程ID: {request.course_id}\n"
    if request.chapter_id:
        context += f"章节ID: {request.chapter_id}\n"
    
    # 模拟AI响应
    ai_response = f"感谢你的提问！关于\"{request.message}\"，这是一个很好的问题。"
    
    if "transformer" in request.message.lower():
        ai_response += "\n\nTransformer架构是现代大语言模型的基础，它通过自注意力机制实现了并行计算和更好的长距离依赖建模。"
    elif "attention" in request.message.lower():
        ai_response += "\n\n注意力机制允许模型在处理序列时，对不同位置的信息赋予不同的权重，从而更好地捕捉重要信息。"
    else:
        ai_response += "\n\n我会根据你的学习进度和当前课程内容，为你提供个性化的解答和建议。"
    
    return AIResponse(
        message=ai_response,
        suggestions=[
            "什么是大语言模型？",
            "如何开始学习AI？",
            "解释一下Transformer架构",
            "推荐一些入门课程"
        ]
    )

# 健康检查
@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.utcnow()}

# 创建数据库表
import uuid

if __name__ == "__main__":
    import uvicorn
    Base.metadata.create_all(bind=engine)
    uvicorn.run(app, host="0.0.0.0", port=8000)