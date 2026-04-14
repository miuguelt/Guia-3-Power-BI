export interface ModuleMeta {
  id: number
  shortName: string
  fullName: string
  path: string
  section: string
}

export const MODULES: ModuleMeta[] = [
  { id: 0, shortName: 'M0: Preparación', fullName: 'M0: Preparación del Entorno', path: '/modulo/0', section: 'fundamentos' },
  { id: 1, shortName: 'M1: Fundamentos', fullName: 'M1: Fundamentos de Power BI', path: '/modulo/1', section: 'fundamentos' },
  { id: 2, shortName: 'M2: Power Query', fullName: 'M2: Power Query & Transformación', path: '/modulo/2', section: 'fundamentos' },
  { id: 3, shortName: 'M3: DAX Esencial', fullName: 'M3: DAX Esencial', path: '/modulo/3', section: 'viz-dax' },
  { id: 4, shortName: 'M4: Viz. Básicas', fullName: 'M4: Visualizaciones Básicas', path: '/modulo/4', section: 'viz-dax' },
  { id: 5, shortName: 'M5: Interactividad', fullName: 'M5: Interactividad', path: '/modulo/5', section: 'viz-dax' },
  { id: 6, shortName: 'M6: Diseño', fullName: 'M6: Diseño Profesional', path: '/modulo/6', section: 'avanzado' },
  { id: 7, shortName: 'M7: Análisis', fullName: 'M7: Análisis Avanzado', path: '/modulo/7', section: 'avanzado' },
  { id: 8, shortName: 'M8: Publicación', fullName: 'M8: Publicación & Compartir', path: '/modulo/8', section: 'avanzado' },
  { id: 9, shortName: 'M9: Service Pro', fullName: 'M9: Service Avanzado', path: '/modulo/9', section: 'cloud' },
  { id: 10, shortName: 'M10: Fabric & AI', fullName: 'M10: Fabric & Data Architecture', path: '/modulo/10', section: 'cloud' },
  { id: 11, shortName: 'Proyecto Final', fullName: 'Proyecto Final Integrador', path: '/proyecto-final', section: 'proyectos' },
  { id: 12, shortName: 'Lab. DAX (SENA)', fullName: 'M3B: Laboratorio DAX', path: '/modulo/3b', section: 'laboratorios' },
  { id: 13, shortName: 'Proyecto Demográfico', fullName: 'M4B: Proyecto Demográfico', path: '/modulo/4b', section: 'laboratorios' },
  { id: 14, shortName: 'Lab: ETL Complejo', fullName: 'Lab1: ETL Complejo', path: '/laboratorio/etl', section: 'laboratorios' },
  { id: 15, shortName: 'Lab: DAX Challenge', fullName: 'Lab2: DAX Challenge', path: '/laboratorio/dax', section: 'laboratorios' },
  { id: 16, shortName: 'Lab: Storytelling', fullName: 'Lab3: Storytelling', path: '/laboratorio/storytelling', section: 'laboratorios' },
  { id: 17, shortName: 'Lab: RRHH Analytics', fullName: 'Lab4: RRHH Analytics', path: '/laboratorio/rrhh', section: 'laboratorios' },
  { id: 18, shortName: 'Lab: Supply Chain', fullName: 'Lab5: Supply Chain', path: '/laboratorio/logistica', section: 'laboratorios' },
  { id: 19, shortName: 'Lab: Marketing ROI', fullName: 'Lab6: Marketing ROI', path: '/laboratorio/marketing', section: 'laboratorios' },
] as const

export const getModuleById = (id: number): ModuleMeta | undefined => 
  MODULES.find(m => m.id === id)

export const getModulesBySection = (section: string): ModuleMeta[] =>
  MODULES.filter(m => m.section === section)

export const getModuleLabel = (id: number): string => 
  getModuleById(id)?.shortName || ''
