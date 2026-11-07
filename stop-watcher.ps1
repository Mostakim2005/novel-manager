<#
.SYNOPSIS
    Stops any running instances of watch-sync.ps1 daemon.
#>

$processes = Get-CimInstance Win32_Process | Where-Object {
    $_.Name -match 'powershell' -and $_.CommandLine -match 'watch-sync\.ps1'
}

if ($processes) {
    foreach ($p in $processes) {
        Stop-Process -Id $p.ProcessId -Force
        Write-Host "Stopped watch-sync daemon (PID $($p.ProcessId))" -ForegroundColor Green
    }
} else {
    Write-Host "No active watch-sync daemon found." -ForegroundColor Yellow
}
