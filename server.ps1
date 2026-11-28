# Kleiner lokaler Webserver fuer die Outdoor-Akademie.
# Start:   powershell -ExecutionPolicy Bypass -File server.ps1
# Dann im Browser oeffnen: http://localhost:8080/
# Beenden: Strg+C

param([int]$Port = 8080)

$root = [IO.Path]::GetFullPath($PSScriptRoot).TrimEnd('\') + '\'
$typen = @{
  '.html' = 'text/html; charset=utf-8'
  '.js' = 'text/javascript; charset=utf-8'
  '.css' = 'text/css; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'
  '.webmanifest' = 'application/manifest+json; charset=utf-8'
  '.svg' = 'image/svg+xml'
  '.png' = 'image/png'
  '.jpg' = 'image/jpeg'
  '.jpeg' = 'image/jpeg'
  '.webp' = 'image/webp'
  '.ico' = 'image/x-icon'
  '.md' = 'text/plain; charset=utf-8'
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Host "Outdoor-Akademie laeuft auf http://localhost:$Port/  (Beenden mit Strg+C)"

try {
  while ($listener.IsListening) {
    $aufgabe = $listener.GetContextAsync()
    while (-not $aufgabe.AsyncWaitHandle.WaitOne(500)) { }
    $ctx = $aufgabe.GetAwaiter().GetResult()
    $antwort = $ctx.Response
    try {
      $pfad = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath.TrimStart('/'))
      if ($pfad -eq '' -or $pfad.EndsWith('/')) { $pfad += 'index.html' }
      $datei = [IO.Path]::GetFullPath([IO.Path]::Combine($root, $pfad))

      if ($datei.StartsWith($root, [StringComparison]::OrdinalIgnoreCase) -and [IO.File]::Exists($datei)) {
        $endung = [IO.Path]::GetExtension($datei).ToLower()
        if ($typen.ContainsKey($endung)) { $antwort.ContentType = $typen[$endung] }
        else { $antwort.ContentType = 'application/octet-stream' }
        $antwort.Headers['Cache-Control'] = 'no-cache'
        $bytes = [IO.File]::ReadAllBytes($datei)
      } else {
        $antwort.StatusCode = 404
        $antwort.ContentType = 'text/plain; charset=utf-8'
        $bytes = [Text.Encoding]::UTF8.GetBytes('Nicht gefunden')
      }
      $antwort.ContentLength64 = $bytes.Length
      $antwort.OutputStream.Write($bytes, 0, $bytes.Length)
      Write-Host ("{0} {1}" -f $antwort.StatusCode, $ctx.Request.Url.AbsolutePath)
    } catch {
      $antwort.StatusCode = 500
    } finally {
      $antwort.OutputStream.Close()
    }
  }
} finally {
  $listener.Stop()
}
