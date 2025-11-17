import React, { useState } from 'react'
import { MessageCircle, ThumbsUp, Eye, Clock, User, Search, Filter, TrendingUp } from 'lucide-react'

const Community: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('latest')

  const categories = [
    { id: 'all', name: '全部', count: 156 },
    { id: 'discussion', name: '讨论', count: 45 },
    { id: 'question', name: '问答', count: 67 },
    { id: 'share', name: '分享', count: 23 },
    { id: 'news', name: '资讯', count: 21 }
  ]

  const discussions = [
    {
      id: 1,
      title: '如何理解Transformer架构中的注意力机制？',
      content: '我在学习Transformer架构时，对注意力机制的实现原理有些困惑，特别是多头注意力的计算过程...',
      author: '学习者小王',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user1',
      category: 'question',
      likes: 23,
      replies: 8,
      views: 156,
      time: '2小时前',
      tags: ['Transformer', '注意力机制', '深度学习'],
      isLiked: false,
      isPinned: true
    },
    {
      id: 2,
      title: '分享我的大模型学习路线图',
      content: '经过3个月的学习，我总结了一份完整的大模型学习路线图，希望对大家有帮助...',
      author: 'AI爱好者',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user2',
      category: 'share',
      likes: 45,
      replies: 12,
      views: 289,
      time: '4小时前',
      tags: ['学习路线', '经验分享', '大模型'],
      isLiked: true,
      isPinned: false
    },
    {
      id: 3,
      title: '最新论文：GPT-4在数学推理方面的突破性进展',
      content: 'OpenAI最新发布的论文展示了GPT-4在数学推理方面的重大进展，准确率提升了30%...',
      author: '科研工作者',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user3',
      category: 'news',
      likes: 67,
      replies: 15,
      views: 432,
      time: '6小时前',
      tags: ['GPT-4', '数学推理', '最新论文'],
      isLiked: false,
      isPinned: false
    },
    {
      id: 4,
      title: '讨论：AI伦理问题应该如何在教学中体现？',
      content: '随着AI技术的快速发展，伦理问题变得越来越重要。我们在学习AI技术的同时...',
      author: '思考者',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user4',
      category: 'discussion',
      likes: 34,
      replies: 20,
      views: 198,
      time: '8小时前',
      tags: ['AI伦理', '教学讨论', '技术思考'],
      isLiked: false,
      isPinned: false
    }
  ]

  const trendingTopics = [
    { topic: '#大模型微调', count: 89 },
    { topic: '#Transformer', count: 67 },
    { topic: '#GPT应用', count: 54 },
    { topic: '#AI伦理', count: 43 },
    { topic: '#学习心得', count: 38 }
  ]

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'discussion': return 'bg-blue-100 text-blue-800'
      case 'question': return 'bg-green-100 text-green-800'
      case 'share': return 'bg-purple-100 text-purple-800'
      case 'news': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getCategoryName = (category: string) => {
    switch (category) {
      case 'discussion': return '讨论'
      case 'question': return '问答'
      case 'share': return '分享'
      case 'news': return '资讯'
      default: return '其他'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              学习社区
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              与同学们交流学习心得，分享经验，共同进步
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Create Post */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 mb-6">
              <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                发布新话题
              </button>
            </div>

            {/* Categories */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                分类
              </h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <span className="text-sm">{category.name}</span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {category.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Trending Topics */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
              <div className="flex items-center mb-4">
                <TrendingUp className="h-5 w-5 text-red-500 mr-2" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  热门话题
                </h3>
              </div>
              <div className="space-y-3">
                {trendingTopics.map((topic, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">
                      {topic.topic}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {topic.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Search and Filters */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 mb-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="搜索话题..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  />
                </div>
                <div className="flex gap-2">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  >
                    <option value="latest">最新发布</option>
                    <option value="hot">最热门</option>
                    <option value="unanswered">待回答</option>
                  </select>
                  <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                    <Filter className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Discussions List */}
            <div className="space-y-4">
              {discussions.map((discussion) => (
                <div key={discussion.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <img
                        src={discussion.avatar}
                        alt={discussion.author}
                        className="w-10 h-10 rounded-full"
                      />
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white">
                          {discussion.author}
                        </h4>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {discussion.time}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {discussion.isPinned && (
                        <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                          置顶
                        </span>
                      )}
                      <span className={`px-2 py-1 text-xs rounded-full ${getCategoryColor(discussion.category)}`}>
                        {getCategoryName(discussion.category)}
                      </span>
                    </div>
                  </div>

                  {/* Title and Content */}
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">
                      {discussion.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2">
                      {discussion.content}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {discussion.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center space-x-4">
                      <button className={`flex items-center space-x-1 hover:text-blue-600 dark:hover:text-blue-400 ${
                        discussion.isLiked ? 'text-blue-600 dark:text-blue-400' : ''
                      }`}>
                        <ThumbsUp className="h-4 w-4" />
                        <span>{discussion.likes}</span>
                      </button>
                      <button className="flex items-center space-x-1 hover:text-blue-600 dark:hover:text-blue-400">
                        <MessageCircle className="h-4 w-4" />
                        <span>{discussion.replies}</span>
                      </button>
                      <div className="flex items-center space-x-1">
                        <Eye className="h-4 w-4" />
                        <span>{discussion.views}</span>
                      </div>
                    </div>
                    <button className="text-blue-600 dark:text-blue-400 hover:underline">
                      查看详情
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center py-8">
              <button className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                加载更多话题
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Community