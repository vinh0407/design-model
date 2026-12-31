param(
  [int]$Port = 8888,
  [string]$InstallDir = "$env:USERPROFILE\design-model",
  [switch]$NoBrowser
)

$ErrorActionPreference = 'Stop'

Write-Host "`n=== Design Model - Quick Setup ===" -ForegroundColor Cyan

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Error "Node.js >= 18 is required. Install from https://nodejs.org/ and try again."
}

$nodeMajor = [int]((node -v).TrimStart('v').Split('.')[0])
if ($nodeMajor -lt 18) {
  Write-Error "Node.js >= 18 is required (found $(node -v))."
}

$workDir = if (Test-Path (Join-Path $PSScriptRoot "server.js")) {
  $PSScriptRoot
} else {
  if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Error "Git is required to clone the repository."
  }
  if (Test-Path (Join-Path $InstallDir ".git")) {
    Write-Host "Updating existing repo in $InstallDir..." -ForegroundColor Yellow
    git -C $InstallDir pull --ff-only
  } else {
    Write-Host "Cloning Design Model to $InstallDir..." -ForegroundColor Yellow
    git clone https://github.com/vinh0407/design-model.git $InstallDir
  }
  $InstallDir
}

$url = "http://127.0.0.1:$Port"
Write-Host "Starting Design Model at $url ..." -ForegroundColor Green

if (-not $NoBrowser) {
  Start-Job -ScriptBlock {
    param($u)
    Start-Sleep -Seconds 1
    Start-Process $u
  } -ArgumentList $url | Out-Null
}

$env:PORT = "$Port"
Push-Location $workDir
try {
  node server.js
} finally {
  Pop-Location
}
