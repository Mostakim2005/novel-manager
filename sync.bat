@echo off
setlocal
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0sync.ps1" %*
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [Sync encountered an error. Press any key to close...]
    pause >nul
) else (
    timeout /t 3 >nul
)
