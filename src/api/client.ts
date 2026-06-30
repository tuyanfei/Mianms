import { createClient, SupabaseClient } from '@supabase/supabase-js'
import type { User, Session } from '@/types'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase: SupabaseClient = createClient(supabaseUrl, supabaseAnonKey)

export const auth = {
  signUp: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signUp({ email, password })
    return { data, error }
  },

  signIn: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    return { data, error }
  },

  signOut: async () => {
    const { error } = await supabase.auth.signOut()
    return { error }
  },

  getCurrentUser: async () => {
    const { data } = await supabase.auth.getUser()
    return data.user
  },

  getSession: async () => {
    const { data } = await supabase.auth.getSession()
    return data.session
  },

  onAuthStateChange: (callback: (event: string, session: Session | null) => void) => {
    return supabase.auth.onAuthStateChange((event, session) => {
      callback(event, session)
    })
  }
}

export const database = {
  getInterviewRecords: async (userId: string) => {
    const { data, error } = await supabase
      .from('interview_records')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    return { data, error }
  },

  createInterviewRecord: async (record: {
    user_id: string
    industry: string
    position: string
    duration: number
    questions: { question: string; answer: string | null; feedback: string | null; type: string }[]
  }) => {
    const { data, error } = await supabase
      .from('interview_records')
      .insert(record)
      .select()
    return { data, error }
  },

  updateInterviewRecord: async (id: string, updates: Partial<{
    score: number
    questions: { question: string; answer: string | null; feedback: string | null; type: string }[]
  }>) => {
    const { data, error } = await supabase
      .from('interview_records')
      .update(updates)
      .eq('id', id)
      .select()
    return { data, error }
  },

  getResumeAnalysis: async (userId: string) => {
    const { data, error } = await supabase
      .from('resume_analysis')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    return { data, error }
  },

  createResumeAnalysis: async (analysis: {
    user_id: string
    content: string
    score: number
    strengths: string[]
    suggestions: { type: string; content: string; improvement: string }[]
  }) => {
    const { data, error } = await supabase
      .from('resume_analysis')
      .insert(analysis)
      .select()
    return { data, error }
  },

  getSalaryQueries: async (userId: string) => {
    const { data, error } = await supabase
      .from('salary_queries')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    return { data, error }
  },

  createSalaryQuery: async (query: {
    user_id: string
    city: string
    position: string
    experience: number
    min_salary: number
    max_salary: number
    avg_salary: number
  }) => {
    const { data, error } = await supabase
      .from('salary_queries')
      .insert(query)
      .select()
    return { data, error }
  },

  getPosts: async () => {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(20)
    return { data, error }
  },

  createPost: async (post: {
    user_id: string
    title: string
    content: string
    company: string
    position: string
    tags: string[]
  }) => {
    const { data, error } = await supabase
      .from('posts')
      .insert(post)
      .select()
    return { data, error }
  },

  likePost: async (id: string) => {
    const { data, error } = await supabase
      .from('posts')
      .update({ likes: { increment: 1 } })
      .eq('id', id)
      .select()
    return { data, error }
  }
}