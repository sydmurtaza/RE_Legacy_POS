@echo off
REM POS System Startup Script for Windows
REM This script starts the backend and frontend services

setlocal enabledelayedexpansion

echo.
echo ==========================================
echo   POS System Startup Script
echo ==========================================
echo.

set SCRIPT_DIR=%~dp0
set BACKEND_DIR=%SCRIPT_DIR%backend
set FRONTEND_DIR=%SCRIPT_DIR%frontend
set LOG_DIR=%SCRIPT_DIR%logs

REM Create logs directory
if not exist "%LOG_DIR%" mkdir "%LOG_DIR%"

REM Check if Java is installed
where java >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Java is not installed or not in PATH
    exit /b 1
)

REM Check if Maven is installed
where mvn >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Maven is not installed or not in PATH
    exit /b 1
)

REM Check if Node.js is installed
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed or not in PATH
    exit /b 1
)

REM Check if npm is installed
where npm >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] npm is not installed or not in PATH
    exit /b 1
)

REM Kill existing processes on ports
echo [INFO] Checking for existing processes...
netstat -ano | findstr :8080 >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo [WARNING] Port 8080 is in use. Attempting to free it...
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8080') do (
        taskkill /F /PID %%a >nul 2>&1
    )
    timeout /t 2 /nobreak >nul
)

netstat -ano | findstr :3000 >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo [WARNING] Port 3000 is in use. Attempting to free it...
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3000') do (
        taskkill /F /PID %%a >nul 2>&1
    )
    timeout /t 2 /nobreak >nul
)

REM Start backend
echo.
echo [INFO] Starting Spring Boot backend...
cd /d "%BACKEND_DIR%"
start "POS Backend" cmd /c "mvn spring-boot:run > %LOG_DIR%\backend.log 2>&1"
timeout /t 5 /nobreak >nul

REM Check if frontend dependencies exist
cd /d "%FRONTEND_DIR%"
if not exist "node_modules" (
    echo [INFO] Installing frontend dependencies...
    call npm install
)

REM Start frontend
echo.
echo [INFO] Starting React frontend...
start "POS Frontend" cmd /c "npm start > %LOG_DIR%\frontend.log 2>&1"

echo.
echo ==========================================
echo   Services Started!
echo ==========================================
echo.
echo [SUCCESS] Backend: http://localhost:8080
echo [SUCCESS] Frontend: http://localhost:3000
echo.
echo [INFO] Logs are available in: %LOG_DIR%\
echo [INFO] Close the command windows to stop services
echo.

pause

