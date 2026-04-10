# Extract-AllGuides.ps1
# Script maestro para extraer texto de todas las guías didácticas
# en la carpeta Power BI y guardarlos como archivos .txt

param(
    [string]$PowerBIFolder = "..\Power BI",
    [string]$OutputFolder = "..\extracted-content"
)

$ErrorActionPreference = "Continue"

Write-Host @"
╔══════════════════════════════════════════════════════════════╗
║     EXTRACTOR DE CONTENIDO - GUIAS DIDACTICAS POWER BI       ║
║                                                              ║
║  Este script extrae el texto de PDFs y DOCX para poder      ║
║  integrar el contenido en la plataforma web educativa.       ║
╚══════════════════════════════════════════════════════════════╝
"@ -ForegroundColor Cyan

# Crear carpeta de salida
New-Item -ItemType Directory -Force -Path $OutputFolder | Out-Null

# Buscar archivos
$docxFiles = Get-ChildItem -Path $PowerBIFolder -Filter "*.docx" -Recurse -ErrorAction SilentlyContinue
$pdfFiles = Get-ChildItem -Path $PowerBIFolder -Filter "*.pdf" -Recurse -ErrorAction SilentlyContinue

Write-Host "`nArchivos encontrados:" -ForegroundColor Yellow
Write-Host "  DOCX: $($docxFiles.Count)" -ForegroundColor Gray
Write-Host "  PDF: $($pdfFiles.Count)" -ForegroundColor Gray

# Función simple para DOCX
function Convert-DocxToText {
    param([string]$FilePath)
    
    try {
        Add-Type -AssemblyName System.IO.Compression.FileSystem
        
        $tempFolder = Join-Path $env:TEMP ([Guid]::NewGuid().ToString())
        [System.IO.Compression.ZipFile]::ExtractToDirectory($FilePath, $tempFolder)
        
        $docPath = Join-Path $tempFolder "word\document.xml"
        if (Test-Path $docPath) {
            [xml]$xml = Get-Content $docPath -Raw -Encoding UTF8
            
            # Extraer texto de nodos w:t
            $textNodes = $xml.SelectNodes("//*[local-name()='t']")
            $text = ($textNodes | ForEach-Object { $_.InnerText }) -join " `n"
            
            # Limpiar temp
            Remove-Item $tempFolder -Recurse -Force -ErrorAction SilentlyContinue
            
            return $text
        }
    }
    catch {
        Write-Warning "Error procesando DOCX: $($_.Exception.Message)"
    }
    return $null
}

# Función simple para PDF (intenta usar iTextSharp descargado)
function Convert-PdfToText {
    param([string]$FilePath)
    
    # Intentar descargar y usar iTextSharp
    $libDir = Join-Path $PSScriptRoot "lib"
    $dllPath = Join-Path $libDir "itextsharp.dll"
    
    if (-not (Test-Path $dllPath)) {
        Write-Host "  Descargando biblioteca iTextSharp..." -ForegroundColor Yellow -NoNewline
        try {
            New-Item -ItemType Directory -Force -Path $libDir | Out-Null
            $url = "https://github.com/itext/itextsharp/releases/download/5.5.13.3/itextsharp.dll"
            Invoke-WebRequest -Uri $url -OutFile $dllPath -UseBasicParsing -TimeoutSec 30
            Write-Host " OK" -ForegroundColor Green
        }
        catch {
            Write-Host " FALLIDO" -ForegroundColor Red
            return $null
        }
    }
    
    if (Test-Path $dllPath) {
        try {
            Add-Type -Path $dllPath
            $reader = New-Object iTextSharp.text.pdf.PdfReader($FilePath)
            $text = ""
            
            for ($i = 1; $i -le $reader.NumberOfPages; $i++) {
                $strategy = New-Object iTextSharp.text.pdf.parser.LocationTextExtractionStrategy
                $pageText = [iTextSharp.text.pdf.parser.PdfTextExtractor]::GetTextFromPage($reader, $i, $strategy)
                $text += "`n--- PÁGINA $i ---`n$pageText`n"
            }
            $reader.Close()
            return $text
        }
        catch {
            Write-Warning "Error con iTextSharp: $($_.Exception.Message)"
        }
    }
    return $null
}

# Procesar DOCX
Write-Host "`nProcesando archivos DOCX..." -ForegroundColor Cyan
foreach ($file in $docxFiles) {
    $outputName = $file.BaseName + ".txt"
    $outputPath = Join-Path $OutputFolder $outputName
    
    Write-Host "  $($file.Name) -> $outputName" -NoNewline
    
    $text = Convert-DocxToText -FilePath $file.FullName
    
    if ($text) {
        $text | Out-File $outputPath -Encoding UTF8
        Write-Host " [OK - $($text.Length) chars]" -ForegroundColor Green
    } else {
        Write-Host " [FALLIDO]" -ForegroundColor Red
    }
}

# Procesar PDF
Write-Host "`nProcesando archivos PDF..." -ForegroundColor Cyan
foreach ($file in $pdfFiles) {
    $outputName = $file.BaseName + ".txt"
    $outputPath = Join-Path $OutputFolder $outputName
    
    Write-Host "  $($file.Name) -> $outputName" -NoNewline
    
    $text = Convert-PdfToText -FilePath $file.FullName
    
    if ($text) {
        $text | Out-File $outputPath -Encoding UTF8
        Write-Host " [OK - $($text.Length) chars]" -ForegroundColor Green
    } else {
        Write-Host " [FALLIDO]" -ForegroundColor Red
        Write-Host "    Sugerencia: Abre el PDF manualmente y copia el texto" -ForegroundColor Gray
    }
}

# Resumen
Write-Host "`n═══════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "EXTRACCIÓN COMPLETADA" -ForegroundColor Green
Write-Host "═══════════════════════════════════════════════════════════════" -ForegroundColor Cyan

$extractedFiles = Get-ChildItem -Path $OutputFolder -Filter "*.txt"
Write-Host "Archivos generados en: $(Resolve-Path $OutputFolder)" -ForegroundColor Yellow

foreach ($file in $extractedFiles) {
    $sizeKB = [math]::Round($file.Length / 1KB, 2)
    Write-Host "  ✓ $($file.Name) ($sizeKB KB)" -ForegroundColor Gray
}

Write-Host "`nPróximos pasos:" -ForegroundColor Cyan
Write-Host "  1. Revisa los archivos .txt generados" -ForegroundColor White
Write-Host "  2. Léalos y copia el contenido relevante" -ForegroundColor White
Write-Host "  3. Pega el contenido aquí para integrarlo en la guía web" -ForegroundColor White

# Abrir carpeta de salida
if ($extractedFiles.Count -gt 0) {
    Invoke-Item $OutputFolder
}
