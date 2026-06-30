import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { auth } from '@/api/client'
import type { User, Session } from '@/types'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const session = ref<Session | null>(null)
  const loading = ref(true)
  const error = ref<string | null>(null)

  const isLoggedIn = computed(() => !!user.value && !!session.value)

  const initAuth = async () => {
    loading.value = true
    error.value = null
    
    try {
      const currentSession = await auth.getSession()
      if (currentSession) {
        session.value = currentSession as Session
        const currentUser = await auth.getCurrentUser()
        user.value = currentUser as User
      }
    } catch (e) {
      error.value = 'Failed to initialize auth'
    } finally {
      loading.value = false
    }
  }

  const signIn = async (email: string, password: string) => {
    loading.value = true
    error.value = null

    const { data, error: signInError } = await auth.signIn(email, password)

    if (signInError) {
      error.value = signInError.message
      loading.value = false
      return false
    }

    if (data?.user) {
      user.value = data.user as User
      session.value = data.session as Session
    }

    loading.value = false
    return true
  }

  const signUp = async (email: string, password: string) => {
    loading.value = true
    error.value = null

    const { data, error: signUpError } = await auth.signUp(email, password)

    if (signUpError) {
      error.value = signUpError.message
      loading.value = false
      return false
    }

    if (data?.user) {
      user.value = data.user as User
      session.value = data.session as Session
    }

    loading.value = false
    return true
  }

  const signOut = async () => {
    const { error: signOutError } = await auth.signOut()

    if (signOutError) {
      error.value = signOutError.message
      return false
    }

    user.value = null
    session.value = null
    return true
  }

  const setUser = (newUser: User | null) => {
    user.value = newUser
  }

  const setSession = (newSession: Session | null) => {
    session.value = newSession
  }

  const clearError = () => {
    error.value = null
  }

  return {
    user,
    session,
    loading,
    error,
    isLoggedIn,
    initAuth,
    signIn,
    signUp,
    signOut,
    setUser,
    setSession,
    clearError
  }
})