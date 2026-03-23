@echo off
echo ========================================
echo Starting LMS Frontend Server
echo ========================================
echo.

cd frontend

echo [1/2] Checking dependencies...
call npm install
echo.

echo [2/2] Starting frontend server...
echo.
echo Frontend will run on: http://localhost:3000
echo Browser will open automatically
echo.
echo Keep this window open!
echo Press Ctrl+C to stop the server
echo ========================================
echo.

call npm start

pause
