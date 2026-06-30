<script setup lang="ts">
import { ref } from "vue"
import { FileText, Upload, Sparkles, TrendingUp, Target, Award, ArrowRight, CheckCircle } from "lucide-vue-next"

const resumeContent = ref("")
const isAnalyzing = ref(false)
const analysisResult = ref<{
  score: number
  strengths: string[]
  suggestions: { type: string; content: string; improvement: string }[]
} | null>(null)

const sampleResume = `张三
产品经理 | 3年经验 | 北京

教育背景
- 北京大学 计算机科学与技术 本科 2016-2020

工作经历
- 字节跳动 产品经理 2021-至今
  负责抖音电商产品设计，用户量增长30%
  主导完成3个核心功能模块迭代

技能
- 产品设计、数据分析、需求管理
- 熟练使用Axure、Figma、SQL`

const analyzeResume = () => {
  if (!resumeContent.value.trim()) return
  
  isAnalyzing.value = true
  
  setTimeout(() => {
    analysisResult.value = {
      score: 82,
      strengths: [
        "工作经历描述清晰，量化成果突出",
        "技能匹配度高，符合岗位要求",
        "项目经验丰富，有完整的产品迭代经验"
      ],
      suggestions: [
        {
          type: "结构优化",
          content: "建议增加个人简介部分，突出核心竞争力",
          improvement: "在简历顶部添加3-5句话的个人总结"
        },
        {
          type: "内容补充",
          content: "项目描述可以更详细，包括遇到的挑战和解决方案",
          improvement: "使用STAR法则描述项目经历"
        },
        {
          type: "关键词优化",
          content: "缺少一些行业关键词，如用户增长、商业化",
          improvement: "根据目标岗位JD优化关键词"
        },
        {
          type: "格式规范",
          content: "简历整体格式不够统一，建议统一缩进和间距",
          improvement: "使用专业简历模板"
        }
      ]
    }
    isAnalyzing.value = false
  }, 2000)
}

const useSample = () => {
  resumeContent.value = sampleResume
}
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-6xl mx-auto px-4 py-8">
      <div class="text-center mb-8">
        <div class="w-16 h-16 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">
          <FileText class="w-8 h-8 text-purple-600" />
        </div>
        <h1 class="text-2xl font-bold text-gray-900 mb-2">智能简历优化</h1>
        <p class="text-gray-600">AI分析您的简历，提供专业优化建议</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="bg-white rounded-2xl shadow-sm p-6">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-lg font-semibold text-gray-900">简历内容</h2>
            <button
              @click="useSample"
              class="text-sm text-purple-600 hover:text-purple-700 font-medium"
            >
              使用示例简历
            </button>
          </div>

          <textarea
            v-model="resumeContent"
            placeholder="请粘贴或输入您的简历内容..."
            class="w-full h-64 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 resize-none text-sm"
          ></textarea>

          <div class="mt-6 flex items-center gap-4">
            <button class="flex-1 px-4 py-3 bg-gray-100 text-gray-600 rounded-xl font-medium hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
              <Upload class="w-5 h-5" />
              上传简历
            </button>
            <button
              @click="analyzeResume"
              :disabled="isAnalyzing || !resumeContent.trim()"
              :class="[
                'flex-1 px-4 py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2',
                isAnalyzing || !resumeContent.trim()
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-purple-600 to-purple-800 text-white hover:shadow-lg hover:shadow-purple-300'
              ]"
            >
              <Sparkles class="w-5 h-5" />
              {{ isAnalyzing ? '分析中...' : '智能分析' }}
            </button>
          </div>
        </div>

        <div class="bg-white rounded-2xl shadow-sm p-6">
          <div class="flex items-center gap-2 mb-6">
            <h2 class="text-lg font-semibold text-gray-900">分析结果</h2>
            <ArrowRight class="w-5 h-5 text-gray-400" />
          </div>

          <div v-if="isAnalyzing" class="flex flex-col items-center justify-center h-64">
            <div class="w-12 h-12 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mb-4"></div>
            <p class="text-gray-500">AI正在分析您的简历...</p>
          </div>

          <div v-else-if="analysisResult" class="space-y-6">
            <div class="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-6 text-center">
              <div class="text-4xl font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent mb-2">
                {{ analysisResult.score }}分
              </div>
              <div class="text-gray-600">简历综合评分</div>
              <div class="mt-4 flex justify-center gap-4 text-sm">
                <div class="flex items-center gap-1 text-green-600">
                  <CheckCircle class="w-4 h-4" />
                  优秀
                </div>
                <div class="flex items-center gap-1 text-blue-600">
                  <TrendingUp class="w-4 h-4" />
                  有提升空间
                </div>
              </div>
            </div>

            <div>
              <h3 class="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Award class="w-5 h-5 text-purple-600" />
                简历亮点
              </h3>
              <ul class="space-y-2">
                <li
                  v-for="(strength, index) in analysisResult.strengths"
                  :key="index"
                  class="flex items-start gap-2 text-gray-600 text-sm"
                >
                  <CheckCircle class="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                  {{ strength }}
                </li>
              </ul>
            </div>

            <div>
              <h3 class="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Target class="w-5 h-5 text-purple-600" />
                优化建议
              </h3>
              <div class="space-y-3">
                <div
                  v-for="(suggestion, index) in analysisResult.suggestions"
                  :key="index"
                  class="bg-gray-50 rounded-xl p-4"
                >
                  <div class="flex items-center gap-2 mb-2">
                    <span class="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full font-medium">
                      {{ suggestion.type }}
                    </span>
                  </div>
                  <p class="text-gray-700 text-sm mb-2">{{ suggestion.content }}</p>
                  <p class="text-gray-500 text-xs">{{ suggestion.improvement }}</p>
                </div>
              </div>
            </div>
          </div>

          <div v-else class="flex flex-col items-center justify-center h-64 text-gray-400">
            <FileText class="w-12 h-12 mb-4 opacity-50" />
            <p>请输入简历内容并点击分析</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>