. "$PSScriptRoot\ResumeSite.Common.ps1"

$existing = Get-ResumeSitePid
if ($null -ne $existing) {
    Write-Host "Resume EU is already running as process $existing."
    Write-Host "Local URL: http://localhost:$Port/"
    exit 0
}

New-Item -ItemType Directory -Force -Path (Join-Path $Root ".run") | Out-Null
$python = Join-Path $Root ".venv\Scripts\python.exe"
if (-not (Test-Path $python)) {
    $python = (Get-Command python -ErrorAction SilentlyContinue).Source
}
if (-not $python) { throw "Python runtime not found. Install Python 3.11+ or create .venv." }

& $python (Join-Path $Root "app\build.py")

$listener = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue
if ($listener) {
    $owners = $listener.Owners | Sort-Object -Unique
    Write-Warning "Port $Port is occupied by process ID(s): $($owners -join ', ')"
    exit 1
}

$arguments = "-m http.server $Port --directory `"$Root\dist`""
$process = Start-Process -FilePath $python -ArgumentList $arguments -WorkingDirectory $Root -PassThru -WindowStyle Hidden
Set-Content -Path $PidFile -Value $process.Id -Encoding ASCII
Start-Sleep -Seconds 1
$response = Invoke-WebRequest -Uri "http://localhost:$Port/" -UseBasicParsing -TimeoutSec 5 -ErrorAction SilentlyContinue
if (-not $response) { throw "Website did not become reachable on port $Port." }

Write-Host "Resume EU started (PID $($process.Id))."
Write-Host "Local URL: http://localhost:$Port/"
