# Vercel 部署完整指南

## 第一步：准备 GitHub 仓库

### 1.1 创建 GitHub 仓库
1. 访问 [github.com](https://github.com)
2. 登录你的账号
3. 点击右上角 "+" → "New repository"
4. 填写：
   - Repository name: `ai-smartqs`
   - Description: "冷链快递智能问答系统"
   - 选择 "Public"（推荐）或 "Private"
   - **不要勾选** "Initialize this repository with a README"
   - 点击 "Create repository"

### 1.2 配置本地 Git 远程仓库
创建仓库后，你会看到类似这样的命令：
```bash
git remote add origin https://github.com/你的用户名/ai-smartqs.git
git branch -M main
git push -u origin main
```

运行这些命令来连接本地仓库和 GitHub。

## 第二步：使用部署脚本

### 2.1 运行部署脚本
双击运行 `deploy-simple.bat`，脚本会自动：
1. 添加所有更改到 Git
2. 提交更改
3. 推送到 GitHub

### 2.2 或者手动运行命令
```bash
cd "D:\AI_Product\AI_SmartQS"
git add .
git commit -m "Deploy to Vercel"
git push origin main
```

## 第三步：在 Vercel 上部署

### 3.1 登录 Vercel
1. 访问 [vercel.com](https://vercel.com)
2. 点击 "Sign Up" 或 "Log In"
3. 选择 "Continue with GitHub"（用 GitHub 账号登录）

### 3.2 创建新项目
1. 登录后点击 "New Project"
2. 选择 "Import Git Repository"
3. 授权 Vercel 访问你的 GitHub 账号
4. 从列表中选择 `ai-smartqs` 仓库

### 3.3 配置部署
1. Vercel 会自动检测 `vercel.json` 配置
2. 项目名称：`ai-smartqs`（可以修改）
3. 框架预设：自动检测为 Static + Node.js
4. 点击 "Deploy"

## 第四步：访问你的网站

### 4.1 获取网站 URL
部署完成后，你会看到：
- 生产环境 URL：`https://ai-smartqs.vercel.app`
- 部署状态：✅ Deployed

### 4.2 测试网站
1. 打开 `https://ai-smartqs.vercel.app`
2. 测试问答功能
3. 检查 API 端点：`https://ai-smartqs.vercel.app/api/`

## 第五步：后续更新

### 5.1 更新代码
1. 修改代码后运行 `deploy-simple.bat`
2. 或者手动：
   ```bash
   git add .
   git commit -m "更新描述"
   git push origin main
   ```

### 5.2 Vercel 自动部署
- Vercel 会自动检测 GitHub 推送
- 每次推送到 `main` 分支都会触发自动部署
- 部署通常需要 1-3 分钟

## 故障排除

### 问题1：Git 推送失败
**错误**：`remote: Permission denied`
**解决**：
1. 检查 GitHub 仓库 URL：`git remote -v`
2. 确保有推送权限
3. 使用 HTTPS 而不是 SSH

### 问题2：Vercel 部署失败
**错误**：Build failed
**解决**：
1. 检查 `vercel.json` 配置
2. 确保 `package.json` 有正确的脚本
3. 查看 Vercel 部署日志

### 问题3：网站无法访问
**错误**：404 Not Found
**解决**：
1. 检查 `index.html` 文件是否存在
2. 确保 `vercel.json` 中的路由配置正确
3. 等待几分钟后重试

## 重要提示

1. **免费套餐限制**：
   - 每月 100GB 带宽
   - 100 个 Serverless 函数调用/天
   - 适合中小型项目

2. **自定义域名**：
   - 可以在 Vercel 设置中添加自定义域名
   - 需要配置 DNS 记录

3. **环境变量**：
   - 如果需要 API 密钥等敏感信息
   - 在 Vercel 项目设置中添加环境变量

## 技术支持

如果遇到问题：
1. 查看 Vercel 文档：https://vercel.com/docs
2. 检查部署日志
3. 确保所有文件都已提交到 GitHub

---
**最后更新**：2026-04-08
**项目状态**：✅ 可部署