# sync-to-st.ps1 - Idempotent 1-command deployer from novel-manager into SillyTavern
param(
    [string]$StRoot = "E:\SillyTavern",
    [string]$User = "default-user"
)

$ErrorActionPreference = "Stop"

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$nmRoot = Resolve-Path (Join-Path $scriptDir "..")
$dataDir = Join-Path $StRoot "data\$User"

Write-Host "==> Deploying Novel Manager & SillyTavern Automation Stack" -ForegroundColor Cyan
Write-Host "    Source: $nmRoot"
Write-Host "    Target: $StRoot ($dataDir)"

# 1. Server Plugin: st-cli-bridge
$pluginSrc = Join-Path $scriptDir "plugin\st-cli-bridge"
$pluginDst = Join-Path $StRoot "plugins\st-cli-bridge"
if (Test-Path $pluginSrc) {
    New-Item -ItemType Directory -Force -Path $pluginDst | Out-Null
    Copy-Item -Path "$pluginSrc\*" -Destination $pluginDst -Recurse -Force
    Write-Host "  [OK] Server Plugin deployed -> $pluginDst" -ForegroundColor Green
}

# 2. UI Extension: st-cli-bridge
$extBridgeSrc = Join-Path $scriptDir "extension\st-cli-bridge"
$extBridgeDst = Join-Path $dataDir "extensions\st-cli-bridge"
if (Test-Path $extBridgeSrc) {
    New-Item -ItemType Directory -Force -Path $extBridgeDst | Out-Null
    Copy-Item -Path "$extBridgeSrc\*" -Destination $extBridgeDst -Recurse -Force
    Write-Host "  [OK] UI Extension bridge deployed -> $extBridgeDst" -ForegroundColor Green
}

# 3. UI Extension: novel-manager-st
$extNmSrc = Join-Path $scriptDir "extension\novel-manager-st"
$extNmDst = Join-Path $dataDir "extensions\novel-manager-st"
if (Test-Path $extNmSrc) {
    New-Item -ItemType Directory -Force -Path $extNmDst | Out-Null
    Copy-Item -Path "$extNmSrc\*" -Destination $extNmDst -Recurse -Force
    Write-Host "  [OK] Novel Manager UI Extension deployed -> $extNmDst" -ForegroundColor Green
}

# 3b. UI Extension: nanogpt-media-studio
$extMediaSrc = Join-Path $scriptDir "extension\nanogpt-media-studio"
$extMediaDst = Join-Path $dataDir "extensions\nanogpt-media-studio"
if (Test-Path $extMediaSrc) {
    New-Item -ItemType Directory -Force -Path $extMediaDst | Out-Null
    Copy-Item -Path "$extMediaSrc\*" -Destination $extMediaDst -Recurse -Force
    Write-Host "  [OK] NanoGPT Media Studio Extension deployed -> $extMediaDst" -ForegroundColor Green
}

# 4. Presets
$presetSrc = Join-Path $scriptDir "presets"
$presetDst = Join-Path $dataDir "OpenAI Settings"
if (Test-Path $presetSrc) {
    New-Item -ItemType Directory -Force -Path $presetDst | Out-Null
    Copy-Item -Path "$presetSrc\*" -Destination $presetDst -Force
    Write-Host "  [OK] Presets deployed -> $presetDst" -ForegroundColor Green
}

# 5. Model Tiers Registry
$tierSrc = Join-Path $scriptDir "config-templates\model-tiers.json"
$tierDst = Join-Path $dataDir "novel-manager-tiers.json"
if (Test-Path $tierSrc) {
    Copy-Item -Path $tierSrc -Destination $tierDst -Force
    Write-Host "  [OK] Model Tiers Registry deployed -> $tierDst" -ForegroundColor Green
}

# 5b. Portable Paths Config (eliminates hardcoded user paths in JS)
$pathsDst = Join-Path $dataDir "novel-manager-paths.json"
$pathsObj = @{
    novel_manager_root = $nmRoot.Path
    st_root = $StRoot
    user = $User
} | ConvertTo-Json -Depth 3
# Write UTF-8 without BOM to avoid Node JSON.parse failures
[System.IO.File]::WriteAllText($pathsDst, $pathsObj, [System.Text.UTF8Encoding]::new($false))
Write-Host "  [OK] Portable paths config written -> $pathsDst" -ForegroundColor Green

# 6. Global CLI Wrapper (st-cli.cmd)
$localBin = Join-Path $env:USERPROFILE ".local\bin"
New-Item -ItemType Directory -Force -Path $localBin | Out-Null
$cmdPath = Join-Path $localBin "st-cli.cmd"
$cliPy = Join-Path $scriptDir "st-cli\cli.py"
"@echo off`r`npython `"$cliPy`" %*`r`n" | Set-Content -Path $cmdPath -Encoding Ascii
Write-Host "  [OK] Global CLI pointer updated -> $cmdPath" -ForegroundColor Green

Write-Host "==> Deployment Complete! Reload SillyTavern (Ctrl + F5)." -ForegroundColor Cyan
