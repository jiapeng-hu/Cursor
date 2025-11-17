import uuid
import json
from datetime import datetime
from typing import List, Optional, Dict, Any
from sqlalchemy.orm import Session
from .models import User, Course, Chapter, UserProgress, AIConversation, Discussion
from .schemas import UserCreate, CourseCreate, ChapterCreate

class DatabaseService:
    """数据库服务类，处理所有数据库操作"""
    
    def __init__(self, db: Session):
        self.db = db
    
    # 用户相关操作
    def create_user(self, user_data: UserCreate) -> User:
        """创建新用户"""
        new_user = User(
            id=str(uuid.uuid4()),
            username=user_data.username,
            email=user_data.email,
            password_hash=user_data.password,
            learning_goals=json.dumps([]),
            level=1
        )
        self.db.add(new_user)
        self.db.commit()
        self.db.refresh(new_user)
        return new_user
    
    def get_user_by_email(self, email: str) -> Optional[User]:
        """通过邮箱获取用户"""
        return self.db.query(User).filter(User.email == email).first()
    
    def get_user_by_id(self, user_id: str) -> Optional[User]:
        """通过ID获取用户"""
        return self.db.query(User).filter(User.id == user_id).first()
    
    def update_user_learning_goals(self, user_id: str, goals: List[str]) -> Optional[User]:
        """更新用户学习目标"""
        user = self.get_user_by_id(user_id)
        if user:
            user.learning_goals = json.dumps(goals)
            user.updated_at = datetime.utcnow()
            self.db.commit()
            self.db.refresh(user)
        return user
    
    def update_user_level(self, user_id: str, level: int) -> Optional[User]:
        """更新用户等级"""
        user = self.get_user_by_id(user_id)
        if user:
            user.level = level
            user.updated_at = datetime.utcnow()
            self.db.commit()
            self.db.refresh(user)
        return user
    
    # 课程相关操作
    def create_course(self, course_data: CourseCreate) -> Course:
        """创建新课程"""
        new_course = Course(
            id=str(uuid.uuid4()),
            title=course_data.title,
            description=course_data.description,
            difficulty=course_data.difficulty,
            duration=course_data.duration,
            tags=json.dumps(course_data.tags),
            instructor=course_data.instructor,
            rating=course_data.rating,
            enrolled_count=0,
            category=course_data.category
        )
        self.db.add(new_course)
        self.db.commit()
        self.db.refresh(new_course)
        return new_course
    
    def get_course_by_id(self, course_id: str) -> Optional[Course]:
        """通过ID获取课程"""
        return self.db.query(Course).filter(Course.id == course_id).first()
    
    def get_courses(self, skip: int = 0, limit: int = 100, 
                   difficulty: Optional[str] = None,
                   category: Optional[str] = None) -> List[Course]:
        """获取课程列表"""
        query = self.db.query(Course)
        
        if difficulty:
            query = query.filter(Course.difficulty == difficulty)
        if category:
            query = query.filter(Course.category == category)
            
        return query.offset(skip).limit(limit).all()
    
    def get_popular_courses(self, limit: int = 10) -> List[Course]:
        """获取热门课程"""
        return self.db.query(Course).order_by(Course.enrolled_count.desc()).limit(limit).all()
    
    def get_recommended_courses(self, user_id: str, limit: int = 6) -> List[Course]:
        """获取推荐课程（基于用户学习历史）"""
        # 获取用户已学习的课程类别
        user_progress = self.db.query(UserProgress).filter(
            UserProgress.user_id == user_id,
            UserProgress.completed == True
        ).all()
        
        learned_course_ids = [up.course_id for up in user_progress]
        
        # 获取推荐课程（排除已学习的）
        query = self.db.query(Course).filter(Course.id.notin_(learned_course_ids))
        
        # 如果有学习历史，基于类别推荐
        if learned_course_ids:
            learned_courses = self.db.query(Course).filter(Course.id.in_(learned_course_ids)).all()
            categories = [course.category for course in learned_courses]
            if categories:
                query = query.filter(Course.category.in_(categories))
        
        return query.limit(limit).all()
    
    # 章节相关操作
    def create_chapter(self, chapter_data: ChapterCreate) -> Chapter:
        """创建新章节"""
        new_chapter = Chapter(
            id=str(uuid.uuid4()),
            course_id=chapter_data.course_id,
            title=chapter_data.title,
            content=chapter_data.content,
            video_url=chapter_data.video_url,
            duration=chapter_data.duration,
            order=chapter_data.order
        )
        self.db.add(new_chapter)
        self.db.commit()
        self.db.refresh(new_chapter)
        return new_chapter
    
    def get_chapters_by_course(self, course_id: str) -> List[Chapter]:
        """获取课程的所有章节"""
        return self.db.query(Chapter).filter(Chapter.course_id == course_id).order_by(Chapter.order).all()
    
    def get_chapter_by_id(self, chapter_id: str) -> Optional[Chapter]:
        """通过ID获取章节"""
        return self.db.query(Chapter).filter(Chapter.id == chapter_id).first()
    
    # 学习进度相关操作
    def update_progress(self, user_id: str, course_id: str, chapter_id: str, 
                       completed: bool = True, study_time: int = 0) -> UserProgress:
        """更新学习进度"""
        progress = self.db.query(UserProgress).filter(
            UserProgress.user_id == user_id,
            UserProgress.course_id == course_id,
            UserProgress.chapter_id == chapter_id
        ).first()
        
        if progress:
            progress.completed = completed
            progress.study_time += study_time
            progress.last_studied_at = datetime.utcnow()
        else:
            progress = UserProgress(
                id=str(uuid.uuid4()),
                user_id=user_id,
                course_id=course_id,
                chapter_id=chapter_id,
                completed=completed,
                study_time=study_time
            )
            self.db.add(progress)
        
        self.db.commit()
        self.db.refresh(progress)
        return progress
    
    def get_user_progress(self, user_id: str, course_id: str) -> List[UserProgress]:
        """获取用户在指定课程的学习进度"""
        return self.db.query(UserProgress).filter(
            UserProgress.user_id == user_id,
            UserProgress.course_id == course_id
        ).all()
    
    def get_course_completion_rate(self, user_id: str, course_id: str) -> float:
        """获取课程完成率"""
        chapters = self.get_chapters_by_course(course_id)
        if not chapters:
            return 0.0
        
        completed_chapters = self.db.query(UserProgress).filter(
            UserProgress.user_id == user_id,
            UserProgress.course_id == course_id,
            UserProgress.completed == True
        ).count()
        
        return (completed_chapters / len(chapters)) * 100
    
    # AI对话相关操作
    def save_ai_conversation(self, user_id: str, message: str, response: str,
                           course_id: Optional[str] = None, 
                           chapter_id: Optional[str] = None) -> AIConversation:
        """保存AI对话记录"""
        conversation = AIConversation(
            id=str(uuid.uuid4()),
            user_id=user_id,
            message=message,
            response=response,
            related_course=course_id,
            related_chapter=chapter_id
        )
        self.db.add(conversation)
        self.db.commit()
        self.db.refresh(conversation)
        return conversation
    
    def get_ai_conversations(self, user_id: str, limit: int = 50) -> List[AIConversation]:
        """获取用户的AI对话历史"""
        return self.db.query(AIConversation).filter(
            AIConversation.user_id == user_id
        ).order_by(AIConversation.created_at.desc()).limit(limit).all()
    
    # 讨论区相关操作
    def create_discussion(self, user_id: str, title: str, content: str,
                         category: str, tags: List[str]) -> Discussion:
        """创建新讨论"""
        discussion = Discussion(
            id=str(uuid.uuid4()),
            user_id=user_id,
            title=title,
            content=content,
            category=category,
            tags=json.dumps(tags)
        )
        self.db.add(discussion)
        self.db.commit()
        self.db.refresh(discussion)
        return discussion
    
    def get_discussions(self, category: Optional[str] = None, 
                       limit: int = 50, skip: int = 0) -> List[Discussion]:
        """获取讨论列表"""
        query = self.db.query(Discussion)
        
        if category:
            query = query.filter(Discussion.category == category)
        
        return query.order_by(Discussion.is_pinned.desc(), Discussion.created_at.desc()).offset(skip).limit(limit).all()
    
    def get_discussion_by_id(self, discussion_id: str) -> Optional[Discussion]:
        """通过ID获取讨论"""
        return self.db.query(Discussion).filter(Discussion.id == discussion_id).first()
    
    def increment_discussion_views(self, discussion_id: str) -> bool:
        """增加讨论浏览量"""
        discussion = self.get_discussion_by_id(discussion_id)
        if discussion:
            discussion.views += 1
            self.db.commit()
            return True
        return False

# 创建数据库服务实例的函数
def get_database_service(db: Session = None) -> DatabaseService:
    """获取数据库服务实例"""
    if db is None:
        # 这里应该使用依赖注入的db会话
        from database import SessionLocal
        db = SessionLocal()
    return DatabaseService(db)