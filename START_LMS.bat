@echo off
echo Starting MongoDB...
start "MongoDB" "C:\Program Files\MongoDB\Server\8.2\bin\mongod.exe" --dbpath "C:\data\db"

echo Waiting for MongoDB to start...
ping -n 5 127.0.0.1 >nul

echo Starting Backend...
start "LMS Backend" cmd /k "cd /d "%~dp0backend" && node server.js"

echo Waiting for backend...
ping -n 4 127.0.0.1 >nul

echo Starting Frontend...
start "LMS Frontend" cmd /k "cd /d "%~dp0frontend" && npm start"

echo.
echo ==========================================
echo  LMS Website is starting up!
echo  Frontend: http://localhost:3000
echo  Backend:  http://localhost:5000
echo ==========================================
pause
