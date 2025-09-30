@echo off
echo ========================================
echo    PowerPredict - Complete System
echo ========================================
echo.
echo Starting Backend and Frontend...
echo.

start "PowerPredict Backend" cmd /k "cd /d %~dp0\backend && pip install fastapi uvicorn pydantic && python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload"

timeout /t 5 /nobreak >nul

start "PowerPredict Frontend" cmd /k "cd /d %~dp0\frontend && npm install && npm run dev"

echo.
echo ========================================
echo   Services Starting...
echo ========================================
echo.
echo Backend API: http://localhost:8000
echo Frontend: http://localhost:3000
echo.
echo Press any key to exit this window...
pause >nul
