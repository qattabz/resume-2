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
    Remove-Item $PidFile -Force -ErrorAction SilentlyContinue
    return $null
}

function Stop-ResumeSiteInstance {
    $pidValue = Get-ResumeSitePid
    if ($null -eq $pidValue) {
        Write-Host "No recorded Resume EU process is running."
        return
    }

    $all = @(Get-CimInstance Win32_Process)
    $rootProcess = $all | Where-Object { $_.ProcessId -eq $pidValue } | Select-Object -First 1
    $commandLine = [string]$rootProcess.CommandLine
    if (-not $rootProcess -or -not $rootProcess.CommandLine -or
        $commandLine.IndexOf($Root, [StringComparison]::OrdinalIgnoreCase) -lt 0 -or
        $commandLine -notmatch "(?i)wrangler\.js.*\bpages dev\b.*--port\s+$Port(?:\s|$)") {
        throw "Recorded PID $pidValue is not verifiably owned by this Resume EU directory; refusing to stop it."
    }

    $tree = [System.Collections.Generic.List[object]]::new()
    $depthById = @{ "$pidValue" = 0 }
    $changed = $true
    while ($changed) {
        $changed = $false
        foreach ($process in $all) {
            $parentId = [string][int]$process.ParentProcessId
            $processId = [string][int]$process.ProcessId
            if ($depthById.ContainsKey($parentId) -and -not $depthById.ContainsKey($processId)) {
                $depthById[$processId] = $depthById[$parentId] + 1
                $tree.Add([pscustomobject]@{ ProcessId = [int]$process.ProcessId; Depth = $depthById[$processId] })
                $changed = $true
            }
        }
    }

    foreach ($process in ($tree | Sort-Object Depth -Descending)) {
        Stop-Process -Id $process.ProcessId -Force -ErrorAction SilentlyContinue
    }
    Stop-Process -Id $pidValue -Force -ErrorAction SilentlyContinue
    Start-Sleep -Milliseconds 500
    $remaining = @($depthById.Keys | ForEach-Object {
        Get-Process -Id ([int]$_) -ErrorAction SilentlyContinue
    })
    if ($remaining.Count -gt 0) {
        throw "Resume EU process tree is still running: $($remaining.Id -join ', ')."
    }
    Write-Host "Stopped Resume EU process $pidValue and its application child processes."
    if (Test-Path $PidFile) { Remove-Item $PidFile -Force }
}
