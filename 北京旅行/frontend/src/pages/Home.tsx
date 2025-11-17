import React from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Users, Award, TrendingUp, Play, Star, Clock, User } from 'lucide-react'
import { useAuthStore } from '../store/useAuthStore'
import { useCourseStore } from '../store/useCourseStore'

const Home: React.FC = () => {
  const { user } = useAuthStore()
  const { getRecommendedCourses, getEnrolledCourses } = useCourseStore()
  
  const recommendedCourses = getRecommendedCourses()
  const enrolledCourses = getEnrolledCourses()

  const stats = [
    { label: '总课程数', value: '150+', icon: BookOpen },
    { label: '学习人数', value: '10K+', icon: Users },
    { label: '认证课程', value: '50+', icon: Award },
    { label: '完成率', value: '85%', icon: TrendingUp }
  ]

  const features = [
    {
      title: 'AI智能助教',
      description: '24小时在线答疑，个性化学习建议',
      icon: '🤖'
    },
    {
      title: '实战项目',
      description: '真实项目实践，提升实战能力',
      icon: '💻'
    },
    {
      title: '学习社区',
      description: '与同学交流，共同进步',
      icon: '👥'
    },
    {
      title: '个性化路径',
      description: '根据你的目标定制学习计划',
      icon: '🎯'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              掌握AI大模型
              <span className="text-blue-600 dark:text-blue-400">技术</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              从零开始学习人工智能大模型，通过系统化的课程、实践项目和AI助教指导，
              成为AI技术专家
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {!user ? (
                <>
                  <Link
                    to="/register"
                    className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    免费注册
                  </Link>
                  <Link
                    to="/courses"
                    className="px-8 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
                  >
                    浏览课程
                  </Link>
                </>
              ) : (
                <Link
                  to="/dashboard"
                  className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  开始学习
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-4">
                    <Icon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              为什么选择我们？
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              专业的AI大模型学习平台，为你提供最佳的学习体验
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-lg bg-white dark:bg-gray-800 shadow-lg">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recommended Courses */}
      {recommendedCourses.length > 0 && (
        <section className="py-16 bg-white dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                推荐课程
              </h2>
              <Link
                to="/courses"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                查看全部
              </Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendedCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Enrolled Courses */}
      {user && enrolledCourses.length > 0 && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
              我的课程
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {enrolledCourses.map((course) => (
                <CourseCard key={course.id} course={course} showProgress />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

interface CourseCardProps {
  course: any
  showProgress?: boolean
}

const CourseCard: React.FC<CourseCardProps> = ({ course, showProgress = false }) => {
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
        {showProgress && (
          <div className="mb-4">
            <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-1">
              <span>学习进度</span>
              <span>60%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '60%' }} />
            </div>
          </div>
        )}
        <Link
          to={`/courses/${course.id}`}
          className="w-full flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Play className="h-4 w-4 mr-2" />
          {showProgress ? '继续学习' : '开始学习'}
        </Link>
      </div>
    </div>
  )
}

export default Home