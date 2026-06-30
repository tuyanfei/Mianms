import { createRouter, createWebHistory } from 'vue-router'
import type { NavigationGuardNext, RouteLocationNormalized } from 'vue-router'
import HomePage from '@/pages/HomePage.vue'
import InterviewPage from '@/pages/InterviewPage.vue'
import ResumePage from '@/pages/ResumePage.vue'
import DiagnosisPage from '@/pages/DiagnosisPage.vue'
import SalaryPage from '@/pages/SalaryPage.vue'
import CommunityPage from '@/pages/CommunityPage.vue'
import LoginPage from '@/pages/LoginPage.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
  },
  {
    path: '/login',
    name: 'login',
    component: LoginPage,
  },
  {
    path: '/interview',
    name: 'interview',
    component: InterviewPage,
    meta: { requiresAuth: true },
  },
  {
    path: '/resume',
    name: 'resume',
    component: ResumePage,
    meta: { requiresAuth: true },
  },
  {
    path: '/diagnosis',
    name: 'diagnosis',
    component: DiagnosisPage,
    meta: { requiresAuth: true },
  },
  {
    path: '/salary',
    name: 'salary',
    component: SalaryPage,
    meta: { requiresAuth: true },
  },
  {
    path: '/community',
    name: 'community',
    component: CommunityPage,
    meta: { requiresAuth: true },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach(async (to: RouteLocationNormalized, from: RouteLocationNormalized, next: NavigationGuardNext) => {
  const authStore = await import('@/stores/auth').then(m => m.useAuthStore())
  
  if (to.meta.requiresAuth && !authStore.isLoggedIn && !authStore.loading) {
    next({ name: 'login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
})

export default router