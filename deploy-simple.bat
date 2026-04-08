@echo off
echo AI_SmartQS 一键部署脚本
echo ============================
echo.

cd /d "D:\AI_Product\AI_SmartQS"

echo 正在推送代码到 GitHub...
git add .
git commit -m "Deploy to Vercel - %date% %time%"
git push origin main

echo.
echo ✓ 代码已推送到 GitHub！
echo.
echo 请按以下步骤完成部署：
echo 1. 访问 https://vercel.com
echo 2. 用 GitHub 账号登录
echo 3. 点击 "New Project"
echo 4. 选择 "Import Git Repository"
echo 5. 授权后选择 ai-smartqs 仓库
echo 6. 点击 "Deploy"
echo.
echo 部署完成后，你的网站将在几分钟内上线！
pause