// 用户相关API
import { apiUtils, ApiResponse } from './api'

export interface User {
  id: string
  username: string
  email: string
  avatar?: string
  level: number
  learningGoals: string[]
  createdAt: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  username: string
  email: string
  password: string
}

export interface UpdateProfileRequest {
  username?: string
  email?: string
  avatar?: string
  learningGoals?: string[]
}

// 用户认证API
export const authAPI = {
  // 用户登录
  login: async (credentials: LoginRequest): Promise<ApiResponse<{ user: User; token: string }>> => {
    const response = await fetch(apiUtils.buildUrl('/auth/login'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    })
    return apiUtils.handleResponse(response)
  },

  // 用户注册
  register: async (userData: RegisterRequest): Promise<ApiResponse<{ user: User; token: string }>> => {
    const response = await fetch(apiUtils.buildUrl('/auth/register'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    })
    return apiUtils.handleResponse(response)
  },

  // 获取当前用户信息
  getCurrentUser: async (): Promise<ApiResponse<User>> => {
    const response = await fetch(apiUtils.buildUrl('/auth/me'), {
      headers: apiUtils.getAuthHeaders()
    })
    return apiUtils.handleResponse(response)
  },

  // 更新用户资料
  updateProfile: async (userData: UpdateProfileRequest): Promise<ApiResponse<User>> => {
    const response = await fetch(apiUtils.buildUrl('/auth/profile'), {
      method: 'PUT',
      headers: apiUtils.getAuthHeaders(),
      body: JSON.stringify(userData)
    })
    return apiUtils.handleResponse(response)
  },

  // 刷新token
  refreshToken: async (): Promise<ApiResponse<{ token: string }>> => {
    const response = await fetch(apiUtils.buildUrl('/auth/refresh'), {
      method: 'POST',
      headers: apiUtils.getAuthHeaders()
    })
    return apiUtils.handleResponse(response)
  }
}

// 学习进度API
export const progressAPI = {
  // 获取学习进度
  getProgress: async (courseId: string): Promise<ApiResponse<{
    courseId: string
    completedChapters: string[]
    totalChapters: number
    progressPercentage: number
    lastStudiedAt: string
  }>> => {
    const response = await fetch(apiUtils.buildUrl(`/progress/${courseId}`), {
      headers: apiUtils.getAuthHeaders()
    })
    return apiUtils.handleResponse(response)
  },

  // 更新章节完成状态
  completeChapter: async (courseId: string, chapterId: string): Promise<ApiResponse<void>> => {
    const response = await fetch(apiUtils.buildUrl(`/progress/${courseId}/chapters/${chapterId}`), {
      method: 'POST',
      headers: apiUtils.getAuthHeaders()
    })
    return apiUtils.handleResponse(response)
  },

  // 获取学习统计
  getStats: async (): Promise<ApiResponse<{
    totalStudyTime: number
    completedCourses: number
    currentStreak: number
    totalDays: number
    level: number
    points: number
  }>> => {
    const response = await fetch(apiUtils.buildUrl('/progress/stats'), {
      headers: apiUtils.getAuthHeaders()
    })
    return apiUtils.handleResponse(response)
  }
}