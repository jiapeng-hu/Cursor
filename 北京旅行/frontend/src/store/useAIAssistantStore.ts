import { create } from 'zustand'

interface Message {
  id: string
  content: string
  role: 'user' | 'assistant' | 'system'
  timestamp: Date
  relatedCourse?: string
  relatedChapter?: string
}

interface AIAssistantState {
  messages: Message[]
  isTyping: boolean
  currentSession: string
  suggestions: string[]
  
  addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void
  setTyping: (typing: boolean) => void
  clearMessages: () => void
  setSuggestions: (suggestions: string[]) => void
  getRecentMessages: (count: number) => Message[]
}

export const useAIAssistantStore = create<AIAssistantState>((set, get) => ({
  messages: [],
  isTyping: false,
  currentSession: '',
  suggestions: [
    '什么是大语言模型？',
    '如何开始学习AI？',
    '推荐一些入门课程',
    '解释一下Transformer架构',
    '如何调优大模型？'
  ],
  
  addMessage: (message) => {
    const newMessage: Message = {
      ...message,
      id: Date.now().toString(),
      timestamp: new Date()
    }
    set((state) => ({
      messages: [...state.messages, newMessage]
    }))
  },
  
  setTyping: (typing) => set({ isTyping: typing }),
  clearMessages: () => set({ messages: [] }),
  setSuggestions: (suggestions) => set({ suggestions }),
  
  getRecentMessages: (count) => {
    const { messages } = get()
    return messages.slice(-count)
  }
}))