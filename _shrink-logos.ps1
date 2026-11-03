$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

$root = "c:\Users\Lenovo\OneDrive\Desktop\coreenact-web"

# Target widths chosen from the largest rendered size each asset ever
# receives, with ~3x headroom for high-density displays.
$jobs = @(
  @{ file = "$root\public\coreenact-logo-transparent.png";    w = 480 },  # renders h-10 = 40px tall
  @{ file = "$root\public\Microsoft-Solutions-Partner.png";   w = 480 },  # renders h-8  = 32px tall
  @{ file = "$root\public\favicon-512x512.png";               w = 64; out = "$root\public\favicon-64.png" }  # tab icon only
)

foreach ($j in $jobs) {
  $src = $j.file
  $dst = if ($j.out) { $j.out } else { $j.file }
  $img = [System.Drawing.Image]::FromFile($src)
  $scale = $j.w / $img.Width
  $h = [int][Math]::Ceiling($img.Height * $scale)
  $w = [int]$j.w
  if ($h -lt 1 -or $w -lt 1) { "SKIP (bad dims) $src"; $img.Dispose(); continue }

  $bmp = New-Object System.Drawing.Bitmap($w, $h, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
  # Transparent fill so alpha survives the resize (no black matte).
  $g.Clear([System.Drawing.Color]::Transparent)
  $rect = New-Object System.Drawing.Rectangle(0, 0, $w, $h)
  $g.DrawImage($img, $rect)
  $g.Dispose()

  $tmp = "$dst.tmp.png"
  $bmp.Save($tmp, [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
  $img.Dispose()

  $before = [math]::Round((Get-Item $dst).Length / 1KB)
  Move-Item -Force $tmp $dst
  $after = [math]::Round((Get-Item $dst).Length / 1KB)
  "{0,-42} {1}x -> {2}x{3}  {4} KB -> {5} KB" -f (Split-Path $dst -Leaf), "", $w, $h, $before, $after
}
