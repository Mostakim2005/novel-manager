<#
.SYNOPSIS
    Real-time file system watcher and automatic debounced sync daemon.
.DESCRIPTION
    Watches the Novel workspace for file changes, debounces rapid edits (e.g., while typing in Obsidian),
    and automatically triggers sync.ps1 silently. Also runs a periodic remote pull every 15 minutes.
.PARAMETER DebounceSeconds
    Seconds to wait after the last file edit before committing & pushing. Defaults to 60.
#>

[CmdletBinding()]
param(
    [int]$DebounceSeconds = 60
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

Write-DaemonLog "Real-time auto-sync daemon started (Debounce: ${DebounceSeconds}s). Watching: $ScriptDir"

# Initialize FileSystemWatcher
$watcher = New-Object System.IO.FileSystemWatcher
$watcher.Path = $ScriptDir
$watcher.IncludeSubdirectories = $true
$watcher.EnableRaisingEvents = $true
$watcher.NotifyFilter = [System.IO.NotifyFilters]'FileName, LastWrite, DirectoryName'

# Ignore list pattern
$ignoreRegex = "(\.git|sync\.log|\.obsidian[\\/]workspace|\.trash|\.tmp|\.swp)"

$script:lastChangeTime = [DateTime]::MinValue
$script:pendingSync = $false
$script:lastPeriodicPull = [DateTime]::UtcNow

$action = {
    param($source, $event)
    $path = $event.FullPath
    if ($path -match $using:ignoreRegex) { return }

    $script:lastChangeTime = [DateTime]::UtcNow
    $script:pendingSync = $true
}

$handlers = @(
    Register-ObjectEvent $watcher "Changed" -Action $action
    Register-ObjectEvent $watcher "Created" -Action $action
    Register-ObjectEvent $watcher "Deleted" -Action $action
    Register-ObjectEvent $watcher "Renamed" -Action $action
)

try {
    while ($true) {
        Start-Sleep -Seconds 5
        $now = [DateTime]::UtcNow

        # Check if debounced changes are ready to sync
        if ($script:pendingSync) {
            $elapsed = ($now - $script:lastChangeTime).TotalSeconds
            if ($elapsed -ge $DebounceSeconds) {
                $script:pendingSync = $false
                Write-DaemonLog "Debounce window elapsed (${DebounceSeconds}s). Triggering auto-sync..."
                try {
                    & powershell.exe -NoProfile -ExecutionPolicy Bypass -File $SyncScript -Silent
                } catch {
                    Write-DaemonLog "[ERROR] Sync execution failed: $_"
                }
                $script:lastPeriodicPull = [DateTime]::UtcNow
            }
        }
        else {
            # Periodic background pull every 15 minutes if idle
            if (($now - $script:lastPeriodicPull).TotalMinutes -ge 15) {
                $script:lastPeriodicPull = [DateTime]::UtcNow
                Write-DaemonLog "Periodic 15-minute check: pulling remote updates..."
                try {
                    & git fetch origin main 2>&1 | Out-Null
                    & git pull --rebase --autostash origin main 2>&1 | Out-Null
                } catch {}
            }
        }
    }
}
finally {
    $watcher.EnableRaisingEvents = $false
    $watcher.Dispose()
    foreach ($h in $handlers) {
        Unregister-Event -SourceIdentifier $h.Name -ErrorAction SilentlyContinue
    }
    Write-DaemonLog "Real-time auto-sync daemon stopped."
}
