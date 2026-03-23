@echo off
title LMS System Startup
color 0A

echo ============================================
echo    LMS SYSTEM - COMPLETE STARTUP
echo ============================================
echo.

echo [1/3] Starting MongoDB...
net start MongoDB 2>nul
if %errorlevel% neq 0 (
    echo MongoDB service not available. Please start manually:
    echo    1. Open new Command Prompt
    echo    2. Run: mongod
    echo.
    echo Press any key after MongoDB is running...
    pause >nul
)
echo MongoDB: OK
echo.

echo [2/3] Starting Backend Server...
cd backend
start "LMS Backend" cmd /k "npm start"
echo Backend: Starting...
echo Wait 5 seconds for backend to initialize...
timeout /t 5 /nobreak >nul
echo.

echo [3/3] Starting Frontend Server...
cd ..\frontend
start "LMS Frontend" cmd /k "npm start"
echo Frontend: Starting...
echo.

echo ============================================
echo    STARTUP COMPLETE!
echo ============================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Browser will open automatically in a few seconds...
echo.
echo Keep all windows open while using the LMS!
echo Press Ctrl+C in each window to stop servers.
echo.
echo ============================================
pause
