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

$ErrorActionPreference = "Stop"
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
Set-Location $ScriptDir

Write-Host "`n=== [Novel-Writing Sync Engine] ===" -ForegroundColor Cyan
Write-Host "Workspace: $ScriptDir" -ForegroundColor Gray

# 1. Verify Git Installation
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "[ERROR] Git is not installed or not in PATH." -ForegroundColor Red
    exit 1
}

# 2. Fetch Remote Changes
Write-Host "`n[1/4] Fetching remote state from origin..." -ForegroundColor Yellow
try {
    git fetch origin main 2>&1 | Out-Null
} catch {
    Write-Host "[WARNING] Could not fetch from remote. Check internet connection or credentials." -ForegroundColor Red
}

# 3. Pull Upstream with Rebase & Auto-stash
Write-Host "[2/4] Pulling remote updates..." -ForegroundColor Yellow
$pullOutput = git pull --rebase --autostash origin main 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "[ERROR] Conflict or pull issue occurred:" -ForegroundColor Red
    Write-Host $pullOutput -ForegroundColor Red
    exit $LASTEXITCODE
} else {
    Write-Host "  -> Up to date with remote." -ForegroundColor Green
}

# 4. Check Local Changes
Write-Host "[3/4] Checking local working directory..." -ForegroundColor Yellow
$status = git status --porcelain
if ($status) {
    Write-Host "  -> Local changes detected:" -ForegroundColor Magenta
    git status -s

    git add -A

    if (-not $Message) {
        $timestamp = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
        $Message = "Auto-sync: story & engine updates ($timestamp)"
    }

    Write-Host "  -> Committing changes: '$Message'..." -ForegroundColor Cyan
    git commit -m "$Message" | Out-Null
    Write-Host "  -> Committed successfully." -ForegroundColor Green
} else {
    Write-Host "  -> Working tree clean. No local modifications to commit." -ForegroundColor Green
}

# 5. Push to GitHub
Write-Host "[4/4] Pushing to origin/main..." -ForegroundColor Yellow
$pushOutput = git push origin main 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "[ERROR] Push failed:" -ForegroundColor Red
    Write-Host $pushOutput -ForegroundColor Red
    exit $LASTEXITCODE
} else {
    Write-Host "  -> Push completed successfully." -ForegroundColor Green
}

Write-Host "`n=== Sync Complete! Everything is in sync with GitHub ===`n" -ForegroundColor Cyan
