# Extract-Pdf.ps1
# Extrae texto de archivos PDF usando iTextSharp (biblioteca .NET gratuita)
# Se descarga automáticamente si no está disponible

param(
    [Parameter(Mandatory=$true)]
    [string]$InputFile,
    
    [Parameter(Mandatory=$false)]
    [string]$OutputFile = $null
)

function Get-ITextSharp {
    $libDir = Join-Path $PSScriptRoot "lib"
    $dllPath = Join-Path $libDir "itextsharp.dll"
    
    if (-not (Test-Path $dllPath)) {
        Write-Host "Descargando iTextSharp (primera vez)..." -ForegroundColor Yellow
        
        New-Item -ItemType Directory -Force -Path $libDir | Out-Null
        
        $url = "https://github.com/itext/itextsharp/releases/download/5.5.13.3/itextsharp.5.5.13.3.nupkg"
        $tempZip = Join-Path $env:TEMP "itextsharp.nupkg"
        
        try {
            Invoke-WebRequest -Uri $url -OutFile $tempZip -UseBasicParsing
            Expand-Archive -Path $tempZip -DestinationPath $libDir -Force
            
            # Buscar el DLL
            $dll = Get-ChildItem -Path $libDir -Recurse -Filter "itextsharp.dll" | Select-Object -First 1
            if ($dll) {
                Move-Item $dll.FullName $dllPath -Force
                Write-Host "iTextSharp instalado correctamente" -ForegroundColor Green
            }
        }
        catch {
            Write-Warning "No se pudo descargar iTextSharp. Usando método alternativo..."
        }
        finally {
            Remove-Item $tempZip -ErrorAction SilentlyContinue
        }
    }
    
    return $dllPath
}

function Extract-TextWithITextSharp {
    param([string]$FilePath, [string]$DllPath)
    
    try {
        Add-Type -Path $DllPath
        
        $reader = New-Object iTextSharp.text.pdf.PdfReader($FilePath)
        $text = ""
        
        for ($i = 1; $i -le $reader.NumberOfPages; $i++) {
            $strategy = New-Object iTextSharp.text.pdf.parser.LocationTextExtractionStrategy
            $currentText = [iTextSharp.text.pdf.parser.PdfTextExtractor]::GetTextFromPage($reader, $i, $strategy)
            $text += $currentText + "`n`n"
        }
        
        $reader.Close()
        return $text
    }
    catch {
        return $null
    }
}

function Extract-TextWithPdfPig {
    param([string]$FilePath)
    
    # Intentar usar PdfPig si está disponible via dotnet tool
    try {
        $output = & dotnet tool run extract-pdf-text -- "$FilePath" 2>$null
        if ($LASTEXITCODE -eq 0 -and $output) {
            return $output
        }
    }
    catch {
        # No disponible
    }
    return $null
}

function Extract-TextWithWindowsAPI {
    param([string]$FilePath)
    
    # Método alternativo usando COM (si está disponible)
    try {
        $shell = New-Object -ComObject Shell.Application
        $folder = $shell.Namespace((Get-Item $FilePath).DirectoryName)
        $file = $folder.ParseName((Get-Item $FilePath).Name)
        
        # Intentar obtener texto (muy limitado)
        $text = ""
        for ($i = 0; $i -lt 400; $i++) {
            $prop = $folder.GetDetailsOf($file, $i)
            if ($prop -and $prop.Contains("text")) {
                $val = $folder.GetDetailsOf($file, $i)
                $text += "$val "
            }
        }
        return $text
    }
    catch {
        return $null
    }
}

function Convert-PdfToText {
    param([string]$FilePath)
    
    # Intentar múltiples métodos
    
    # 1. Intentar con iTextSharp
    $dll = Get-ITextSharp
    if (Test-Path $dll) {
        $text = Extract-TextWithITextSharp -FilePath $FilePath -DllPath $dll
        if ($text) { return $text }
    }
    
    # 2. Intentar con PdfPig
    $text = Extract-TextWithPdfPig -FilePath $FilePath
    if ($text) { return $text }
    
    # 3. Fallback: Windows API
    $text = Extract-TextWithWindowsAPI -FilePath $FilePath
    if ($text) { return $text }
    
    return $null
}

# === EJECUCIÓN PRINCIPAL ===

if (-not (Test-Path $InputFile)) {
    Write-Error "Archivo no encontrado: $InputFile"
    exit 1
}

Write-Host "Extrayendo texto de PDF: $InputFile" -ForegroundColor Cyan

$text = Convert-PdfToText -FilePath $InputFile

if ($text) {
    if ($OutputFile) {
        $text | Out-File $OutputFile -Encoding UTF8
        Write-Host "Texto guardado en: $OutputFile" -ForegroundColor Green
        Write-Host "Caracteres extraídos: $($text.Length)" -ForegroundColor Gray
    } else {
        Write-Host "`n=== CONTENIDO EXTRAIDO ===" -ForegroundColor Yellow
        Write-Host $text
        Write-Host "=== FIN DEL CONTENIDO ===" -ForegroundColor Yellow
    }
} else {
    Write-Error @"
No se pudo extraer el texto del PDF automáticamente.

Opciones alternativas:
1. Instala pdftotext (Xpdf tools): https://www.xpdfreader.com/download.html
2. Usa Adobe Acrobat: Exportar a texto
3. Usa un servicio online para convertir PDF a TXT
4. Instala Python con PyPDF2: pip install PyPDF2

Luego copia el contenido y pégalo directamente aquí.
"@
    exit 1
}
