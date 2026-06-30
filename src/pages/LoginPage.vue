<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { User, Lock, Mail, Eye, EyeOff, ArrowRight, LogIn, Sparkles } from 'lucide-vue-next'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const isLogin = ref(true)
const showPassword = ref(false)

const redirect = computed(() => route.query.redirect as string || '/')

const validateEmail = (email: string) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

const validatePassword = (password: string) => {
  return password.length >= 6
}

const handleSubmit = async () => {
  if (!validateEmail(email.value)) {
    authStore.error = '请输入有效的邮箱地址'
    return
  }
  
  if (!validatePassword(password.value)) {
    authStore.error = '密码至少需要6位字符'
    return
  }
  
  if (!isLogin.value && password.value !== confirmPassword.value) {
    authStore.error = '两次输入的密码不一致'
    return
  }

  if (isLogin.value) {
    const success = await authStore.signIn(email.value, password.value)
    if (success) {
      router.push(redirect.value)
    }
  } else {
    const success = await authStore.signUp(email.value, password.value)
    if (success) {
      router.push(redirect.value)
    }
  }
}

const toggleMode = () => {
  isLogin.value = !isLogin.value
  password.value = ''
  confirmPassword.value = ''
  authStore.clearError()
}
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50 flex items-center justify-center px-4">
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <div class="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
          <User class="w-8 h-8 text-white" />
        </div>
        <h1 class="text-2xl font-bold text-gray-900">{{ isLogin ? '欢迎回来' : '创建账号' }}</h1>
        <p class="text-gray-500 mt-2">{{ isLogin ? '登录您的账号，继续求职之旅' : '注册新账号，开启求职之旅' }}</p>
      </div>

      <div class="bg-white rounded-2xl shadow-sm p-8">
        <form @submit.prevent="handleSubmit" class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <Mail class="w-4 h-4 text-purple-600" />
              邮箱地址
            </label>
            <div class="relative">
              <Mail class="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                v-model="email"
                type="email"
                placeholder="请输入邮箱地址"
                class="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all"
              />
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <Lock class="w-4 h-4 text-purple-600" />
              密码
            </label>
            <div class="relative">
              <Lock class="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="请输入密码"
                class="w-full pl-12 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all"
              />
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-purple-600 transition-colors"
              >
                <Eye v-if="showPassword" class="w-5 h-5" />
                <EyeOff v-else class="w-5 h-5" />
              </button>
            </div>
          </div>

          <div v-if="!isLogin">
            <label class="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <Lock class="w-4 h-4 text-purple-600" />
              确认密码
            </label>
            <div class="relative">
              <Lock class="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                v-model="confirmPassword"
                :type="showPassword ? 'text' : 'password'"
                placeholder="请再次输入密码"
                class="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all"
              />
            </div>
          </div>

          <div v-if="authStore.error" class="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm flex items-center gap-2">
            <span class="text-lg">⚠</span>
            {{ authStore.error }}
          </div>

          <button
            type="submit"
            :disabled="authStore.loading"
            :class="[
              'w-full py-4 rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-2',
              authStore.loading
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-purple-600 to-purple-800 text-white hover:shadow-xl hover:shadow-purple-300'
            ]"
          >
            <template v-if="authStore.loading">
              <div class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              加载中...
            </template>
            <template v-else>
              <LogIn class="w-5 h-5" />
              {{ isLogin ? '登录' : '注册' }}
              <ArrowRight class="w-5 h-5" />
            </template>
          </button>
        </form>

        <div class="mt-6 text-center">
          <button
            @click="toggleMode"
            class="text-purple-600 font-medium hover:text-purple-700 transition-colors flex items-center justify-center gap-2 mx-auto"
          >
            {{ isLogin ? '还没有账号？立即注册' : '已有账号？立即登录' }}
          </button>
        </div>
      </div>

      <div class="mt-6 text-center">
        <div class="flex items-center justify-center gap-2 text-sm text-gray-500">
          <Sparkles class="w-4 h-4 text-purple-500" />
          <span>TRAE AI 创造力大赛参赛作品</span>
        </div>
      </div>
    </div>
  </div>
</template>