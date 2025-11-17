# AI Learning Platform Backend

A comprehensive backend service for an AI large model learning platform built with FastAPI, SQLAlchemy, and integrated AI services.

## Features

- **User Management**: Complete authentication and authorization system
- **Course Management**: Course creation, enrollment, and progress tracking
- **AI Integration**: OpenAI and Anthropic API integration for intelligent tutoring
- **Interactive Learning**: Real-time AI chat, code review, and personalized learning paths
- **Community Features**: Discussion forums and peer interaction
- **Progress Tracking**: Comprehensive learning analytics and progress monitoring

## Technology Stack

- **Framework**: FastAPI (Python)
- **Database**: PostgreSQL with SQLAlchemy ORM
- **Cache**: Redis for session management and response caching
- **AI Services**: OpenAI GPT, Anthropic Claude
- **Authentication**: JWT tokens with bcrypt password hashing
- **File Storage**: Local file system with secure upload handling

## Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd ai-learning-platform/backend
```

2. **Install dependencies**
```bash
pip install -r requirements.txt
```

3. **Set up environment variables**
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. **Initialize the database**
```bash
python -c "from database import init_db; init_db()"
```

5. **Start the development server**
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## Environment Configuration

Create a `.env` file with the following variables:

```env
# Database
DATABASE_URL=postgresql://user:password@localhost/ai_learning_db

# Redis
REDIS_URL=redis://localhost:6379

# JWT Secret
JWT_SECRET_KEY=your-secret-key-here

# AI Services (Optional)
OPENAI_API_KEY=your-openai-api-key
ANTHROPIC_API_KEY=your-anthropic-api-key
HUGGINGFACE_API_KEY=your-huggingface-api-key

# Environment
ENVIRONMENT=development
DEBUG=true
```

## API Documentation

Once the server is running, you can access:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user info

### Courses
- `GET /api/courses` - List all courses
- `GET /api/courses/{course_id}` - Get course details
- `POST /api/courses/{course_id}/enroll` - Enroll in course
- `GET /api/courses/{course_id}/progress` - Get course progress

### AI Chat
- `POST /api/ai/chat` - Send message to AI assistant
- `GET /api/ai/conversations` - Get conversation history
- `POST /api/ai/code-review` - Submit code for AI review
- `POST /api/ai/learning-path` - Generate personalized learning path

### Learning Progress
- `POST /api/progress/chapter/{chapter_id}/complete` - Mark chapter complete
- `GET /api/progress/overview` - Get learning overview
- `POST /api/progress/track-time` - Track study time

### Community
- `GET /api/discussions` - List discussions
- `POST /api/discussions` - Create new discussion
- `POST /api/discussions/{discussion_id}/reply` - Reply to discussion

## Database Schema

The platform uses the following main tables:
- **users**: User accounts and profiles
- **courses**: Course information and metadata
- **chapters**: Course chapters/content
- **user_courses**: User enrollments
- **user_progress**: Learning progress tracking
- **ai_conversations**: AI chat history
- **discussions**: Community discussions
- **code_submissions**: Code practice submissions

## Testing

Run the test suite:
```bash
pytest tests/ -v
```

Run tests with coverage:
```bash
pytest tests/ --cov=. --cov-report=html
```

## Deployment

### Using Docker
```bash
docker build -t ai-learning-backend .
docker run -d -p 8000:8000 --env-file .env ai-learning-backend
```

### Using Gunicorn
```bash
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

### Environment Variables for Production

```env
ENVIRONMENT=production
DEBUG=false
JWT_SECRET_KEY=your-strong-secret-key
DATABASE_URL=postgresql://user:password@prod-db:5432/ai_learning_db
REDIS_URL=redis://prod-redis:6379
```

## Security Features

- JWT-based authentication with token expiration
- Password hashing with bcrypt
- CORS configuration for frontend integration
- Input validation and sanitization
- Rate limiting on AI endpoints
- Secure file upload handling

## Performance Optimization

- Redis caching for frequently accessed data
- Database query optimization with proper indexing
- Async/await for non-blocking operations
- Connection pooling for database and Redis
- Response compression

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new features
5. Run the test suite
6. Submit a pull request

## License

This project is licensed under the MIT License.