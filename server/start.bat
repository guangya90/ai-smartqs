@echo off
echo ========================================
echo   AI SmartQS Server
echo ========================================
echo.

cd /d "%~dp0"

echo [1/2] Checking Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js not found! Please install Node.js first.
    pause
    exit /b 1
)

echo [2/2] Starting server...
echo.
echo Server will start at: http://localhost:3000
echo Data file: %cd%\data\questions.json
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.

node server.js

pause
