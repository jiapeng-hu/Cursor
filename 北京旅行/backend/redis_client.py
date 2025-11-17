import redis
import json
from typing import Optional, Any, Union
from config import settings

class RedisClient:
    def __init__(self):
        self.redis_client = redis.from_url(settings.REDIS_URL, decode_responses=True)
    
    def get(self, key: str) -> Optional[str]:
        """Get value from Redis."""
        try:
            return self.redis_client.get(key)
        except redis.RedisError as e:
            print(f"Redis get error: {e}")
            return None
    
    def set(self, key: str, value: Union[str, dict, list], ex: int = 3600) -> bool:
        """Set value in Redis with expiration."""
        try:
            if isinstance(value, (dict, list)):
                value = json.dumps(value)
            return self.redis_client.set(key, value, ex=ex)
        except redis.RedisError as e:
            print(f"Redis set error: {e}")
            return False
    
    def delete(self, key: str) -> bool:
        """Delete key from Redis."""
        try:
            return bool(self.redis_client.delete(key))
        except redis.RedisError as e:
            print(f"Redis delete error: {e}")
            return False
    
    def exists(self, key: str) -> bool:
        """Check if key exists in Redis."""
        try:
            return bool(self.redis_client.exists(key))
        except redis.RedisError as e:
            print(f"Redis exists error: {e}")
            return False
    
    def hget(self, name: str, key: str) -> Optional[str]:
        """Get hash field from Redis."""
        try:
            return self.redis_client.hget(name, key)
        except redis.RedisError as e:
            print(f"Redis hget error: {e}")
            return None
    
    def hset(self, name: str, key: str, value: Union[str, dict, list]) -> bool:
        """Set hash field in Redis."""
        try:
            if isinstance(value, (dict, list)):
                value = json.dumps(value)
            return bool(self.redis_client.hset(name, key, value))
        except redis.RedisError as e:
            print(f"Redis hset error: {e}")
            return False
    
    def hdel(self, name: str, key: str) -> bool:
        """Delete hash field from Redis."""
        try:
            return bool(self.redis_client.hdel(name, key))
        except redis.RedisError as e:
            print(f"Redis hdel error: {e}")
            return False
    
    def hgetall(self, name: str) -> dict:
        """Get all hash fields from Redis."""
        try:
            return self.redis_client.hgetall(name)
        except redis.RedisError as e:
            print(f"Redis hgetall error: {e}")
            return {}
    
    def lpush(self, name: str, *values) -> bool:
        """Push values to list in Redis."""
        try:
            return bool(self.redis_client.lpush(name, *values))
        except redis.RedisError as e:
            print(f"Redis lpush error: {e}")
            return False
    
    def lrange(self, name: str, start: int, end: int) -> list:
        """Get range from list in Redis."""
        try:
            return self.redis_client.lrange(name, start, end)
        except redis.RedisError as e:
            print(f"Redis lrange error: {e}")
            return []
    
    def flushdb(self) -> bool:
        """Flush current Redis database."""
        try:
            return self.redis_client.flushdb()
        except redis.RedisError as e:
            print(f"Redis flushdb error: {e}")
            return False

# Global Redis client instance
redis_client = RedisClient()