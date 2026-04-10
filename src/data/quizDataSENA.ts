export interface SENAQuestion {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
  category: 'DAX' | 'PowerQuery' | 'Visualizacion' | 'Modelado' | 'General'
  difficulty: 'Basico' | 'Intermedio' | 'Avanzado'
}

export const senaQuizData: SENAQuestion[] = [
  // DAX - Nivel Básico (8 preguntas)
  {
    id: 1,
    question: '¿Cuál es la diferencia principal entre SUM y SUMX en DAX?',
    options: [
      'SUM es más rápido que SUMX',
      'SUMX permite cálculos fila por fila antes de agregar, SUM solo suma una columna',
      'SUM solo funciona con números enteros',
      'No hay diferencia, son alias de la misma función'
    ],
    correctAnswer: 1,
    explanation: 'SUM es una función de agregación directa de una columna. SUMX es una función de iteración que evalúa una expresión en cada fila y luego suma los resultados.',
    category: 'DAX',
    difficulty: 'Basico'
  },
  {
    id: 2,
    question: '¿Para qué sirve principalmente la función CALCULATE?',
    options: [
      'Para calcular rápidamente sin fórmulas complejas',
      'Para modificar el contexto de filtro y evaluar expresiones en contextos diferentes',
      'Para crear gráficos automáticos',
      'Para importar datos de Excel'
    ],
    correctAnswer: 1,
    explanation: 'CALCULATE evalúa una expresión en un contexto de filtro modificado, permitiendo anular filtros existentes o agregar nuevos.',
    category: 'DAX',
    difficulty: 'Basico'
  },
  {
    id: 3,
    question: 'En DAX, ¿cuál es la sintaxis correcta de la función IF?',
    options: [
      'IF(condición, valor_si_verdadero, valor_si_falso)',
      'IF(condición) THEN valor_si_verdadero ELSE valor_si_falso',
      'IF condición THEN valor_si_verdadero',
      'IF(condición; valor_si_verdadero; valor_si_falso)'
    ],
    correctAnswer: 0,
    explanation: 'La sintaxis correcta es IF(<condición>, <valor_si_verdadero>, [valor_si_falso]). Usa comas como separadores.',
    category: 'DAX',
    difficulty: 'Basico'
  },
  {
    id: 4,
    question: '¿Qué función usarías para contar el número de filas en una tabla filtrada?',
    options: [
      'COUNT',
      'COUNTA',
      'COUNTROWS',
      'COUNTBLANK'
    ],
    correctAnswer: 2,
    explanation: 'COUNTROWS cuenta todas las filas de una tabla. Se usa frecuentemente con CALCULATE para contar filas que cumplen condiciones específicas.',
    category: 'DAX',
    difficulty: 'Basico'
  },
  {
    id: 5,
    question: '¿Cuál es la ventaja de SWITCH sobre IF anidado para múltiples condiciones?',
    options: [
      'SWITCH siempre es más rápido',
      'SWITCH tiene mejor rendimiento y es más legible',
      'IF anidado no existe en DAX',
      'SWITCH solo funciona con números'
    ],
    correctAnswer: 1,
    explanation: 'SWITCH es más legible y tiene mejor rendimiento que IF anidado cuando se evalúan múltiples condiciones.',
    category: 'DAX',
    difficulty: 'Basico'
  },
  {
    id: 6,
    question: '¿Qué función DAX devuelve el valor máximo de una expresión evaluada fila por fila?',
    options: [
      'MAX',
      'MAXX',
      'MAXIMUM',
      'TOPN'
    ],
    correctAnswer: 1,
    explanation: 'MAXX es la función de iteración que evalúa una expresión en cada fila y devuelve el valor máximo. MAX solo trabaja con columnas.',
    category: 'DAX',
    difficulty: 'Basico'
  },
  {
    id: 7,
    question: '¿Cuál es la diferencia entre una medida y una columna calculada?',
    options: [
      'Las medidas son temporales, las columnas son permanentes',
      'Las medidas se evalúan en el contexto de visualización; las columnas se calculan fila por fila al cargar datos',
      'No hay diferencia funcional',
      'Las columnas no pueden usar funciones de agregación'
    ],
    correctAnswer: 1,
    explanation: 'Las medidas se calculan dinámicamente según el contexto de la visualización. Las columnas calculadas se evalúan una vez por cada fila al procesar los datos.',
    category: 'DAX',
    difficulty: 'Basico'
  },
  {
    id: 8,
    question: '¿Qué hace la función AVERAGEX?',
    options: [
      'Promedia dos columnas',
      'Evalúa una expresión por cada fila y luego calcula el promedio',
      'Calcula el promedio solo de valores únicos',
      'Calcula el promedio móvil'
    ],
    correctAnswer: 1,
    explanation: 'AVERAGEX es una función de iteración que evalúa una expresión en cada fila de una tabla y devuelve el promedio de esos valores.',
    category: 'DAX',
    difficulty: 'Basico'
  },

  // DAX - Nivel Intermedio (6 preguntas)
  {
    id: 9,
    question: '¿Cuál es el resultado de CALCULATE([Total Ventas], Ventas[Territorio] = "Norte")?',
    options: [
      'Filtra las ventas solo del territorio Norte y calcula el total',
      'Elimina todas las ventas del territorio Norte',
      'Crea una nueva tabla con solo el territorio Norte',
      'Muestra un error de sintaxis'
    ],
    correctAnswer: 0,
    explanation: 'CALCULATE modifica el contexto de filtro para evaluar [Total Ventas] solo en el territorio Norte, anulando otros filtros de territorio.',
    category: 'DAX',
    difficulty: 'Intermedio'
  },
  {
    id: 10,
    question: 'En SWITCH(TRUE(), ...), ¿qué significa TRUE()?',
    options: [
      'Siempre devuelve verdadero para todas las condiciones',
      'Permite evaluar condiciones booleanas arbitrarias en orden',
      'Es un error de sintaxis que Power BI corrige automáticamente',
      'Convierte el resultado a tipo booleano'
    ],
    correctAnswer: 1,
    explanation: 'SWITCH(TRUE(), ...) evalúa cada condición en orden y devuelve el resultado de la primera condición verdadera. Es útil para rangos.',
    category: 'DAX',
    difficulty: 'Intermedio'
  },
  {
    id: 11,
    question: '¿Qué sucede si usas SUM en lugar de SUMX para calcular Cantidad × Precio?',
    options: [
      'Funciona igual pero más lento',
      'Da error porque SUM no acepta expresiones multiplicadas',
      'Suma cada columna por separado y multiplica los totales (resultado incorrecto)',
      'No hay diferencia en el resultado'
    ],
    correctAnswer: 2,
    explanation: 'SUM solo agrega columnas. Para Cantidad × Precio se necesita SUMX que itera fila por fila multiplicando antes de sumar.',
    category: 'DAX',
    difficulty: 'Intermedio'
  },
  {
    id: 12,
    question: '¿Cuál es el propósito de DIVIDE en DAX?',
    options: [
      'Dividir más rápido que el operador /',
      'Evitar errores de división por cero con un valor alternativo',
      'Dividir solo números enteros',
      'Realizar división de matrices'
    ],
    correctAnswer: 1,
    explanation: 'DIVIDE(numerador, denominador, [alternativo]) evita errores #INF devolviendo un valor alternativo cuando el denominador es cero.',
    category: 'DAX',
    difficulty: 'Intermedio'
  },
  {
    id: 13,
    question: '¿Cuál es la diferencia entre COUNT y COUNTROWS?',
    options: [
      'COUNT cuenta columnas, COUNTROWS cuenta tablas',
      'COUNT cuenta valores no vacíos en una columna; COUNTROWS cuenta todas las filas de una tabla',
      'COUNT es más rápido',
      'COUNTROWS no existe en DAX'
    ],
    correctAnswer: 1,
    explanation: 'COUNT cuenta valores no vacíos en una columna. COUNTROWS cuenta el número total de filas en una tabla.',
    category: 'DAX',
    difficulty: 'Intermedio'
  },
  {
    id: 14,
    question: '¿Qué es el "contexto de evaluación" en DAX?',
    options: [
      'El entorno de desarrollo de Power BI',
      'El conjunto de filtros aplicados que determina qué filas se incluyen en un cálculo',
      'La velocidad del procesador',
      'El idioma de la interfaz'
    ],
    correctAnswer: 1,
    explanation: 'El contexto de evaluación determina qué filas están visibles para una fórmula. Puede ser modificado por CALCULATE, filtros y relaciones.',
    category: 'DAX',
    difficulty: 'Intermedio'
  },

  // Power Query (6 preguntas)
  {
    id: 15,
    question: '¿Cuál es el propósito principal de Power Query?',
    options: [
      'Crear visualizaciones avanzadas',
      'Extraer, transformar y cargar datos (ETL)',
      'Escribir código DAX',
      'Publicar dashboards en la web'
    ],
    correctAnswer: 1,
    explanation: 'Power Query es la herramienta ETL de Power BI para conectar a fuentes de datos, limpiar, transformar y preparar datos para el modelado.',
    category: 'PowerQuery',
    difficulty: 'Basico'
  },
  {
    id: 16,
    question: '¿Qué transformación usarías para dividir una columna "Nombre Completo" en "Nombre" y "Apellido"?',
    options: [
      'Combinar columnas',
      'Dividir columna por delimitador',
      'Cambiar tipo de dato',
      'Reemplazar valores'
    ],
    correctAnswer: 1,
    explanation: 'La transformación "Dividir columna por delimitador" separa texto usando espacios, comas u otros separadores en múltiples columnas.',
    category: 'PowerQuery',
    difficulty: 'Basico'
  },
  {
    id: 17,
    question: '¿Qué significa ETL en el contexto de Power Query?',
    options: [
      'Evaluar, Transformar, Listar',
      'Extraer, Transformar, Cargar',
      'Editar, Tabular, Limpiar',
      'Exportar, Transformar, Localizar'
    ],
    correctAnswer: 1,
    explanation: 'ETL significa Extract (Extraer), Transform (Transformar), Load (Cargar). Es el proceso principal de preparación de datos en Power Query.',
    category: 'PowerQuery',
    difficulty: 'Basico'
  },
  {
    id: 18,
    question: '¿Cuál transformación usarías para cambiar "M" y "F" a "Masculino" y "Femenino"?',
    options: [
      'Dividir columna',
      'Reemplazar valores',
      'Agregar columna personalizada',
      'Ambas B y C son válidas'
    ],
    correctAnswer: 3,
    explanation: 'Tanto "Reemplazar valores" (para reemplazo simple) como "Agregar columna personalizada" con IF (para lógica condicional) son válidas.',
    category: 'PowerQuery',
    difficulty: 'Intermedio'
  },
  {
    id: 19,
    question: '¿Qué hace la transformación "Cambiar tipo"?',
    options: [
      'Cambia el color de la fuente',
      'Convierte los valores a un tipo de dato diferente (texto, número, fecha)',
      'Cambia el nombre de la columna',
      'Copia los datos a otra tabla'
    ],
    correctAnswer: 1,
    explanation: '"Cambiar tipo" convierte los valores de una columna a otro tipo de dato (Texto, Número entero, Decimal, Fecha, etc.).',
    category: 'PowerQuery',
    difficulty: 'Basico'
  },
  {
    id: 20,
    question: '¿Cuál es la ventaja de usar Power Query para transformaciones versus DAX?',
    options: [
      'Power Query es más rápido de escribir',
      'Las transformaciones en Power Query se aplican una sola vez al cargar datos, mejorando el rendimiento del reporte',
      'DAX no puede transformar datos',
      'Power Query tiene más funciones'
    ],
    correctAnswer: 1,
    explanation: 'Las transformaciones en Power Query ocurren durante la carga (una vez), mientras que las medidas DAX se calculan en tiempo real durante la visualización.',
    category: 'PowerQuery',
    difficulty: 'Intermedio'
  },

  // Modelado de Datos (5 preguntas)
  {
    id: 21,
    question: '¿Qué es el Esquema Estrella en modelado de datos?',
    options: [
      'Un gráfico con forma de estrella',
      'Un diseño con tabla de hechos central y tablas de dimensiones alrededor',
      'Un tipo de visualización especial',
      'Un método de carga de datos rápido'
    ],
    correctAnswer: 1,
    explanation: 'El Esquema Estrella tiene una tabla de hechos central (con métricas numéricas) conectada a tablas de dimensiones (categorías descriptivas) que la rodean.',
    category: 'Modelado',
    difficulty: 'Basico'
  },
  {
    id: 22,
    question: '¿Cuál es el tipo de relación más común entre una tabla de hechos y una dimensión?',
    options: [
      'Muchos a Muchos',
      'Uno a Uno',
      'Uno a Muchos (desde dimensión hacia hechos)',
      'No debe haber relación'
    ],
    correctAnswer: 2,
    explanation: 'La relación estándar es Uno a Muchos desde la tabla de dimensión (lado "uno") hacia la tabla de hechos (lado "muchos").',
    category: 'Modelado',
    difficulty: 'Basico'
  },
  {
    id: 23,
    question: '¿Qué tipo de datos almacena típicamente una tabla de hechos?',
    options: [
      'Solo descripciones textuales',
      'Claves y métricas numéricas medibles (ventas, cantidades, costos)',
      'Solo configuraciones del sistema',
      'Imágenes y documentos'
    ],
    correctAnswer: 1,
    explanation: 'La tabla de hechos contiene claves que conectan con dimensiones y columnas numéricas que se pueden agregar (ventas, cantidades, etc.).',
    category: 'Modelado',
    difficulty: 'Basico'
  },
  {
    id: 24,
    question: '¿Qué son las tablas de dimensiones?',
    options: [
      'Tablas que solo existen en 2D',
      'Tablas descriptivas que proporcionan contexto a los hechos (productos, clientes, fechas)',
      'Tablas de configuración del sistema',
      'Tablas con datos geográficos'
    ],
    correctAnswer: 1,
    explanation: 'Las tablas de dimensiones contienen atributos descriptivos que dan contexto a los hechos: Productos, Clientes, Regiones, Fechas, etc.',
    category: 'Modelado',
    difficulty: 'Basico'
  },
  {
    id: 25,
    question: '¿Cuál es una ventaja del Esquema Estrella sobre un modelo plano?',
    options: [
      'Ocupa menos espacio en disco',
      'Mejor rendimiento, fácil navegación, y comprensión intuitiva del negocio',
      'No requiere relaciones entre tablas',
      'Solo permite un tipo de gráfico'
    ],
    correctAnswer: 1,
    explanation: 'El Esquema Estrella mejora el rendimiento de consultas, facilita la navegación de usuarios y organiza los datos de forma intuitiva según los procesos de negocio.',
    category: 'Modelado',
    difficulty: 'Intermedio'
  },

  // Visualización (5 preguntas)
  {
    id: 26,
    question: '¿Cuál es el propósito de un segmentador de datos (slicer)?',
    options: [
      'Cortar la tabla físicamente',
      'Filtrar visualmente los datos mostrados en otras visualizaciones',
      'Eliminar datos permanentemente',
      'Dividir el dashboard en secciones'
    ],
    correctAnswer: 1,
    explanation: 'Los segmentadores (slicers) son filtros visuales interactivos que permiten a los usuarios filtrar los datos mostrados en las visualizaciones del reporte.',
    category: 'Visualizacion',
    difficulty: 'Basico'
  },
  {
    id: 27,
    question: 'Según la guía SENA, ¿qué es la "Regla de los 5 Segundos" en dashboards?',
    options: [
      'El dashboard debe cargar en 5 segundos',
      'Un usuario debe entender el mensaje principal en 5 segundos de ver el dashboard',
      'Cada visualización debe tener máximo 5 elementos',
      'El dashboard debe actualizarse cada 5 segundos'
    ],
    correctAnswer: 1,
    explanation: 'La Regla de los 5 Segundos establece que el mensaje principal del dashboard debe ser comprensible en 5 segundos, garantizando claridad y simplicidad.',
    category: 'Visualizacion',
    difficulty: 'Basico'
  },
  {
    id: 28,
    question: '¿Qué visualización es mejor para mostrar tendencias temporales?',
    options: [
      'Gráfico de barras',
      'Gráfico de líneas',
      'Gráfico circular (pie)',
      'Treemap'
    ],
    correctAnswer: 1,
    explanation: 'El gráfico de líneas es ideal para tendencias temporales porque muestra la continuidad y dirección del cambio a lo largo del tiempo.',
    category: 'Visualizacion',
    difficulty: 'Basico'
  },
  {
    id: 29,
    question: '¿Para qué sirve un tooltip en Power BI?',
    options: [
      'Para guardar el archivo',
      'Para mostrar información adicional al pasar el cursor sobre un elemento',
      'Para filtrar datos automáticamente',
      'Para exportar datos a Excel'
    ],
    correctAnswer: 1,
    explanation: 'Los tooltips son ventanas emergentes que aparecen al pasar el cursor sobre elementos de una visualización, mostrando información adicional contextual.',
    category: 'Visualizacion',
    difficulty: 'Basico'
  },
  {
    id: 30,
    question: '¿Qué es un KPI (Key Performance Indicator) en Power BI?',
    options: [
      'Un tipo de archivo',
      'Una visualización que compara un valor actual contra un objetivo',
      'Una función de DAX',
      'Un tipo de conector de datos'
    ],
    correctAnswer: 1,
    explanation: 'Un KPI visualiza el rendimiento contra un objetivo, mostrando el valor actual, el objetivo y un indicador visual (color/icono) del cumplimiento.',
    category: 'Visualizacion',
    difficulty: 'Basico'
  },

  // Conceptos Generales (5 preguntas)
  {
    id: 31,
    question: '¿Qué componentes principales tiene Power BI?',
    options: [
      'Solo Power BI Desktop',
      'Power BI Desktop, Power BI Service, y Power BI Mobile',
      'Solo Excel con complementos',
      'Power BI Desktop y SQL Server'
    ],
    correctAnswer: 1,
    explanation: 'Power BI tiene tres componentes principales: Desktop (creación), Service (publicación y colaboración en la nube), y Mobile (visualización móvil).',
    category: 'General',
    difficulty: 'Basico'
  },
  {
    id: 32,
    question: '¿Qué es Business Intelligence (BI)?',
    options: [
      'Un software específico de Microsoft',
      'El conjunto de estrategias y tecnologías para transformar datos en información útil para decisiones',
      'Solo bases de datos relacionales',
      'Un tipo de inteligencia artificial'
    ],
    correctAnswer: 1,
    explanation: 'Business Intelligence son las estrategias y tecnologías que las empresas usan para analizar datos y apoyar la toma de decisiones basada en información.',
    category: 'General',
    difficulty: 'Basico'
  },
  {
    id: 33,
    question: '¿Cuál es la diferencia entre datos estructurados y no estructurados?',
    options: [
      'Los estructurados son más grandes',
      'Los estructurados tienen formato predefinido (tablas), los no estructurados no (textos, imágenes, videos)',
      'Los no estructurados son más importantes',
      'No hay diferencia para Power BI'
    ],
    correctAnswer: 1,
    explanation: 'Datos estructurados tienen organización predefinida (filas/columnas). Datos no estructurados no tienen formato definido: correos, redes sociales, imágenes.',
    category: 'General',
    difficulty: 'Intermedio'
  },
  {
    id: 34,
    question: '¿Qué es el storytelling con datos?',
    options: [
      'Contar cuentos de ficción',
      'Presentar datos de forma narrativa para comunicar insights de manera persuasiva',
      'Crear libros de Power BI',
      'Un tipo de gráfico de barras'
    ],
    correctAnswer: 1,
    explanation: 'El storytelling con datos es presentar análisis de forma narrativa, guiando al público a través de insights clave para influir en decisiones.',
    category: 'General',
    difficulty: 'Intermedio'
  },
  {
    id: 35,
    question: '¿Qué es un dashboard interactivo?',
    options: [
      'Un dashboard con colores brillantes',
      'Un dashboard que permite a los usuarios explorar datos mediante filtros y selecciones',
      'Un dashboard que se actualiza automáticamente',
      'Un dashboard con muchas páginas'
    ],
    correctAnswer: 1,
    explanation: 'Un dashboard interactivo permite a los usuarios explorar datos mediante segmentadores, filtros, drill-down y otras interacciones que personalizan la vista.',
    category: 'General',
    difficulty: 'Basico'
  },

  // Avanzado (5 preguntas)
  {
    id: 36,
    question: '¿Qué hace la función RELATED en DAX?',
    options: [
      'Crea una nueva relación entre tablas',
      'Trae un valor de una tabla relacionada siguiendo las relaciones del modelo',
      'Encuentra datos similares',
      'Elimina relaciones existentes'
    ],
    correctAnswer: 1,
    explanation: 'RELATED sigue las relaciones del modelo desde la tabla de hechos hacia las dimensiones para traer valores descriptivos relacionados.',
    category: 'DAX',
    difficulty: 'Avanzado'
  },
  {
    id: 37,
    question: '¿Cuál es el propósito de la función ALL en DAX?',
    options: [
      'Seleccionar todas las columnas',
      'Ignorar los filtros aplicados y devolver todos los valores de una columna o tabla',
      'Eliminar todas las medidas',
      'Exportar todos los datos'
    ],
    correctAnswer: 1,
    explanation: 'ALL ignora cualquier filtro aplicado y devuelve todos los valores, útil para calcular porcentajes del total o comparar contra totales globales.',
    category: 'DAX',
    difficulty: 'Avanzado'
  },
  {
    id: 38,
    question: '¿Qué es el drill-through en Power BI?',
    options: [
      'Un tipo de gráfico',
      'Navegar de un resumen a datos detallados haciendo clic en un elemento',
      'Eliminar datos innecesarios',
      'Un efecto de animación'
    ],
    correctAnswer: 1,
    explanation: 'Drill-through permite navegar desde un nivel de resumen a detalles específicos haciendo clic derecho en un punto de datos y seleccionando la página destino.',
    category: 'Visualizacion',
    difficulty: 'Avanzado'
  },
  {
    id: 39,
    question: '¿Qué es la cardinalidad en relaciones de Power BI?',
    options: [
      'La cantidad de datos en una tabla',
      'El tipo de relación entre tablas (uno a muchos, muchos a uno, uno a uno)',
      'La velocidad de carga',
      'El tamaño del archivo'
    ],
    correctAnswer: 1,
    explanation: 'La cardinalidad define cuántos valores de una tabla se relacionan con otra: Uno a Muchos (1:*), Muchos a Uno (*:1), o Uno a Uno (1:1).',
    category: 'Modelado',
    difficulty: 'Avanzado'
  },
  {
    id: 40,
    question: 'Según la guía SENA, ¿qué elementos debe tener un dashboard efectivo?',
    options: [
      'Múltiples colores y animaciones',
      'Métricas KPI claras, diseño limpio, interacción intuitiva y alineación con objetivos de negocio',
      'Solo tablas de datos',
      'La mayor cantidad de gráficos posible'
    ],
    correctAnswer: 1,
    explanation: 'Un dashboard efectivo según SENA debe tener métricas claras (KPIs), diseño limpio con jerarquía visual, interacción intuitiva y alineación con objetivos de negocio.',
    category: 'Visualizacion',
    difficulty: 'Intermedio'
  }
]

// Funciones auxiliares para el quiz
export const getQuestionsByCategory = (category: string): SENAQuestion[] => {
  return senaQuizData.filter(q => q.category === category)
}

export const getQuestionsByDifficulty = (difficulty: string): SENAQuestion[] => {
  return senaQuizData.filter(q => q.difficulty === difficulty)
}

export const getRandomQuestions = (count: number): SENAQuestion[] => {
  const shuffled = [...senaQuizData].sort(() => 0.5 - Math.random())
  return shuffled.slice(0, count)
}

export const getMixedQuiz = (count: number = 20): SENAQuestion[] => {
  // Obtener distribución equilibrada por categoría
  const categories = ['DAX', 'PowerQuery', 'Visualizacion', 'Modelado', 'General']
  const perCategory = Math.floor(count / categories.length)
  let selected: SENAQuestion[] = []
  
  categories.forEach(cat => {
    const catQuestions = senaQuizData.filter(q => q.category === cat)
    const shuffled = catQuestions.sort(() => 0.5 - Math.random())
    selected = selected.concat(shuffled.slice(0, perCategory))
  })
  
  // Si faltan preguntas, completar aleatoriamente
  while (selected.length < count) {
    const remaining = senaQuizData.filter(q => !selected.includes(q))
    if (remaining.length === 0) break
    selected.push(remaining[Math.floor(Math.random() * remaining.length)])
  }
  
  return selected.sort(() => 0.5 - Math.random())
}

export default senaQuizData
