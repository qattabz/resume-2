. "$PSScriptRoot\ResumeSite.Common.ps1"

function Test-ResumeSiteHealth {
    foreach ($path in @("/", "/en/")) {
        try {
            $response = Invoke-WebRequest -Uri "http://127.0.0.1:$Port$path" -UseBasicParsing -TimeoutSec 3
            if ([int]$response.StatusCode -ne 200) { return $false }
        } catch {
            return $false
        }
    }
    return $true
}

$existing = Get-ResumeSitePid
if ($null -ne $existing) {
    $existingProcess = Get-CimInstance Win32_Process -Filter "ProcessId = $existing" -ErrorAction SilentlyContinue
    $commandLine = [string]$existingProcess.CommandLine
    $belongsToSite = $commandLine.IndexOf($Root, [StringComparison]::OrdinalIgnoreCase) -ge 0 -and
        $commandLine -match "(?i)wrangler\.js.*\bpages dev\b.*--port\s+$Port(?:\s|$)"
    if ($belongsToSite -and (Test-ResumeSiteHealth)) {
        Write-Host "Resume EU is already running as process $existing."
        Write-Host "Local URL: http://127.0.0.1:$Port/"
        exit 0
    }
    if ($belongsToSite) {
        Write-Warning "Recorded Resume EU process $existing is not serving both language routes; restarting it."
        Stop-ResumeSiteInstance
    } else {
        Write-Warning "Recorded PID $existing is not a Resume EU process; leaving it untouched and clearing the stale PID record."
        Remove-Item $PidFile -Force -ErrorAction SilentlyContinue
    }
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
    $owners = $listener.OwningProcess | Sort-Object -Unique
    Write-Warning "Port $Port is occupied by process ID(s): $($owners -join ', ')"
    exit 1
}

$node = (Get-Command node -ErrorAction SilentlyContinue).Source
$wrangler = Join-Path $Root "node_modules\wrangler\bin\wrangler.js"
if (-not $node -or -not (Test-Path $wrangler)) {
    throw "Node.js and the installed Wrangler dev dependency are required. Run npm install first."
}

$arguments = "`"$wrangler`" pages dev .\dist --ip 127.0.0.1 --port $Port"
$process = Start-Process -FilePath $node -ArgumentList $arguments -WorkingDirectory $Root -PassThru -WindowStyle Hidden
Set-Content -Path $PidFile -Value $process.Id -Encoding ASCII
Start-Sleep -Seconds 3
if (-not (Test-ResumeSiteHealth)) {
    Stop-ResumeSiteInstance
    throw "Cloudflare Pages development server did not become reachable on port $Port."
}

Write-Host "Resume EU Pages Functions started (PID $($process.Id))."
Write-Host "Local URL: http://127.0.0.1:$Port/"
