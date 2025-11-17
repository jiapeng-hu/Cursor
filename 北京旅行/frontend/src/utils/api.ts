// API基础配置
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

// 通用的API响应类型
export interface ApiResponse<T> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

// 分页响应类型
export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

// 错误处理
export class ApiError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public response?: any
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

// API工具函数
export const apiUtils = {
  // 构建完整的API URL
  buildUrl: (endpoint: string) => {
    return `${API_BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`
  },

  // 获取认证头
  getAuthHeaders: () => {
    const token = localStorage.getItem('token')
    return {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    }
  },

  // 处理API响应
  handleResponse: async <T>(response: Response): Promise<ApiResponse<T>> => {
    const data = await response.json()
    
    if (!response.ok) {
      throw new ApiError(
        data.message || '请求失败',
        response.status,
        data
      )
    }
    
    return data
  },

  // 延迟函数（用于模拟API调用）
  delay: (ms: number) => new Promise(resolve => setTimeout(resolve, ms))
}