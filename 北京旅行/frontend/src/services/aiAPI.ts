// AI助教相关API
import { apiUtils, ApiResponse } from '../utils/api'

export interface Message {
  id: string
  content: string
  role: 'user' | 'assistant' | 'system'
  timestamp: Date
  relatedCourse?: string
  relatedChapter?: string
}

export interface AIRequest {
  message: string
  context?: {
    courseId?: string
    chapterId?: string
    previousMessages?: Message[]
  }
}

export interface AIResponse {
  message: string
  suggestions?: string[]
  relatedContent?: {
    type: 'course' | 'chapter' | 'exercise'
    id: string
    title: string
  }[]
}

// AI助教API
export const aiAssistantAPI = {
  // 发送消息给AI助教
  sendMessage: async (request: AIRequest): Promise<ApiResponse<AIResponse>> => {
    const response = await fetch(apiUtils.buildUrl('/ai/assistant'), {
      method: 'POST',
      headers: apiUtils.getAuthHeaders(),
      body: JSON.stringify(request)
    })
    return apiUtils.handleResponse(response)
  },

  // 获取AI建议
  getSuggestions: async (context?: { courseId?: string; chapterId?: string }): Promise<ApiResponse<string[]>> => {
    const params = new URLSearchParams()
    if (context?.courseId) params.append('courseId', context.courseId)
    if (context?.chapterId) params.append('chapterId', context.chapterId)

    const response = await fetch(apiUtils.buildUrl(`/ai/suggestions?${params}`), {
      headers: apiUtils.getAuthHeaders()
    })
    return apiUtils.handleResponse(response)
  },

  // 获取相关学习资源
  getRelatedContent: async (query: string, courseId?: string): Promise<ApiResponse<AIResponse['relatedContent']>> => {
    const params = new URLSearchParams()
    params.append('query', query)
    if (courseId) params.append('courseId', courseId)

    const response = await fetch(apiUtils.buildUrl(`/ai/related?${params}`), {
      headers: apiUtils.getAuthHeaders()
    })
    return apiUtils.handleResponse(response)
  },

  // 代码审查
  reviewCode: async (code: string, language: string, context?: string): Promise<ApiResponse<{
    review: string
    suggestions: string[]
    score: number
  }>> => {
    const response = await fetch(apiUtils.buildUrl('/ai/code-review'), {
      method: 'POST',
      headers: apiUtils.getAuthHeaders(),
      body: JSON.stringify({ code, language, context })
    })
    return apiUtils.handleResponse(response)
  },

  // 获取学习建议
  getLearningAdvice: async (userId: string): Promise<ApiResponse<{
    suggestions: string[]
    nextTopics: string[]
    recommendedCourses: string[]
  }>> => {
    const response = await fetch(apiUtils.buildUrl(`/ai/learning-advice/${userId}`), {
      headers: apiUtils.getAuthHeaders()
    })
    return apiUtils.handleResponse(response)
  }
}

// 代码执行API
export const codeExecutionAPI = {
  // 执行代码
  executeCode: async (code: string, language: string): Promise<ApiResponse<{
    output: string
    error?: string
    executionTime: number
    memoryUsage?: number
  }>> => {
    const response = await fetch(apiUtils.buildUrl('/code/execute'), {
      method: 'POST',
      headers: apiUtils.getAuthHeaders(),
      body: JSON.stringify({ code, language })
    })
    return apiUtils.handleResponse(response)
  },

  // 获取支持的编程语言
  getSupportedLanguages: async (): Promise<ApiResponse<string[]>> => {
    const response = await fetch(apiUtils.buildUrl('/code/languages'), {
      headers: apiUtils.getAuthHeaders()
    })
    return apiUtils.handleResponse(response)
  }
}