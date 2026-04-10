# Extract-TextFromDocx.ps1
# Extrae texto de archivos DOCX usando .NET (System.IO.Packaging)
# Los archivos DOCX son ZIP que contienen XML

param(
    [Parameter(Mandatory=$true)]
    [string]$InputFile,
    
    [Parameter(Mandatory=$false)]
    [string]$OutputFile = $null
)

function Extract-TextFromDocx {
    param([string]$FilePath)
    
    try {
        # Cargar el ensamblado necesario para manejar ZIP
        Add-Type -AssemblyName System.IO.Compression.FileSystem
        
        $tempFolder = [System.IO.Path]::GetTempPath() + [System.Guid]::NewGuid().ToString()
        [System.IO.Compression.ZipFile]::ExtractToDirectory($FilePath, $tempFolder)
        
        $documentPath = Join-Path $tempFolder "word\document.xml"
        
        if (-not (Test-Path $documentPath)) {
            throw "No se encontró document.xml en el archivo DOCX"
        }
        
        # Leer el XML
        [xml]$xml = Get-Content $documentPath -Raw
        
        # Extraer todos los nodos de texto
        $texts = @()
        $ns = @{ w = "http://schemas.openxmlformats.org/wordprocessingml/2006/main" }
        
        # Usar SelectNodes con namespace
        $nodes = $xml.SelectNodes("//w:t", $xml.DocumentElement.NamespaceManager)
        if (-not $nodes) {
            # Fallback: buscar todos los elementos 't'
            $nodes = $xml.GetElementsByTagName("w:t")
        }
        
        foreach ($node in $nodes) {
            if ($node.'#text') {
                $texts += $node.'#text'
            } elseif ($node.InnerText) {
                $texts += $node.InnerText
            }
        }
        
        # Limpiar
        Remove-Item $tempFolder -Recurse -Force -ErrorAction SilentlyContinue
        
        return ($texts -join " `n")
    }
    catch {
        Write-Error "Error extrayendo texto: $($_.Exception.Message)"
        return $null
    }
}

# Ejecución principal
if (-not (Test-Path $InputFile)) {
    Write-Error "Archivo no encontrado: $InputFile"
    exit 1
}

Write-Host "Extrayendo texto de: $InputFile" -ForegroundColor Cyan

$text = Extract-TextFromDocx -FilePath $InputFile

if ($text) {
    if ($OutputFile) {
        $text | Out-File $OutputFile -Encoding UTF8
        Write-Host "Texto guardado en: $OutputFile" -ForegroundColor Green
    } else {
        # Imprimir a consola
        Write-Host "`n=== CONTENIDO EXTRAIDO ===" -ForegroundColor Yellow
        Write-Host $text
        Write-Host "=== FIN DEL CONTENIDO ===" -ForegroundColor Yellow
    }
} else {
    Write-Error "No se pudo extraer el texto"
    exit 1
}
