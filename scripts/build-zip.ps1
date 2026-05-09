# Build ZIP script for Daraja Digital boilerplate
# Run in PowerShell: powershell -ExecutionPolicy Bypass -File scripts/build-zip.ps1

$VERSION = "1.0.0"
$ZIP_NAME = "daraja-digital-boilerplate-v$VERSION.zip"

Write-Host "📦 Building release ZIP for v$VERSION..." -ForegroundColor Cyan

# Clean previous builds
if (Test-Path $ZIP_NAME) {
    Remove-Item $ZIP_NAME -Force
}

# Create zip excluding dev/generated files
# Using PowerShell Compress-Archive
$excludePatterns = @(
    ".git",
    "node_modules",
    ".next",
    "prisma\dev.db",
    ".env.local",
    ".env",
    "*.log",
    ".DS_Store",
    "*.zip"
)

# Get all files except excluded ones
$files = Get-ChildItem -Recurse -File | Where-Object {
    $fullPath = $_.FullName
    $shouldExclude = $false
    
    foreach ($pattern in $excludePatterns) {
        if ($fullPath -like "*$pattern*") {
            $shouldExclude = $true
            break
        }
    }
    
    -not $shouldExclude
}

# Create the zip file
$destinationPath = ".\$ZIP_NAME"
Compress-Archive -Path $files.FullName -DestinationPath $destinationPath -Force

$size = (Get-Item $ZIP_NAME).Length / 1MB
$sizeFormatted = "{0:N2} MB" -f $size

Write-Host "✅ Created: $ZIP_NAME" -ForegroundColor Green
Write-Host "📏 Size: $sizeFormatted" -ForegroundColor Yellow

Write-Host ""
Write-Host "Contents:" -ForegroundColor White
Write-Host "  source/          ← Full Next.js project"
Write-Host "  documentation/   ← HTML docs"
Write-Host "  LICENSE.md"
Write-Host "  README.md"
Write-Host "  CHANGELOG.md"
Write-Host "  THIRD_PARTY_LICENSES.md"
Write-Host ""
Write-Host "⚠️  Before submitting:" -ForegroundColor Yellow
Write-Host "  1. Verify no .env.local or dev.db is included"
Write-Host "  2. Test fresh install: unzip, npm install, npm run dev"
Write-Host "  3. Check documentation/index.html opens in browser"