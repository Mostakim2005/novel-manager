<#
.SYNOPSIS
    Automated bidirectional sync script for Novel-Writing engine and story repository.
.DESCRIPTION
    Pulls upstream updates from GitHub (Mostakim2005/Novel-Writing), stages any local
    engine or story changes, creates a timestamped commit, and pushes to remote.
.PARAMETER Message
    Optional custom commit message. If omitted, generates an automated timestamped message.
#>

[CmdletBinding()]
param(
    [string]$Message = ""
)

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
Set-Location $ScriptDir

# Ensure Git stderr doesn't get treated as fatal by PowerShell
$env:GIT_REDIRECT_STDERR = "2>&1"

Write-Host "`n=== [Novel-Writing Sync Engine] ===" -ForegroundColor Cyan
Write-Host "Workspace: $ScriptDir" -ForegroundColor Gray

# 1. Verify Git Installation
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "[ERROR] Git is not installed or not in PATH." -ForegroundColor Red
    exit 1
}

# 2. Fetch Remote Changes
Write-Host "`n[1/4] Fetching remote state from origin..." -ForegroundColor Yellow
& git fetch origin main
if ($LASTEXITCODE -ne 0) {
    Write-Host "[WARNING] Could not fetch from remote. Check internet connection or credentials." -ForegroundColor Red
} else {
    Write-Host "  -> Remote state fetched." -ForegroundColor Green
}

# 3. Pull Upstream with Rebase & Auto-stash
Write-Host "[2/4] Pulling remote updates..." -ForegroundColor Yellow
& git pull --rebase --autostash origin main
if ($LASTEXITCODE -ne 0) {
    Write-Host "[ERROR] Issue occurred during pull. Please resolve manually." -ForegroundColor Red
    exit $LASTEXITCODE
} else {
    Write-Host "  -> Up to date with remote." -ForegroundColor Green
}

# 4. Check Local Changes
Write-Host "[3/4] Checking local working directory..." -ForegroundColor Yellow
$status = & git status --porcelain
if ($status) {
    Write-Host "  -> Local changes detected:" -ForegroundColor Magenta
    & git status -s

    & git add -A

    if (-not $Message) {
        $timestamp = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
        $Message = "Auto-sync: story & engine updates ($timestamp)"
    }

    Write-Host "  -> Committing changes: '$Message'..." -ForegroundColor Cyan
    & git commit -m "$Message"
    if ($LASTEXITCODE -eq 0) {
        Write-Host "  -> Committed successfully." -ForegroundColor Green
    }
} else {
    Write-Host "  -> Working tree clean. No local modifications to commit." -ForegroundColor Green
}

# 5. Push to GitHub
Write-Host "[4/4] Pushing to origin/main..." -ForegroundColor Yellow
& git push origin main
if ($LASTEXITCODE -ne 0) {
    Write-Host "[ERROR] Push failed. Check credentials or remote state." -ForegroundColor Red
    exit $LASTEXITCODE
} else {
    Write-Host "  -> Push completed successfully." -ForegroundColor Green
}

Write-Host "`n=== Sync Complete! Everything is in sync with GitHub ===`n" -ForegroundColor Cyan
