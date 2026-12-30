. "$PSScriptRoot\ResumeSite.Common.ps1"
Stop-ResumeSiteInstance
$listener = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue
if ($listener) {
    throw "Port $Port is still occupied by process ID(s): $($listener.OwningProcess -join ', ')"
}
& "$PSScriptRoot\Start-ResumeSite.ps1"
