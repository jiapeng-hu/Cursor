import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Play, Pause, SkipBack, SkipForward, MessageCircle, Code, Book, Settings, Send, Bot, User } from 'lucide-react'
import { useCourseStore } from '../store/useCourseStore'
import { useAIAssistantStore } from '../store/useAIAssistantStore'

const Learning: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>()
  const { currentCourse, setCurrentCourse, currentChapter, setCurrentChapter } = useCourseStore()
  const { messages, addMessage, isTyping, setTyping } = useAIAssistantStore()
  
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(3600) // 1小时示例
  const [showAIChat, setShowAIChat] = useState(true)
  const [chatInput, setChatInput] = useState('')
  const [showCodeEditor, setShowCodeEditor] = useState(false)
  const [codeContent, setCodeContent] = useState('# 在这里编写你的代码\nprint("Hello, AI World!")')

  // 模拟课程数据
  const mockCourse = {
    id: courseId,
    title: '大语言模型基础入门',
    description: '从零开始学习大语言模型的基本概念、原理和应用场景',
    chapters: [
      {
        id: '1',
        title: '什么是大语言模型',
        content: '大语言模型（Large Language Model，LLM）是基于深度学习技术的人工智能模型，能够理解和生成人类语言。这些模型通过在海量文本数据上进行训练，学习语言的语法、语义和上下文关系。',
        videoUrl: '/videos/chapter1.mp4',
        duration: 45,
        order: 1,
        completed: false
      },
      {
        id: '2',
        title: 'Transformer架构详解',
        content: 'Transformer架构是现代大语言模型的基础。它引入了自注意力机制（Self-Attention），使得模型能够并行处理序列数据，大大提高了训练效率和模型性能。',
        videoUrl: '/videos/chapter2.mp4',
        duration: 60,
        order: 2,
        completed: false
      },
      {
        id: '3',
        title: '预训练和微调',
        content: '大语言模型的训练通常分为两个阶段：预训练和微调。预训练让模型学习通用的语言表示，微调则针对特定任务进行优化。',
        videoUrl: '/videos/chapter3.mp4',
        duration: 55,
        order: 3,
        completed: false
      }
    ]
  }

  useEffect(() => {
    setCurrentCourse(mockCourse)
    setCurrentChapter(mockCourse.chapters[0])
  }, [courseId])

  const handleSendMessage = () => {
    if (chatInput.trim()) {
      addMessage({
        content: chatInput,
        role: 'user',
        relatedCourse: courseId,
        relatedChapter: currentChapter?.id
      })
      setChatInput('')
      
      // 模拟AI回复
      setTyping(true)
      setTimeout(() => {
        addMessage({
          content: '这是一个很好的问题！让我为你详细解答...',
          role: 'assistant',
          relatedCourse: courseId,
          relatedChapter: currentChapter?.id
        })
        setTyping(false)
      }, 1500)
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleChapterSelect = (chapter: any) => {
    setCurrentChapter(chapter)
    setCurrentTime(0)
    setIsPlaying(false)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      {/* Sidebar */}
      <div className="w-80 bg-white dark:bg-gray-800 shadow-lg overflow-y-auto">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            {currentCourse?.title}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            {currentCourse?.description}
          </p>
        </div>
        
        {/* Chapter List */}
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            课程章节
          </h3>
          <div className="space-y-3">
            {currentCourse?.chapters.map((chapter, index) => (
              <div
                key={chapter.id}
                onClick={() => handleChapterSelect(chapter)}
                className={`p-4 rounded-lg cursor-pointer transition-colors ${
                  currentChapter?.id === chapter.id
                    ? 'bg-blue-100 dark:bg-blue-900 border-l-4 border-blue-500'
                    : 'bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 dark:text-white text-sm">
                      {index + 1}. {chapter.title}
                    </h4>
                    <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                      {chapter.duration} 分钟
                    </p>
                  </div>
                  {chapter.completed && (
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Video Player */}
        <div className="bg-black aspect-video flex items-center justify-center relative">
          <div className="text-white text-center">
            <div className="w-24 h-24 bg-gray-700 rounded-full flex items-center justify-center mb-4 mx-auto">
              <Play className="h-12 w-12" />
            </div>
            <p className="text-lg">视频播放器</p>
            <p className="text-sm text-gray-400">{currentChapter?.title}</p>
          </div>
          
          {/* Video Controls */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="text-white hover:text-blue-400 transition-colors"
              >
                {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
              </button>
              
              <div className="flex-1">
                <div className="bg-gray-600 h-1 rounded-full">
                  <div 
                    className="bg-blue-500 h-1 rounded-full transition-all"
                    style={{ width: `${(currentTime / duration) * 100}%` }}
                  />
                </div>
              </div>
              
              <span className="text-white text-sm">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
              
              <button className="text-white hover:text-blue-400 transition-colors">
                <Settings className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Content Tabs */}
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="flex space-x-8 px-6">
            <button className="flex items-center px-4 py-4 border-b-2 border-blue-500 text-blue-600 dark:text-blue-400">
              <Book className="h-5 w-5 mr-2" />
              课程内容
            </button>
            <button 
              onClick={() => setShowCodeEditor(!showCodeEditor)}
              className="flex items-center px-4 py-4 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            >
              <Code className="h-5 w-5 mr-2" />
              代码练习
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 flex">
          {/* Main Content */}
          <div className="flex-1 p-8 overflow-y-auto">
            {showCodeEditor ? (
              <div className="h-full">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Python 代码编辑器
                  </h3>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    运行代码
                  </button>
                </div>
                <div className="bg-gray-900 rounded-lg p-4 h-96">
                  <textarea
                    value={codeContent}
                    onChange={(e) => setCodeContent(e.target.value)}
                    className="w-full h-full bg-transparent text-green-400 font-mono text-sm resize-none focus:outline-none"
                    placeholder="在这里编写你的代码..."
                  />
                </div>
              </div>
            ) : (
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                  {currentChapter?.title}
                </h1>
                <div className="prose prose-lg dark:prose-invert max-w-none">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {currentChapter?.content}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* AI Assistant Chat */}
          {showAIChat && (
            <div className="w-96 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 flex flex-col">
              <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <div className="flex items-center">
                  <Bot className="h-6 w-6 text-blue-600 dark:text-blue-400 mr-2" />
                  <h3 className="font-semibold text-gray-900 dark:text-white">AI助教</h3>
                </div>
                <button
                  onClick={() => setShowAIChat(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  ×
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      message.role === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white'
                    }`}>
                      <p className="text-sm">{message.content}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {new Date(message.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-gray-200 dark:bg-gray-700 px-4 py-2 rounded-lg">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="向AI助教提问..."
                    className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white text-sm"
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                  <button
                    onClick={handleSendMessage}
                    className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* AI Chat Toggle */}
      {!showAIChat && (
        <button
          onClick={() => setShowAIChat(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
        >
          <MessageCircle className="h-6 w-6" />
        </button>
      )}
    </div>
  )
}

export default Learning