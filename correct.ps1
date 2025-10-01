# fix-routes-compat.ps1
# Makes owner/admin/marketing visible in URL and rewrites links accordingly.
# Run from project root: C:\Users\vivom\Desktop\google\client

$ErrorActionPreference = "Stop"

function Move-IfExists($from, $to) {
  if (Test-Path -LiteralPath $from) {
    if (-not (Test-Path -LiteralPath $to)) {
      Move-Item -LiteralPath $from -Destination $to
      Write-Host "RENAMED: $from -> $to"
    } else {
      Write-Host "DEST EXISTS: $to (skipped rename)"
    }
  } else {
    Write-Host "SKIP: not found $from"
  }
}

# 1) Rename app route groups if present
$app = Join-Path (Get-Location) "app"
Move-IfExists (Join-Path $app "(owner)")     (Join-Path $app "owner")
Move-IfExists (Join-Path $app "(admin)")     (Join-Path $app "admin")
Move-IfExists (Join-Path $app "(marketing)") (Join-Path $app "marketing")
Move-IfExists (Join-Path $app "(auth)")      (Join-Path $app "auth")   # optional; makes /auth/* visible

# 2) Replace occurrences in source files (use .NET ReadAllText/WriteAllText for compatibility)
$files = Get-ChildItem -Path . -Recurse -Include *.js,*.jsx,*.mjs -File
$changes = 0

foreach ($f in $files) {
  $content = [System.IO.File]::ReadAllText($f.FullName)

  # Replace both "/(group)/..." and "/(group)" standalone
  $new = $content `
    -replace "/\((owner)\)/", "/owner/" `
    -replace '"/\((owner)\)"', '"/owner"' `
    -replace "/\((admin)\)/", "/admin/" `
    -replace '"/\((admin)\)"', '"/admin"' `
    -replace "/\((marketing)\)/", "/marketing/" `
    -replace '"/\((marketing)\)"', '"/marketing"' `
    -replace "/\((auth)\)/", "/auth/" `
    -replace '"/\((auth)\)"', '"/auth"'

  if ($new -ne $content) {
    [System.IO.File]::WriteAllText($f.FullName, $new, [System.Text.Encoding]::UTF8)
    Write-Host "UPDATED: $($f.FullName)"
    $changes++
  }
}

# 3) If you have a redirect to /(marketing), fix it to /marketing
$rootPage = Join-Path $app "page.js"
if (Test-Path $rootPage) {
  $rp = [System.IO.File]::ReadAllText($rootPage)
  $rp2 = $rp -replace '"/\((marketing)\)"','"/marketing"' -replace "'/\((marketing)\)'","'/marketing'"
  if ($rp2 -ne $rp) {
    [System.IO.File]::WriteAllText($rootPage, $rp2, [System.Text.Encoding]::UTF8)
    Write-Host "UPDATED: app/page.js redirect"
  }
}

Write-Host "`nDone. Files updated: $changes"
Write-Host "Now restart dev server: Ctrl+C then `npm run dev`."
