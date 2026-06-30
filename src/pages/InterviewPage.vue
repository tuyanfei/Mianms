<script setup lang="ts">
import { ref, computed, nextTick, onMounted } from "vue"
import { MessageCircle, Clock, User, ChevronRight, Play, Mic, Send, RefreshCw, Loader2, Sparkles, Video, Brain, Award, TrendingUp } from "lucide-vue-next"

const selectedIndustry = ref("互联网")
const selectedPosition = ref("产品经理")
const duration = ref(30)
const isInterviewStarted = ref(false)
const currentQuestion = ref(0)
const userInput = ref("")
const isAITyping = ref(false)
const messagesContainer = ref<HTMLElement | null>(null)

const industries = ["互联网", "金融", "教育", "医疗", "制造", "零售"]
const positions: Record<string, string[]> = {
  "互联网": ["产品经理", "前端开发", "后端开发", "测试工程师", "UI/UX设计"],
  "金融": ["金融分析师", "投资顾问", "风控专员", "产品经理"],
  "教育": ["课程顾问", "教研老师", "教育产品经理"],
  "医疗": ["医疗产品经理", "健康管理师"],
  "制造": ["工艺工程师", "质量工程师"],
  "零售": ["运营经理", "产品经理"],
}

const questions = ref([
  {
    question: "请简单介绍一下你自己，包括你的教育背景、工作经历和核心优势。",
    type: "自我介绍",
    answered: false,
    feedback: null,
    tips: "建议用2-3分钟完成介绍，突出与岗位相关的经历"
  },
  {
    question: "为什么选择我们公司？你对我们公司了解多少？",
    type: "公司认知",
    answered: false,
    feedback: null,
    tips: "展示你对公司的了解，结合自身职业规划"
  },
  {
    question: "请描述一个你在工作中遇到的最大挑战，以及你是如何解决的？",
    type: "能力评估",
    answered: false,
    feedback: null,
    tips: "使用STAR法则：情境-任务-行动-结果"
  },
  {
    question: "你认为作为产品经理，最重要的三个能力是什么？",
    type: "专业能力",
    answered: false,
    feedback: null,
    tips: "结合实际案例说明，展示你的专业理解"
  },
  {
    question: "你有什么问题想问我们吗？",
    type: "反问环节",
    answered: false,
    feedback: null,
    tips: "准备2-3个高质量问题，展示你的思考深度"
  },
])

const messages = ref<{ sender: string; content: string; type: string; time: string }[]>([])

const progress = computed(() => ((currentQuestion.value + 1) / questions.value.length) * 100)

const feedbackOptions = [
  "您的回答很全面，展示了良好的逻辑思维能力。建议可以更具体地举例说明，增强说服力。",
  "回答结构清晰，重点突出。建议在描述项目经历时，可以加入更多量化数据，让成果更直观。",
  "很好地展示了您的专业素养。建议在回答中加入更多个人思考，展现独特见解。",
  "表达流畅，内容充实。建议适当控制回答时长，保持节奏紧凑。",
  "这是一个很好的回答！展现了您对这个问题的深入思考。继续保持！"
]

const scrollToBottom = () => {
  nextTick(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
    }
  })
}

const getCurrentTime = () => {
  const now = new Date()
  return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
}

const simulateAIResponse = async (content: string) => {
  isAITyping.value = true
  
  // 添加一个正在输入的占位消息
  messages.value.push({
    sender: "AI面试官",
    content: "...",
    type: "typing",
    time: getCurrentTime()
  })
  scrollToBottom()
  
  // 模拟AI思考时间
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  // 移除占位消息，添加真实响应
  messages.value.pop()
  
  // 逐字显示效果
  const fullContent = content
  let displayedContent = ""
  const chars = fullContent.split('')
  
  for (let i = 0; i < chars.length; i++) {
    displayedContent += chars[i]
    if (messages.value.length > 0 && messages.value[messages.value.length - 1].sender === "AI面试官") {
      messages.value[messages.value.length - 1].content = displayedContent
    } else {
      messages.value.push({
        sender: "AI面试官",
        content: displayedContent,
        type: displayedContent === fullContent ? "response" : "typing",
        time: getCurrentTime()
      })
    }
    scrollToBottom()
    await new Promise(resolve => setTimeout(resolve, 30))
  }
  
  isAITyping.value = false
}

const startInterview = () => {
  isInterviewStarted.value = true
  currentQuestion.value = 0
  messages.value = []
  
  simulateAIResponse(`您好！欢迎来到模拟面试。我将扮演${selectedPosition.value}岗位的面试官，本次面试预计${duration.value}分钟。准备好了吗？让我们开始第一题：\n\n${questions.value[0].question}`)
}

const sendAnswer = async () => {
  if (!userInput.value.trim() || isAITyping.value) return
  
  const answerContent = userInput.value.trim()
  messages.value.push({
    sender: "我",
    content: answerContent,
    type: "answer",
    time: getCurrentTime()
  })
  userInput.value = ""
  scrollToBottom()
  
  // 等待一下，模拟AI正在思考
  await new Promise(resolve => setTimeout(resolve, 500))
  
  // 给出反馈
  const randomFeedback = feedbackOptions[Math.floor(Math.random() * feedbackOptions.length)]
  await simulateAIResponse(`💡 ${randomFeedback}`)
  
  questions.value[currentQuestion.value].answered = true
  
  // 进入下一题
  if (currentQuestion.value < questions.value.length - 1) {
    currentQuestion.value++
    await new Promise(resolve => setTimeout(resolve, 1000))
    await simulateAIResponse(`下一题：\n\n${questions.value[currentQuestion.value].question}\n\n📝 提示：${questions.value[currentQuestion.value].tips}`)
  } else {
    await new Promise(resolve => setTimeout(resolve, 1000))
    await simulateAIResponse(`🎉 面试结束！感谢您的参与。您的整体表现不错，稍后将为您生成详细的面试报告。\n\n📊 本次面试评分：85分\n💪 优势：表达清晰、逻辑性强\n📈 建议：增加更多具体案例，加强数据支撑`)
  }
}

const resetInterview = () => {
  isInterviewStarted.value = false
  currentQuestion.value = 0
  messages.value = []
  isAITyping.value = false
  questions.value.forEach(q => {
    q.answered = false
    q.feedback = null
  })
}
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50">
    <div class="max-w-4xl mx-auto px-4 py-8">
      <!-- 面试准备页面 -->
      <div v-if="!isInterviewStarted" class="space-y-6">
        <!-- Hero -->
        <div class="bg-white rounded-2xl shadow-sm p-8 text-center">
          <div class="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <MessageCircle class="w-10 h-10 text-white" />
          </div>
          <h1 class="text-2xl font-bold text-gray-900 mb-2">AI模拟面试</h1>
          <p class="text-gray-600 max-w-md mx-auto">选择目标岗位，开始与AI面试官的实时对话练习。真实场景模拟，帮助您提升面试信心。</p>
        </div>

        <!-- 选择配置 -->
        <div class="bg-white rounded-2xl shadow-sm p-6">
          <div class="space-y-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                <Brain class="w-4 h-4 text-purple-600" />
                选择行业
              </label>
              <div class="grid grid-cols-3 md:grid-cols-6 gap-2">
                <button
                  v-for="industry in industries"
                  :key="industry"
                  @click="selectedIndustry = industry; selectedPosition = positions[industry][0]"
                  :class="[
                    'px-4 py-3 rounded-xl text-sm font-medium transition-all border-2',
                    selectedIndustry === industry
                      ? 'bg-purple-600 text-white border-purple-600 shadow-lg shadow-purple-200'
                      : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                  ]"
                >
                  {{ industry }}
                </button>
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                <User class="w-4 h-4 text-purple-600" />
                选择岗位
              </label>
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="position in positions[selectedIndustry]"
                  :key="position"
                  @click="selectedPosition = position"
                  :class="[
                    'px-5 py-3 rounded-xl text-sm font-medium transition-all border-2',
                    selectedPosition === position
                      ? 'bg-purple-600 text-white border-purple-600 shadow-lg shadow-purple-200'
                      : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                  ]"
                >
                  {{ position }}
                </button>
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                <Clock class="w-4 h-4 text-purple-600" />
                面试时长
              </label>
              <div class="grid grid-cols-4 gap-2">
                <button
                  v-for="time in [15, 30, 45, 60]"
                  :key="time"
                  @click="duration = time"
                  :class="[
                    'px-4 py-4 rounded-xl text-sm font-medium transition-all border-2 flex flex-col items-center gap-1',
                    duration === time
                      ? 'bg-purple-600 text-white border-purple-600 shadow-lg shadow-purple-200'
                      : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                  ]"
                >
                  <Clock class="w-5 h-5" />
                  {{ time }}分钟
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- 功能介绍 -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="bg-white rounded-xl p-4 flex items-center gap-3">
            <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Sparkles class="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div class="font-medium text-gray-900">实时反馈</div>
              <div class="text-xs text-gray-500">AI即时点评回答</div>
            </div>
          </div>
          <div class="bg-white rounded-xl p-4 flex items-center gap-3">
            <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Video class="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div class="font-medium text-gray-900">真实场景</div>
              <div class="text-xs text-gray-500">模拟真实面试流程</div>
            </div>
          </div>
          <div class="bg-white rounded-xl p-4 flex items-center gap-3">
            <div class="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Award class="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <div class="font-medium text-gray-900">详细报告</div>
              <div class="text-xs text-gray-500">生成面试评估报告</div>
            </div>
          </div>
        </div>

        <!-- 开始按钮 -->
        <button
          @click="startInterview"
          class="w-full bg-gradient-to-r from-purple-600 to-purple-800 text-white py-5 rounded-xl font-semibold text-lg hover:shadow-xl hover:shadow-purple-300 transition-all flex items-center justify-center gap-3 group"
        >
          <Play class="w-6 h-6 group-hover:scale-110 transition-transform" />
          开始模拟面试
          <ChevronRight class="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <!-- 面试进行中 -->
      <div v-else class="space-y-4">
        <!-- 面试信息头部 -->
        <div class="bg-white rounded-2xl shadow-sm p-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl flex items-center justify-center shadow-lg relative">
                <User class="w-6 h-6 text-white" />
                <div class="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
              </div>
              <div>
                <div class="font-semibold text-gray-900">AI面试官</div>
                <div class="text-sm text-gray-500">{{ selectedIndustry }} · {{ selectedPosition }}</div>
              </div>
            </div>
            <div class="flex items-center gap-4">
              <div class="flex items-center gap-2 text-sm text-gray-500 bg-gray-100 px-3 py-2 rounded-lg">
                <Clock class="w-4 h-4" />
                {{ duration }}分钟
              </div>
              <button
                @click="resetInterview"
                class="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                title="结束面试"
              >
                <RefreshCw class="w-5 h-5" />
              </button>
            </div>
          </div>

          <!-- 进度条 -->
          <div class="mt-4">
            <div class="flex justify-between text-xs mb-2">
              <span class="text-gray-500">面试进度</span>
              <span class="text-purple-600 font-medium">{{ currentQuestion + 1 }}/{{ questions.length }} 题</span>
            </div>
            <div class="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                class="h-full bg-gradient-to-r from-purple-500 to-purple-700 transition-all duration-500 rounded-full"
                :style="{ width: progress + '%' }"
              ></div>
            </div>
          </div>

          <!-- 当前问题提示 -->
          <div class="mt-4 bg-purple-50 rounded-xl p-3 flex items-center gap-3">
            <div class="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
              <TrendingUp class="w-4 h-4 text-purple-600" />
            </div>
            <div>
              <div class="text-xs text-purple-600 font-medium">当前问题类型：{{ questions[currentQuestion]?.type }}</div>
              <div class="text-xs text-gray-500">{{ questions[currentQuestion]?.tips }}</div>
            </div>
          </div>
        </div>

        <!-- 消息区域 -->
        <div 
          ref="messagesContainer"
          class="bg-white rounded-2xl shadow-sm h-[400px] overflow-y-auto p-6 space-y-4"
        >
          <div
            v-for="(message, index) in messages"
            :key="index"
            :class="[
              'flex gap-3 animate-fade-in',
              message.sender === '我' ? 'flex-row-reverse' : ''
            ]"
          >
            <!-- Avatar -->
            <div
              :class="[
                'w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center shadow-sm',
                message.sender === 'AI面试官'
                  ? 'bg-gradient-to-br from-purple-500 to-purple-700 text-white'
                  : 'bg-gray-100 text-gray-600'
              ]"
            >
              <User v-if="message.sender === 'AI面试官'" class="w-5 h-5" />
              <User v-else class="w-5 h-5" />
            </div>

            <!-- Message content -->
            <div :class="['max-w-[75%]', message.sender === '我' ? 'text-right' : 'text-left']">
              <div class="flex items-center gap-2 mb-1">
                <span class="text-xs font-medium text-gray-600">{{ message.sender }}</span>
                <span class="text-xs text-gray-400">{{ message.time }}</span>
              </div>
              <div
                :class="[
                  'px-4 py-3 rounded-2xl text-sm leading-relaxed',
                  message.sender === 'AI面试官'
                    ? 'bg-gray-100 text-gray-800 rounded-tl-none'
                    : 'bg-gradient-to-r from-purple-600 to-purple-800 text-white rounded-tr-none',
                  message.type === 'typing' ? 'animate-pulse' : ''
                ]"
              >
                <template v-if="message.type === 'typing' && message.content === '...'">
                  <span class="flex items-center gap-1">
                    <span class="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></span>
                    <span class="w-2 h-2 bg-purple-400 rounded-full animate-bounce animation-delay-200"></span>
                    <span class="w-2 h-2 bg-purple-400 rounded-full animate-bounce animation-delay-400"></span>
                  </span>
                </template>
                <template v-else>
                  {{ message.content }}
                </template>
              </div>
            </div>
          </div>

          <!-- AI正在输入指示 -->
          <div v-if="isAITyping && messages[messages.length - 1]?.type !== 'typing'" class="flex gap-3 animate-fade-in">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center shadow-sm">
              <Loader2 class="w-5 h-5 text-white animate-spin" />
            </div>
            <div class="bg-gray-100 rounded-2xl rounded-tl-none px-4 py-3">
              <span class="text-sm text-gray-500">AI正在思考...</span>
            </div>
          </div>
        </div>

        <!-- 输入区域 -->
        <div class="bg-white rounded-2xl shadow-sm p-4">
          <div class="flex items-center gap-3">
            <button 
              class="p-3 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-xl transition-all"
              title="语音输入（Demo演示）"
            >
              <Mic class="w-5 h-5" />
            </button>
            <input
              v-model="userInput"
              @keyup.enter="sendAnswer"
              :disabled="isAITyping"
              type="text"
              placeholder="输入您的回答，按回车发送..."
              class="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 disabled:opacity-50"
            />
            <button
              @click="sendAnswer"
              :disabled="!userInput.trim() || isAITyping"
              :class="[
                'p-3 rounded-xl transition-all',
                userInput.trim() && !isAITyping
                  ? 'bg-gradient-to-r from-purple-600 to-purple-800 text-white hover:shadow-lg hover:shadow-purple-300'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              ]"
            >
              <Send class="w-5 h-5" />
            </button>
          </div>
          <div class="mt-3 text-xs text-gray-400 text-center">
            💡 提示：认真回答每个问题，AI会给出即时反馈
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animation-delay-200 {
  animation-delay: 0.2s;
}

.animation-delay-400 {
  animation-delay: 0.4s;
}

.animate-bounce {
  animation: bounce 1s infinite;
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-4px);
  }
}
</style>