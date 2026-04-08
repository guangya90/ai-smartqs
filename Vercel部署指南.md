# Vercel 部署指南

## 🚀 快速部署到 Vercel

### 方法一：通过 Vercel CLI（推荐）

#### Step 1: 安装 Vercel CLI

```powershell
npm install -g vercel
```

#### Step 2: 登录 Vercel

```powershell
cd D:\AI_Product\AI_SmartQS
vercel login
```

#### Step 3: 部署项目

```powershell
# 开发环境部署
vercel

# 生产环境部署
vercel --prod
```

---

### 方法二：通过 GitHub（推荐）

#### Step 1: 初始化 Git 仓库

```powershell
cd D:\AI_Product\AI_SmartQS
git init
git add .
git commit -m "Initial commit: AI SmartQS"
```

#### Step 2: 推送到 GitHub

```powershell
# 创建 GitHub 仓库后
git remote add origin https://github.com/你的用户名/AI_SmartQS.git
git branch -M main
git push -u origin main
```

#### Step 3: 在 Vercel 导入项目

1. 访问 https://vercel.com
2. 点击 "New Project"
3. 选择 GitHub 仓库
4. 点击 "Import"
5. 点击 "Deploy"

---

## 📁 Vercel 项目结构

```
AI_SmartQS/
├── api/
│   └── index.js          # Serverless Function
├── index.html            # 前端页面
├── vercel.json           # Vercel 配置
├── package.json          # 项目配置
└── README.md             # 项目说明
```

---

## ⚙️ Vercel 配置说明

### vercel.json

```json
{
  "version": 2,
  "name": "ai-smartqs",
  "builds": [
    {
      "src": "api/**/*.js",
      "use": "@vercel/node"
    },
    {
      "src": "index.html",
      "use": "@vercel/static"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "/api/$1"
    },
    {
      "src": "/(.*)",
      "dest": "/$1"
    }
  ]
}
```

---

## 🔗 部署后的访问地址

部署成功后，你会获得：

- **生产地址：** `https://ai-smartqs.vercel.app`
- **预览地址：** `https://ai-smartqs-你的git分支.vercel.app`

---

## 📝 注意事项

### 1. 数据持久化

⚠️ **重要：** Vercel 是 Serverless 平台，数据存储在 `/tmp` 目录，重启后会丢失。

**解决方案：**
- 使用外部数据库（推荐）
- 使用 Vercel KV（Redis）
- 使用 Vercel Postgres

### 2. 文件上传

Vercel 不支持本地文件上传，需要使用：
- 云存储服务（如 AWS S3、阿里云 OSS）
- Vercel Blob Storage

### 3. 环境变量

在 Vercel Dashboard 中设置环境变量：
1. 进入项目设置
2. 点击 "Environment Variables"
3. 添加需要的变量

---

## 🔄 更新部署

### 自动部署

连接 GitHub 后，每次 push 都会自动部署：

```powershell
git add .
git commit -m "Update: 更新说明"
git push
```

### 手动部署

```powershell
vercel --prod
```

---

## 📊 查看部署状态

### 通过 CLI

```powershell
vercel list
vercel inspect
```

### 通过 Dashboard

访问 https://vercel.com/dashboard

---

## 🐛 常见问题

### Q1: 部署失败？

**A:** 
1. 检查 `vercel.json` 配置
2. 检查 API 路由是否正确
3. 查看 Vercel Dashboard 的错误日志

### Q2: API 无法访问？

**A:** 
1. 确认 API 路由配置正确
2. 检查 CORS 设置
3. 确认函数没有语法错误

### Q3: 数据丢失？

**A:** 
Vercel 是无状态平台，需要使用外部数据库：
- Vercel KV
- Vercel Postgres
- MongoDB Atlas
- Supabase

---

## 🎯 推荐配置

### 使用 Vercel KV（Redis）

```powershell
# 安装 Vercel KV
npm install @vercel/kv
```

### 使用 Vercel Postgres

```powershell
# 安装 Vercel Postgres
npm install @vercel/postgres
```

---

## 📞 技术支持

如有问题：
1. 查看 Vercel 文档：https://vercel.com/docs
2. 查看部署日志
3. 联系开发团队

---

## 🎉 部署成功后

1. **测试功能** - 访问生产地址测试所有功能
2. **配置域名** - 可以绑定自定义域名
3. **监控性能** - 在 Dashboard 查看性能指标
4. **设置告警** - 配置部署失败通知

---

**准备好部署了吗？开始吧！** 🚀
