import { create } from 'zustand'

interface Course {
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
  chapters: Chapter[]
}

interface Chapter {
  id: string
  title: string
  content: string
  videoUrl?: string
  duration: number
  order: number
  completed: boolean
}

interface CourseState {
  courses: Course[]
  currentCourse: Course | null
  currentChapter: Chapter | null
  enrolledCourses: string[]
  completedChapters: string[]
  setCourses: (courses: Course[]) => void
  setCurrentCourse: (course: Course) => void
  setCurrentChapter: (chapter: Chapter) => void
  enrollCourse: (courseId: string) => void
  completeChapter: (chapterId: string) => void
  getRecommendedCourses: () => Course[]
  getEnrolledCourses: () => Course[]
}

export const useCourseStore = create<CourseState>((set, get) => ({
  courses: [],
  currentCourse: null,
  currentChapter: null,
  enrolledCourses: [],
  completedChapters: [],
  
  setCourses: (courses) => set({ courses }),
  setCurrentCourse: (course) => set({ currentCourse: course }),
  setCurrentChapter: (chapter) => set({ currentChapter: chapter }),
  
  enrollCourse: (courseId) => set((state) => ({
    enrolledCourses: [...state.enrolledCourses, courseId]
  })),
  
  completeChapter: (chapterId) => set((state) => ({
    completedChapters: [...state.completedChapters, chapterId]
  })),
  
  getRecommendedCourses: () => {
    const { courses, enrolledCourses } = get()
    return courses.filter(course => !enrolledCourses.includes(course.id)).slice(0, 6)
  },
  
  getEnrolledCourses: () => {
    const { courses, enrolledCourses } = get()
    return courses.filter(course => enrolledCourses.includes(course.id))
  }
}))