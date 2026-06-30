<script setup lang="ts">
import { ref, computed } from "vue"
import { useRouter, useRoute } from "vue-router"
import { useAuthStore } from "@/stores/auth"
import { Menu, X, Briefcase, User, LogOut, Settings } from "lucide-vue-next"

const router = useRouter()
const route = useRoute()
const isMenuOpen = ref(false)
const authStore = useAuthStore()

const navItems = [
  { label: "首页", path: "/" },
  { label: "模拟面试", path: "/interview" },
  { label: "简历优化", path: "/resume" },
  { label: "弱点诊断", path: "/diagnosis" },
  { label: "谈薪指导", path: "/salary" },
  { label: "面经社区", path: "/community" },
]

const isActive = (path: string) => {
  return route.path === path
}

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const goTo = (path: string) => {
  router.push(path)
  isMenuOpen.value = false
}

const handleLogin = () => {
  router.push("/login")
  isMenuOpen.value = false
}

const handleSignOut = async () => {
  await authStore.signOut()
  router.push("/")
  isMenuOpen.value = false
}

const displayEmail = computed(() => {
  if (!authStore.user?.email) return ""
  const email = authStore.user.email
  const parts = email.split("@")
  if (parts[0].length > 8) {
    return parts[0].slice(0, 4) + "..." + parts[0].slice(-2) + "@" + parts[1]
  }
  return email
})
</script>

<template>
  <header class="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
    <div class="max-w-6xl mx-auto px-4 py-4">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-3 cursor-pointer" @click="goTo('/')">
          <div class="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl flex items-center justify-center">
            <Briefcase class="w-5 h-5 text-white" />
          </div>
          <span class="text-xl font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">职来职往</span>
        </div>

        <nav class="hidden md:flex items-center gap-1">
          <button
            v-for="item in navItems"
            :key="item.path"
            @click="goTo(item.path)"
            :class="[
              'px-4 py-2 rounded-full font-medium transition-all',
              isActive(item.path)
                ? 'bg-purple-100 text-purple-700'
                : 'text-gray-600 hover:text-purple-600 hover:bg-gray-100'
            ]"
          >
            {{ item.label }}
          </button>
        </nav>

        <div class="hidden md:flex items-center gap-3">
          <template v-if="authStore.isLoggedIn">
            <div class="flex items-center gap-3 bg-gray-100 rounded-full px-4 py-2">
              <div class="w-8 h-8 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full flex items-center justify-center text-white text-sm font-bold">
                {{ displayEmail.charAt(0).toUpperCase() }}
              </div>
              <span class="text-sm text-gray-700 font-medium">{{ displayEmail }}</span>
            </div>
            <button
              @click="handleSignOut"
              class="text-gray-600 hover:text-red-600 font-medium transition-colors flex items-center gap-1"
            >
              <LogOut class="w-4 h-4" />
              退出
            </button>
          </template>
          <template v-else>
            <button @click="handleLogin" class="text-gray-600 hover:text-purple-600 font-medium transition-colors">登录</button>
            <button @click="handleLogin" class="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-6 py-2 rounded-full font-medium hover:shadow-lg hover:shadow-purple-200 transition-all">
              免费注册
            </button>
          </template>
        </div>

        <button class="md:hidden p-2 text-gray-600" @click="toggleMenu">
          <Menu v-if="!isMenuOpen" class="w-6 h-6" />
          <X v-else class="w-6 h-6" />
        </button>
      </div>

      <div v-if="isMenuOpen" class="md:hidden mt-4 pb-2 border-t border-gray-100 pt-4">
        <div class="flex flex-col gap-2">
          <button
            v-for="item in navItems"
            :key="item.path"
            @click="goTo(item.path)"
            :class="[
              'px-4 py-3 rounded-xl font-medium text-left transition-all',
              isActive(item.path)
                ? 'bg-purple-100 text-purple-700'
                : 'text-gray-600 hover:text-purple-600 hover:bg-gray-100'
            ]"
          >
            {{ item.label }}
          </button>
          <div class="flex flex-col gap-2 mt-4 pt-4 border-t border-gray-100">
            <template v-if="authStore.isLoggedIn">
              <div class="flex items-center gap-3 bg-gray-100 rounded-xl px-4 py-3">
                <div class="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full flex items-center justify-center text-white font-bold">
                  {{ displayEmail.charAt(0).toUpperCase() }}
                </div>
                <div>
                  <div class="text-sm text-gray-700 font-medium">{{ displayEmail }}</div>
                  <div class="text-xs text-gray-500">已登录</div>
                </div>
              </div>
              <button
                @click="handleSignOut"
                class="px-4 py-3 rounded-xl font-medium text-red-600 hover:bg-red-50 text-left flex items-center gap-2"
              >
                <LogOut class="w-4 h-4" />
                退出登录
              </button>
            </template>
            <template v-else>
              <button @click="handleLogin" class="px-4 py-3 rounded-xl font-medium text-gray-600 hover:text-purple-600 hover:bg-gray-100 text-left">登录</button>
              <button @click="handleLogin" class="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-4 py-3 rounded-xl font-medium">免费注册</button>
            </template>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>