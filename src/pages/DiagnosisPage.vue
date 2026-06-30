<script setup lang="ts">
import { ref } from "vue"
import { Activity, Target, TrendingUp, Zap, Clock, CheckCircle, AlertCircle, ArrowRight } from "lucide-vue-next"

const diagnosticResults = ref<{
  category: string
  score: number
  level: string
  description: string
  suggestions: string[]
}[]>([])

const isDiagnosing = ref(false)
const selectedCategory = ref("all")

const categories = [
  { id: "all", label: "全部" },
  { id: "behavior", label: "行为表现" },
  { id: "skill", label: "专业技能" },
  { id: "communication", label: "沟通表达" },
  { id: "logic", label: "逻辑思维" },
]

const startDiagnosis = () => {
  isDiagnosing.value = true
  
  setTimeout(() => {
    diagnosticResults.value = [
      {
        category: "行为表现",
        score: 75,
        level: "良好",
        description: "整体表现不错，但在面试过程中有些紧张，语速偏快",
        suggestions: [
          "提前准备自我介绍，反复练习",
          "面试前深呼吸，保持冷静",
          "适当放慢语速，给面试官思考时间"
        ]
      },
      {
        category: "专业技能",
        score: 65,
        level: "待提升",
        description: "对基础概念掌握较好，但在深度和广度上还有欠缺",
        suggestions: [
          "系统复习专业基础知识",
          "关注行业最新动态",
          "通过实践项目加深理解"
        ]
      },
      {
        category: "沟通表达",
        score: 80,
        level: "优秀",
        description: "表达清晰，能够准确传达自己的想法",
        suggestions: [
          "继续保持良好的沟通习惯",
          "学习使用STAR法则回答问题"
        ]
      },
      {
        category: "逻辑思维",
        score: 70,
        level: "良好",
        description: "逻辑较清晰，但在复杂问题处理上需要加强",
        suggestions: [
          "多练习分析和解决复杂问题",
          "学习结构化思维方法",
          "尝试从不同角度思考问题"
        ]
      }
    ]
    isDiagnosing.value = false
  }, 2000)
}

const getScoreColor = (score: number) => {
  if (score >= 80) return "text-green-600"
  if (score >= 60) return "text-yellow-600"
  return "text-red-600"
}

const getScoreBg = (score: number) => {
  if (score >= 80) return "bg-green-500"
  if (score >= 60) return "bg-yellow-500"
  return "bg-red-500"
}

const getLevelColor = (level: string) => {
  switch (level) {
    case "优秀": return "bg-green-100 text-green-700"
    case "良好": return "bg-blue-100 text-blue-700"
    case "待提升": return "bg-yellow-100 text-yellow-700"
    case "薄弱": return "bg-red-100 text-red-700"
    default: return "bg-gray-100 text-gray-700"
  }
}
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-6xl mx-auto px-4 py-8">
      <div class="text-center mb-8">
        <div class="w-16 h-16 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">
          <Activity class="w-8 h-8 text-purple-600" />
        </div>
        <h1 class="text-2xl font-bold text-gray-900 mb-2">弱点诊断</h1>
        <p class="text-gray-600">AI精准测评，定制个性化特训计划</p>
      </div>

      <div v-if="!diagnosticResults.length" class="bg-white rounded-2xl shadow-sm p-8 text-center">
        <div class="w-20 h-20 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <Target class="w-10 h-10 text-purple-600" />
        </div>
        <h2 class="text-xl font-semibold text-gray-900 mb-4">发现你的面试弱点</h2>
        <p class="text-gray-600 mb-8 max-w-xl mx-auto">
          通过AI分析您的面试表现，精准定位薄弱环节，为您定制专属特训计划
        </p>
        <button
          @click="startDiagnosis"
          :disabled="isDiagnosing"
          :class="[
            'bg-gradient-to-r from-purple-600 to-purple-800 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-2 mx-auto',
            isDiagnosing ? 'opacity-70 cursor-not-allowed' : 'hover:shadow-xl hover:shadow-purple-300'
          ]"
        >
          <Zap class="w-5 h-5" />
          {{ isDiagnosing ? '诊断中...' : '开始诊断' }}
        </button>
      </div>

      <div v-else>
        <div class="flex items-center justify-between mb-6">
          <div class="flex items-center gap-2">
            <h2 class="text-lg font-semibold text-gray-900">诊断结果</h2>
            <button
              @click="startDiagnosis"
              :disabled="isDiagnosing"
              class="text-sm text-purple-600 hover:text-purple-700 font-medium flex items-center gap-1"
            >
              <RefreshCw class="w-4 h-4" />
              重新诊断
            </button>
          </div>
          <div class="flex gap-2">
            <button
              v-for="cat in categories"
              :key="cat.id"
              @click="selectedCategory = cat.id"
              :class="[
                'px-4 py-2 rounded-full text-sm font-medium transition-all',
                selectedCategory === cat.id
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              ]"
            >
              {{ cat.label }}
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            v-for="result in diagnosticResults"
            :key="result.category"
            class="bg-white rounded-2xl shadow-sm p-6"
          >
            <div class="flex items-center justify-between mb-4">
              <div class="flex items-center gap-3">
                <div class="w-12 h-12 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl flex items-center justify-center">
                  <Activity class="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 class="font-semibold text-gray-900">{{ result.category }}</h3>
                  <span :class="['px-2 py-1 rounded-full text-xs font-medium', getLevelColor(result.level)]">
                    {{ result.level }}
                  </span>
                </div>
              </div>
              <div class="text-right">
                <div :class="['text-3xl font-bold', getScoreColor(result.score)]">{{ result.score }}</div>
                <div class="text-xs text-gray-400">评分</div>
              </div>
            </div>

            <div class="mb-4">
              <div class="flex justify-between text-xs text-gray-500 mb-1">
                <span>能力值</span>
                <span>{{ result.score }}%</span>
              </div>
              <div class="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div
                  :class="['h-full transition-all duration-500', getScoreBg(result.score)]"
                  :style="{ width: result.score + '%' }"
                ></div>
              </div>
            </div>

            <p class="text-gray-600 text-sm mb-4">{{ result.description }}</p>

            <div>
              <h4 class="font-medium text-gray-900 mb-2 flex items-center gap-2">
                <TrendingUp class="w-4 h-4 text-purple-600" />
                提升建议
              </h4>
              <ul class="space-y-2">
                <li
                  v-for="(suggestion, index) in result.suggestions"
                  :key="index"
                  class="flex items-start gap-2 text-gray-600 text-sm"
                >
                  <CheckCircle class="w-4 h-4 text-purple-500 flex-shrink-0 mt-0.5" />
                  {{ suggestion }}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div class="mt-8 bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl p-8 text-white">
          <div class="flex items-center justify-between">
            <div>
              <h3 class="text-xl font-semibold mb-2">定制特训计划</h3>
              <p class="opacity-90">根据您的诊断结果，为您推荐个性化训练方案</p>
            </div>
            <button class="bg-white text-purple-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors flex items-center gap-2">
              查看计划
              <ArrowRight class="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>