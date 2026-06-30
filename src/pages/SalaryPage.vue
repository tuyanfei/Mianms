<script setup lang="ts">
import { ref } from "vue"
import { DollarSign, TrendingUp, MapPin, Briefcase, Users, Shield, CheckCircle, Calculator } from "lucide-vue-next"

const selectedCity = ref("北京")
const selectedPosition = ref("产品经理")
const experience = ref(3)

const cities = ["北京", "上海", "深圳", "杭州", "广州", "成都"]
const positions = ["产品经理", "前端开发", "后端开发", "测试工程师", "UI/UX设计", "运营"]

const salaryData = ref<{
  position: string
  city: string
  experience: number
  minSalary: number
  maxSalary: number
  avgSalary: number
  trend: string
  companies: string[]
} | null>(null)

const negotiationTips = [
  {
    icon: "🎯",
    title: "了解市场行情",
    content: "通过多渠道了解目标岗位的薪资范围，做到心中有数"
  },
  {
    icon: "💼",
    title: "突出自身价值",
    content: "准备好能证明自己能力的案例和数据，增强议价底气"
  },
  {
    icon: "🎭",
    title: "灵活应对",
    content: "不要把薪资作为唯一考量，可以综合考虑福利、发展空间等因素"
  },
  {
    icon: "⚖️",
    title: "合理报价",
    content: "根据市场行情和自身情况，给出一个合理的薪资范围"
  }
]

const searchSalary = () => {
  setTimeout(() => {
    const salaryMap: Record<string, { [key: string]: { [key: number]: [number, number] } }> = {
      "产品经理": {
        "北京": { 1: [15, 25], 3: [25, 40], 5: [35, 55], 10: [50, 80] },
        "上海": { 1: [14, 24], 3: [24, 38], 5: [34, 52], 10: [48, 75] },
        "深圳": { 1: [13, 23], 3: [23, 36], 5: [32, 50], 10: [45, 70] },
        "杭州": { 1: [12, 20], 3: [20, 32], 5: [28, 45], 10: [40, 60] },
        "广州": { 1: [11, 19], 3: [19, 30], 5: [26, 42], 10: [38, 55] },
        "成都": { 1: [8, 15], 3: [15, 25], 5: [22, 35], 10: [30, 50] }
      },
      "前端开发": {
        "北京": { 1: [15, 25], 3: [25, 40], 5: [35, 55], 10: [50, 80] },
        "上海": { 1: [14, 24], 3: [24, 38], 5: [34, 52], 10: [48, 75] },
        "深圳": { 1: [13, 23], 3: [23, 36], 5: [32, 50], 10: [45, 70] },
        "杭州": { 1: [12, 20], 3: [20, 32], 5: [28, 45], 10: [40, 60] },
        "广州": { 1: [11, 19], 3: [19, 30], 5: [26, 42], 10: [38, 55] },
        "成都": { 1: [8, 15], 3: [15, 25], 5: [22, 35], 10: [30, 50] }
      },
      "后端开发": {
        "北京": { 1: [16, 26], 3: [26, 42], 5: [36, 58], 10: [52, 85] },
        "上海": { 1: [15, 25], 3: [25, 40], 5: [35, 55], 10: [50, 80] },
        "深圳": { 1: [14, 24], 3: [24, 38], 5: [33, 52], 10: [47, 75] },
        "杭州": { 1: [13, 21], 3: [21, 34], 5: [29, 48], 10: [42, 65] },
        "广州": { 1: [12, 20], 3: [20, 32], 5: [27, 45], 10: [40, 58] },
        "成都": { 1: [9, 16], 3: [16, 26], 5: [23, 38], 10: [32, 55] }
      },
      "测试工程师": {
        "北京": { 1: [12, 20], 3: [20, 32], 5: [28, 45], 10: [40, 60] },
        "上海": { 1: [11, 19], 3: [19, 30], 5: [26, 42], 10: [38, 55] },
        "深圳": { 1: [10, 18], 3: [18, 28], 5: [24, 40], 10: [35, 52] },
        "杭州": { 1: [10, 17], 3: [17, 26], 5: [23, 38], 10: [33, 50] },
        "广州": { 1: [9, 16], 3: [16, 24], 5: [22, 35], 10: [30, 48] },
        "成都": { 1: [7, 12], 3: [12, 20], 5: [18, 30], 10: [25, 42] }
      },
      "UI/UX设计": {
        "北京": { 1: [14, 22], 3: [22, 35], 5: [30, 50], 10: [45, 70] },
        "上海": { 1: [13, 21], 3: [21, 33], 5: [28, 47], 10: [42, 65] },
        "深圳": { 1: [12, 20], 3: [20, 31], 5: [26, 45], 10: [40, 62] },
        "杭州": { 1: [11, 18], 3: [18, 28], 5: [25, 40], 10: [36, 55] },
        "广州": { 1: [10, 17], 3: [17, 26], 5: [23, 38], 10: [34, 50] },
        "成都": { 1: [8, 14], 3: [14, 22], 5: [20, 32], 10: [28, 45] }
      },
      "运营": {
        "北京": { 1: [10, 18], 3: [18, 28], 5: [26, 40], 10: [35, 55] },
        "上海": { 1: [9, 17], 3: [17, 26], 5: [24, 38], 10: [33, 52] },
        "深圳": { 1: [9, 16], 3: [16, 25], 5: [23, 36], 10: [32, 50] },
        "杭州": { 1: [8, 15], 3: [15, 24], 5: [22, 34], 10: [30, 48] },
        "广州": { 1: [8, 14], 3: [14, 22], 5: [20, 32], 10: [28, 45] },
        "成都": { 1: [6, 12], 3: [12, 18], 5: [18, 28], 10: [24, 40] }
      }
    }
    
    const [min, max] = salaryMap[selectedPosition.value]?.[selectedCity.value]?.[experience.value] || [15, 30]
    const avg = Math.round((min + max) / 2)
    
    salaryData.value = {
      position: selectedPosition.value,
      city: selectedCity.value,
      experience: experience.value,
      minSalary: min,
      maxSalary: max,
      avgSalary: avg,
      trend: "↑ 5%",
      companies: ["字节跳动", "阿里巴巴", "腾讯", "美团", "京东"]
    }
  }, 1000)
}

const getExperienceLabel = (years: number) => {
  if (years === 1) return "1年以下"
  if (years === 3) return "1-3年"
  if (years === 5) return "3-5年"
  return "5年以上"
}
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-6xl mx-auto px-4 py-8">
      <div class="text-center mb-8">
        <div class="w-16 h-16 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">
          <DollarSign class="w-8 h-8 text-purple-600" />
        </div>
        <h1 class="text-2xl font-bold text-gray-900 mb-2">谈薪指导</h1>
        <p class="text-gray-600">薪资查询与谈判技巧，帮您争取合理薪资</p>
      </div>

      <div class="bg-white rounded-2xl shadow-sm p-6 mb-8">
        <h2 class="text-lg font-semibold text-gray-900 mb-6">薪资查询</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <MapPin class="w-4 h-4" />
              工作城市
            </label>
            <select
              v-model="selectedCity"
              class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
            >
              <option v-for="city in cities" :key="city" :value="city">{{ city }}</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <Briefcase class="w-4 h-4" />
              目标岗位
            </label>
            <select
              v-model="selectedPosition"
              class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
            >
              <option v-for="pos in positions" :key="pos" :value="pos">{{ pos }}</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <Users class="w-4 h-4" />
              工作经验
            </label>
            <select
              v-model="experience"
              class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
            >
              <option :value="1">1年以下</option>
              <option :value="3">1-3年</option>
              <option :value="5">3-5年</option>
              <option :value="10">5年以上</option>
            </select>
          </div>
        </div>

        <button
          @click="searchSalary"
          class="mt-6 w-full bg-gradient-to-r from-purple-600 to-purple-800 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-xl hover:shadow-purple-300 transition-all flex items-center justify-center gap-2"
        >
          <Calculator class="w-5 h-5" />
          查询薪资
        </button>
      </div>

      <div v-if="salaryData" class="bg-white rounded-2xl shadow-sm p-6 mb-8">
        <div class="flex items-center justify-between mb-6">
          <div>
            <h2 class="text-xl font-semibold text-gray-900">{{ salaryData.position }} · {{ salaryData.city }}</h2>
            <p class="text-gray-500">{{ getExperienceLabel(salaryData.experience) }}经验</p>
          </div>
          <div class="flex items-center gap-2 text-green-600">
            <TrendingUp class="w-5 h-5" />
            薪资涨幅 {{ salaryData.trend }}
          </div>
        </div>

        <div class="grid grid-cols-3 gap-6 mb-8">
          <div class="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-6 text-center">
            <div class="text-sm text-gray-500 mb-2">薪资范围</div>
            <div class="text-3xl font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
              {{ salaryData.minSalary }}K-{{ salaryData.maxSalary }}K
            </div>
            <div class="text-sm text-gray-500 mt-1">月薪</div>
          </div>
          <div class="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 text-center">
            <div class="text-sm text-gray-500 mb-2">平均薪资</div>
            <div class="text-3xl font-bold text-green-600">
              {{ salaryData.avgSalary }}K
            </div>
            <div class="text-sm text-gray-500 mt-1">月薪</div>
          </div>
          <div class="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 text-center">
            <div class="text-sm text-gray-500 mb-2">年薪范围</div>
            <div class="text-3xl font-bold text-blue-600">
              {{ salaryData.avgSalary * 14 }}W+
            </div>
            <div class="text-sm text-gray-500 mt-1">含年终奖</div>
          </div>
        </div>

        <div>
          <h3 class="font-semibold text-gray-900 mb-3">参考公司</h3>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="company in salaryData.companies"
              :key="company"
              class="px-4 py-2 bg-gray-100 text-gray-600 rounded-full text-sm"
            >
              {{ company }}
            </span>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-2xl shadow-sm p-6">
        <h2 class="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
          <Shield class="w-5 h-5 text-purple-600" />
          谈薪技巧
        </h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            v-for="(tip, index) in negotiationTips"
            :key="index"
            class="bg-gray-50 rounded-xl p-6"
          >
            <div class="flex items-start gap-4">
              <div class="text-3xl">{{ tip.icon }}</div>
              <div>
                <h3 class="font-semibold text-gray-900 mb-2">{{ tip.title }}</h3>
                <p class="text-gray-600 text-sm">{{ tip.content }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>