from typing import Optional, Dict, Any, List
import openai
import anthropic
import httpx
import json
from datetime import datetime
from config import settings
from redis_client import redis_client

class AIService:
    def __init__(self):
        self.openai_client: Optional[openai.AsyncOpenAI] = None
        self.anthropic_client: Optional[anthropic.AsyncAnthropic] = None
        
        # Initialize AI clients
        if settings.OPENAI_API_KEY:
            self.openai_client = openai.AsyncOpenAI(api_key=settings.OPENAI_API_KEY)
        
        if settings.ANTHROPIC_API_KEY:
            self.anthropic_client = anthropic.AsyncAnthropic(api_key=settings.ANTHROPIC_API_KEY)
    
    async def generate_response(self, message: str, context: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        """Generate AI response based on message and context."""
        system_prompt = self._build_system_prompt(context)
        user_message = self._build_user_message(message, context)
        
        # Try OpenAI first, then Anthropic as fallback
        if self.openai_client:
            try:
                response = await self._generate_openai_response(system_prompt, user_message)
                return response
            except Exception as e:
                print(f"OpenAI error: {e}")
        
        if self.anthropic_client:
            try:
                response = await self._generate_anthropic_response(system_prompt, user_message)
                return response
            except Exception as e:
                print(f"Anthropic error: {e}")
        
        return {
            "response": "抱歉，AI服务暂时不可用。请稍后再试。",
            "model_used": "none",
            "tokens_used": 0
        }
    
    async def _generate_openai_response(self, system_prompt: str, user_message: str) -> Dict[str, Any]:
        """Generate response using OpenAI."""
        messages = [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_message}
        ]
        
        response = await self.openai_client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=messages,
            max_tokens=1000,
            temperature=0.7
        )
        
        return {
            "response": response.choices[0].message.content,
            "model_used": "gpt-3.5-turbo",
            "tokens_used": response.usage.total_tokens
        }
    
    async def _generate_anthropic_response(self, system_prompt: str, user_message: str) -> Dict[str, Any]:
        """Generate response using Anthropic."""
        response = await self.anthropic_client.messages.create(
            model="claude-3-haiku-20240307",
            max_tokens=1000,
            temperature=0.7,
            system=system_prompt,
            messages=[{"role": "user", "content": user_message}]
        )
        
        return {
            "response": response.content[0].text,
            "model_used": "claude-3-haiku-20240307",
            "tokens_used": response.usage.input_tokens + response.usage.output_tokens
        }
    
    def _build_system_prompt(self, context: Optional[Dict[str, Any]] = None) -> str:
        """Build system prompt based on context."""
        base_prompt = """你是一个专业的AI学习助手，专门帮助用户学习人工智能和大模型技术。
        你的回答应该：
        1. 准确、专业且易于理解
        2. 提供实际的代码示例和解释
        3. 根据用户的学习进度调整回答难度
        4. 鼓励用户提问和探索
        5. 使用中文进行回答
        """
        
        if not context:
            return base_prompt
        
        if context.get("type") == "course":
            course_info = context.get("course_info", {})
            return base_prompt + f"""
            当前课程：{course_info.get('title', '未知课程')}
            课程难度：{course_info.get('difficulty', '未知')}
            用户进度：{context.get('progress', '未知')}
            
            请根据课程内容和用户当前的学习进度提供个性化的帮助。
            """
        
        elif context.get("type") == "code_review":
            return base_prompt + """
            你正在帮助用户审查和优化代码。请：
            1. 指出代码中的问题和改进点
            2. 提供优化建议和最佳实践
            3. 解释为什么需要这些改进
            4. 提供改进后的代码示例
            """
        
        return base_prompt
    
    def _build_user_message(self, message: str, context: Optional[Dict[str, Any]] = None) -> str:
        """Build user message with context."""
        if not context:
            return message
        
        enhanced_message = message
        
        if context.get("type") == "course":
            course_info = context.get("course_info", {})
            enhanced_message = f"""
            课程相关问题：
            课程：{course_info.get('title', '未知课程')}
            用户问题：{message}
            """
        
        elif context.get("type") == "code_review":
            code = context.get("code", "")
            language = context.get("language", "python")
            enhanced_message = f"""
            请审查以下{language}代码：
            ```{language}
            {code}
            ```
            
            用户问题：{message}
            """
        
        return enhanced_message
    
    async def generate_code_review(self, code: str, language: str = "python") -> Dict[str, Any]:
        """Generate code review and suggestions."""
        system_prompt = """你是一个专业的代码审查助手，专门审查AI和机器学习相关的代码。
        请提供：
        1. 代码质量评估
        2. 性能优化建议
        3. 安全性检查
        4. 可读性改进建议
        5. 最佳实践建议
        6. 具体的改进代码示例
        """
        
        user_message = f"请审查以下{language}代码，并提供详细的改进建议：\n\n```${language}\n{code}\n```"
        
        if self.openai_client:
            try:
                response = await self.openai_client.chat.completions.create(
                    model="gpt-3.5-turbo",
                    messages=[
                        {"role": "system", "content": system_prompt},
                        {"role": "user", "content": user_message}
                    ],
                    max_tokens=1500,
                    temperature=0.3
                )
                
                return {
                    "review": response.choices[0].message.content,
                    "model_used": "gpt-3.5-turbo",
                    "tokens_used": response.usage.total_tokens
                }
            except Exception as e:
                print(f"Code review error: {e}")
        
        return {
            "review": "代码审查服务暂时不可用。",
            "model_used": "none",
            "tokens_used": 0
        }
    
    async def generate_learning_path(self, user_level: str, interests: List[str]) -> Dict[str, Any]:
        """Generate personalized learning path."""
        system_prompt = """你是一个AI学习路径规划专家。
        根据用户的水平和兴趣，制定个性化的学习计划。
        计划应该包括：
        1. 推荐的课程顺序
        2. 每个课程的学习目标
        3. 预计学习时间
        4. 实践项目建议
        5. 进阶路径
        """
        
        user_message = f"""
        我的水平：{user_level}
        我的兴趣领域：{', '.join(interests)}
        
        请为我制定一个详细的AI学习路径。
        """
        
        if self.openai_client:
            try:
                response = await self.openai_client.chat.completions.create(
                    model="gpt-3.5-turbo",
                    messages=[
                        {"role": "system", "content": system_prompt},
                        {"role": "user", "content": user_message}
                    ],
                    max_tokens=1000,
                    temperature=0.5
                )
                
                return {
                    "learning_path": response.choices[0].message.content,
                    "model_used": "gpt-3.5-turbo",
                    "tokens_used": response.usage.total_tokens
                }
            except Exception as e:
                print(f"Learning path generation error: {e}")
        
        return {
            "learning_path": "学习路径生成服务暂时不可用。",
            "model_used": "none",
            "tokens_used": 0
        }
    
    async def cache_ai_response(self, key: str, response: Dict[str, Any], expiration: int = 3600) -> bool:
        """Cache AI response to reduce API calls."""
        try:
            cache_data = {
                "response": response["response"],
                "model_used": response["model_used"],
                "cached_at": datetime.now().isoformat()
            }
            return redis_client.set(key, cache_data, ex=expiration)
        except Exception as e:
            print(f"Cache error: {e}")
            return False
    
    async def get_cached_response(self, key: str) -> Optional[Dict[str, Any]]:
        """Get cached AI response."""
        try:
            cached_data = redis_client.get(key)
            if cached_data:
                data = json.loads(cached_data)
                return {
                    "response": data["response"],
                    "model_used": data["model_used"],
                    "tokens_used": 0,  # Cached responses don't use tokens
                    "cached": True
                }
        except Exception as e:
            print(f"Get cache error: {e}")
        return None

# Global AI service instance
ai_service = AIService()