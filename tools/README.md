# Herramientas de Extracción de Contenido

Esta carpeta contiene scripts de PowerShell para extraer texto de archivos PDF y DOCX, permitiendo integrar el contenido de las guías didácticas en la plataforma web educativa.

## Scripts Disponibles

| Script | Propósito |
|--------|-----------|
| `Extract-Docx.ps1` | Extrae texto de un archivo DOCX específico |
| `Extract-Pdf.ps1` | Extrae texto de un archivo PDF específico |
| `Extract-AllGuides.ps1` | Procesa todos los archivos de la carpeta Power BI automáticamente |

## Uso Rápido

### Extraer todas las guías automáticamente:

```powershell
cd tools
.\Extract-AllGuides.ps1
```

Este comando:
1. Busca todos los DOCX y PDF en `..\Power BI`
2. Extrae el texto usando bibliotecas .NET
3. Guarda archivos `.txt` en `..\extracted-content`
4. Abre la carpeta de resultados automáticamente

### Extraer un archivo específico:

```powershell
# Para DOCX
.\Extract-Docx.ps1 -InputFile "..\Power BI\Ejercicio 1 - +\guia.docx" -OutputFile "guia.txt"

# Para PDF
.\Extract-Pdf.ps1 -InputFile "..\Power BI\Ejercicio 2\guia.pdf" -OutputFile "guia.txt"
```

### Ver contenido sin guardar:

```powershell
.\Extract-Docx.ps1 -InputFile "archivo.docx"
# El texto se muestra directamente en consola
```

## Tecnología

- **DOCX**: Usa `System.IO.Compression` (los DOCX son archivos ZIP con XML)
- **PDF**: Descarga automáticamente iTextSharp.dll (biblioteca .NET gratuita)
- Sin dependencias externas requeridas

## Estructura

```
tools/
├── Extract-Docx.ps1          # Extracción individual DOCX
├── Extract-Pdf.ps1            # Extracción individual PDF
├── Extract-AllGuides.ps1      # Procesamiento masivo
├── lib/                       # Bibliotecas descargadas (auto)
│   └── itextsharp.dll
└── README.md                  # Este archivo
```

## Solución de Problemas

### Error de permisos de ejecución

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### No se pudo descargar iTextSharp

El script intentará descargar iTextSharp automáticamente. Si falla:
1. Descarga manualmente desde: https://github.com/itext/itextsharp/releases
2. Coloca `itextsharp.dll` en la carpeta `tools/lib/`

### El PDF tiene imágenes escaneadas

Los PDFs escaneados (imágenes) no pueden extraerse como texto. Opciones:
1. Usar OCR (Tesseract, Adobe Acrobat)
2. Copiar manualmente el texto si está disponible
3. Abrir el PDF y transcribir el contenido clave

## Integración con la Plataforma

Una vez extraídos los archivos `.txt`:

1. **Revisar contenido**: Abre cada archivo y verifica la calidad de la extracción
2. **Sintetizar**: Identifica conceptos clave, pasos, ejemplos prácticos
3. **Integrar**: Usa el contenido para enriquecer los módulos de la plataforma:
   - `src/pages/M3_DAX.tsx` (para contenido de funciones DAX)
   - `src/pages/M4_VizBasicas.tsx` (para visualizaciones)
   - `src/pages/ProyectoFinal.tsx` (para el proyecto integrador)

## Próximos Pasos Recomendados

Después de extraer el contenido:

1. Crear nuevos módulos educativos basados en las guías
2. Añadir ejercicios prácticos del material extraído
3. Integrar casos de estudio reales
4. Enriquecer el catálogo DAX con fórmulas de las guías

---

**Nota**: Estos scripts son para uso interno del proyecto. Los archivos extraídos no deben incluirse en el repositorio (ya están en `.gitignore`).
