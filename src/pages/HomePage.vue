<script setup lang="ts">
import { ref, onMounted } from "vue"
import { useRouter } from "vue-router"
import { Star, Users, Trophy, Clock, ChevronRight, Quote, Briefcase, GraduationCap, Heart } from "lucide-vue-next"

const router = useRouter()

const features = ref([
  { icon: "🎯", title: "模拟面试", desc: "AI面试官实时对话，真实场景模拟", route: "/interview", color: "from-purple-500 to-purple-700" },
  { icon: "📄", title: "简历优化", desc: "智能分析优化建议，提升通过率", route: "/resume", color: "from-blue-500 to-blue-700" },
  { icon: "📊", title: "弱点诊断", desc: "精准测评特训计划，定向提升", route: "/diagnosis", color: "from-green-500 to-green-700" },
  { icon: "💰", title: "谈薪指导", desc: "薪资查询谈判技巧，争取高薪", route: "/salary", color: "from-yellow-500 to-yellow-700" },
  { icon: "🤝", title: "面经社区", desc: "匿名评审经验共享，互助成长", route: "/community", color: "from-pink-500 to-pink-700" },
])

const stats = ref([
  { value: 500000, display: "0", label: "用户信赖", suffix: "+" },
  { value: 98, display: "0", label: "通过率提升", suffix: "%" },
  { value: 24, display: "0", label: "AI陪练", suffix: "/7" },
])

const testimonials = ref([
  {
    name: "张同学",
    school: "北京大学",
    avatar: "Z",
    result: "入职字节跳动",
    content: "通过模拟面试功能，我成功克服了面试紧张的问题，最终拿到了心仪的offer！",
    rating: 5
  },
  {
    name: "李女士",
    school: "3年工作经验",
    avatar: "L",
    result: "薪资提升30%",
    content: "谈薪指导功能帮助我了解了市场行情，最终成功获得了更高的薪资待遇。",
    rating: 5
  },
  {
    name: "王先生",
    school: "清华大学",
    avatar: "W",
    result: "入职阿里巴巴",
    content: "简历优化功能太棒了！经过AI分析后，我的简历通过率明显提升。",
    rating: 5
  },
])

const successCases = ref([
  { company: "字节跳动", count: 1280, logo: "B" },
  { company: "阿里巴巴", count: 956, logo: "A" },
  { company: "腾讯", count: 823, logo: "T" },
  { company: "美团", count: 567, logo: "M" },
  { company: "京东", count: 432, logo: "J" },
])

const animateNumber = (target: number, displayRef: { value: string }, duration: number = 2000) => {
  const start = 0
  const increment = target / (duration / 16)
  let current = start
  
  const timer = setInterval(() => {
    current += increment
    if (current >= target) {
      current = target
      clearInterval(timer)
    }
    displayRef.value = Math.floor(current).toLocaleString()
  }, 16)
}

onMounted(() => {
  stats.value.forEach((stat, index) => {
    setTimeout(() => {
      animateNumber(stat.value, { value: stat.display } as any, 2000)
    }, index * 200)
  })
})

const goToFeature = (route: string) => {
  router.push(route)
}

const formatStat = (stat: any) => {
  if (stat.value >= 10000) {
    return Math.floor(Number(stat.display) / 10000) + "万"
  }
  return stat.display + stat.suffix
}
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50">
    <!-- Hero Section -->
    <section class="relative pt-20 pb-16 px-4 overflow-hidden">
      <div class="absolute inset-0 overflow-hidden">
        <div class="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div class="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div class="absolute top-40 left-40 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>
      
      <div class="max-w-6xl mx-auto relative">
        <div class="text-center">
          <div class="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-6 animate-fade-in">
            <span>🚀 AI驱动  全流程求职陪练</span>
          </div>
          <h1 class="text-4xl md:text-6xl font-bold text-gray-900 mb-6 animate-slide-up">
            让每个求职者
            <span class="bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">自信上场</span>
          </h1>
          <p class="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 animate-fade-in animation-delay-500">
            通过AI模拟面试、简历优化、弱点诊断等功能，帮您全方位提升面试能力，斩获心仪offer
          </p>
          <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up animation-delay-700">
            <button @click="goToFeature('/interview')" class="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-purple-800 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl hover:shadow-purple-300 transition-all hover:-translate-y-1 flex items-center justify-center gap-2 group">
              <Briefcase class="w-5 h-5 group-hover:rotate-12 transition-transform" />
              开始模拟面试
              <ChevronRight class="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button class="w-full sm:w-auto bg-white text-gray-700 px-8 py-4 rounded-full font-semibold text-lg border-2 border-gray-200 hover:border-purple-300 hover:text-purple-600 transition-all flex items-center justify-center gap-2">
              <GraduationCap class="w-5 h-5" />
              了解更多
            </button>
          </div>

          <!-- Stats -->
          <div class="grid grid-cols-3 gap-8 max-w-lg mx-auto animate-fade-in animation-delay-1000">
            <div v-for="stat in stats" :key="stat.label" class="text-center group">
              <div class="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent group-hover:scale-110 transition-transform">
                {{ stat.value >= 10000 ? Math.floor(Number(stat.display) / 10000) : stat.display }}{{ stat.value >= 10000 ? '万' : stat.suffix }}
              </div>
              <div class="text-sm text-gray-500 mt-1">{{ stat.label }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Success Cases -->
    <section class="py-8 px-4 bg-white/50">
      <div class="max-w-6xl mx-auto">
        <div class="flex flex-wrap items-center justify-center gap-6">
          <div class="text-gray-500 text-sm font-medium">成功入职：</div>
          <div v-for="item in successCases" :key="item.company" class="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm hover:shadow-md transition-all group cursor-pointer">
            <div class="w-8 h-8 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-lg flex items-center justify-center text-purple-700 font-bold text-sm group-hover:scale-110 transition-transform">
              {{ item.logo }}
            </div>
            <span class="text-gray-700 font-medium">{{ item.company }}</span>
            <span class="text-purple-600 font-bold">{{ item.count }}+</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="py-20 px-4">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-16">
          <div class="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Trophy class="w-4 h-4" />
            核心功能
          </div>
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">全方位提升您的面试能力</h2>
          <p class="text-gray-600 max-w-xl mx-auto">从简历到面试，从谈薪到入职，我们提供全流程的专业指导</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="(feature, index) in features" 
            :key="feature.title" 
            @click="goToFeature(feature.route)" 
            class="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl hover:shadow-purple-100 transition-all cursor-pointer group hover:-translate-y-2 border border-gray-100 animate-slide-up"
            :style="{ animationDelay: `${index * 100}ms` }"
          >
            <div class="flex items-start gap-4">
              <div class="w-16 h-16 bg-gradient-to-br rounded-2xl flex items-center justify-center text-3xl mb-0 group-hover:scale-110 transition-transform shadow-lg" :class="feature.color">
                {{ feature.icon }}
              </div>
              <div class="flex-1">
                <h3 class="text-xl font-semibold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">{{ feature.title }}</h3>
                <p class="text-gray-600 text-sm leading-relaxed">{{ feature.desc }}</p>
              </div>
            </div>
            <div class="mt-4 flex items-center gap-2 text-purple-600 font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity">
              <span>立即体验</span>
              <ChevronRight class="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="py-20 px-4 bg-white">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-16">
          <div class="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Heart class="w-4 h-4" />
            用户好评
          </div>
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">他们的求职之路，因我们而改变</h2>
          <p class="text-gray-600">真实用户反馈，见证成长历程</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div 
            v-for="(testimonial, index) in testimonials" 
            :key="testimonial.name"
            class="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-6 relative animate-fade-in"
            :style="{ animationDelay: `${index * 150}ms` }"
          >
            <Quote class="absolute top-4 right-4 w-8 h-8 text-purple-200" />
            <div class="flex items-center gap-3 mb-4">
              <div class="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full flex items-center justify-center text-white font-bold text-lg">
                {{ testimonial.avatar }}
              </div>
              <div>
                <div class="font-semibold text-gray-900">{{ testimonial.name }}</div>
                <div class="text-sm text-gray-500">{{ testimonial.school }}</div>
              </div>
            </div>
            <div class="flex items-center gap-1 mb-3">
              <Star v-for="i in testimonial.rating" :key="i" class="w-4 h-4 text-yellow-500 fill-yellow-500" />
            </div>
            <p class="text-gray-700 text-sm leading-relaxed mb-4">{{ testimonial.content }}</p>
            <div class="inline-flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">
              <Trophy class="w-3 h-3" />
              {{ testimonial.result }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- How it works -->
    <section class="py-20 px-4 bg-gradient-to-br from-purple-50 to-indigo-50">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">三步开启求职之旅</h2>
          <p class="text-gray-600">简单高效，快速提升</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-center group">
            <div class="w-20 h-20 bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg">
              <span class="text-white text-3xl font-bold">1</span>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">选择目标岗位</h3>
            <p class="text-gray-600">根据您的求职方向，选择对应的岗位类型</p>
          </div>
          <div class="text-center group">
            <div class="w-20 h-20 bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg">
              <span class="text-white text-3xl font-bold">2</span>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">AI智能陪练</h3>
            <p class="text-gray-600">AI面试官实时对话，模拟真实面试场景</p>
          </div>
          <div class="text-center group">
            <div class="w-20 h-20 bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg">
              <span class="text-white text-3xl font-bold">3</span>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">获取面试报告</h3>
            <p class="text-gray-600">详细分析您的表现，针对性提升建议</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 px-4">
      <div class="max-w-4xl mx-auto bg-gradient-to-br from-purple-600 to-purple-800 rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden">
        <div class="absolute inset-0 overflow-hidden">
          <div class="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div class="absolute bottom-0 left-0 w-40 h-40 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        </div>
        <div class="relative">
          <h2 class="text-3xl md:text-4xl font-bold mb-4">准备好开启求职之旅了吗？</h2>
          <p class="mb-8 opacity-90 text-lg">加入{{ stats[0].display }}+用户，让AI帮您斩获心仪offer</p>
          <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button @click="goToFeature('/interview')" class="bg-white text-purple-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors flex items-center gap-2 group">
              <Briefcase class="w-5 h-5" />
              免费开始
              <ChevronRight class="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button class="border-2 border-white/50 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-colors">
              了解更多
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-900 text-gray-400 py-16 px-4">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-8">
          <div class="flex items-center justify-center gap-3 mb-4">
            <div class="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl flex items-center justify-center">
              <Briefcase class="w-6 h-6 text-white" />
            </div>
            <span class="text-2xl font-bold text-white">职来职往</span>
          </div>
          <p class="text-sm">AI驱动的全流程求职陪练平台</p>
        </div>
        <div class="flex flex-wrap justify-center gap-8 mb-8">
          <button @click="goToFeature('/interview')" class="text-gray-400 hover:text-white transition-colors">模拟面试</button>
          <button @click="goToFeature('/resume')" class="text-gray-400 hover:text-white transition-colors">简历优化</button>
          <button @click="goToFeature('/diagnosis')" class="text-gray-400 hover:text-white transition-colors">弱点诊断</button>
          <button @click="goToFeature('/salary')" class="text-gray-400 hover:text-white transition-colors">谈薪指导</button>
          <button @click="goToFeature('/community')" class="text-gray-400 hover:text-white transition-colors">面经社区</button>
        </div>
        <div class="border-t border-gray-800 pt-8 text-center">
          <div class="text-xs text-gray-500">© 2024 职来职往. All rights reserved. | TRAE AI 创造力大赛参赛作品</div>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.animate-blob {
  animation: blob 7s infinite;
}

.animation-delay-2000 {
  animation-delay: 2s;
}

.animation-delay-4000 {
  animation-delay: 4s;
}

@keyframes blob {
  0% {
    transform: translate(0px, 0px) scale(1);
  }
  33% {
    transform: translate(30px, -50px) scale(1.1);
  }
  66% {
    transform: translate(-20px, 20px) scale(0.9);
  }
  100% {
    transform: translate(0px, 0px) scale(1);
  }
}

.animate-fade-in {
  animation: fadeIn 0.6s ease-out forwards;
}

.animate-slide-up {
  animation: slideUp 0.6s ease-out forwards;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>