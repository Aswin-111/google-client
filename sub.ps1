# setup-pages.ps1
# Creates folders and empty files for the JS Next.js App Router structure

# helper funcs
function New-Dir($path) {
  if (-not (Test-Path $path)) {
    New-Item -ItemType Directory -Path $path | Out-Null
    Write-Host "DIR  + $path"
  }
}
function New-File($path) {
  if (-not (Test-Path $path)) {
    New-Item -ItemType File -Path $path -Force | Out-Null
    Write-Host "FILE + $path"
  }
}

$base = (Get-Location).Path

# root folders
New-Dir "$base\app"
New-Dir "$base\components"
New-Dir "$base\lib"
New-Dir "$base\styles"

# --- Marketing
New-Dir "$base\app\(marketing)"
New-Dir "$base\app\(marketing)\features"
New-Dir "$base\app\(marketing)\pricing"
New-Dir "$base\app\(marketing)\contact"
New-Dir "$base\app\(marketing)\legal\terms"
New-Dir "$base\app\(marketing)\legal\privacy"
New-File "$base\app\(marketing)\page.js"
New-File "$base\app\(marketing)\features\page.js"
New-File "$base\app\(marketing)\pricing\page.js"
New-File "$base\app\(marketing)\contact\page.js"
New-File "$base\app\(marketing)\legal\terms\page.js"
New-File "$base\app\(marketing)\legal\privacy\page.js"

# --- Auth
New-Dir "$base\app\(auth)\login"
New-Dir "$base\app\(auth)\register"
New-Dir "$base\app\(auth)\forgot-password"
New-Dir "$base\app\(auth)\reset-password\[token]"
New-File "$base\app\(auth)\login\page.js"
New-File "$base\app\(auth)\register\page.js"
New-File "$base\app\(auth)\forgot-password\page.js"
New-File "$base\app\(auth)\reset-password\[token]\page.js"

# --- Owner
New-Dir "$base\app\(owner)\dashboard"
New-Dir "$base\app\(owner)\businesses"
New-Dir "$base\app\(owner)\businesses\[businessId]"
New-Dir "$base\app\(owner)\businesses\[businessId]\locations\new"
New-Dir "$base\app\(owner)\locations\[locationId]"
New-Dir "$base\app\(owner)\locations\[locationId]\branding"
New-Dir "$base\app\(owner)\locations\[locationId]\analytics"
New-Dir "$base\app\(owner)\locations\[locationId]\feedback"
New-Dir "$base\app\(owner)\settings"
New-Dir "$base\app\(owner)\billing"
New-File "$base\app\(owner)\dashboard\page.js"
New-File "$base\app\(owner)\businesses\page.js"
New-File "$base\app\(owner)\businesses\[businessId]\page.js"
New-File "$base\app\(owner)\businesses\[businessId]\locations\new\page.js"
New-File "$base\app\(owner)\locations\[locationId]\page.js"
New-File "$base\app\(owner)\locations\[locationId]\branding\page.js"
New-File "$base\app\(owner)\locations\[locationId]\analytics\page.js"
New-File "$base\app\(owner)\locations\[locationId]\feedback\page.js"
New-File "$base\app\(owner)\settings\page.js"
New-File "$base\app\(owner)\billing\page.js"

# --- Admin
New-Dir "$base\app\(admin)\dashboard"
New-Dir "$base\app\(admin)\businesses"
New-Dir "$base\app\(admin)\users"
New-Dir "$base\app\(admin)\logs"
New-Dir "$base\app\(admin)\settings"
New-File "$base\app\(admin)\dashboard\page.js"
New-File "$base\app\(admin)\businesses\page.js"
New-File "$base\app\(admin)\users\page.js"
New-File "$base\app\(admin)\logs\page.js"
New-File "$base\app\(admin)\settings\page.js"

# --- Public funnel
New-Dir "$base\app\p\[slug]"
New-File "$base\app\p\[slug]\page.js"

# --- Shared top-level
New-File "$base\app\layout.js"
New-File "$base\app\not-found.js"
New-File "$base\app\error.js"

# --- Components & lib scaffolds
New-Dir "$base\components\funnel"
New-File "$base\components\funnel\BrandHeader.jsx"
New-File "$base\components\funnel\StarRating.jsx"
New-File "$base\components\funnel\FeedbackForm.jsx"
New-File "$base\lib\api.js"
New-File "$base\styles\globals.css"

Write-Host "`nAll folders & files created as empty placeholders."
