# ========================================================
# One-Click Deploy Script: Antigravity -> GitHub -> Hostinger
# ========================================================

param(
    [string]$Message = "Update Unique Hospitals website"
)

Write-Host "🚀 Staging changes..." -ForegroundColor Cyan
git add .

$status = git status --porcelain
if (-not $status) {
    Write-Host "✅ No changes to deploy. Working tree is clean." -ForegroundColor Green
    exit 0
}

Write-Host "📦 Committing: $Message" -ForegroundColor Cyan
git commit -m "$Message"

Write-Host "🌐 Pushing to GitHub (main branch)..." -ForegroundColor Cyan
git push origin main

Write-Host "✨ Deployed to GitHub! Hostinger auto-sync has been triggered." -ForegroundColor Green
