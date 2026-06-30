# 部署指南

## 职来职往 - AI求职陪练平台 Demo

本Demo专为TRAE AI创造力大赛展示使用。

---

## 🚀 快速部署选项

### 方案一：Vercel 部署（推荐）

1. **安装 Vercel CLI**
```bash
npm i -g vercel
```

2. **部署项目**
```bash
cd d:\Desktop\创意大赛\project
vercel
```

3. **按照提示操作**
   - 选择项目目录
   - 确认项目名称
   - 选择生产部署

部署完成后会获得一个永久URL，如：`https://zhi-lai-zhi-wang.vercel.app`

---

### 方案二：Netlify 部署

1. **构建项目**
```bash
cd d:\Desktop\创意大赛\project
npm run build
```

2. **上传到 Netlify**
   - 访问 [netlify.com](https://netlify.com)
   - 点击 "Add new site" → "Deploy manually"
   - 上传 `dist` 文件夹

---

### 方案三：GitHub Pages

1. **创建 GitHub 仓库**
2. **推送代码**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/zhi-lai-zhi-wang.git
git push -u origin main
```

3. **启用 GitHub Pages**
   - Settings → Pages → Source: `gh-pages` branch

---

## 📦 本地预览

```bash
cd d:\Desktop\创意大赛\project
npm run dev
```

访问：`http://localhost:5173`

---

## 🔧 项目信息

- **技术栈**: Vue 3 + TypeScript + Tailwind CSS
- **构建工具**: Vite
- **路由**: Vue Router 4
- **状态管理**: Pinia

---

## 📝 Demo 特性

| 功能 | 说明 |
|------|------|
| 首页 | 产品介绍、数字动画、用户好评 |
| 模拟面试 | AI对话、打字效果、实时反馈 |
| 简历优化 | AI分析、评分系统、优化建议 |
| 弱点诊断 | 四维测评、进度追踪 |
| 谈薪指导 | 薪资查询、行业数据 |
| 面经社区 | 帖子列表、筛选排序 |

---

## 🎯 大赛展示建议

1. **演示首页动画效果**
2. **体验模拟面试AI对话**
3. **展示简历优化功能**
4. **介绍各功能模块**

---

## 📧 联系方式

TRAE AI 创造力大赛参赛作品