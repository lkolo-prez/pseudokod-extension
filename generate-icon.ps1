# Generate icon.png from SVG
# This script creates a temporary PNG icon for testing
# For production, create professional 128x128 PNG icon

try {
    # Check if ImageMagick is installed
    $magick = Get-Command magick -ErrorAction SilentlyContinue
    
    if ($null -eq $magick) {
        Write-Host "ImageMagick not found. Creating SVG placeholder instead..." -ForegroundColor Yellow
        
        # Create high-quality SVG that can be used temporarily
        $svgContent = @"
<svg width="128" height="128" viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#1E90FF;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#4169E1;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- Background circle -->
  <circle cx="64" cy="64" r="60" fill="url(#grad1)" opacity="0.95"/>
  
  <!-- Braces -->
  <text x="30" y="75" font-family="Arial, sans-serif" font-size="48" fill="white" font-weight="bold">{</text>
  <text x="82" y="75" font-family="Arial, sans-serif" font-size="48" fill="white" font-weight="bold">}</text>
  
  <!-- Arrow -->
  <text x="64" y="72" font-family="Arial, sans-serif" font-size="32" fill="white" text-anchor="middle" font-weight="bold">←</text>
  
  <!-- Subtle algorithm lines -->
  <line x1="25" y1="35" x2="103" y2="35" stroke="white" stroke-width="2" opacity="0.6"/>
  <line x1="25" y1="95" x2="103" y2="95" stroke="white" stroke-width="2" opacity="0.6"/>
</svg>
"@
        
        $svgContent | Out-File -FilePath "images\icon-temp.svg" -Encoding UTF8
        Write-Host "Created icon-temp.svg" -ForegroundColor Green
        Write-Host ""
        Write-Host "To create icon.png:" -ForegroundColor Cyan
        Write-Host "1. Option A - Install ImageMagick:" -ForegroundColor White
        Write-Host "   winget install ImageMagick.ImageMagick" -ForegroundColor Gray
        Write-Host "   Then run: magick images\icon-temp.svg -resize 128x128 images\icon.png" -ForegroundColor Gray
        Write-Host ""
        Write-Host "2. Option B - Online converter:" -ForegroundColor White
        Write-Host "   Upload icon-temp.svg to https://cloudconvert.com/svg-to-png" -ForegroundColor Gray
        Write-Host "   Download as 128x128 PNG and save as icon.png" -ForegroundColor Gray
        Write-Host ""
        Write-Host "3. Option C - Use graphic editor:" -ForegroundColor White
        Write-Host "   Open icon-temp.svg in GIMP/Inkscape/Photoshop" -ForegroundColor Gray
        Write-Host "   Export as 128x128 PNG to images\icon.png" -ForegroundColor Gray
        
    } else {
        Write-Host "ImageMagick found! Generating icon.png..." -ForegroundColor Green
        
        # Create SVG first
        $svgContent = @"
<svg width="128" height="128" viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#1E90FF;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#4169E1;stop-opacity:1" />
    </linearGradient>
  </defs>
  <circle cx="64" cy="64" r="60" fill="url(#grad1)" opacity="0.95"/>
  <text x="30" y="75" font-family="Arial, sans-serif" font-size="48" fill="white" font-weight="bold">{</text>
  <text x="82" y="75" font-family="Arial, sans-serif" font-size="48" fill="white" font-weight="bold">}</text>
  <text x="64" y="72" font-family="Arial, sans-serif" font-size="32" fill="white" text-anchor="middle" font-weight="bold">←</text>
  <line x1="25" y1="35" x2="103" y2="35" stroke="white" stroke-width="2" opacity="0.6"/>
  <line x1="25" y1="95" x2="103" y2="95" stroke="white" stroke-width="2" opacity="0.6"/>
</svg>
"@
        
        $svgContent | Out-File -FilePath "images\icon-temp.svg" -Encoding UTF8
        
        # Convert to PNG
        & magick "images\icon-temp.svg" -resize 128x128 -background none "images\icon.png"
        
        if (Test-Path "images\icon.png") {
            Write-Host "✓ Created icon.png (128x128)" -ForegroundColor Green
            Remove-Item "images\icon-temp.svg" -ErrorAction SilentlyContinue
        } else {
            Write-Host "Failed to create PNG. SVG saved as icon-temp.svg" -ForegroundColor Yellow
        }
    }
    
} catch {
    Write-Host "Error: $_" -ForegroundColor Red
    Write-Host "Please create icon.png manually (128x128 pixels)" -ForegroundColor Yellow
}
