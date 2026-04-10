/**
 * Catálogo completo de 35 medidas DAX para NovaTech Solutions
 * Organizadas en 4 categorías: Ventas, Rentabilidad, Tiempo, KPIs Avanzados
 */

export interface DAXFormula {
  name: string
  category: 'Ventas' | 'Rentabilidad' | 'Tiempo' | 'KPIs'
  description: string
  formula: string
  example: string
  difficulty: 'Básico' | 'Intermedio' | 'Avanzado'
}

export const daxFormulas: DAXFormula[] = [
  // ===== VENTAS (8 medidas) =====
  {
    name: 'Total Ventas Netas',
    category: 'Ventas',
    description: 'Suma total de todas las ventas sin descuentos',
    formula: 'SUMPRODUCT(Ventas[Cantidad] * Ventas[Precio_Unitario])',
    example: 'Total Ventas: $19,050,000',
    difficulty: 'Básico'
  },
  {
    name: 'Total Ventas Brutas',
    category: 'Ventas',
    description: 'Ventas netas + descuentos otorgados',
    formula:
      'SUMPRODUCT(Ventas[Cantidad] * Ventas[Precio_Unitario]) + SUMPRODUCT(Ventas[Cantidad] * Ventas[Precio_Unitario] * Ventas[Descuento_Porcentaje])',
    example: 'Total Bruto: $19,250,000',
    difficulty: 'Intermedio'
  },
  {
    name: 'Total Unidades',
    category: 'Ventas',
    description: 'Cantidad total de artículos vendidos',
    formula: 'SUM(Ventas[Cantidad])',
    example: 'Unidades: 98',
    difficulty: 'Básico'
  },
  {
    name: 'Ticket Promedio',
    category: 'Ventas',
    description: 'Venta promedio por transacción',
    formula:
      'DIVIDE(SUMPRODUCT(Ventas[Cantidad] * Ventas[Precio_Unitario]), COUNTA(Ventas[ID_Venta]))',
    example: 'Ticket: $317,500',
    difficulty: 'Intermedio'
  },
  {
    name: 'Descuento Total',
    category: 'Ventas',
    description: 'Monto total en descuentos otorgados',
    formula:
      'SUMPRODUCT(Ventas[Cantidad] * Ventas[Precio_Unitario] * Ventas[Descuento_Porcentaje])',
    example: 'Descuentos: $200,000',
    difficulty: 'Básico'
  },
  {
    name: 'Costo Total Envío',
    category: 'Ventas',
    description: 'Suma de todos los costos de envío',
    formula: 'SUM(Ventas[Costo_Envio])',
    example: 'Envío: $450,000',
    difficulty: 'Básico'
  },
  {
    name: 'Ventas por Categoría',
    category: 'Ventas',
    description: 'Ventas desglosadas por categoría de producto',
    formula: 'SUMPRODUCT(Ventas[Cantidad] * Ventas[Precio_Unitario] * (Productos[Categoría]))',
    example: 'Computadores: $12,500,000',
    difficulty: 'Intermedio'
  },
  {
    name: 'Ventas Mes Actual',
    category: 'Ventas',
    description: 'Ventas del mes en curso',
    formula:
      'SUMPRODUCT((MONTH(Ventas[Fecha]) = MONTH(TODAY())) * (YEAR(Ventas[Fecha]) = YEAR(TODAY())) * Ventas[Cantidad] * Ventas[Precio_Unitario])',
    example: 'Mes Actual: $3,200,000',
    difficulty: 'Avanzado'
  },

  // ===== RENTABILIDAD (5 medidas) =====
  {
    name: 'Costo Total Productos',
    category: 'Rentabilidad',
    description: 'Costo de los productos vendidos',
    formula:
      'SUMPRODUCT(Ventas[Cantidad] * Productos[Costo_Produccion])',
    example: 'COGS: $8,500,000',
    difficulty: 'Intermedio'
  },
  {
    name: 'Margen Bruto $',
    category: 'Rentabilidad',
    description: 'Diferencia entre ventas y costo de productos',
    formula:
      'SUMPRODUCT(Ventas[Cantidad] * Ventas[Precio_Unitario]) - SUMPRODUCT(Ventas[Cantidad] * Productos[Costo_Produccion])',
    example: 'Margen: $10,550,000',
    difficulty: 'Intermedio'
  },
  {
    name: 'Margen Bruto %',
    category: 'Rentabilidad',
    description: 'Porcentaje de ganancia sobre ventas',
    formula:
      'DIVIDE(SUMPRODUCT(Ventas[Cantidad] * Ventas[Precio_Unitario]) - SUMPRODUCT(Ventas[Cantidad] * Productos[Costo_Produccion]), SUMPRODUCT(Ventas[Cantidad] * Ventas[Precio_Unitario])) * 100',
    example: '55.35%',
    difficulty: 'Intermedio'
  },
  {
    name: 'Margen Neto $',
    category: 'Rentabilidad',
    description: 'Margen bruto menos descuentos y envío',
    formula:
      'SUMPRODUCT(Ventas[Cantidad] * Ventas[Precio_Unitario]) - SUMPRODUCT(Ventas[Cantidad] * Productos[Costo_Produccion]) - SUMPRODUCT(Ventas[Cantidad] * Ventas[Precio_Unitario] * Ventas[Descuento_Porcentaje]) - SUM(Ventas[Costo_Envio])',
    example: 'Margen Neto: $9,900,000',
    difficulty: 'Avanzado'
  },
  {
    name: 'Margen Neto %',
    category: 'Rentabilidad',
    description: 'Rentabilidad real después de todos los gastos',
    formula:
      'DIVIDE(SUMPRODUCT(Ventas[Cantidad] * Ventas[Precio_Unitario]) - SUMPRODUCT(Ventas[Cantidad] * Productos[Costo_Produccion]) - SUMPRODUCT(Ventas[Cantidad] * Ventas[Precio_Unitario] * Ventas[Descuento_Porcentaje]) - SUM(Ventas[Costo_Envio]), SUMPRODUCT(Ventas[Cantidad] * Ventas[Precio_Unitario])) * 100',
    example: '51.96%',
    difficulty: 'Avanzado'
  },

  // ===== TIEMPO (5 medidas) =====
  {
    name: 'Ventas YTD',
    category: 'Tiempo',
    description: 'Ventas desde inicio de año hasta hoy (Year-to-Date)',
    formula:
      'SUMPRODUCT((YEAR(Ventas[Fecha]) = YEAR(TODAY())) * (Ventas[Fecha] <= TODAY()) * Ventas[Cantidad] * Ventas[Precio_Unitario])',
    example: 'YTD: $8,300,000',
    difficulty: 'Avanzado'
  },
  {
    name: 'Ventas Mes Anterior',
    category: 'Tiempo',
    description: 'Ventas del mes anterior al actual',
    formula:
      'SUMPRODUCT((MONTH(Ventas[Fecha]) = MONTH(TODAY()) - 1) * (YEAR(Ventas[Fecha]) = YEAR(TODAY())) * Ventas[Cantidad] * Ventas[Precio_Unitario])',
    example: 'Mes Anterior: $2,900,000',
    difficulty: 'Avanzado'
  },
  {
    name: 'Ventas Año Pasado',
    category: 'Tiempo',
    description: 'Ventas del mismo período el año anterior',
    formula:
      'SUMPRODUCT((YEAR(Ventas[Fecha]) = YEAR(TODAY()) - 1) * Ventas[Cantidad] * Ventas[Precio_Unitario])',
    example: 'Año Anterior: $18,500,000',
    difficulty: 'Intermedio'
  },
  {
    name: 'Variación YoY %',
    category: 'Tiempo',
    description: 'Crecimiento de ventas año sobre año',
    formula:
      'DIVIDE(SUMPRODUCT((YEAR(Ventas[Fecha]) = YEAR(TODAY())) * Ventas[Cantidad] * Ventas[Precio_Unitario]) - SUMPRODUCT((YEAR(Ventas[Fecha]) = YEAR(TODAY()) - 1) * Ventas[Cantidad] * Ventas[Precio_Unitario]), SUMPRODUCT((YEAR(Ventas[Fecha]) = YEAR(TODAY()) - 1) * Ventas[Cantidad] * Ventas[Precio_Unitario])) * 100',
    example: '+2.97%',
    difficulty: 'Avanzado'
  },
  {
    name: 'Promedio Ventas Diarias',
    category: 'Tiempo',
    description: 'Promedio de ventas por día',
    formula:
      'DIVIDE(SUMPRODUCT(Ventas[Cantidad] * Ventas[Precio_Unitario]), DISTINCTCOUNT(Ventas[Fecha]))',
    example: '$317,500/día',
    difficulty: 'Intermedio'
  },

  // ===== KPIs AVANZADOS (7 medidas) =====
  {
    name: 'Análisis ABC - Cantidad',
    category: 'KPIs',
    description: 'Clasificación de productos por volumen de ventas',
    formula: 'IF(SUMPRODUCT(Ventas[Cantidad]) > PERCENTILE.INC(Ventas[Cantidad], 0.8), "A", IF(SUMPRODUCT(Ventas[Cantidad]) > PERCENTILE.INC(Ventas[Cantidad], 0.5), "B", "C"))',
    example: 'Clasificación: A, B, C',
    difficulty: 'Avanzado'
  },
  {
    name: 'Ranking Vendedor',
    category: 'KPIs',
    description: 'Posición de cada vendedor en ventas',
    formula: 'RANK(SUMPRODUCT(Ventas[Cantidad] * Ventas[Precio_Unitario]), Vendedores[Nombre])',
    example: 'Ranking: 1, 2, 3, 4',
    difficulty: 'Avanzado'
  },
  {
    name: 'Concentración Top 5',
    category: 'KPIs',
    description: 'Porcentaje de ventas de los 5 principales clientes',
    formula:
      'DIVIDE(SUMPRODUCT(LARGE(Ventas[Cantidad] * Ventas[Precio_Unitario], ROW(1:5))), SUMPRODUCT(Ventas[Cantidad] * Ventas[Precio_Unitario])) * 100',
    example: '42.5%',
    difficulty: 'Avanzado'
  },
  {
    name: 'Cumplimiento Meta',
    category: 'KPIs',
    description: 'Porcentaje de meta alcanzada',
    formula: 'DIVIDE(SUMPRODUCT(Ventas[Cantidad] * Ventas[Precio_Unitario]), SUM(Metas[Meta_Mensual])) * 100',
    example: '94.8%',
    difficulty: 'Intermedio'
  },
  {
    name: 'Pareto - Regla 80/20',
    category: 'KPIs',
    description: 'Identifica si el 20% de clientes generan el 80% de ventas',
    formula:
      'IF(DIVIDE(SUMPRODUCT(LARGE(Ventas[Cantidad] * Ventas[Precio_Unitario], ROW(1:11))), SUMPRODUCT(Ventas[Cantidad] * Ventas[Precio_Unitario])) >= 0.8, "Cumple Pareto", "No cumple")',
    example: 'Cumple Pareto',
    difficulty: 'Avanzado'
  },
  {
    name: 'Tasa Crecimiento Mensual',
    category: 'KPIs',
    description: 'Crecimiento mes a mes',
    formula:
      'DIVIDE(SUMPRODUCT((MONTH(Ventas[Fecha]) = MONTH(TODAY())) * Ventas[Cantidad] * Ventas[Precio_Unitario]) - SUMPRODUCT((MONTH(Ventas[Fecha]) = MONTH(TODAY()) - 1) * Ventas[Cantidad] * Ventas[Precio_Unitario]), SUMPRODUCT((MONTH(Ventas[Fecha]) = MONTH(TODAY()) - 1) * Ventas[Cantidad] * Ventas[Precio_Unitario])) * 100',
    example: '+10.3%',
    difficulty: 'Avanzado'
  },
  {
    name: 'Índice de Eficiencia',
    category: 'KPIs',
    description: 'Relación entre ingresos y costos',
    formula:
      'DIVIDE(SUMPRODUCT(Ventas[Cantidad] * Ventas[Precio_Unitario]), SUMPRODUCT(Ventas[Cantidad] * Productos[Costo_Produccion] + Ventas[Costo_Envio]))',
    example: '2.1x',
    difficulty: 'Avanzado'
  }
]

/**
 * Agrupa las medidas por categoría para presentación en UI
 */
export const daxFormulasByCategory = (): Record<string, DAXFormula[]> => {
  const grouped: Record<string, DAXFormula[]> = {}
  daxFormulas.forEach((formula) => {
    if (!grouped[formula.category]) {
      grouped[formula.category] = []
    }
    grouped[formula.category].push(formula)
  })
  return grouped
}

/**
 * Busca una medida por nombre
 */
export const findDAXFormula = (name: string): DAXFormula | undefined => {
  return daxFormulas.find(
    (f) => f.name.toLowerCase() === name.toLowerCase()
  )
}

/**
 * Obtiene medidas por dificultad
 */
export const getDAXFormulasByDifficulty = (
  difficulty: 'Básico' | 'Intermedio' | 'Avanzado'
): DAXFormula[] => {
  return daxFormulas.filter((f) => f.difficulty === difficulty)
}

/**
 * Obtiene ejemplos de uso para el editor
 */
export const daxExamples = [
  {
    name: 'Total Ventas',
    formula: 'Total Ventas Netas',
    description: 'Suma todas las ventas sin descuentos'
  },
  {
    name: 'Unidades Vendidas',
    formula: 'Total Unidades',
    description: 'Cantidad de artículos vendidos'
  },
  {
    name: 'Ticket Promedio',
    formula: 'Ticket Promedio',
    description: 'Venta promedio por transacción'
  },
  {
    name: 'Margen Bruto',
    formula: 'Margen Bruto %',
    description: 'Porcentaje de ganancia'
  },
  {
    name: 'Cumplimiento Meta',
    formula: 'Cumplimiento Meta',
    description: 'Porcentaje de meta alcanzada'
  },
  {
    name: 'Variación Anual',
    formula: 'Variación YoY %',
    description: 'Crecimiento año sobre año'
  }
]
