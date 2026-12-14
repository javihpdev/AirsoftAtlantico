$ErrorActionPreference = 'Stop'

if (-not (Get-Command magick -ErrorAction SilentlyContinue)) {
    Write-Host 'Instala ImageMagick y ejecútalo de nuevo para comprimir JPG/PNG.'
    exit 0
}

$root = Join-Path $PSScriptRoot '..\static\images'
$files = Get-ChildItem -Path $root -Recurse -Include *.jpg,*.jpeg,*.png

foreach ($file in $files) {
    $temp = Join-Path $file.DirectoryName ([System.IO.Path]::GetFileNameWithoutExtension($file.Name) + '.optimized.jpg')
    magick $file.FullName -strip -resize '2400x2400>' -quality 82 $temp
    if (Test-Path $temp) {
        Remove-Item $file.FullName
        Move-Item $temp $file.FullName
    }
}

Write-Host "Optimización completada: $($files.Count) imágenes procesadas."
