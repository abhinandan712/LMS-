@echo off
echo ========================================
echo Starting LMS Backend Server
echo ========================================
echo.

cd backend

echo [1/2] Checking dependencies...
call npm install
echo.

echo [2/2] Starting backend server...
echo.
echo Backend will run on: http://localhost:5000
echo.
echo Keep this window open!
echo Press Ctrl+C to stop the server
echo ========================================
echo.

call npm start

pause
