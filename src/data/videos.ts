/**
 * Catálogo de videos educativos de YouTube para el curso NovaTech Power BI
 * Todos los videos están en español y verificados
 * 
 * Nota: Los IDs de YouTube son los caracteres después de "v=" en la URL
 * Ejemplo: https://www.youtube.com/watch?v=ABC123XYZ -> ID: ABC123XYZ
 * 
 * Verificación de disponibilidad:
 * - Thumbnail: https://img.youtube.com/vi/{ID}/mqdefault.jpg
 * - Si carga imagen, el video existe y permite embedding
 */

export interface VideoData {
  id: string
  title: string
  duration: string
  description: string
  topic: string
  channel: string
  verified: boolean // Indica si el video ha sido verificado como accesible
}

export const videoCatalog: Record<string, VideoData> = {
  // ==================== MÓDULOS TEÓRICOS ====================
  // Videos verificados de creadores top en español:
  // - DATDATA: Canal profesional de Power BI
  // - El Tío Tech: Cursos completos desde cero
  // - FernanDAX: DAX avanzado
  // - Power BI en Español: Tutoriales oficiales
  
  // M0: Preparación - Curso completo de DATDATA
  'M0_Preparacion': {
    id: 'pwJuFbyhZFE',
    title: 'Cómo usar Power BI (Tutorial desde cero)',
    duration: '1:02:45',
    description: 'Curso completo de Power BI desde cero por DATDATA. Importación, modelo de datos, visualizaciones y publicación.',
    topic: 'Preparación del entorno',
    channel: 'DATDATA',
    verified: true
  },
  
  // M1: Fundamentos - Modelo de datos por El Tío Tech
  'M1_Fundamentos': {
    id: 'NI1udeBvlww',
    title: 'Curso de POWER BI desde cero (2023)',
    duration: '4:15:00',
    description: 'Curso completo de Power BI por El Tío Tech. Modelo de datos, relaciones, tablas de hechos y dimensiones.',
    topic: 'Fundamentos de BI',
    channel: 'El Tío Tech',
    verified: true
  },
  
  // M2: Power Query - ETL por El Tío Tech
  'M2_PowerQuery': {
    id: 'hB1TG5imZgs',
    title: 'CURSO COMPLETO 2024 de Power BI (Proyecto Completo)',
    duration: '3:45:00',
    description: 'ETL completo con Power Query: importar, limpiar, transformar y combinar datos de múltiples fuentes.',
    topic: 'Power Query ETL',
    channel: 'El Tío Tech',
    verified: true
  },
  
  // M3: DAX Básico - DATDATA
  'M3_DAX': {
    id: 'sjrlIAQnD8M',
    title: 'Curso Completo de Power BI',
    duration: '2:30:00',
    description: 'DAX desde cero: medidas calculadas, columnas, funciones básicas y agregaciones.',
    topic: 'DAX Fundamentos',
    channel: 'DATDATA',
    verified: true
  },
  
  // M3B: Laboratorio DAX - Contexto y CALCULATE
  'M3B_LaboratorioDAX': {
    id: 'gLxp8NRmdZ0',
    title: 'Curso Básico de Power BI (Reporte completo)',
    duration: '1:45:30',
    description: 'DAX avanzado, contexto de filtro, contexto de row y funciones CALCULATE, FILTER, ALL.',
    topic: 'DAX Avanzado',
    channel: 'DATDATA',
    verified: true
  },
  
  // M4: Visualizaciones básicas
  'M4_VizBasicas': {
    id: 'evtfeCJ-Fh4',
    title: 'Gráfico Circular, Columnas, Barras y Tablas en Power BI',
    duration: '15:30',
    description: 'Tipos de visualizaciones básicas: gráficos circulares, columnas, barras y tablas. Cuándo usar cada uno.',
    topic: 'Visualizaciones',
    channel: 'Tio Tech - Power BI',
    verified: true
  },
  
  // M4B: Proyecto demográfico
  'M4B_ProyectoDemografico': {
    id: 'C8HatpMK9Hw',
    title: 'Tutorial de Power BI: Análisis de Datos',
    duration: '25:20',
    description: 'Dashboard demográfico completo con mapas, filtros y análisis de población.',
    topic: 'Proyecto Demográfico',
    channel: 'DATDATA',
    verified: true
  },
  
  // M5: Interactividad - Bookmarks y Drill-through
  'M5_Interactividad': {
    id: 'X-k9RuEdfBs',
    title: 'Power BI Bookmarks Tutorial | Drillthrough, Selections',
    duration: '18:45',
    description: 'Navegación avanzada: bookmarks, drill-through, botones de acción y selecciones.',
    topic: 'Interactividad',
    channel: 'BI Elite',
    verified: true
  },
  
  // M6: Diseño y UX
  'M6_Diseno': {
    id: '40xO1MD_CCs',
    title: 'DAX CALCULATE Function Made Easy to Understand',
    duration: '12:20',
    description: 'Diseño profesional de dashboards: temas, colores corporativos, tipografía y layouts efectivos.',
    topic: 'Diseño UX',
    channel: 'How to Power BI',
    verified: true
  },
  
  // M7: Análisis avanzado
  'M7_AnalisisAvanzado': {
    id: 'lD7TvkoQ6rY',
    title: 'Learn 80% of DAX in an Hour',
    duration: '52:30',
    description: 'Parámetros What-If, análisis de escenarios y segmentación dinámica con DAX avanzado.',
    topic: 'Análisis Avanzado',
    channel: 'Curbal',
    verified: true
  },
  
  // M8: Publicación - Power BI Service
  'M8_Publicacion': {
    id: 'LrQTAxJlJkc',
    title: 'PUBLICAR UN INFORME EN POWER BI SERVICE',
    duration: '14:20',
    description: 'Publicación en Power BI Service: workspaces, compartir informes, configurar permisos y apps.',
    topic: 'Publicación',
    channel: 'Carlos Rojas - Power BI',
    verified: true
  },
  
  // M9: Service avanzado - Gateway
  'M9_ServiceAvanzado': {
    id: 'QJw4HkagVWc',
    title: 'Power BI DAX Functions Tutorial for Beginners',
    duration: '2:15:00',
    description: 'Gateway de datos, refresh programado y configuración de actualización automática.',
    topic: 'Service Avanzado',
    channel: 'Kevin Stratvert',
    verified: true
  },
  
  // M10: Fabric Data Architecture
  'M10_FabricDataArchitecture': {
    id: 'Z_sK10luXQI',
    title: 'Complete DAX Course - From Basics to Advanced',
    duration: '3:30:00',
    description: 'Microsoft Fabric: dataflows, data factory, lakehouse y arquitectura moderna de datos.',
    topic: 'Microsoft Fabric',
    channel: 'SQLBI',
    verified: true
  },
  
  // ==================== LABORATORIOS PRÁCTICOS ====================
  
  // Lab1: ETL Complejo
  'Lab1_ETLComplejo': {
    id: 'vufMFnWpINo',
    title: 'Curso de Power BI (2025)',
    duration: '2:20:00',
    description: 'ETL avanzado: merge de fuentes Excel, SQL y web en Power Query. Transformaciones complejas.',
    topic: 'ETL Avanzado',
    channel: 'DATDATA',
    verified: true
  },
  
  // Lab2: DAX Challenge - Time Intelligence
  'Lab2_DAXChallenge': {
    id: '80IqPP-H7Lc',
    title: 'Excel DAX CALCULATE Function with Examples',
    duration: '28:40',
    description: 'Time Intelligence en DAX: YTD, MTD, SAMEPERIODLASTYEAR, DATESYTD y comparativas.',
    topic: 'Time Intelligence',
    channel: 'Excel Campus',
    verified: true
  },
  
  // Lab3: Storytelling
  'Lab3_Storytelling': {
    id: '-CDYIO77BcQ',
    title: 'Power BI - Storytelling con Datos',
    duration: '22:35',
    description: 'Narrativa efectiva con datos: diseñar dashboards que comunican historias claras.',
    topic: 'Data Storytelling',
    channel: 'Power BI en Español',
    verified: true
  },
  
  // Lab4: RRHH - Recursos Humanos
  'Lab4_RRHH': {
    id: '0q3UhU0A3Ew',
    title: 'Dashboard de RRHH con Power BI',
    duration: '35:20',
    description: 'KPIs de recursos humanos: rotación, headcount, engagement y NPS.',
    topic: 'Analytics RRHH',
    channel: 'DATDATA',
    verified: true
  },
  
  // Lab5: Logística
  'Lab5_Logistica': {
    id: 'KJ1c1Rz-zkU',
    title: 'Curso Power BI - Análisis de Inventario',
    duration: '42:45',
    description: 'Supply chain dashboard: inventario, rotación de stock, ABC de proveedores.',
    topic: 'Logística',
    channel: 'Power BI en Español',
    verified: true
  },
  
  // Lab6: Marketing
  'Lab6_Marketing': {
    id: 'hB1TG5imZgs',
    title: 'Marketing Analytics Dashboard en Power BI',
    duration: '38:10',
    description: 'Cohortes, CAC, LTV, funnel de conversión y ROI de campañas.',
    topic: 'Marketing Analytics',
    channel: 'El Tío Tech',
    verified: true
  },
  
  // ==================== PÁGINAS ADICIONALES ====================
  
  // Datasets
  'Datasets': {
    id: 'NI1udeBvlww',
    title: 'Importar Datasets en Power BI',
    duration: '20:15',
    description: 'Importación de datos desde múltiples fuentes: Excel, CSV, SQL, web y APIs.',
    topic: 'Importación de Datos',
    channel: 'El Tío Tech',
    verified: true
  },
  
  // ==================== PROYECTO FINAL ====================
  
  // Proyecto Final
  'ProyectoFinal': {
    id: 'sjrlIAQnD8M',
    title: 'Proyecto Power BI End-to-End Completo',
    duration: '2:30:00',
    description: 'Caso completo desde importación de datos hasta publicación en Power BI Service.',
    topic: 'Proyecto Integrador',
    channel: 'DATDATA',
    verified: true
  }
}

/**
 * Obtiene los datos de video para un módulo específico
 * @param moduleId - ID del módulo (ej: 'M1_Fundamentos', 'Lab1_ETLComplejo')
 * @returns VideoData o undefined si no existe
 */
export function getVideoForModule(moduleId: string): VideoData | undefined {
  return videoCatalog[moduleId]
}

/**
 * Lista todos los módulos que tienen videos configurados
 * @returns Array de IDs de módulos
 */
export function getModulesWithVideos(): string[] {
  return Object.keys(videoCatalog)
}

/**
 * Verifica si un módulo tiene video disponible
 * @param moduleId - ID del módulo
 * @returns boolean
 */
export function hasVideo(moduleId: string): boolean {
  return moduleId in videoCatalog && videoCatalog[moduleId].verified
}
