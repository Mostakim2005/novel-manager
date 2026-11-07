<#
.SYNOPSIS
    Unregisters the background Windows Scheduled Task for Novel-Writing auto-sync.
#>

$TaskName = "NovelWriting-AutoSync"
try {
    Unregister-ScheduledTask -TaskName $TaskName -Confirm:$false -ErrorAction Stop
    Write-Host "[SUCCESS] Scheduled Task '$TaskName' removed." -ForegroundColor Green
} catch {
    Write-Host "[INFO] Task '$TaskName' was not found or already removed." -ForegroundColor Yellow
}
