. "$PSScriptRoot\ResumeSite.Common.ps1"
Stop-ResumeSiteInstance
$remaining = Get-ResumeSitePid
if ($null -ne $remaining) { exit 1 }
Write-Host "Resume EU stopped."
