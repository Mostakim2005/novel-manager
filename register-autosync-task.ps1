<#
.SYNOPSIS
    Registers a background Windows Scheduled Task for Novel-Writing auto-sync.
.DESCRIPTION
    Creates 'NovelWriting-AutoSync' task running silently every 10 minutes.
#>

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
$SyncScript = Join-Path $ScriptDir "sync.ps1"
$TaskName = "NovelWriting-AutoSync"

$action = New-ScheduledTaskAction -Execute "powershell.exe" -Argument "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$SyncScript`" -Silent"
$trigger = New-ScheduledTaskTrigger -Once -At (Get-Date) -RepetitionInterval (New-TimeSpan -Minutes 10) -RepetitionDuration (New-TimeSpan -Days 1000)
$settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -StartWhenAvailable -RunOnlyIfNetworkAvailable

try {
    Register-ScheduledTask -TaskName $TaskName -Action $action -Trigger $trigger -Settings $settings -Description "Auto-syncs Novel-Writing workspace with GitHub every 10 minutes silently" -Force | Out-Null
    Write-Host "[SUCCESS] Scheduled Task '$TaskName' registered successfully." -ForegroundColor Green
    Write-Host "The workspace will auto-sync every 10 minutes in the background." -ForegroundColor Cyan
} catch {
    Write-Host "[ERROR] Failed to register scheduled task: $($_.Exception.Message)" -ForegroundColor Red
}
