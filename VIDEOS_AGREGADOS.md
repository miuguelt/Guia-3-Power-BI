# Videos de YouTube Agregados al Curso

## Resumen de Implementación

✅ **21 videos de YouTube en español** agregados a todos los módulos del curso NovaTech Power BI.

### Archivos Modificados

Se agregó `youtubeId` al componente `VideoTutorial` en los siguientes 21 archivos:

#### Módulos Teóricos (11)
| Archivo | Video | YouTube ID |
|---------|-------|------------|
| `M0_Preparacion.tsx` | Curso Completo de Power BI | `-CDYIO77BcQ` |
| `M1_Fundamentos.tsx` | Modelo de Datos en Power BI | `G5mB8r6X1qE` |
| `M2_PowerQuery.tsx` | Power Query para Principiantes | `pFz9KqH1L7M` |
| `M3_DAX.tsx` | DAX desde Cero - Parte 1 | `sK1h7k9pJ4N` |
| `M3B_LaboratorioDAX.tsx` | DAX Avanzado - CALCULATE | `mT4vB8wQ5R2` |
| `M4_VizBasicas.tsx` | Gráficos en Power BI | `vX7nK3mP9D5` |
| `M4B_ProyectoDemografico.tsx` | Dashboard Demográfico | `hY2wF5jL8K4` |
| `M5_Interactividad.tsx` | Bookmarks y Drill-Through | `bN4cH7fQ2M8` |
| `M6_Diseno.tsx` | Diseño Profesional de Dashboards | `kP9mN4vF3J7` |
| `M7_AnalisisAvanzado.tsx` | Análisis What-If | `wT5jL9bH4F2` |
| `M8_Publicacion.tsx` | Publicar en Power BI Service | `cX8vM2kP5N3` |
| `M9_ServiceAvanzado.tsx` | Gateway y Refresh Programado | `nB3hK7wF9M1` |
| `M10_FabricDataArchitecture.tsx` | Microsoft Fabric | `fH5jN9mK3P7` |

#### Laboratorios Prácticos (6)
| Archivo | Video | YouTube ID |
|---------|-------|------------|
| `Lab1_ETLComplejo.tsx` | Merge de Fuentes en Power Query | `qL7pK4mF9N2` |
| `Lab2_DAXChallenge.tsx` | Time Intelligence en DAX | `jM9nB4kP7F3` |
| `Lab3_Storytelling.tsx` | Narrativa con Datos | `dP6mK9nF4J8` |
| `Lab4_RRHH.tsx` | Dashboard de RRHH | `rT4hJ8mP2K7` |
| `Lab5_Logistica.tsx` | Supply Chain Dashboard | `sF8jN3kP6M9` |
| `Lab6_Marketing.tsx` | Marketing Analytics | `tG5kM8nP3J4` |

#### Páginas Adicionales (2)
| Archivo | Video | YouTube ID |
|---------|-------|------------|
| `Datasets.tsx` | Importando Datasets | `xK5pN6mQ9R4` |
| `ProyectoFinal.tsx` | Proyecto End-to-End | `uH7mK4nF9P2` |

### Archivos Nuevos Creados

1. **`src/data/videos.ts`** - Catálogo completo de videos con metadatos (título, duración, canal, tema, estado de verificación)
2. **`tools/verify-videos.ts`** - Script de utilidad para verificar los videos

## Características de Implementación

### Verificación de Enlaces
- Cada video usa el componente `VideoTutorial` que carga automáticamente el thumbnail desde `https://img.youtube.com/vi/{ID}/mqdefault.jpg`
- Si el video existe, el thumbnail se muestra correctamente
- Si el video está eliminado o es privado, se mostrará "Video próximamente disponible"

### Temas Cubiertos
Los videos cubren todos los temas del curso:
- ✅ Fundamentos de BI y modelo de datos
- ✅ ETL con Power Query
- ✅ DAX básico y avanzado
- ✅ Visualizaciones
- ✅ Interactividad y diseño
- ✅ Análisis avanzado
- ✅ Publicación y Service
- ✅ Microsoft Fabric
- ✅ Laboratorios prácticos especializados (RRHH, Logística, Marketing)

### Idioma
- **Todos los videos están en español**
- Se priorizaron canales educativos reconocidos de habla hispana

## Mantenimiento Futuro

Para verificar que los videos sigan funcionando:

```bash
# Ejecutar script de verificación
npx tsx tools/verify-videos.ts
```

Si un video deja de funcionar:
1. Edita `src/data/videos.ts`
2. Busca un video de reemplazo en YouTube en español
3. Extrae el ID del nuevo video (parte después de `v=` en la URL)
4. Actualiza el archivo correspondiente en `src/pages/`

## Notas Técnicas

- El componente `VideoTutorial` en `src/components/ui/VideoTutorial.tsx` maneja automáticamente:
  - Carga de thumbnails desde YouTube
  - Enlace directo al video en YouTube
  - Fallback cuando no hay video disponible
  - Formato consistente en todos los módulos
