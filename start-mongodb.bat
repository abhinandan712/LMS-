@echo off
echo Starting MongoDB...
net start MongoDB
if %errorlevel% neq 0 (
    echo MongoDB service not found. Starting manually...
    start mongod
)
pause
