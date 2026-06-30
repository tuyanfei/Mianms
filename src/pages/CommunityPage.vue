<script setup lang="ts">
import { ref } from "vue"
import { MessageSquare, Users, Heart, Eye, Share2, Filter, Search, User, Clock, Bookmark, ChevronRight, ThumbsUp } from "lucide-vue-next"

const posts = ref([
  {
    id: 1,
    title: "字节跳动产品经理面经：三轮面试全记录",
    company: "字节跳动",
    position: "产品经理",
    author: "匿名用户",
    avatar: "U",
    time: "2小时前",
    views: 3256,
    likes: 234,
    tags: ["面试经验", "产品经理", "字节跳动"],
    content: "分享一下我最近面试字节跳动产品经理的经历，总共三轮面试，每轮都有不同的侧重点..."
  },
  {
    id: 2,
    title: "阿里巴巴P6前端面试题汇总（附答案）",
    company: "阿里巴巴",
    position: "前端开发",
    author: "前端达人",
    avatar: "F",
    time: "5小时前",
    views: 5678,
    likes: 456,
    tags: ["面试题", "前端开发", "阿里巴巴"],
    content: "整理了最近面试阿里前端岗位遇到的一些经典题目，包括算法、框架、工程化等方面..."
  },
  {
    id: 3,
    title: "美团后端开发一面面经，附准备建议",
    company: "美团",
    position: "后端开发",
    author: "后端小哥",
    avatar: "H",
    time: "1天前",
    views: 2341,
    likes: 167,
    tags: ["面试经验", "后端开发", "美团"],
    content: "上周面了美团的后端开发岗位，分享一下面试过程和准备建议..."
  },
  {
    id: 4,
    title: "腾讯WXG产品运营面试经验分享",
    company: "腾讯",
    position: "产品运营",
    author: "运营小姐姐",
    avatar: "Y",
    time: "2天前",
    views: 1892,
    likes: 123,
    tags: ["面试经验", "运营", "腾讯"],
    content: "分享一下腾讯WXG产品运营岗位的面试经验，希望对大家有帮助..."
  },
  {
    id: 5,
    title: "京东测试工程师面试题整理",
    company: "京东",
    position: "测试工程师",
    author: "测试达人",
    avatar: "C",
    time: "3天前",
    views: 1567,
    likes: 98,
    tags: ["面试题", "测试", "京东"],
    content: "整理了京东测试工程师岗位的面试题目，涵盖功能测试、自动化测试等方面..."
  }
])

const searchQuery = ref("")
const selectedTag = ref("全部")
const sortBy = ref("latest")

const tags = ["全部", "面试经验", "面试题", "产品经理", "前端开发", "后端开发", "运营", "测试"]

const filteredPosts = ref(posts.value)

const filterPosts = () => {
  let result = [...posts.value]
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(post => 
      post.title.toLowerCase().includes(query) ||
      post.content.toLowerCase().includes(query) ||
      post.company.toLowerCase().includes(query)
    )
  }
  
  if (selectedTag.value !== "全部") {
    result = result.filter(post => post.tags.includes(selectedTag.value))
  }
  
  if (sortBy.value === "latest") {
    result.sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime())
  } else if (sortBy.value === "hot") {
    result.sort((a, b) => b.likes - a.likes)
  }
  
  filteredPosts.value = result
}

const getCompanyColor = (company: string) => {
  const colors: Record<string, string> = {
    "字节跳动": "bg-red-100 text-red-700",
    "阿里巴巴": "bg-orange-100 text-orange-700",
    "腾讯": "bg-green-100 text-green-700",
    "美团": "bg-yellow-100 text-yellow-700",
    "京东": "bg-red-100 text-red-700"
  }
  return colors[company] || "bg-gray-100 text-gray-700"
}
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-6xl mx-auto px-4 py-8">
      <div class="text-center mb-8">
        <div class="w-16 h-16 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">
          <MessageSquare class="w-8 h-8 text-purple-600" />
        </div>
        <h1 class="text-2xl font-bold text-gray-900 mb-2">面经社区</h1>
        <p class="text-gray-600">匿名评审，经验共享，助您求职成功</p>
      </div>

      <div class="bg-white rounded-2xl shadow-sm p-6 mb-8">
        <div class="flex flex-col md:flex-row gap-4">
          <div class="flex-1 relative">
            <Search class="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              v-model="searchQuery"
              @input="filterPosts"
              type="text"
              placeholder="搜索公司、岗位或面经内容..."
              class="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
            />
          </div>
          <button class="flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-600 rounded-xl font-medium hover:bg-gray-200 transition-colors">
            <Filter class="w-5 h-5" />
            筛选
          </button>
        </div>

        <div class="mt-6 flex flex-wrap items-center gap-4">
          <div class="flex gap-2">
            <button
              v-for="tag in tags"
              :key="tag"
              @click="selectedTag = tag; filterPosts()"
              :class="[
                'px-4 py-2 rounded-full text-sm font-medium transition-all',
                selectedTag === tag
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              ]"
            >
              {{ tag }}
            </button>
          </div>

          <div class="flex gap-2 ml-auto">
            <button
              @click="sortBy = 'latest'; filterPosts()"
              :class="[
                'px-4 py-2 rounded-xl text-sm font-medium transition-all',
                sortBy === 'latest'
                  ? 'bg-purple-100 text-purple-700'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              ]"
            >
              最新发布
            </button>
            <button
              @click="sortBy = 'hot'; filterPosts()"
              :class="[
                'px-4 py-2 rounded-xl text-sm font-medium transition-all',
                sortBy === 'hot'
                  ? 'bg-purple-100 text-purple-700'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              ]"
            >
              最热门
            </button>
          </div>
        </div>
      </div>

      <div class="space-y-4">
        <div
          v-for="post in filteredPosts"
          :key="post.id"
          class="bg-white rounded-2xl shadow-sm p-6 hover:shadow-lg transition-shadow"
        >
          <div class="flex items-start justify-between">
            <div class="flex-1">
              <div class="flex items-center gap-2 mb-3">
                <span :class="['px-3 py-1 rounded-full text-xs font-medium', getCompanyColor(post.company)]">
                  {{ post.company }}
                </span>
                <span class="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                  {{ post.position }}
                </span>
              </div>
              
              <h3 class="text-xl font-semibold text-gray-900 mb-2 hover:text-purple-600 cursor-pointer">
                {{ post.title }}
              </h3>
              
              <p class="text-gray-600 text-sm mb-4 line-clamp-2">
                {{ post.content }}
              </p>

              <div class="flex flex-wrap gap-2 mb-4">
                <span
                  v-for="tag in post.tags"
                  :key="tag"
                  class="px-2 py-1 bg-purple-50 text-purple-600 rounded-lg text-xs"
                >
                  #{{ tag }}
                </span>
              </div>

              <div class="flex items-center gap-6 text-sm text-gray-500">
                <div class="flex items-center gap-2">
                  <div class="w-6 h-6 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full flex items-center justify-center text-white text-xs">
                    {{ post.avatar }}
                  </div>
                  {{ post.author }}
                </div>
                <div class="flex items-center gap-1">
                  <Clock class="w-4 h-4" />
                  {{ post.time }}
                </div>
                <div class="flex items-center gap-1">
                  <Eye class="w-4 h-4" />
                  {{ post.views }}
                </div>
                <div class="flex items-center gap-1">
                  <Heart class="w-4 h-4" />
                  {{ post.likes }}
                </div>
              </div>
            </div>

            <div class="flex flex-col gap-2 ml-4">
              <button class="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-xl transition-all">
                <Bookmark class="w-5 h-5" />
              </button>
              <button class="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-xl transition-all">
                <Share2 class="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-8 text-center">
        <button class="px-8 py-3 border-2 border-purple-600 text-purple-600 rounded-xl font-medium hover:bg-purple-50 transition-colors flex items-center justify-center gap-2 mx-auto">
          查看更多
          <ChevronRight class="w-5 h-5" />
        </button>
      </div>

      <div class="mt-12 bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl p-8 text-white">
        <div class="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 class="text-xl font-semibold mb-2">分享您的面试经验</h3>
            <p class="opacity-90">帮助更多求职者，获得积分奖励</p>
          </div>
          <button class="bg-white text-purple-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors flex items-center gap-2">
            <ThumbsUp class="w-5 h-5" />
            发布面经
          </button>
        </div>
      </div>
    </div>
  </div>
</template>