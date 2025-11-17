import React from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Clock, Award, TrendingUp, User, Calendar, Target, Star } from 'lucide-react'
import { useAuthStore } from '../store/useAuthStore'
import { useCourseStore } from '../store/useCourseStore'

const Dashboard: React.FC = () => {
  const { user } = useAuthStore()
  const { getEnrolledCourses } = useCourseStore()
  
  const enrolledCourses = getEnrolledCourses()

  const stats = [
    { label: '学习时长', value: '24小时', icon: Clock, change: '+2小时' },
    { label: '完成课程', value: '5门', icon: Award, change: '+1门' },
    { label: '学习天数', value: '15天', icon: Calendar, change: '+3天' },
    { label: '当前等级', value: `Lv.${user?.level || 1}`, icon: TrendingUp, change: '65%' }
  ]

  const recentActivity = [
    { type: 'course_completed', title: '完成了《大语言模型基础》第3章', time: '2小时前' },
    { type: 'achievement', title: '获得"学习达人"徽章', time: '1天前' },
    { type: 'course_started', title: '开始学习《深度学习入门》', time: '2天前' }
  ]

  const upcomingLessons = [
    { title: 'Transformer架构详解', course: '大语言模型基础', time: '今天 14:00' },
    { title: '神经网络基础', course: '深度学习入门', time: '明天 10:00' },
    { title: '模型调优技巧', course: '高级AI技术', time: '后天 16:00' }
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                欢迎回来，{user?.username}！
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                继续你的AI学习之旅，今天也要加油哦！
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                to="/courses"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                开始学习
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {stat.label}
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                      {stat.value}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
                <div className="mt-4 flex items-center">
                  <span className="text-green-600 dark:text-green-400 text-sm font-medium">
                    {stat.change}
                  </span>
                  <span className="text-gray-500 dark:text-gray-400 text-sm ml-2">
                    较上周
                  </span>
                </div>
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Current Courses */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  我的课程
                </h2>
              </div>
              <div className="p-6">
                {enrolledCourses.length === 0 ? (
                  <div className="text-center py-8">
                    <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                      还没有开始学习
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      选择一门课程，开始你的AI学习之旅
                    </p>
                    <Link
                      to="/courses"
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      浏览课程
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {enrolledCourses.map((course) => (
                      <div key={course.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                            <BookOpen className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-900 dark:text-white">
                              {course.title}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              进度: 60% • {course.duration}小时
                            </p>
                          </div>
                        </div>
                        <Link
                          to={`/courses/${course.id}`}
                          className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors"
                        >
                          继续学习
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm mt-8">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  最近活动
                </h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2" />
                      <div className="flex-1">
                        <p className="text-sm text-gray-900 dark:text-white">
                          {activity.title}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {activity.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Upcoming Lessons */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  即将开始
                </h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {upcomingLessons.map((lesson, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center flex-shrink-0">
                        <Clock className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                          {lesson.title}
                        </h4>
                        <p className="text-xs text-gray-600 dark:text-gray-400">
                          {lesson.course}
                        </p>
                        <p className="text-xs text-blue-600 dark:text-blue-400">
                          {lesson.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Learning Goals */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  学习目标
                </h3>
              </div>
              <div className="p-6">
                <div className="space-y-3">
                  {user?.learningGoals?.map((goal, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-4 h-4 bg-blue-600 rounded-full flex-shrink-0" />
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        {goal}
                      </span>
                    </div>
                  )) || (
                    <div className="text-center py-4">
                      <Target className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        还没有设置学习目标
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  成就徽章
                </h3>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-3 gap-4">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="text-center">
                      <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Star className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        成就{i}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard