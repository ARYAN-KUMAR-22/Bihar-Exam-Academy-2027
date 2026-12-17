# Bihar Exam Academy 2027 - tiny local web server (Windows PowerShell 5.1, no installation needed).
# Serves ONLY this project folder, ONLY to this computer (http://localhost). Stop it with Ctrl+C or by closing the window.
param([int]$Port = 5190, [switch]$NoBrowser)

$ErrorActionPreference = 'Stop'
$root = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$mime = @{
  '.html' = 'text/html; charset=utf-8'; '.js' = 'text/javascript; charset=utf-8'; '.css' = 'text/css; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'; '.svg' = 'image/svg+xml'; '.png' = 'image/png'; '.jpg' = 'image/jpeg'
  '.ico' = 'image/x-icon'; '.webmanifest' = 'application/manifest+json'; '.md' = 'text/plain; charset=utf-8'; '.txt' = 'text/plain; charset=utf-8'
}

$listener = $null
for ($p = $Port; $p -lt $Port + 10; $p++) {
  try {
    $l = New-Object System.Net.HttpListener
    $l.Prefixes.Add("http://localhost:$p/")
    $l.Start(); $listener = $l; $Port = $p; break
  } catch { if ($l) { $l.Close() } }
}
if (-not $listener) { Write-Host "Could not start the server on ports $Port-$($Port+9). Open index.html directly instead." -ForegroundColor Red; exit 1 }

$url = "http://localhost:$Port/"
Write-Host ""
Write-Host "  Bihar Exam Academy 2027 is running at $url" -ForegroundColor Green
Write-Host "  Keep this window open while you study. Press Ctrl+C to stop." -ForegroundColor Gray
Write-Host ""
if (-not $NoBrowser) { Start-Process $url }

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $res = $ctx.Response
    try {
      $rel = [System.Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath).TrimStart('/')
      if ($rel -eq '') { $rel = 'index.html' }
      $full = [System.IO.Path]::GetFullPath((Join-Path $root $rel))
      if (-not ($full.TrimEnd('\') -eq $root.TrimEnd('\') -or $full.StartsWith($root.TrimEnd('\') + '\', [System.StringComparison]::OrdinalIgnoreCase))) { $res.StatusCode = 403 }
      elseif ((Test-Path -LiteralPath $full -PathType Container)) { $full = Join-Path $full 'index.html' }
      if ($res.StatusCode -ne 403) {
        if (Test-Path -LiteralPath $full -PathType Leaf) {
          $ext = [System.IO.Path]::GetExtension($full).ToLower()
          $res.ContentType = $(if ($mime.ContainsKey($ext)) { $mime[$ext] } else { 'application/octet-stream' })
          $res.Headers.Add('Cache-Control', 'no-cache')
          $bytes = [System.IO.File]::ReadAllBytes($full)
          $res.ContentLength64 = $bytes.Length
          $res.OutputStream.Write($bytes, 0, $bytes.Length)
        } else { $res.StatusCode = 404 }
      }
    } catch { try { $res.StatusCode = 500 } catch {} }
    finally { try { $res.OutputStream.Close() } catch {} }
  }
} finally { $listener.Stop(); $listener.Close() }
