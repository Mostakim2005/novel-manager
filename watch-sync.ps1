<#
.SYNOPSIS
    Real-time background watcher and automatic debounced sync daemon for Novel-Writing.
.DESCRIPTION
    Monitors the Novel workspace for file changes, debounces rapid edits (e.g., while writing in Obsidian),
    and automatically triggers sync.ps1 silently. Also runs a periodic remote pull every 15 minutes.
.PARAMETER DebounceSeconds
    Seconds to wait after the last file edit before committing & pushing. Defaults to 60.
.PARAMETER PollIntervalSeconds
    Seconds between change-detection checks. Defaults to 5.
#>

[CmdletBinding()]
param(
    [int]$DebounceSeconds = 60,
    [int]$PollIntervalSeconds = 5
)

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
Set-Location $ScriptDir

$SyncScript = Join-Path $ScriptDir "sync.ps1"
$LogFile = Join-Path $ScriptDir "sync.log"

function Write-DaemonLog([string]$msg) {
    $time = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
    $line = "[$time] [DAEMON] $msg"
    try {
        Add-Content -LiteralPath $LogFile -Value $line -ErrorAction SilentlyContinue
    } catch {}
}

Write-DaemonLog "=== Real-time auto-sync daemon started (PID: $PID, Debounce: ${DebounceSeconds}s) ==="
Write-DaemonLog "Monitoring workspace: $ScriptDir"

$lastChangeTime = [DateTime]::MinValue
$pendingSync = $false
$lastPeriodicPull = [DateTime]::UtcNow
$lastKnownStatus = ""

while ($true) {
    Start-Sleep -Seconds $PollIntervalSeconds
    $now = [DateTime]::UtcNow

    try {
        $statusRaw = git status --porcelain
        $status = if ($statusRaw) { ($statusRaw -join "`n").Trim() } else { "" }
        $hasChanges = [bool]$status

        if ($hasChanges) {
            # Reset debounce timer if new changes appeared
            if ($status -ne $lastKnownStatus) {
                $lastKnownStatus = $status
                $lastChangeTime = $now
                if (-not $pendingSync) {
                    Write-DaemonLog "Local edits detected. Debouncing for ${DebounceSeconds}s..."
                    $pendingSync = $true
                }
            }

            # Check if debounce window elapsed
            if ($pendingSync -and (($now - $lastChangeTime).TotalSeconds -ge $DebounceSeconds)) {
                Write-DaemonLog "Debounce window elapsed (${DebounceSeconds}s). Triggering auto-sync..."
                $pendingSync = $false
                $lastKnownStatus = ""

                & powershell.exe -NoProfile -ExecutionPolicy Bypass -File $SyncScript -Silent

                $lastPeriodicPull = [DateTime]::UtcNow
            }
        } else {
            $pendingSync = $false
            $lastKnownStatus = ""

            # Periodic pull every 15 minutes if idle
            if (($now - $lastPeriodicPull).TotalMinutes -ge 15) {
                $lastPeriodicPull = [DateTime]::UtcNow
                Write-DaemonLog "Periodic 15-minute check: pulling remote updates..."
                & powershell.exe -NoProfile -ExecutionPolicy Bypass -File $SyncScript -Silent
            }
        }
    } catch {
        Write-DaemonLog "[ERROR] $($_.Exception.Message)"
    }
}
