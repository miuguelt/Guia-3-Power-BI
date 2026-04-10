import { ventasData, productosData, vendedoresData } from '../data/novatech'

export interface DAXResult {
  success: boolean
  value?: number | string
  error?: string
  steps?: string[]
}

export interface DAXContext {
  filteredRows: typeof ventasData
  allRows: typeof ventasData
  currentRow?: (typeof ventasData)[0]
}

const createContext = (): DAXContext => ({
  filteredRows: ventasData,
  allRows: ventasData
})

const parseExpression = (formula: string): { functionName: string; args: string[] } | null => {
  const match = formula.trim().match(/^(\w+)\s*\((.*)\)$/i)
  if (!match) return null
  
  const functionName = match[1].toUpperCase()
  const argsString = match[2]
  
  // Parse arguments respecting nested parentheses
  const args: string[] = []
  let currentArg = ''
  let depth = 0
  
  for (const char of argsString) {
    if (char === '(') depth++
    else if (char === ')') depth--
    
    if (char === ',' && depth === 0) {
      args.push(currentArg.trim())
      currentArg = ''
    } else {
      currentArg += char
    }
  }
  
  if (currentArg.trim()) {
    args.push(currentArg.trim())
  }
  
  return { functionName, args }
}

const calculateColumnValue = (row: any, columnExpr: string): number => {
  // Handle simple column references like "Ventas[Cantidad]"
  const columnMatch = columnExpr.match(/(\w+)\[(\w+)\]/)
  if (columnMatch) {
    const [, tableName, columnName] = columnMatch
    if (tableName === 'Ventas') {
      return row[columnName as keyof typeof row] as number || 0
    }
  }
  
  // Handle arithmetic expressions like "Ventas[Cantidad] * Ventas[Precio_Unitario]"
  const multiplicationMatch = columnExpr.match(/(.+)\s*\*\s*(.+)/)
  if (multiplicationMatch) {
    const left = calculateColumnValue(row, multiplicationMatch[1].trim())
    const right = calculateColumnValue(row, multiplicationMatch[2].trim())
    return left * right
  }
  
  // Handle division
  const divisionMatch = columnExpr.match(/(.+)\s*\/\s*(.+)/)
  if (divisionMatch) {
    const numerator = calculateColumnValue(row, divisionMatch[1].trim())
    const denominator = calculateColumnValue(row, divisionMatch[2].trim())
    return denominator !== 0 ? numerator / denominator : 0
  }
  
  // Handle subtraction
  const subtractionMatch = columnExpr.match(/(.+)\s*-\s*(.+)/)
  if (subtractionMatch) {
    const left = calculateColumnValue(row, subtractionMatch[1].trim())
    const right = calculateColumnValue(row, subtractionMatch[2].trim())
    return left - right
  }
  
  return 0
}

const evaluateFunction = (functionName: string, args: string[], context: DAXContext): DAXResult => {
  const steps: string[] = []
  
  switch (functionName) {
    case 'SUM': {
      const columnExpr = args[0]
      let total = 0
      let count = 0
      
      for (const row of context.filteredRows) {
        const value = calculateColumnValue(row, columnExpr)
        total += value
        count++
      }
      
      steps.push(`SUM sobre ${count} filas: ${total.toLocaleString()}`)
      return { success: true, value: total, steps }
    }
    
    case 'SUMX': {
      const tableExpr = args[0]
      const expression = args[1]
      let total = 0
      let count = 0
      
      for (const row of context.filteredRows) {
        const value = calculateColumnValue(row, expression)
        total += value
        count++
      }
      
      steps.push(`SUMX itera ${count} filas evaluando: ${expression}`)
      steps.push(`Total acumulado: ${total.toLocaleString()}`)
      return { success: true, value: total, steps }
    }
    
    case 'AVERAGE': {
      const columnExpr = args[0]
      let total = 0
      let count = 0
      
      for (const row of context.filteredRows) {
        const value = calculateColumnValue(row, columnExpr)
        total += value
        count++
      }
      
      const avg = count > 0 ? total / count : 0
      steps.push(`Suma total: ${total.toLocaleString()}`)
      steps.push(`Cantidad de filas: ${count}`)
      steps.push(`Promedio: ${avg.toLocaleString()}`)
      return { success: true, value: avg, steps }
    }
    
    case 'COUNT': {
      const count = context.filteredRows.length
      steps.push(`COUNT de filas: ${count}`)
      return { success: true, value: count, steps }
    }
    
    case 'COUNTROWS': {
      const tableName = args[0]
      const count = context.filteredRows.length
      steps.push(`COUNTROWS de tabla ${tableName}: ${count}`)
      return { success: true, value: count, steps }
    }
    
    case 'DIVIDE': {
      const numeratorExpr = args[0]
      const denominatorExpr = args[1]
      const alternateResult = args[2] ? parseFloat(args[2]) : 0
      
      let numerator = 0
      let denominator = 0
      
      // Check if expressions are measures (references in brackets) or direct values
      if (numeratorExpr.startsWith('[')) {
        // This would need measure resolution - simplified for now
        numerator = 0
      } else {
        // Try to parse as a direct number first
        const directValue = parseFloat(numeratorExpr)
        if (!isNaN(directValue)) {
          numerator = directValue
        }
      }
      
      if (denominatorExpr.startsWith('[')) {
        denominator = 0
      } else {
        const directValue = parseFloat(denominatorExpr)
        if (!isNaN(directValue)) {
          denominator = directValue
        }
      }
      
      const result = denominator !== 0 ? numerator / denominator : alternateResult
      steps.push(`Numerador: ${numerator}`)
      steps.push(`Denominador: ${denominator}`)
      steps.push(`Resultado: ${result.toLocaleString()}`)
      return { success: true, value: result, steps }
    }
    
    case 'CALCULATE': {
      const expression = args[0]
      // Simplified - would apply filters in a full implementation
      steps.push(`CALCULATE modifica contexto de filtro`)
      steps.push(`Expresión: ${expression}`)
      
      // Recursively evaluate the expression
      const innerResult = evaluateDAX(expression)
      if (innerResult.success) {
        return { success: true, value: innerResult.value, steps: [...steps, ...(innerResult.steps || [])] }
      }
      return { success: false, error: innerResult.error, steps }
    }
    
    case 'MAX': {
      const columnExpr = args[0]
      let max = -Infinity
      let count = 0
      
      for (const row of context.filteredRows) {
        const value = calculateColumnValue(row, columnExpr)
        max = Math.max(max, value)
        count++
      }
      
      const result = max === -Infinity ? 0 : max
      steps.push(`MAX sobre ${count} filas: ${result.toLocaleString()}`)
      return { success: true, value: result, steps }
    }
    
    case 'MIN': {
      const columnExpr = args[0]
      let min = Infinity
      let count = 0
      
      for (const row of context.filteredRows) {
        const value = calculateColumnValue(row, columnExpr)
        min = Math.min(min, value)
        count++
      }
      
      const result = min === Infinity ? 0 : min
      steps.push(`MIN sobre ${count} filas: ${result.toLocaleString()}`)
      return { success: true, value: result, steps }
    }
    
    default:
      return { success: false, error: `Función '${functionName}' no implementada en el simulador. Funciones soportadas: SUM, SUMX, AVERAGE, COUNT, COUNTROWS, DIVIDE, CALCULATE, MAX, MIN` }
  }
}

export const evaluateDAX = (formula: string): DAXResult => {
  if (!formula || formula.trim() === '') {
    return { success: false, error: 'La fórmula está vacía' }
  }
  
  const context = createContext()
  
  // Check for measure reference
  if (formula.startsWith('[') && formula.endsWith(']')) {
    return { success: true, value: `[Medida ${formula} sería evaluada aquí]`, steps: ['Referencia a medida detectada'] }
  }
  
  // Try to parse as a function call
  const parsed = parseExpression(formula)
  if (!parsed) {
    return { success: false, error: 'Sintaxis no reconocida. Use formato: FUNCION(arg1, arg2, ...)' }
  }
  
  return evaluateFunction(parsed.functionName, parsed.args, context)
}

export const getDAXExamples = () => [
  { name: 'Total Ventas', formula: 'SUMX(Ventas, Ventas[Cantidad] * Ventas[Precio_Unitario])', description: 'Calcula el total de ventas multiplicando cantidad por precio' },
  { name: 'Promedio Unidades', formula: 'AVERAGE(Ventas[Cantidad])', description: 'Promedio de unidades vendidas por transacción' },
  { name: 'Cantidad Transacciones', formula: 'COUNTROWS(Ventas)', description: 'Número total de transacciones' },
  { name: 'Venta Máxima', formula: 'MAX(Ventas[Precio_Unitario])', description: 'Precio unitario más alto' },
  { name: 'Venta Mínima', formula: 'MIN(Ventas[Precio_Unitario])', description: 'Precio unitario más bajo' },
]
