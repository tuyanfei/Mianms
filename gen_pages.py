# -*- coding: utf-8 -*-
pages = ["InterviewPage", "ResumePage", "DiagnosisPage", "SalaryPage", "CommunityPage"]
for page in pages:
    title = page.replace("Page", "")
    content = """<script setup lang="ts">
const pageTitle = "{title}"
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-6xl mx-auto px-4 py-8">
      <div class="bg-white rounded-2xl shadow-sm p-8">
        <div class="text-center">
          <div class="text-6xl mb-4">🚀</div>
          <h1 class="text-2xl font-bold text-gray-900 mb-2">{{ pageTitle }}</h1>
          <p class="text-gray-600">该功能正在开发中，敬请期待！</p>
        </div>
      </div>
    </div>
  </div>
</template>""".replace("{title}", title)
    with open("d:/Desktop/创意大赛/project/src/pages/" + page + ".vue", "w", encoding="utf-8") as f:
        f.write(content)
    print(page + " created")
