// 课程相关API
import { apiUtils, ApiResponse, PaginatedResponse } from '../utils/api'

export interface Course {
  id: string
  title: string
  description: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  duration: number
  tags: string[]
  instructor: string
  rating: number
  enrolledCount: number
  thumbnail?: string
  category: string
  chapters: Chapter[]
  createdAt: string
  updatedAt: string
}

export interface Chapter {
  id: string
  title: string
  content: string
  videoUrl?: string
  duration: number
  order: number
  completed: boolean
}

export interface CourseFilter {
  difficulty?: string
  category?: string
  search?: string
  sortBy?: 'rating' | 'duration' | 'enrolledCount' | 'createdAt'
  sortOrder?: 'asc' | 'desc'
}

// 课程API
export const courseAPI = {
  // 获取课程列表
  getCourses: async (filters?: CourseFilter, page = 1, pageSize = 12): Promise<ApiResponse<PaginatedResponse<Course>>> => {
    const params = new URLSearchParams()
    if (filters?.difficulty) params.append('difficulty', filters.difficulty)
    if (filters?.category) params.append('category', filters.category)
    if (filters?.search) params.append('search', filters.search)
    if (filters?.sortBy) params.append('sortBy', filters.sortBy)
    if (filters?.sortOrder) params.append('sortOrder', filters.sortOrder)
    params.append('page', page.toString())
    params.append('pageSize', pageSize.toString())

    const response = await fetch(apiUtils.buildUrl(`/courses?${params}`), {
      headers: apiUtils.getAuthHeaders()
    })
    return apiUtils.handleResponse(response)
  },

  // 获取单个课程详情
  getCourse: async (courseId: string): Promise<ApiResponse<Course>> => {
    const response = await fetch(apiUtils.buildUrl(`/courses/${courseId}`), {
      headers: apiUtils.getAuthHeaders()
    })
    return apiUtils.handleResponse(response)
  },

  // 获取推荐课程
  getRecommendedCourses: async (limit = 6): Promise<ApiResponse<Course[]>> => {
    const response = await fetch(apiUtils.buildUrl(`/courses/recommended?limit=${limit}`), {
      headers: apiUtils.getAuthHeaders()
    })
    return apiUtils.handleResponse(response)
  },

  // 获取热门课程
  getPopularCourses: async (limit = 6): Promise<ApiResponse<Course[]>> => {
    const response = await fetch(apiUtils.buildUrl(`/courses/popular?limit=${limit}`), {
      headers: apiUtils.getAuthHeaders()
    })
    return apiUtils.handleResponse(response)
  },

  // 获取课程分类
  getCategories: async (): Promise<ApiResponse<string[]>> => {
    const response = await fetch(apiUtils.buildUrl('/courses/categories'), {
      headers: apiUtils.getAuthHeaders()
    })
    return apiUtils.handleResponse(response)
  }
}

// 学习路径API
export const learningPathAPI = {
  // 获取学习路径
  getLearningPaths: async (): Promise<ApiResponse<any[]>> => {
    const response = await fetch(apiUtils.buildUrl('/learning-paths'), {
      headers: apiUtils.getAuthHeaders()
    })
    return apiUtils.handleResponse(response)
  },

  // 获取个性化学习路径
  getPersonalizedPath: async (): Promise<ApiResponse<any>> => {
    const response = await fetch(apiUtils.buildUrl('/learning-paths/personalized'), {
      headers: apiUtils.getAuthHeaders()
    })
    return apiUtils.handleResponse(response)
  }
}