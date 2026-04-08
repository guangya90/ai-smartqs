@echo off
echo ========================================
echo AI_SmartQS 部署脚本
echo ========================================
echo.

REM 切换到项目目录
cd /d "D:\AI_Product\AI_SmartQS"

REM 检查是否在正确的目录
if not exist "package.json" (
    echo 错误：未找到 package.json 文件
    echo 请确保在正确的项目目录中
    pause
    exit /b 1
)

echo 1. 检查 Git 状态...
git status
echo.

echo 2. 添加所有更改...
git add .
echo.

echo 3. 提交更改...
set /p commit_msg="请输入提交信息（按 Enter 使用默认信息）: "
if "%commit_msg%"=="" (
    set commit_msg="Update for deployment %date% %time%"
)
git commit -m %commit_msg%
echo.

echo 4. 推送到 GitHub...
git push origin main
echo.

echo 5. 检查远程仓库配置...
git remote -v
echo.

echo ========================================
echo 部署步骤完成！
echo.
echo 接下来请：
echo 1. 访问 https://vercel.com
echo 2. 使用 GitHub 账号登录
echo 3. 点击 "New Project"
echo 4. 选择 "Import Git Repository"
echo 5. 选择你的 ai-smartqs 仓库
echo 6. Vercel 会自动部署你的应用
echo.
echo 部署完成后，你会获得一个类似 https://ai-smartqs.vercel.app 的 URL
echo ========================================
pause