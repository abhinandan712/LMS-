@echo off
echo ================================
echo LMS System - Installation Script
echo ================================
echo.

echo [1/4] Installing Backend Dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Backend installation failed!
    pause
    exit /b 1
)
echo Backend dependencies installed successfully!
echo.

echo [2/4] Installing Frontend Dependencies...
cd ..\frontend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Frontend installation failed!
    pause
    exit /b 1
)
echo Frontend dependencies installed successfully!
echo.

echo [3/4] Checking MongoDB...
echo Please ensure MongoDB is running on your system.
echo.

echo [4/4] Setup Complete!
echo.
echo ================================
echo Next Steps:
echo ================================
echo 1. Start MongoDB (if not running)
echo 2. Open terminal 1: cd backend && npm start
echo 3. Open terminal 2: cd frontend && npm start
echo 4. Open browser: http://localhost:3000
echo.
echo For detailed instructions, see QUICKSTART.md
echo ================================
pause
