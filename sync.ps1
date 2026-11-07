<#
.SYNOPSIS
    Automated bidirectional sync script for Novel-Writing engine and story repository.
.DESCRIPTION
    Pulls upstream updates from GitHub (Mostakim2005/Novel-Writing), stages any local
    engine or story changes, creates a timestamped commit, and pushes to remote.
    Also synchronizes secondary clone in Agentic Harness if present.
.PARAMETER Message
    Optional custom commit message. If omitted, generates an automated timestamped message.
.PARAMETER Silent
    Suppresses console output and logs solely to sync.log (used by background tasks).
#>

[CmdletBinding()]
param(
    [string]$Message = "",
    [switch]$Silent
)

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
Set-Location $ScriptDir

$LogFile = Join-Path $ScriptDir "sync.log"
$env:GIT_REDIRECT_STDERR = "2>&1"

function Log-Sync([string]$text, [string]$color = "White") {
    $time = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
    $logLine = "[$time] $text"
    if (-not $Silent) {
        Write-Host $text -ForegroundColor $color
    }
    try {
        Add-Content -LiteralPath $LogFile -Value $logLine -ErrorAction SilentlyContinue
    } catch {}
}

# Trim log file if it exceeds 500 lines
if (Test-Path -LiteralPath $LogFile) {
    try {
        $lines = Get-Content -LiteralPath $LogFile -Tail 500 -ErrorAction SilentlyContinue
        Set-Content -LiteralPath $LogFile -Value $lines -ErrorAction SilentlyContinue
    } catch {}
}

Log-Sync "=== [Novel-Writing Sync Engine] Starting ===" "Cyan"

# 1. Verify Git Installation
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Log-Sync "[ERROR] Git is not installed or not in PATH." "Red"
    exit 1
}

# 2. Fetch Remote Changes
Log-Sync "[1/4] Fetching remote state from origin..." "Yellow"
& git fetch origin main
if ($LASTEXITCODE -ne 0) {
    Log-Sync "[WARNING] Could not fetch from remote. Check internet connection or credentials." "Red"
} else {
    Log-Sync "  -> Remote state fetched." "Green"
}

# 3. Pull Upstream with Rebase & Auto-stash
Log-Sync "[2/4] Pulling remote updates..." "Yellow"
& git pull --rebase --autostash origin main
if ($LASTEXITCODE -ne 0) {
    Log-Sync "[ERROR] Issue occurred during pull. Please resolve manually." "Red"
    exit $LASTEXITCODE
} else {
    Log-Sync "  -> Up to date with remote." "Green"
}

# 4. Check Local Changes
Log-Sync "[3/4] Checking local working directory..." "Yellow"
$status = & git status --porcelain
if ($status) {
    Log-Sync "  -> Local changes detected in workspace." "Magenta"
    & git add -A

    if (-not $Message) {
        $timestamp = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
        $Message = "Auto-sync: story & engine updates ($timestamp)"
    }

    Log-Sync "  -> Committing: '$Message'..." "Cyan"
    & git commit -m "$Message"
    if ($LASTEXITCODE -eq 0) {
        Log-Sync "  -> Committed successfully." "Green"
    }
} else {
    Log-Sync "  -> Working tree clean. No local modifications to commit." "Green"
}

# 5. Push to GitHub
Log-Sync "[4/4] Pushing to origin/main..." "Yellow"
& git push origin main
if ($LASTEXITCODE -ne 0) {
    Log-Sync "[ERROR] Push failed. Check credentials or remote state." "Red"
    exit $LASTEXITCODE
} else {
    Log-Sync "  -> Push completed successfully." "Green"
}

# 6. Secondary Sync: Agentic Harness clone (if exists)
$SecondaryDir = "C:\Users\kazir\Documents\Agentic Harness\Novel Writing"
if (Test-Path -LiteralPath $SecondaryDir) {
    try {
        & git -C $SecondaryDir fetch origin main 2>&1 | Out-Null
        & git -C $SecondaryDir pull --rebase --autostash origin main 2>&1 | Out-Null
        Log-Sync "  -> Synced secondary clone at Agentic Harness\Novel Writing." "Green"
    } catch {}
}

Log-Sync "=== Sync Complete! Workspace and GitHub in sync ===`n" "Cyan"
