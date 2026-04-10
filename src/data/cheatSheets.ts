export interface CheatSheet {
  id: string
  title: string
  description: string
  icon: string
  color: string
  difficulty?: 'Básico' | 'Intermedio' | 'Avanzado'
  sections: CheatSection[]
}

export interface CheatSection {
  title: string
  items: CheatItem[]
}

export interface CheatItem {
  name: string
  syntax: string
  description: string
  example?: string
}

export const cheatSheets: CheatSheet[] = [
  {
    id: 'dax-basics',
    title: 'DAX Básico',
    description: 'Funciones fundamentales de agregación y cálculo en DAX',
    icon: '📊',
    color: 'blue',
    sections: [
      {
        title: 'Funciones de Agregación',
        items: [
          {
            name: 'SUM',
            syntax: 'SUM(<columna>)',
            description: 'Suma todos los valores de una columna numérica',
            example: 'SUM(Ventas[Importe]) → Total de ventas'
          },
          {
            name: 'AVERAGE',
            syntax: 'AVERAGE(<columna>)',
            description: 'Calcula el promedio de una columna',
            example: 'AVERAGE(Productos[Precio]) → Precio promedio'
          },
          {
            name: 'COUNT',
            syntax: 'COUNT(<columna>)',
            description: 'Cuenta valores numéricos no vacíos',
            example: 'COUNT(Ventas[ID]) → Número de transacciones'
          },
          {
            name: 'COUNTROWS',
            syntax: 'COUNTROWS(<tabla>)',
            description: 'Cuenta el número de filas en una tabla',
            example: 'COUNTROWS(Ventas) → Total de registros'
          },
          {
            name: 'MAX / MIN',
            syntax: 'MAX(<columna>) / MIN(<columna>)',
            description: 'Devuelve el valor máximo o mínimo',
            example: 'MAX(Ventas[Fecha]) → Última fecha de venta'
          }
        ]
      },
      {
        title: 'Funciones de Iteración',
        items: [
          {
            name: 'SUMX',
            syntax: 'SUMX(<tabla>, <expresión>)',
            description: 'Suma una expresión evaluada fila por fila',
            example: 'SUMX(Ventas, Ventas[Cantidad] * Ventas[Precio])'
          },
          {
            name: 'AVERAGEX',
            syntax: 'AVERAGEX(<tabla>, <expresión>)',
            description: 'Promedia una expresión evaluada fila por fila',
            example: 'AVERAGEX(Ventas, Ventas[Importe])'
          },
          {
            name: 'MAXX / MINX',
            syntax: 'MAXX(<tabla>, <expresión>)',
            description: 'Máximo/mínimo de una expresión por fila',
            example: 'MAXX(Clientes, [Total Ventas])'
          }
        ]
      },
      {
        title: 'Funciones Lógicas',
        items: [
          {
            name: 'IF',
            syntax: 'IF(<condición>, <verdadero>, [falso])',
            description: 'Evalúa condición y retorna un valor',
            example: 'IF(Ventas[Importe] > 1000, "Alto", "Bajo")'
          },
          {
            name: 'SWITCH',
            syntax: 'SWITCH(<expresión>, <valor1>, <result1>, ...)',
            description: 'Evalúa múltiples condiciones',
            example: 'SWITCH([Mes], 1, "Ene", 2, "Feb", "Otro")'
          },
          {
            name: 'AND / OR',
            syntax: 'AND(<cond1>, <cond2>) / OR(<cond1>, <cond2>)',
            description: 'Operadores lógicos combinados',
            example: 'AND([Ventas] > 1000, [Margen] > 0.2)'
          }
        ]
      }
    ]
  },
  {
    id: 'dax-advanced',
    title: 'DAX Avanzado',
    description: 'CALCULATE, filtros y funciones de inteligencia de tiempo',
    icon: '🧮',
    color: 'purple',
    sections: [
      {
        title: 'Funciones de Filtro',
        items: [
          {
            name: 'CALCULATE',
            syntax: 'CALCULATE(<expresión>, <filtro1>, <filtro2>, ...)',
            description: 'Evalúa expresión en contexto de filtro modificado',
            example: 'CALCULATE([Total Ventas], Producto[Categoría] = "Electrónica")'
          },
          {
            name: 'FILTER',
            syntax: 'FILTER(<tabla>, <condición>)',
            description: 'Devuelve tabla filtrada según condición',
            example: 'FILTER(Ventas, Ventas[Importe] > 1000)'
          },
          {
            name: 'ALL',
            syntax: 'ALL(<tabla> o <columna>)',
            description: 'Ignora filtros y devuelve todos los valores',
            example: 'CALCULATE([Total Ventas], ALL(Fecha[Año]))'
          },
          {
            name: 'RELATED',
            syntax: 'RELATED(<columna>)',
            description: 'Trae valor de tabla relacionada',
            example: 'RELATED(Clientes[Ciudad]) desde tabla Ventas'
          },
          {
            name: 'RELATEDTABLE',
            syntax: 'RELATEDTABLE(<tabla>)',
            description: 'Trae tabla relacionada desde "lado uno"',
            example: 'COUNTROWS(RELATEDTABLE(Ventas)) desde Clientes'
          }
        ]
      },
      {
        title: 'Inteligencia de Tiempo',
        items: [
          {
            name: 'TOTALYTD',
            syntax: 'TOTALYTD(<expresión>, <fechas>, [filtro])',
            description: 'Acumulado año a la fecha',
            example: 'TOTALYTD([Ventas], Fecha[Fecha])'
          },
          {
            name: 'SAMEPERIODLASTYEAR',
            syntax: 'SAMEPERIODLASTYEAR(<fechas>)',
            description: 'Mismo período del año anterior',
            example: 'CALCULATE([Ventas], SAMEPERIODLASTYEAR(Fecha[Fecha]))'
          },
          {
            name: 'DATESYTD',
            syntax: 'DATESYTD(<fechas>)',
            description: 'Devuelve fechas del año hasta hoy',
            example: 'DATESYTD(Fecha[Fecha])'
          },
          {
            name: 'PARALLELPERIOD',
            syntax: 'PARALLELPERIOD(<fechas>, <meses>, <años>)',
            description: 'Período paralelo desplazado',
            example: 'PARALLELPERIOD(Fecha[Fecha], -12, MONTH)'
          }
        ]
      },
      {
        title: 'Variables y Contexto',
        items: [
          {
            name: 'VAR',
            syntax: 'VAR <nombre> = <expresión> RETURN <expresión>',
            description: 'Define variable para reutilizar',
            example: 'VAR Total = SUM(Ventas[Importe]) RETURN Total * 1.19'
          },
          {
            name: 'DIVIDE',
            syntax: 'DIVIDE(<numerador>, <denominador>, [alternativo])',
            description: 'División segura que evita división por cero',
            example: 'DIVIDE([Ventas], [Meta], 0)'
          },
          {
            name: 'RANKX',
            syntax: 'RANKX(<tabla>, <expresión>, [valor], [orden], [empates])',
            description: 'Asigna ranking a valores',
            example: 'RANKX(ALL(Productos), [Total Ventas])'
          }
        ]
      }
    ]
  },
  {
    id: 'powerquery',
    title: 'Power Query M',
    description: 'Transformaciones comunes en lenguaje M de Power Query',
    icon: '⚡',
    color: 'green',
    sections: [
      {
        title: 'Transformaciones Básicas',
        items: [
          {
            name: 'Table.SelectColumns',
            syntax: 'Table.SelectColumns(tabla, {"Col1", "Col2"})',
            description: 'Selecciona columnas específicas',
            example: 'Table.SelectColumns(Source, {"Nombre", "Ventas"})'
          },
          {
            name: 'Table.RemoveColumns',
            syntax: 'Table.RemoveColumns(tabla, {"Col1"})',
            description: 'Elimina columnas',
            example: 'Table.RemoveColumns(Source, {"Columna8"})'
          },
          {
            name: 'Table.RenameColumns',
            syntax: 'Table.RenameColumns(tabla, {{"Viejo", "Nuevo"}})',
            description: 'Renombra columnas',
            example: 'Table.RenameColumns(Source, {{"Date", "Fecha"}})'
          },
          {
            name: 'Table.TransformColumnTypes',
            syntax: 'Table.TransformColumnTypes(tabla, {{"Col", type}})',
            description: 'Cambia tipo de dato',
            example: 'Table.TransformColumnTypes(Source, {{"Fecha", type date}})'
          }
        ]
      },
      {
        title: 'Filtrado y Limpieza',
        items: [
          {
            name: 'Table.SelectRows',
            syntax: 'Table.SelectRows(tabla, each [Col] > 100)',
            description: 'Filtra filas según condición',
            example: 'Table.SelectRows(Ventas, each [Importe] > 500)'
          },
          {
            name: 'Table.Distinct',
            syntax: 'Table.Distinct(tabla)',
            description: 'Elimina filas duplicadas',
            example: 'Table.Distinct(Clientes)'
          },
          {
            name: 'Table.Sort',
            syntax: 'Table.Sort(tabla, {{"Col", Order.Descending}})',
            description: 'Ordena tabla',
            example: 'Table.Sort(Ventas, {{"Fecha", Order.Descending}})'
          },
          {
            name: 'Table.ReplaceValue',
            syntax: 'Table.ReplaceValue(tabla, viejo, nuevo, reemplazador, {"Col"})',
            description: 'Reemplaza valores',
            example: 'Table.ReplaceValue(Source, "NA", null, Replacer.ReplaceText, {"Nombre"})'
          }
        ]
      },
      {
        title: 'Columnas Calculadas',
        items: [
          {
            name: 'Table.AddColumn',
            syntax: 'Table.AddColumn(tabla, "Nombre", each expresión)',
            description: 'Agrega nueva columna',
            example: 'Table.AddColumn(Ventas, "Total", each [Cantidad] * [Precio])'
          },
          {
            name: 'Table.SplitColumn',
            syntax: 'Table.SplitColumn(tabla, "Col", Splitter.SplitTextByDelimiter(" "))',
            description: 'Divide columna por delimitador',
            example: 'Table.SplitColumn(Source, "Nombre", Splitter.SplitTextByDelimiter(" "))'
          },
          {
            name: 'Table.CombineColumns',
            syntax: 'Table.CombineColumns(tabla, {"Col1", "Col2"}, Combiner.CombineTextByDelimiter(" "), "Nueva")',
            description: 'Combina columnas en una',
            example: 'Combina nombre y apellido en columna completa'
          },
          {
            name: 'Table.Group',
            syntax: 'Table.Group(tabla, {"ColAgrupar"}, {{"Total", each List.Sum([Col]), type number}})',
            description: 'Agrupa y agrega datos',
            example: 'Table.Group(Ventas, {"Producto"}, {{"Ventas", each List.Sum([Importe]), type number}})'
          }
        ]
      }
    ]
  },
  {
    id: 'modelado',
    title: 'Modelado de Datos',
    description: 'Esquema estrella, relaciones y mejores prácticas',
    icon: '🗄️',
    color: 'orange',
    sections: [
      {
        title: 'Esquema Estrella',
        items: [
          {
            name: 'Tabla de Hechos',
            syntax: 'Fact Table',
            description: 'Tabla central con métricas y claves foráneas',
            example: 'Ventas: ID_Producto, ID_Cliente, ID_Fecha, Cantidad, Importe'
          },
          {
            name: 'Tablas de Dimensión',
            syntax: 'Dimension Tables',
            description: 'Tablas descriptivas que rodean la tabla de hechos',
            example: 'Productos, Clientes, Fecha, Región'
          },
          {
            name: 'Clave Primaria',
            syntax: 'Primary Key',
            description: 'Identificador único en tabla de dimensión',
            example: 'ID_Producto único en tabla Productos'
          },
          {
            name: 'Clave Foránea',
            syntax: 'Foreign Key',
            description: 'Referencia a clave primaria en tabla de hechos',
            example: 'ID_Producto en tabla Ventas referencia a Productos'
          }
        ]
      },
      {
        title: 'Tipos de Relaciones',
        items: [
          {
            name: 'Uno a Muchos (1:N)',
            syntax: 'One to Many',
            description: 'Relación más común: dimensión a hechos',
            example: 'Un Producto → Muchas Ventas'
          },
          {
            name: 'Uno a Uno (1:1)',
            syntax: 'One to One',
            description: 'Rara, ambas tablas tienen clave única',
            example: 'Empleado ↔ Usuario del sistema'
          },
          {
            name: 'Muchos a Muchos (N:M)',
            syntax: 'Many to Many',
            description: 'Requiere tabla puente/bridge',
            example: 'Estudiantes y Cursos (tabla inscripción en medio)'
          }
        ]
      },
      {
        title: 'Buenas Prácticas',
        items: [
          {
            name: 'Tabla Calendario',
            syntax: 'Date Table',
            description: 'Siempre crear tabla de fechas dedicada',
            example: 'Incluye: Fecha, Año, Mes, Trimestre, DíaSemana'
          },
          {
            name: 'Cardinalidad',
            syntax: 'Cardinality',
            description: 'Dirección de la relación debe ser correcta',
            example: 'Dimensión filtra Hechos (no al revés)'
          },
          {
            name: 'Propagación de Filtros',
            syntax: 'Filter Propagation',
            description: 'Los filtros fluyen de 1 a muchos',
            example: 'Filtrar Producto "Laptop" muestra solo esas ventas'
          }
        ]
      }
    ]
  },
  {
    id: 'visualizacion',
    title: 'Visualización',
    description: 'Guía rápida de gráficos y cuándo usarlos',
    icon: '📈',
    color: 'red',
    sections: [
      {
        title: 'Gráficos por Propósito',
        items: [
          {
            name: 'Tendencias → Líneas',
            syntax: 'Line Chart',
            description: 'Mejor para mostrar evolución temporal',
            example: 'Ventas mensuales durante el año'
          },
          {
            name: 'Comparación → Barras',
            syntax: 'Bar Chart',
            description: 'Comparar categorías entre sí',
            example: 'Ventas por región o por producto'
          },
          {
            name: 'Proporción → Pie/Donut',
            syntax: 'Pie / Donut',
            description: 'Mostrar partes de un todo',
            example: 'Market share por categoría (máx. 5-7 segmentos)'
          },
          {
            name: 'Distribución → Histograma',
            syntax: 'Histogram / Column',
            description: 'Ver distribución de valores',
            example: 'Rangos de edad de clientes'
          }
        ]
      },
      {
        title: 'Gráficos Avanzados',
        items: [
          {
            name: 'Dispersión (Scatter)',
            syntax: 'Scatter Chart',
            description: 'Relación entre dos variables numéricas',
            example: 'Precio vs Cantidad vendida'
          },
          {
            name: 'Mapas',
            syntax: 'Map / Filled Map',
            description: 'Datos geográficos',
            example: 'Ventas por ciudad o país'
          },
          {
            name: 'Treemap',
            syntax: 'Treemap',
            description: 'Jerarquías con áreas proporcionales',
            example: 'Ventas: Región → Ciudad → Tienda'
          },
          {
            name: 'Waterfall (Cascada)',
            syntax: 'Waterfall Chart',
            description: 'Mostrar acumulación o variaciones',
            example: 'Variación de utilidad mes a mes'
          }
        ]
      },
      {
        title: 'Reglas del SENA',
        items: [
          {
            name: 'Regla de los 5 Segundos',
            syntax: '5-Second Rule',
            description: 'Usuario debe entender mensaje en 5 seg',
            example: 'KPIs arriba, títulos claros, colores consistentes'
          },
          {
            name: 'Máximo 5-7 Visuales',
            syntax: '5-7 Visuals per Page',
            description: 'No saturar el dashboard',
            example: '1 página = 1 historia, no más'
          },
          {
            name: 'Formato Condicional',
            syntax: 'Conditional Formatting',
            description: 'Colores para indicar rendimiento',
            example: 'Rojo < 80%, Amarillo 80-100%, Verde > 100%'
          }
        ]
      }
    ]
  },
  {
    id: 'atajos',
    title: 'Atajos Power BI',
    description: 'Teclas rápidas para trabajar más eficiente',
    icon: '⌨️',
    color: 'gray',
    sections: [
      {
        title: 'Generales',
        items: [
          {
            name: 'Ctrl + N',
            syntax: 'Nuevo archivo',
            description: 'Crear nuevo reporte',
            example: 'Desde cualquier pantalla'
          },
          {
            name: 'Ctrl + O',
            syntax: 'Abrir archivo',
            description: 'Abrir reporte existente',
            example: 'Buscar .pbix guardado'
          },
          {
            name: 'Ctrl + S',
            syntax: 'Guardar',
            description: 'Guardar cambios',
            example: '¡Guarda frecuentemente!'
          },
          {
            name: 'F5',
            syntax: 'Actualizar',
            description: 'Refrescar todos los datos',
            example: 'Actualiza conexiones a fuentes'
          }
        ]
      },
      {
        title: 'Vistas',
        items: [
          {
            name: 'Ctrl + 1',
            syntax: 'Vista de Reporte',
            description: 'Cambiar a vista de diseño',
            example: 'Donde creas visualizaciones'
          },
          {
            name: 'Ctrl + 2',
            syntax: 'Vista de Datos',
            description: 'Ver tablas del modelo',
            example: 'Inspeccionar datos cargados'
          },
          {
            name: 'Ctrl + 3',
            syntax: 'Vista de Modelo',
            description: 'Ver diagrama de relaciones',
            example: 'Gestionar relaciones entre tablas'
          },
          {
            name: 'Ctrl + Enter',
            syntax: 'Ejecutar en Power Query',
            description: 'Refrescar vista previa',
            example: 'Ver resultado de transformación'
          }
        ]
      },
      {
        title: 'Visualizaciones',
        items: [
          {
            name: 'Ctrl + C / Ctrl + V',
            syntax: 'Copiar / Pegar',
            description: 'Duplicar visualizaciones',
            example: 'Copiar gráfico y cambiar datos'
          },
          {
            name: 'Ctrl + D',
            syntax: 'Duplicar página',
            description: 'Copiar página completa',
            example: 'Base para nuevo dashboard'
          },
          {
            name: 'Ctrl + K',
            syntax: 'Agregar visual',
            description: 'Insertar nuevo visual',
            example: 'Desde la cinta'
          },
          {
            name: 'Mayús + Clic',
            syntax: 'Selección múltiple',
            description: 'Seleccionar varios visuales',
            example: 'Alinear o formatear juntos'
          }
        ]
      }
    ]
  },
  {
    id: 'powerquery-m',
    title: 'Power Query M Language',
    description: 'Funciones avanzadas del lenguaje M para transformaciones complejas en Power Query',
    icon: '🔧',
    color: 'teal',
    sections: [
      {
        title: 'Funciones de Lista',
        items: [
          {
            name: 'List.Sum',
            syntax: 'List.Sum(list as list) as number',
            description: 'Suma todos los valores de una lista',
            example: 'List.Sum({1, 2, 3}) = 6'
          },
          {
            name: 'List.Average',
            syntax: 'List.Average(list as list) as number',
            description: 'Calcula el promedio de una lista',
            example: 'List.Average({10, 20, 30}) = 20'
          },
          {
            name: 'List.Max / List.Min',
            syntax: 'List.Max(list as list) as any',
            description: 'Encuentra el valor máximo o mínimo',
            example: 'List.Max({5, 10, 3}) = 10'
          },
          {
            name: 'List.Distinct',
            syntax: 'List.Distinct(list as list) as list',
            description: 'Elimina duplicados de una lista',
            example: 'List.Distinct({"A", "B", "A"}) = {"A", "B"}'
          },
          {
            name: 'List.Select',
            syntax: 'List.Select(list as list, selection as function) as list',
            description: 'Filtra elementos según condición',
            example: 'List.Select({1, 2, 3, 4}, each _ > 2) = {3, 4}'
          }
        ]
      },
      {
        title: 'Funciones de Tabla',
        items: [
          {
            name: 'Table.SelectRows',
            syntax: 'Table.SelectRows(table as table, condition as function) as table',
            description: 'Filtra filas según condición',
            example: 'Table.SelectRows(Tabla, each [Ventas] > 1000)'
          },
          {
            name: 'Table.SelectColumns',
            syntax: 'Table.SelectColumns(table as table, columns as any) as table',
            description: 'Selecciona columnas específicas',
            example: 'Table.SelectColumns(Tabla, {"Nombre", "Ventas"})'
          },
          {
            name: 'Table.AddColumn',
            syntax: 'Table.AddColumn(table as table, newColumnName as text, columnGenerator as function) as table',
            description: 'Agrega una nueva columna calculada',
            example: 'Table.AddColumn(Tabla, "Doble", each [Valor] * 2)'
          },
          {
            name: 'Table.Group',
            syntax: 'Table.Group(table as table, keys as any, aggregatedColumns as list) as table',
            description: 'Agrupa y agrega datos',
            example: 'Table.Group(Ventas, {"Ciudad"}, {{"Total", each List.Sum([Monto])}})'
          },
          {
            name: 'Table.Sort',
            syntax: 'Table.Sort(table as table, comparisonCriteria as any) as table',
            description: 'Ordena la tabla por columnas',
            example: 'Table.Sort(Tabla, {{"Ventas", Order.Descending}})'
          }
        ]
      },
      {
        title: 'Funciones de Texto',
        items: [
          {
            name: 'Text.Combine',
            syntax: 'Text.Combine(texts as list, separator as nullable text) as text',
            description: 'Concatena textos con separador',
            example: 'Text.Combine({"A", "B"}, "-") = "A-B"'
          },
          {
            name: 'Text.Split',
            syntax: 'Text.Split(text as text, separator as text) as list',
            description: 'Divide texto en lista',
            example: 'Text.Split("A,B,C", ",") = {"A", "B", "C"}'
          },
          {
            name: 'Text.Contains',
            syntax: 'Text.Contains(text as text, substring as text) as boolean',
            description: 'Verifica si contiene subcadena',
            example: 'Text.Contains("Hola", "ol") = true'
          },
          {
            name: 'Text.Trim / Text.Clean',
            syntax: 'Text.Trim(text as text) as text',
            description: 'Elimina espacios o caracteres no imprimibles',
            example: 'Text.Trim("  Hola  ") = "Hola"'
          },
          {
            name: 'Text.Proper / Text.Upper / Text.Lower',
            syntax: 'Text.Proper(text as text) as text',
            description: 'Cambia capitalización del texto',
            example: 'Text.Proper("hola mundo") = "Hola Mundo"'
          }
        ]
      },
      {
        title: 'Manejo de Errores',
        items: [
          {
            name: 'try...otherwise',
            syntax: 'try <expresión> otherwise <valor_alternativo>',
            description: 'Captura errores y proporciona alternativa',
            example: 'try Number.FromText("ABC") otherwise 0'
          },
          {
            name: 'error',
            syntax: 'error <mensaje>',
            description: 'Genera un error personalizado',
            example: 'error "Valor no válido encontrado"'
          }
        ]
      }
    ]
  },
  {
    id: 'dax-performance',
    title: 'DAX Performance Tips',
    description: 'Técnicas de optimización para escribir DAX eficiente y reducir tiempos de carga',
    icon: '⚡',
    color: 'amber',
    sections: [
      {
        title: 'Variables (VAR)',
        items: [
          {
            name: 'Uso de VARIABLES',
            syntax: 'VAR nombre = <expresión> RETURN <expresión>',
            description: 'Almacena resultados intermedios para evitar cálculos repetidos',
            example: 'VAR VentasAño = [Total Ventas] VAR VentasLY = [Ventas Año Ant] RETURN DIVIDE(VentasAño - VentasLY, VentasLY)'
          },
          {
            name: 'Evitar Cálculos Duplicados',
            syntax: 'VAR resultado = CALCULATE(...) RETURN resultado',
            description: 'Calcula una vez y reutiliza el resultado',
            example: 'VAR Total = [Ventas] RETURN IF(Total > 0, Total * 0.1, 0)'
          }
        ]
      },
      {
        title: 'Funciones Iteradoras Optimizadas',
        items: [
          {
            name: 'Preferir SUM sobre SUMX',
            syntax: 'SUM(Tabla[Columna]) vs SUMX(Tabla, [Medida])',
            description: 'SUM es más rápido que SUMX cuando no necesitas iteración fila por fila',
            example: 'SUM(Ventas[Importe]) ← mejor que SUMX(Ventas, Ventas[Importe])'
          },
          {
            name: 'MINX/MAXX con Medidas',
            syntax: 'MAXX(VALUES(Tabla[Columna]), [Medida])',
            description: 'Itera sobre valores únicos, no sobre toda la tabla',
            example: 'MAXX(VALUES(Producto[Categoría]), [Total Ventas])'
          },
          {
            name: 'Evitar FILTER Innecesario',
            syntax: 'CALCULATE([Medida], Tabla[Columna] = "Valor")',
            description: 'El contexto de filtro implícito es más rápido que FILTER explícito',
            example: 'CALCULATE([Ventas], Producto[Categoría] = "Electrónica")'
          }
        ]
      },
      {
        title: 'Contexto y Cardinalidad',
        items: [
          {
            name: 'Reducir Cardinalidad',
            syntax: 'Usar columnas de baja cardinalidad en slicers',
            description: 'Las columnas con muchos valores únicos ralentizan los filtros',
            example: 'Agrupar fechas en Mes-Año en lugar de Fecha completa'
          },
          {
            name: 'ALL vs ALLSELECTED',
            syntax: 'ALL(Tabla) quita todos los filtros, ALLSELECTED mantiene externos',
            description: 'ALLSELECTED es más eficiente para % del total',
            example: 'DIVIDE([Ventas], CALCULATE([Ventas], ALLSELECTED(Fecha[Año])))'
          },
          {
            name: 'RELATED vs LOOKUPVALUE',
            syntax: 'RELATED(Tabla[Columna])',
            description: 'RELATED usa relaciones del modelo y es más rápido',
            example: 'RELATED(Clientes[Segmento]) ← mejor que LOOKUPVALUE'
          }
        ]
      },
      {
        title: 'Patrones Eficientes',
        items: [
          {
            name: 'Time Intelligence',
            syntax: 'TOTALYTD / TOTALMTD / SAMEPERIODLASTYEAR',
            description: 'Usar funciones de tiempo nativas en lugar de CALCULATE manual',
            example: 'TOTALYTD([Ventas], Fecha[Fecha])'
          },
          {
            name: 'DIVIDE con alternativa',
            syntax: 'DIVIDE(numerator, denominator, alternativa)',
            description: 'Maneja división por cero automáticamente',
            example: 'DIVIDE([Margen], [Ventas], 0)'
          },
          {
            name: 'IF vs SWITCH',
            syntax: 'SWITCH(TRUE(), cond1, val1, cond2, val2, default)',
            description: 'SWITCH es más legible y a veces más rápido para múltiples condiciones',
            example: 'SWITCH(TRUE(), [Ventas]>1000, "Alto", [Ventas]>500, "Medio", "Bajo")'
          }
        ]
      }
    ]
  },
  {
    id: 'visual-effective',
    title: 'Visualización Efectiva',
    description: 'Principios de diseño, teoría del color y mejores prácticas para dashboards impactantes',
    icon: '🎨',
    color: 'rose',
    sections: [
      {
        title: 'Teoría del Color',
        items: [
          {
            name: 'Contraste 60-30-10',
            syntax: '60% color dominante, 30% secundario, 10% acento',
            description: 'Regla dorada para paletas equilibradas',
            example: 'Fondo blanco 60%, grises 30%, azul corporativo 10%'
          },
          {
            name: 'Color para Datos',
            syntax: 'Azul = positivo, Rojo = negativo/alerta, Gris = neutral',
            description: 'Convenciones semánticas del color',
            example: 'Margen positivo en verde, negativo en rojo'
          },
          {
            name: 'Accesibilidad WCAG',
            syntax: 'Contraste mínimo 4.5:1 para texto',
            description: 'Asegura legibilidad para daltonismo',
            example: 'Evitar rojo/verde juntos; usar azul/naranja'
          }
        ]
      },
      {
        title: 'Selección de Gráficos',
        items: [
          {
            name: 'Comparación → Barras',
            syntax: 'Gráfico de barras para comparar categorías',
            description: 'Las barras horizontales son más legibles',
            example: 'Ventas por región: barras horizontales ordenadas'
          },
          {
            name: 'Tendencias → Líneas',
            syntax: 'Gráfico de líneas para series temporales',
            description: 'Muestra evolución a lo largo del tiempo',
            example: 'Ventas mensuales: línea con puntos de datos'
          },
          {
            name: 'Composición → Dona',
            syntax: 'Gráfico de dona para partes del todo (máx 5-7 segmentos)',
            description: 'Evita tortas 3D; usa dona para espacio central',
            example: 'Market share: dona con porcentajes visibles'
          },
          {
            name: 'Distribución → Histograma',
            syntax: 'Columnas agrupadas o histograma para distribuciones',
            description: 'Visualiza dispersión y concentraciones',
            example: 'Distribución de edades de clientes'
          }
        ]
      },
      {
        title: 'Diseño de Dashboard',
        items: [
          {
            name: 'Z-Pattern',
            syntax: 'Ojo lee en forma de Z: esquina sup-izq → sup-der → inf-izq → inf-der',
            description: 'Coloca KPIs importantes en la esquina superior izquierda',
            example: 'KPI principal arriba-izq, filtros arriba, detalles abajo'
          },
          {
            name: 'White Space',
            syntax: 'Espacio en blanco entre visuales = 15-20% del área',
            description: 'Evita saturación visual; mejora comprensión',
            example: 'Separar tarjetas con padding de 16-24px'
          },
          {
            name: 'Jerarquía Visual',
            syntax: 'Tamaño → Color → Posición',
            description: 'Los elementos más importantes deben ser más grandes',
            example: 'Título grande > KPIs medianos > Gráficos detalle'
          }
        ]
      },
      {
        title: 'Mejores Prácticas',
        items: [
          {
            name: 'Consistencia',
            syntax: 'Mismo color = mismo significado en todo el reporte',
            description: 'Mantén coherencia visual entre páginas',
            example: 'Si azul = Ventas Actuales, usar siempre azul para eso'
          },
          {
            name: 'Labels Claros',
            syntax: 'Títulos descriptivos + subtítulos explicativos',
            description: 'El usuario debe entender sin explicación adicional',
            example: '"Ventas YTD vs Meta" en lugar de solo "Gráfico 1"'
          },
          {
            name: 'Tooltip Strategy',
            syntax: 'Tooltips informativos pero no saturados',
            description: 'Muestra contexto adicional al pasar el mouse',
            example: 'En vez de solo valor, mostrar: valor, % del total, variación YoY'
          }
        ]
      }
    ]
  },
  {
    id: 'dax-security',
    title: 'DAX Security & RLS',
    description: 'Seguridad a nivel de filas (RLS) con DAX. Controla qué datos puede ver cada usuario basado en su rol.',
    icon: '🔒',
    difficulty: 'Avanzado',
    color: 'red',
    sections: [
      {
        title: 'Row Level Security (RLS)',
        items: [
          {
            name: 'USERPRINCIPALNAME()',
            syntax: 'USERPRINCIPALNAME()',
            description: 'Retorna el email del usuario actual (email usado para iniciar sesión)',
            example: '[Email] = USERPRINCIPALNAME()'
          },
          {
            name: 'USERNAME()',
            syntax: 'USERNAME()',
            description: 'Retorna el nombre de usuario del dominio (formato DOMINIO\Usuario)',
            example: 'CONTAINSSTRING(USERPRINCIPALNAME(), USERNAME())'
          },
          {
            name: 'ISMEMBEROF()',
            syntax: "ISMEMBEROF('grupo-de-seguridad')",
            description: 'Verifica si el usuario pertenece a un grupo de seguridad específico',
            example: "IF(ISMEMBEROF('Gerencia'), TRUE(), FALSE())"
          },
          {
            name: 'LOOKUPVALUE con RLS',
            syntax: "LOOKUPVALUE(Table[Column], Table[LookupColumn], USERPRINCIPALNAME())",
            description: 'Busca valores basado en el usuario actual para restricciones dinámicas',
            example: '[Region] = LOOKUPVALUE(Users[Region], Users[Email], USERPRINCIPALNAME())'
          }
        ]
      },
      {
        title: 'Patrones de Seguridad',
        items: [
          {
            name: 'Restricción por Usuario',
            syntax: '[Email] = USERPRINCIPALNAME()',
            description: 'Usuario solo ve registros donde su email coincide',
            example: 'Tabla Ventas: [VendedorEmail] = USERPRINCIPALNAME()'
          },
          {
            name: 'Jerarquía de Acceso',
            syntax: 'OR([Nivel] <= UserLevel, ISMEMBEROF("Admins"))',
            description: 'Usuarios ven datos según su nivel jerárquico o si son admin',
            example: '[Region] = "Norte" || RELATED(Users[Manager]) = USERPRINCIPALNAME()'
          },
          {
            name: 'RLS Dinámico',
            syntax: 'CONTAINS(VALUES(UserAccess[Entity]), UserAccess[Entity], [CurrentEntity])',
            description: 'Múltiples entidades asignadas por usuario con tabla de mapeo',
            example: 'Tabla UserAccess mapea usuarios a entidades permitidas'
          },
          {
            name: 'RLS vs OLS',
            syntax: 'RLS = filas, OLS = columnas',
            description: 'RLS restringe filas visibles, OLS (Object Level Security) oculta columnas completas',
            example: 'OLS solo disponible en Power BI Premium con XMLA endpoints'
          }
        ]
      },
      {
        title: 'Administración de Roles',
        items: [
          {
            name: 'Crear Rol en Desktop',
            syntax: 'Modeling → Manage Roles → Create',
            description: 'Pasos para crear un rol de seguridad en Power BI Desktop',
            example: '1. Crear rol 2. Agregar DAX filter 3. Test con View As'
          },
          {
            name: 'Test RLS (Ver Como)',
            syntax: 'View As → Seleccionar Rol(es)',
            description: 'Simula cómo ven los datos diferentes roles para testing',
            example: 'View As → Check "Other user" → ingresar email específico'
          },
          {
            name: 'Asignar en Service',
            syntax: 'Dataset → Security → Add Member',
            description: 'Asignar usuarios/grupos a roles en Power BI Service',
            example: 'Grupos de seguridad de Azure AD se pueden usar'
          },
          {
            name: 'RLS en Composite Models',
            syntax: 'RLS en DirectQuery + Import',
            description: 'RLS se aplica a todas las fuentes en modelos compuestos',
            example: 'Configurar RLS en cada fuente para DirectQuery'
          }
        ]
      },
      {
        title: 'Buenas Prácticas RLS',
        items: [
          {
            name: 'Performance de RLS',
            syntax: 'Evitar filtros complejos en tablas grandes',
            description: 'RLS puede impactar performance, optimizar con índices en origen',
            example: 'Para DirectQuery, crear índices en columnas de filtro RLS'
          },
          {
            name: 'RLS y CALCULATE',
            syntax: 'CALCULATE ignora RLS por defecto en algunos contextos',
            description: 'Ser cuidadoso con funciones que pueden bypass RLS',
            example: 'ALL() quita todos los filtros incluyendo RLS - usar con cuidado'
          },
          {
            name: 'Auditoría de Acceso',
            syntax: 'Activity Log + RLS',
            description: 'Monitorear qué usuarios acceden qué datos',
            example: 'Power BI Activity Log muestra vistas de reportes'
          },
          {
            name: 'Documentar Roles',
            syntax: 'Catálogo de roles y permisos',
            description: 'Mantener documentación de roles, sus filtros y usuarios asignados',
            example: 'Excel con: Rol | Descripción | Filtro DAX | Miembros'
          }
        ]
      }
    ]
  },
  {
    id: 'pbi-service',
    title: 'Power BI Service & Deployment',
    description: 'Publicación, gateways, refresco automático y administración en Power BI Service. Despliegue profesional de soluciones.',
    icon: '🌐',
    difficulty: 'Intermedio',
    color: 'yellow',
    sections: [
      {
        title: 'Publicación y Workspaces',
        items: [
          {
            name: 'Publish to Service',
            syntax: 'Home → Publish → Seleccionar Workspace',
            description: 'Subir reporte .pbix desde Desktop al servicio cloud',
            example: 'Crear workspaces dedicados por proyecto o departamento'
          },
          {
            name: 'Workspace Types',
            syntax: 'Personal vs Classic vs Premium',
            description: 'My Workspace (personal), Classic (colaborativo), Premium (capacidad dedicada)',
            example: 'Premium workspaces: Pro features + paginated reports + AI'
          },
          {
            name: 'Deployment Pipelines',
            syntax: 'Dev → Test → Prod',
            description: 'Pipeline de 3 etapas para promover contenido entre ambientes',
            example: 'Crear pipeline, asignar workspaces a cada etapa, comparar cambios'
          },
          {
            name: 'Git Integration',
            syntax: 'Workspace → Settings → Git connection',
            description: 'Integración con Azure DevOps Git para versionado del dataset',
            example: 'Sincroniza dataset con repo, permite CI/CD de Power BI'
          }
        ]
      },
      {
        title: 'Data Gateways',
        items: [
          {
            name: 'On-Premises Gateway',
            syntax: 'Descargar e instalar gateway personal o modo empresa',
            description: 'Puente entre datos locales y Power BI Service cloud',
            example: 'Personal Mode: 1 usuario | Standard Mode: múltiples usuarios'
          },
          {
            name: 'Configurar Gateway',
            syntax: 'Gateway → Add data source → Configurar credenciales',
            description: 'Mapear orígenes de datos del reporte a conexiones del gateway',
            example: 'SQL Server: nombre servidor, base de datos, credenciales Windows/SQL'
          },
          {
            name: 'Gateway Cluster',
            syntax: 'Admin Portal → Gateway clusters → Add gateway',
            description: 'Múltiples gateways en cluster para alta disponibilidad',
            example: 'Gateway primario + secundarios con failover automático'
          },
          {
            name: 'Virtual Network Gateway',
            syntax: 'VNet Gateway (Premium)',
            description: 'Conexión directa a través de Azure Virtual Network sin gateway local',
            example: 'Para orígenes de datos en Azure VNet, sin instalar gateway local'
          }
        ]
      },
      {
        title: 'Refresco y Programación',
        items: [
          {
            name: 'Scheduled Refresh',
            syntax: 'Dataset → Settings → Scheduled refresh',
            description: 'Programar refresco automático hasta 8 veces al día (Pro) o 48 (Premium)',
            example: 'Configurar: 6am, 12pm, 6pm para datos actualizados durante el día'
          },
          {
            name: 'Refresh Types',
            syntax: 'Full vs Incremental',
            description: 'Full: recarga todo | Incremental: solo datos nuevos/cambiados',
            example: 'Incremental setup: tabla fecha inicio, detectar cambios'
          },
          {
            name: 'Refresh History',
            syntax: 'Dataset → Refresh history',
            description: 'Log de todos los refrescos con status, duración y errores',
            example: 'Monitorear duración para detectar degradación de performance'
          },
          {
            name: 'Refresh Failures',
            syntax: 'Check Data Source + Gateway status',
            description: 'Troubleshooting: credenciales expiradas, gateway offline, errores de origen',
            example: 'Setup email alerts para fallos de refresco en Premium'
          }
        ]
      },
      {
        title: 'Seguridad y Compartir',
        items: [
          {
            name: 'Share Report',
            syntax: 'Share → Enter emails → Add message',
            description: 'Compartir reporte individual con usuarios (requieren Pro license)',
            example: 'Share vs Workspace access: Share = solo ver ese reporte'
          },
          {
            name: 'App Workspace',
            syntax: 'Workspace → Create App',
            description: 'Empaquetar reportes y dashboards para distribución masiva',
            example: 'Sales App: contiene reportes de ventas, dashboard, descripción'
          },
          {
            name: 'Embed Options',
            syntax: 'File → Embed → SharePoint / Teams / Web',
            description: 'Integrar reportes en SharePoint Online, Teams o sitios web',
            example: 'Embed in SharePoint: usar web part de Power BI'
          },
          {
            name: 'Sensitivity Labels',
            syntax: 'Info → Sensitivity → Seleccionar label',
            description: 'Clasificar contenido según confidencialidad (requiere Microsoft 365 E5)',
            example: 'Confidential, Internal, Public - con protección automática'
          }
        ]
      },
      {
        title: 'Monitoreo y Admin',
        items: [
          {
            name: 'Usage Metrics',
            syntax: 'Report → Usage metrics report',
            description: 'Reporte automático de vistas, usuarios únicos, queries por día',
            example: 'Analizar qué páginas son más vistas, qué filtros se usan'
          },
          {
            name: 'Audit Logs',
            syntax: 'Office 365 Admin Center → Audit log',
            description: 'Log detallado de todas las actividades en Power BI tenant',
            example: 'ViewReport, CreateDashboard, ShareReport, etc.'
          },
          {
            name: 'Performance Analyzer',
            syntax: 'View → Performance analyzer',
            description: 'Medir tiempo de carga de cada visual en el reporte',
            example: 'Identificar visuales lentas, optimizar DAX o pre-aggregar datos'
          },
          {
            name: 'Premium Capacity',
            syntax: 'Admin Portal → Capacity settings',
            description: 'Monitorear uso de recursos Premium (CPU, memoria, refrescos)',
            example: 'Paginated reports, AI features, larger datasets (up to 100GB)'
          }
        ]
      }
    ]
  }
]
export const exportCheatSheetToText = (cheatSheet: CheatSheet): string => {
  let text = `${cheatSheet.icon} ${cheatSheet.title.toUpperCase()}\n`
  text += `${'='.repeat(50)}\n\n`
  text += `${cheatSheet.description}\n\n`
  
  cheatSheet.sections.forEach(section => {
    text += `\n${section.title.toUpperCase()}\n`
    text += `${'-'.repeat(40)}\n\n`
    
    section.items.forEach(item => {
      text += `• ${item.name}\n`
      text += `  Sintaxis: ${item.syntax}\n`
      text += `  ${item.description}\n`
      if (item.example) {
        text += `  Ej: ${item.example}\n`
      }
      text += `\n`
    })
  })
  
  text += `\nGenerado por NovaTech Power BI Learning Platform`
  return text
}

export default cheatSheets
