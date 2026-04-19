@echo off
REM Nexus Hostels - Full-Stack Server Start Script
REM This script starts both backend and frontend servers with automatic port cleanup

setlocal enabledelayedexpansion

echo.
echo ================================================
echo  Nexus Hostels - Full-Stack Application
echo ================================================
echo.

REM Colors don't work in batch, so using text
echo [*] Cleaning up old processes...

REM Kill any processes on port 5000 (backend)
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5000') do (
    echo [*] Terminating process on port 5000
    taskkill /PID %%a /F >nul 2>&1
)

REM Kill any processes on port 5173 (frontend)
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5173') do (
    echo [*] Terminating process on port 5173
    taskkill /PID %%a /F >nul 2>&1
)

echo [*] Port cleanup complete.
echo.

REM Start Backend Server
echo [*] Starting Backend Server (http://localhost:5000)
start "Nexus Hostels - Backend" cmd /k "cd /d c:\Users\Administrator\harinihostel\backend && npm run dev"

REM Wait for backend to start
echo [*] Waiting 3 seconds for backend to initialize...
timeout /t 3 /nobreak > nul

REM Start Frontend Server
echo [*] Starting Frontend Server (http://localhost:5173)
start "Nexus Hostels - Frontend" cmd /k "cd /d c:\Users\Administrator\harinihostel\frontend && npm run dev"

echo.
echo ================================================
echo [SUCCESS] Both servers started!
echo ================================================
echo.
echo Backend  : http://localhost:5000
echo Frontend : http://localhost:5173
echo.
echo To stop the servers, close the terminal windows.
echo Press any key to close this window...
pause > nul