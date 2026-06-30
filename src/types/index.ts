import type { User as SupabaseUser, Session as SupabaseSession } from '@supabase/supabase-js'

export interface User extends SupabaseUser {
  name?: string | null
  avatar_url?: string | null
}

export interface Session extends SupabaseSession {}

export interface AuthState {
  user: User | null
  session: Session | null
  isLoggedIn: boolean
  loading: boolean
}

export interface QuestionRecord {
  question: string
  answer: string | null
  feedback: string | null
  type: string
}

export interface InterviewRecord {
  id: string
  user_id: string
  industry: string
  position: string
  duration: number
  score: number | null
  questions: QuestionRecord[]
  created_at: string
}

export interface ResumeSuggestion {
  type: string
  content: string
  improvement: string
}

export interface ResumeAnalysis {
  id: string
  user_id: string
  content: string
  score: number
  strengths: string[]
  suggestions: ResumeSuggestion[]
  created_at: string
}

export interface SalaryQuery {
  id: string
  user_id: string
  city: string
  position: string
  experience: number
  min_salary: number
  max_salary: number
  avg_salary: number
  created_at: string
}

export interface CommunityPost {
  id: string
  user_id: string
  title: string
  content: string
  company: string
  position: string
  tags: string[]
  likes: number
  created_at: string
}