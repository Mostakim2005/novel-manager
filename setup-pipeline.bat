@echo off
setlocal EnableDelayedExpansion

:: Lock working directory to script location
cd /d "%~dp0"

:: Get story slug from command argument or prompt
set "STORY_NAME=%~1"
set "CLI_MODE=1"

if "%STORY_NAME%"=="" (
    set "CLI_MODE=0"
    echo ========================================================
    echo   Story-Agnostic Pipeline Generator
    echo ========================================================
    echo.
    set /p "STORY_NAME=Story folder slug (e.g. my-story): "
)

if "%STORY_NAME%"=="" (
    echo [ERROR] No story name provided. Exiting.
    exit /b 1
)

:: Clean spaces into hyphens
set "STORY_NAME=%STORY_NAME: =-%"
set "STORY_DIR=stories\%STORY_NAME%"

echo.
echo Initializing story workspace: %STORY_DIR%

:: 1. Create story and subfolder directories
for %%D in (
    "%STORY_DIR%"
    "%STORY_DIR%\chars"
    "%STORY_DIR%\factions"
    "%STORY_DIR%\chapters"
    "%STORY_DIR%\summaries"
    "%STORY_DIR%\archive"
) do (
    if not exist "%%~D" (
        mkdir "%%~D"
        echo [FOLDER CREATED] %%~D
    )
)

:: 2. Copy root story templates (never overwrites existing)
for %%F in (
    "bible.md"
    "plot.md"
    "chapter-summaries.md"
    "director-queue.md"
    "handoff.md"
    "audit-report.md"
    "public-roster.md"
    "side-plots.md"
) do (
    if not exist "%STORY_DIR%\%%~F" (
        copy /y "framework\templates\%%~F" "%STORY_DIR%\%%~F" >nul
        echo [INIT TEMPLATE]  %STORY_DIR%\%%~F
    ) else (
        echo [SKIPPED-EXISTS] %STORY_DIR%\%%~F
    )
)

:: 3. Copy templates directly into their specific subfolders
if not exist "%STORY_DIR%\chars\char-sheet.md" (
    copy /y "framework\templates\char-sheet.md" "%STORY_DIR%\chars\char-sheet.md" >nul
    echo [INIT TEMPLATE]  %STORY_DIR%\chars\char-sheet.md
)
if not exist "%STORY_DIR%\factions\faction-sheet.md" (
    copy /y "framework\templates\faction-sheet.md" "%STORY_DIR%\factions\faction-sheet.md" >nul
    echo [INIT TEMPLATE]  %STORY_DIR%\factions\faction-sheet.md
)
if not exist "%STORY_DIR%\chapters\chapter.md" (
    copy /y "framework\templates\chapter.md" "%STORY_DIR%\chapters\chapter.md" >nul
    echo [INIT TEMPLATE]  %STORY_DIR%\chapters\chapter.md
)

echo.
echo ========================================================
echo   Pipeline Setup Complete: %STORY_DIR%
echo ========================================================
if "%CLI_MODE%"=="0" pause
exit /b 0
