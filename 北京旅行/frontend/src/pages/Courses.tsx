import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Search, Filter, Star, Clock, User, BookOpen, ChevronRight, Grid, List } from 'lucide-react'
import { useCourseStore } from '../store/useCourseStore'

const Courses: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState<string>('rating')
  
  const { courses, setCourses } = useCourseStore()

  // 模拟课程数据
  const mockCourses = [
    {
      id: '1',
      title: '大语言模型基础入门',
      description: '从零开始学习大语言模型的基本概念、原理和应用场景，适合初学者入门。',
      difficulty: 'beginner',
      duration: 8,
      tags: ['LLM', '基础', 'NLP'],
      instructor: '张教授',
      rating: 4.8,
      enrolledCount: 1250,
      category: '基础理论',
      chapters: [
        { id: '1', title: '什么是大语言模型', content: '介绍大语言模型的定义和发展历程', duration: 45, order: 1, completed: false },
        { id: '2', title: 'Transformer架构详解', content: '深入理解Transformer架构的原理', duration: 60, order: 2, completed: false }
      ]
    },
    {
      id: '2',
      title: 'GPT模型实战开发',
      description: '学习如何使用GPT模型进行实际项目开发，包括API调用和微调技术。',
      difficulty: 'intermediate',
      duration: 12,
      tags: ['GPT', 'API', '实战'],
      instructor: '李工程师',
      rating: 4.6,
      enrolledCount: 890,
      category: '实战应用',
      chapters: [
        { id: '3', title: 'GPT API基础', content: '学习如何调用GPT API', duration: 50, order: 1, completed: false },
        { id: '4', title: '提示工程技巧', content: '掌握提示工程的最佳实践', duration: 70, order: 2, completed: false }
      ]
    },
    {
      id: '3',
      title: '深度学习与神经网络',
      description: '深入理解深度学习原理，为学习大模型打下坚实基础。',
      difficulty: 'intermediate',
      duration: 16,
      tags: ['深度学习', '神经网络', '基础'],
      instructor: '王博士',
      rating: 4.9,
      enrolledCount: 2100,
      category: '基础理论',
      chapters: [
        { id: '5', title: '神经网络基础', content: '理解神经网络的基本概念', duration: 90, order: 1, completed: false }
      ]
    },
    {
      id: '4',
      title: '大模型调优与部署',
      description: '学习如何对大模型进行微调优化，以及生产环境部署方案。',
      difficulty: 'advanced',
      duration: 20,
      tags: ['调优', '部署', '生产'],
      instructor: '陈架构师',
      rating: 4.7,
      enrolledCount: 560,
      category: '高级技术',
      chapters: [
        { id: '6', title: '模型微调技术', content: '掌握模型微调的方法和技巧', duration: 120, order: 1, completed: false }
      ]
    },
    {
      id: '5',
      title: 'AI伦理与安全',
      description: '探讨AI技术发展中的伦理问题和安全挑战，培养负责任的AI思维。',
      difficulty: 'beginner',
      duration: 6,
      tags: ['伦理', '安全', '思维'],
      instructor: '赵教授',
      rating: 4.5,
      enrolledCount: 1500,
      category: '思维拓展',
      chapters: [
        { id: '7', title: 'AI伦理基础', content: '了解AI伦理的基本原则', duration: 40, order: 1, completed: false }
      ]
    },
    {
      id: '6',
      title: '多模态AI模型',
      description: '学习处理文本、图像、音频等多种模态的AI模型技术。',
      difficulty: 'advanced',
      duration: 18,
      tags: ['多模态', '图像', '音频'],
      instructor: '刘研究员',
      rating: 4.8,
      enrolledCount: 420,
      category: '高级技术',
      chapters: [
        { id: '8', title: '多模态基础', content: '理解多模态AI的概念', duration: 80, order: 1, completed: false }
      ]
    }
  ]

  const categories = ['all', '基础理论', '实战应用', '高级技术', '思维拓展']
  const difficulties = [
    { value: 'all', label: '全部难度' },
    { value: 'beginner', label: '初级' },
    { value: 'intermediate', label: '中级' },
    { value: 'advanced', label: '高级' }
  ]

  useEffect(() => {
    setCourses(mockCourses)
  }, [])

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesDifficulty = selectedDifficulty === 'all' || course.difficulty === selectedDifficulty
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory
    
    return matchesSearch && matchesDifficulty && matchesCategory
  }).sort((a, b) => {
    switch (sortBy) {
      case 'rating':
        return b.rating - a.rating
      case 'duration':
        return a.duration - b.duration
      case 'enrolledCount':
        return b.enrolledCount - a.enrolledCount
      default:
        return 0
    }
  })

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800'
      case 'intermediate': return 'bg-yellow-100 text-yellow-800'
      case 'advanced': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return '初级'
      case 'intermediate': return '中级'
      case 'advanced': return '高级'
      default: return '未知'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              课程中心
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              探索我们精心设计的AI大模型课程，从基础概念到高级应用，
              帮助你系统掌握人工智能核心技术
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 mb-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="搜索课程..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              />
            </div>

            {/* Category Filter */}
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? '全部分类' : category}
                  </option>
                ))}
              </select>
            </div>

            {/* Difficulty Filter */}
            <div>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              >
                {difficulties.map(difficulty => (
                  <option key={difficulty.value} value={difficulty.value}>
                    {difficulty.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              >
                <option value="rating">按评分排序</option>
                <option value="duration">按时长排序</option>
                <option value="enrolledCount">按人气排序</option>
              </select>
            </div>
          </div>

          {/* View Mode and Results Count */}
          <div className="flex items-center justify-between">
            <div className="text-gray-600 dark:text-gray-400">
              找到 {filteredCourses.length} 门课程
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:bg-gray-100'}`}
              >
                <Grid className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:bg-gray-100'}`}
              >
                <List className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Course Grid/List */}
        {filteredCourses.length === 0 ? (
          <div className="text-center py-12">
            <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              没有找到相关课程
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              尝试调整搜索条件或筛选器
            </p>
          </div>
        ) : (
          <div className={viewMode === 'grid' ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
            {filteredCourses.map((course) => (
              viewMode === 'grid' ? (
                <CourseCard key={course.id} course={course} />
              ) : (
                <CourseListItem key={course.id} course={course} />
              )
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

interface CourseCardProps {
  course: any
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800'
      case 'intermediate': return 'bg-yellow-100 text-yellow-800'
      case 'advanced': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return '初级'
      case 'intermediate': return '中级'
      case 'advanced': return '高级'
      default: return '未知'
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
        <BookOpen className="h-16 w-16 text-white" />
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(course.difficulty)}`}>
            {getDifficultyText(course.difficulty)}
          </span>
          <div className="flex items-center text-yellow-500">
            <Star className="h-4 w-4 fill-current" />
            <span className="ml-1 text-sm text-gray-600 dark:text-gray-400">{course.rating}</span>
          </div>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          {course.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
          {course.description}
        </p>
        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-1" />
            {course.duration}小时
          </div>
          <div className="flex items-center">
            <User className="h-4 w-4 mr-1" />
            {course.enrolledCount}
          </div>
        </div>
        <div className="mb-4">
          <div className="flex flex-wrap gap-1">
            {course.tags.slice(0, 3).map((tag: string, index: number) => (
              <span key={index} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs rounded">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <Link
          to={`/courses/${course.id}`}
          className="w-full flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          查看详情
          <ChevronRight className="h-4 w-4 ml-2" />
        </Link>
      </div>
    </div>
  )
}

interface CourseListItemProps {
  course: any
}

const CourseListItem: React.FC<CourseListItemProps> = ({ course }) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800'
      case 'intermediate': return 'bg-yellow-100 text-yellow-800'
      case 'advanced': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return '初级'
      case 'intermediate': return '中级'
      case 'advanced': return '高级'
      default: return '未知'
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center space-x-6">
        <div className="flex-shrink-0">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
            <BookOpen className="h-8 w-8 text-white" />
          </div>
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(course.difficulty)}`}>
              {getDifficultyText(course.difficulty)}
            </span>
            <div className="flex items-center text-yellow-500">
              <Star className="h-4 w-4 fill-current" />
              <span className="ml-1 text-sm text-gray-600 dark:text-gray-400">{course.rating}</span>
            </div>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            {course.title}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {course.description}
          </p>
          <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400 mb-4">
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              {course.duration}小时
            </div>
            <div className="flex items-center">
              <User className="h-4 w-4 mr-1" />
              {course.enrolledCount}人学习
            </div>
            <div className="flex items-center">
              <span className="mr-2">讲师:</span>
              {course.instructor}
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            {course.tags.map((tag: string, index: number) => (
              <span key={index} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs rounded">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="flex-shrink-0">
          <Link
            to={`/courses/${course.id}`}
            className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            查看详情
            <ChevronRight className="h-5 w-5 ml-2" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Courses