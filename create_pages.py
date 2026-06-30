# Create HomePage.vue
home_content = '''<script setup lang="ts">
import { ref } from "vue"
import { useRouter } from "vue-router"

const router = useRouter()

const features = ref([
  { icon: "🎯", title: "模拟面试", desc: "AI面试官实时对话", route: "/interview" },
  { icon: "📄", title: "简历优化", desc: "智能分析优化建议", route: "/resume" },
  { icon: "🎯", title: "弱点诊断", desc: "精准测评特训计划", route: "/diagnosis" },
  { icon: "💰", title: "谈薪指导", desc: "薪资查询谈判技巧", route: "/salary" },
  { icon: "🤝", title: "面经社区", desc: "匿名评审经验共享", route: "/community" },
])

const stats = ref([
  { value: "50万+", label: "用户信赖" },
  { value: "98%", label: "通过率提升" },
  { value: "24/7", label: "AI陪练" },
])

const goToFeature = (route: string) => {
  router.push(route)
}
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50">
    <header class="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
      <div class="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl flex items-center justify-center">
            <span class="text-white text-xl font-bold">职</span>
          </div>
          <span class="text-xl font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">职来职往</span>
        </div>
        <nav class="hidden md:flex items-center gap-6">
          <a href="#" class="text-gray-600 hover:text-purple-600 transition-colors font-medium">首页</a>
          <a href="#features" class="text-gray-600 hover:text-purple-600 transition-colors font-medium">功能介绍</a>
          <button class="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-6 py-2 rounded-full font-medium hover:shadow-lg hover:shadow-purple-200 transition-all">
            立即开始
          </button>
        </nav>
      </div>
    </header>

    <section class="relative pt-20 pb-16 px-4">
      <div class="max-w-6xl mx-auto">
        <div class="text-center">
          <div class="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <span>🚀 AI驱动  全流程求职陪练</span>
          </div>
          <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            让每个求职者
            <span class="bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">自信上场</span>
          </h1>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
            通过AI模拟面试、简历优化、弱点诊断等功能，帮您提升面试能力
          </p>
          <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button @click="goToFeature('/interview')" class="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-purple-800 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl hover:shadow-purple-300 transition-all hover:-translate-y-0.5">
              开始模拟面试
            </button>
            <button class="w-full sm:w-auto bg-white text-gray-700 px-8 py-4 rounded-full font-semibold text-lg border-2 border-gray-200 hover:border-purple-300 transition-all">
              了解更多
            </button>
          </div>

          <div class="grid grid-cols-3 gap-8 max-w-lg mx-auto">
            <div v-for="stat in stats" :key="stat.label" class="text-center">
              <div class="text-3xl font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">{{ stat.value }}</div>
              <div class="text-sm text-gray-500 mt-1">{{ stat.label }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="features" class="py-16 px-4">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 mb-4">核心功能</h2>
          <p class="text-gray-600">全方位提升您的面试能力</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="feature in features" :key="feature.title" @click="goToFeature(feature.route)" class="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:shadow-purple-100 transition-all cursor-pointer group hover:-translate-y-1 border border-gray-100">
            <div class="w-14 h-14 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
              {{ feature.icon }}
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ feature.title }}</h3>
            <p class="text-gray-600">{{ feature.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="py-16 px-4">
      <div class="max-w-4xl mx-auto bg-gradient-to-br from-purple-600 to-purple-800 rounded-3xl p-8 md:p-12 text-center text-white">
        <h2 class="text-3xl font-bold mb-4">准备好开启求职之旅了吗？</h2>
        <p class="mb-8 opacity-90">加入50万+用户，让AI帮您提升面试能力</p>
        <button @click="goToFeature('/interview')" class="bg-white text-purple-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors">
          免费开始
        </button>
      </div>
    </section>

    <footer class="bg-gray-900 text-gray-400 py-12 px-4">
      <div class="max-w-6xl mx-auto text-center">
        <div class="flex items-center justify-center gap-3 mb-4">
          <div class="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl flex items-center justify-center">
            <span class="text-white text-xl font-bold">职</span>
          </div>
          <span class="text-xl font-bold text-white">职来职往</span>
        </div>
        <p class="text-sm">AI驱动的全流程求职陪练平台</p>
        <div class="mt-6 text-xs text-gray-500">© 2024 职来职往. All rights reserved.</div>
      </div>
    </footer>
  </div>
</template>
'''

with open('d:/Desktop/创意大赛/project/src/pages/HomePage.vue', 'w', encoding='utf-8') as f:
    f.write(home_content)
print('HomePage created')

# Create other pages
pages = ['InterviewPage', 'ResumePage', 'DiagnosisPage', 'SalaryPage', 'CommunityPage']
for page in pages:
    content = f'''<script setup lang="ts">
import { ref } from "vue"

const pageTitle = "{page.replace('Page', '')}"
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-6xl mx-auto px-4 py-8">
      <div class="bg-white rounded-2xl shadow-sm p-8">
        <div class="text-center">
          <div class="text-6xl mb-4">🚀</div>
          <h1 class="text-2xl font-bold text-gray-900 mb-2">{pageTitle}</h1>
          <p class="text-gray-600">该功能正在开发中，敬请期待！</p>
        </div>
      </div>
    </div>
  </div>
</template>
'''
    with open(f'd:/Desktop/创意大赛/project/src/pages/{page}.vue', 'w', encoding='utf-8') as f:
        f.write(content)
    print(f'{page} created')
