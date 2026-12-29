$ErrorActionPreference = "Stop"
$Script:Root = Split-Path -Parent $PSScriptRoot
$Script:Port = 8765
$Script:PidFile = Join-Path $Root ".run\resume-site.pid"

function Get-ResumeSitePid {
    if (-not (Test-Path $PidFile)) { return $null }
    $pidText = (Get-Content $PidFile -Raw).Trim()
    $value = 0
    if ([int]::TryParse($pidText, [ref]$value) -and $value -gt 0) {
        $process = Get-Process -Id $value -ErrorAction SilentlyContinue
        if ($process) { return $value }
    }
    return $null
}

function Stop-ResumeSiteInstance {
    $pidValue = Get-ResumeSitePid
    if ($null -eq $pidValue) {
        Write-Host "No recorded Resume EU process is running."
        return
    }
    try {
        Stop-Process -Id $pidValue -Force -ErrorAction Stop
        Write-Host "Stopped Resume EU process $pidValue."
    } catch {
        Write-Warning "Could not stop process ${pidValue}: $($_.Exception.Message)"
    }
    if (Test-Path $PidFile) { Remove-Item $PidFile -Force }
}
