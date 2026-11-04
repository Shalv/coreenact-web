$path = "c:\Users\Lenovo\OneDrive\Desktop\coreenact-web\.env"

if (-not (Test-Path $path)) {
  Write-Output "RESULT: no .env file at the repo root"
  exit
}

$text = [System.IO.File]::ReadAllText($path)
$lines = $text -split "`r?`n"

Write-Output "file bytes : $($text.Length)"
Write-Output "line count : $($lines.Count)"

$secret = $null
foreach ($line in $lines) {
  if ($line -match '^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$') {
    $key = $Matches[1]
    $value = $Matches[2]
    Write-Output "key        : $key (value length $($value.Length))"
    if ($key -eq "GRAPH_CLIENT_SECRET") { $secret = $value }
  } elseif ($line.Trim() -ne "") {
    Write-Output "unparsed   : line of length $($line.Length) (no '=' sign)"
  }
}

if ($null -eq $secret) {
  Write-Output "RESULT     : GRAPH_CLIENT_SECRET is absent"
  exit
}

if ($secret.Length -eq 0) {
  Write-Output "RESULT     : GRAPH_CLIENT_SECRET is empty"
  exit
}

# Shape checks that never reveal the value itself.
$looksLikeGuid = $secret -match '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$'
$wrappedInQuotes = ($secret.StartsWith('"') -and $secret.EndsWith('"')) -or ($secret.StartsWith("'") -and $secret.EndsWith("'"))
$hasWhitespace = $secret -match '\s'

Write-Output "shape      : length $($secret.Length)"
Write-Output "shape      : looks like a GUID = $looksLikeGuid"
Write-Output "shape      : wrapped in quotes = $wrappedInQuotes"
Write-Output "shape      : contains whitespace = $hasWhitespace"

if ($looksLikeGuid) {
  Write-Output "WARNING    : a GUID is the Secret *ID* (identifier shown in the list)."
  Write-Output "WARNING    : the send needs the *Value* (hidden until generated, shown once)."
}
