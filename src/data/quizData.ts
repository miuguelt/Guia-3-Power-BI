export interface QuizQuestion {
  id: string
  question: string
  type: 'multiple' | 'boolean' | 'code'
  options?: string[]
  correct: number | string
  explanation: string
}

export const quizData: Record<number, QuizQuestion[]> = {
  0: [ // M0 - Preparación
    {
      id: 'M0Q1',
      question: '¿Cuál es el primer paso para comenzar con Power BI Desktop?',
      type: 'multiple',
      options: [
        'Descargar e instalar Power BI Desktop',
        'Crear una cuenta de correo',
        'Aprender DAX',
        'Cargar datos'
      ],
      correct: 0,
      explanation: 'Primero necesitas descargar e instalar Power BI Desktop desde Microsoft para poder trabajar con él.'
    },
    {
      id: 'M0Q2',
      question: '¿En cuántas vistas principales podemos trabajar en Power BI Desktop?',
      type: 'multiple',
      options: ['2 vistas', '3 vistas', '5 vistas', '10 vistas'],
      correct: 1,
      explanation: 'Power BI Desktop tiene 3 vistas principales: Vista de Informe, Vista de Datos y Vista de Modelo.'
    },
    {
      id: 'M0Q3',
      question: '¿Cuál es la extensión de archivo para guardar un proyecto de Power BI?',
      type: 'multiple',
      options: ['.xlsx', '.pbix', '.csv', '.json'],
      correct: 1,
      explanation: 'Los archivos de Power BI Desktop se guardan con la extensión .pbix.'
    },
    {
      id: 'M0Q4',
      question: '¿Verdadero o Falso: Power BI Desktop es completamente gratuito?',
      type: 'boolean',
      correct: 1,
      explanation: 'Verdadero. Power BI Desktop tiene una versión completamente gratuita disponible en Microsoft.'
    },
    {
      id: 'M0Q5',
      question: '¿Cuál de estos NO es un componente visual en Power BI?',
      type: 'multiple',
      options: [
        'Gráfico de barras',
        'Tabla matricial',
        'Formulario Excel',
        'Segmentador'
      ],
      correct: 2,
      explanation: 'Los formularios Excel no son componentes de Power BI. Los componentes principales incluyen gráficos, tablas, segmentadores y tarjetas.'
    },
    {
      id: 'M0Q6',
      question: '¿Dónde se configura el idioma en Power BI Desktop?',
      type: 'multiple',
      options: [
        'En Archivo > Opciones',
        'En el navegador',
        'No se puede cambiar',
        'En la instalación'
      ],
      correct: 0,
      explanation: 'El idioma se configura en Archivo > Opciones > Configuración regional.'
    },
    {
      id: 'M0Q7',
      question: '¿Cuál es la función principal del panel "Campos"?',
      type: 'multiple',
      options: [
        'Visualizar el código DAX',
        'Mostrar los campos disponibles para crear visuales',
        'Guardar el archivo',
        'Conectarse a internet'
      ],
      correct: 1,
      explanation: 'El panel Campos muestra todas las columnas de tus datos para que puedas arrastrarlas a visuales.'
    },
    {
      id: 'M0Q8',
      question: '¿Verdadero o Falso: Puedes cargar datos directamente desde Excel en Power BI?',
      type: 'boolean',
      correct: 1,
      explanation: 'Verdadero. Power BI permite cargar datos desde archivos Excel, CSV, bases de datos y muchas otras fuentes.'
    },
    {
      id: 'M0Q9',
      question: '¿Qué es Power Query en Power BI?',
      type: 'multiple',
      options: [
        'Un lenguaje de programación',
        'Una herramienta para transformar y limpiar datos',
        'Un tipo de gráfico',
        'Un servicio en la nube'
      ],
      correct: 1,
      explanation: 'Power Query es la herramienta para importar, limpiar y transformar datos antes de crear visuales.'
    },
    {
      id: 'M0Q10',
      question: '¿Cuál es el panel que usas para crear fórmulas DAX?',
      type: 'multiple',
      options: [
        'Panel de Filtros',
        'Barra de fórmulas',
        'Panel de Campos',
        'Vista de Datos'
      ],
      correct: 1,
      explanation: 'La barra de fórmulas está en la parte superior y es donde escribes las fórmulas DAX.'
    }
  ],
  1: [ // M1 - Fundamentos
    {
      id: 'M1Q1',
      question: '¿Qué es Business Intelligence?',
      type: 'multiple',
      options: [
        'Un tipo de software de contabilidad',
        'El proceso de convertir datos en insights accionables',
        'Un lenguaje de programación',
        'Una red social'
      ],
      correct: 1,
      explanation: 'BI es el proceso de transformar datos crudos en información útil para tomar decisiones de negocio.'
    },
    {
      id: 'M1Q2',
      question: '¿Cuál es el flujo correcto de BI?',
      type: 'multiple',
      options: [
        'Datos crudos → Visualización → Transformación → Modelo → Decisión',
        'Datos crudos → Transformación → Modelo → Visualización → Decisión',
        'Transformación → Datos crudos → Modelo → Decisión',
        'Visualización → Datos crudos → Transformación'
      ],
      correct: 1,
      explanation: 'El flujo correcto es: Datos crudos → Transformación → Modelo → Visualización → Decisión.'
    },
    {
      id: 'M1Q3',
      question: '¿Qué es una tabla de hechos en un modelo de datos?',
      type: 'multiple',
      options: [
        'Una tabla que contiene solo texto',
        'Una tabla que contiene métricas y medidas de negocio',
        'Una tabla que no se puede modificar',
        'Una tabla de configuración'
      ],
      correct: 1,
      explanation: 'Una tabla de hechos contiene los datos transaccionales y medidas (ventas, cantidades, etc.).'
    },
    {
      id: 'M1Q4',
      question: '¿Qué es una tabla de dimensiones?',
      type: 'multiple',
      options: [
        'Una tabla que contiene números',
        'Una tabla de contexto que describe los atributos',
        'Una tabla temporal',
        'No existe en Power BI'
      ],
      correct: 1,
      explanation: 'Una dimensión contiene atributos descriptivos (productos, clientes, fechas, regiones) que contextualizan las medidas.'
    },
    {
      id: 'M1Q5',
      question: '¿Cuál es la relación correcta entre tabla de hechos y dimensión?',
      type: 'multiple',
      options: [
        'Uno a uno',
        'Muchos a muchos',
        'Una a muchos (*)',
        'No tiene relación'
      ],
      correct: 2,
      explanation: 'La relación es de "uno a muchos": cada registro de la dimensión puede relacionarse con muchos registros de hechos.'
    },
    {
      id: 'M1Q6',
      question: '¿Qué es un esquema estrella?',
      type: 'multiple',
      options: [
        'Una tabla central conectada a tablas de dimensiones',
        'Un tipo de gráfico',
        'Un servidor de datos',
        'Un protocolo de red'
      ],
      correct: 0,
      explanation: 'Es un modelo donde hay una tabla de hechos central conectada a varias tablas de dimensiones.'
    },
    {
      id: 'M1Q7',
      question: '¿Verdadero o Falso: En Power BI, los tipos de datos son automáticos?',
      type: 'boolean',
      correct: 0,
      explanation: 'Falso. Es importante verificar y configurar correctamente los tipos de datos (número, texto, fecha, etc.) en tus tablas.'
    },
    {
      id: 'M1Q8',
      question: '¿Cuál de estos es un tipo de dato válido en Power BI?',
      type: 'multiple',
      options: [
        'Número entero',
        'Número decimal',
        'Fecha y hora',
        'Todos los anteriores'
      ],
      correct: 3,
      explanation: 'Power BI soporta múltiples tipos de datos incluyendo enteros, decimales, fechas, booleanos, texto, etc.'
    },
    {
      id: 'M1Q9',
      question: '¿Qué rol juega el calendario en un modelo de datos BI?',
      type: 'multiple',
      options: [
        'Solo para mostrar fechas',
        'Para análisis de tendencias temporales y inteligencia de tiempo',
        'No es necesario',
        'Solo para almacenar datos'
      ],
      correct: 1,
      explanation: 'Un calendario permite análisis temporales avanzados como comparaciones año-a-año, trimestres, etc.'
    },
    {
      id: 'M1Q10',
      question: '¿Cuántas tablas tiene el modelo de datos de NovaTech?',
      type: 'multiple',
      options: ['3 tablas', '5 tablas', '6 tablas', '10 tablas'],
      correct: 2,
      explanation: 'El modelo de NovaTech tiene 6 tablas: Ventas (hechos), Productos, Vendedores, Regiones, Clientes y Calendario.'
    }
  ],
  2: [ // M2 - Power Query
    {
      id: 'M2Q1',
      question: '¿Cuál es la función principal de Power Query?',
      type: 'multiple',
      options: [
        'Crear gráficos',
        'Escribir fórmulas DAX',
        'Limpiar y transformar datos',
        'Publicar en la nube'
      ],
      correct: 2,
      explanation: 'Power Query es la herramienta ETL (Extract, Transform, Load) para limpiar y transformar datos.'
    },
    {
      id: 'M2Q2',
      question: '¿Qué son los "Pasos Aplicados" en Power Query?',
      type: 'multiple',
      options: [
        'Errores en los datos',
        'Un registro de todas las transformaciones realizadas',
        'Configuraciones guardadas',
        'Tablas auxiliares'
      ],
      correct: 1,
      explanation: 'Los Pasos Aplicados es el historial de transformaciones que realizas sobre los datos.'
    },
    {
      id: 'M2Q3',
      question: '¿Verdadero o Falso: En Power Query puedes hacer Merge (combinar) de tablas?',
      type: 'boolean',
      correct: 1,
      explanation: 'Verdadero. Merge es una función fundamental para combinar datos de múltiples tablas.'
    },
    {
      id: 'M2Q4',
      question: '¿Cuál es la diferencia entre Merge y Append en Power Query?',
      type: 'multiple',
      options: [
        'Son lo mismo',
        'Merge combina columnas, Append añade filas',
        'Merge añade filas, Append combina columnas',
        'No existe Append'
      ],
      correct: 1,
      explanation: 'Merge combina dos tablas por una clave (columnas), Append añade filas de una tabla a otra.'
    },
    {
      id: 'M2Q5',
      question: '¿Cuándo es útil crear una columna calculada en Power Query?',
      type: 'multiple',
      options: [
        'Nunca es necesario',
        'Cuando necesitas datos derivados durante la transformación',
        'Solo en la Vista de Datos',
        'Para reemplazar datos'
      ],
      correct: 1,
      explanation: 'Las columnas calculadas en Power Query sirven para crear nuevos campos derivados de los datos existentes.'
    },
    {
      id: 'M2Q6',
      question: '¿Qué operación realizarías para extraer el año de una fecha?',
      type: 'multiple',
      options: [
        'LEFT',
        'Date.Year',
        'EXTRACT',
        'SUBSTRING'
      ],
      correct: 1,
      explanation: 'Date.Year es la función en Power Query (M) para extraer el año de una columna de fechas.'
    },
    {
      id: 'M2Q7',
      question: '¿Verdadero o Falso: El lenguaje de Power Query es M?',
      type: 'boolean',
      correct: 1,
      explanation: 'Verdadero. Power Query usa el lenguaje M para sus transformaciones.'
    },
    {
      id: 'M2Q8',
      question: '¿Qué es importante hacer con los tipos de datos en Power Query?',
      type: 'multiple',
      options: [
        'Dejarlos automáticos',
        'Definirlos explícitamente para evitar errores',
        'No importa',
        'Cambiarlos después en Power BI'
      ],
      correct: 1,
      explanation: 'Es crucial validar y establecer correctamente los tipos de datos en Power Query para evitar problemas.'
    },
    {
      id: 'M2Q9',
      question: '¿Cuál es un beneficio de crear una tabla Calendario en Power Query?',
      type: 'multiple',
      options: [
        'No hay beneficio',
        'Permite análisis temporales complejos sin dependencias',
        'Reduce el tamaño del archivo',
        'Acelera las consultas'
      ],
      correct: 1,
      explanation: 'Un calendario dedicado permite análisis temporales como YTD, comparaciones año-a-año, etc.'
    },
    {
      id: 'M2Q10',
      question: '¿Qué técnica usarías para eliminar duplicados en Power Query?',
      type: 'multiple',
      options: [
        'Merge',
        'Append',
        'Remove Duplicates o Group By',
        'Filter'
      ],
      correct: 2,
      explanation: 'Puedes usar "Remove Duplicates" o "Group By" para eliminar registros duplicados.'
    }
  ],
  3: [ // M3 - DAX Esencial
    {
      id: 'M3Q1',
      question: '¿Qué es DAX?',
      type: 'multiple',
      options: [
        'Un tipo de gráfico',
        'Un lenguaje para crear fórmulas y medidas en Power BI',
        'Un formato de archivo',
        'Una red de datos'
      ],
      correct: 1,
      explanation: 'DAX (Data Analysis Expressions) es el lenguaje para crear cálculos y medidas en Power BI.'
    },
    {
      id: 'M3Q2',
      question: '¿Cuál es la diferencia entre una columna calculada y una medida en DAX?',
      type: 'multiple',
      options: [
        'No hay diferencia',
        'Columna calcula por fila, Medida es un agregado',
        'Medida es más lenta',
        'Solo existen columnas'
      ],
      correct: 1,
      explanation: 'Columna: se calcula para cada fila. Medida: es un agregado que responde al contexto de filtro.'
    },
    {
      id: 'M3Q3',
      question: '¿Qué es el contexto de fila en DAX?',
      type: 'multiple',
      options: [
        'El número de filas total',
        'El contexto cuando se evalúa una fórmula para cada fila',
        'La velocidad de cálculo',
        'Un error'
      ],
      correct: 1,
      explanation: 'Contexto de fila es cuando DAX calcula una fórmula para cada fila individual.'
    },
    {
      id: 'M3Q4',
      question: '¿Qué es el contexto de filtro en DAX?',
      type: 'multiple',
      options: [
        'Lo mismo que contexto de fila',
        'El contexto creado por los filtros y segmentadores',
        'Un tipo de medida',
        'No existe'
      ],
      correct: 1,
      explanation: 'Es el contexto que crea un visual basado en los filtros y segmentadores aplicados.'
    },
    {
      id: 'M3Q5',
      question: '¿Cuál es la función DAX para sumar valores?',
      type: 'multiple',
      options: ['ADD', 'TOTAL', 'SUM', 'PLUS'],
      correct: 2,
      explanation: 'SUM es la función para sumar valores en una columna o expresión.'
    },
    {
      id: 'M3Q6',
      question: '¿Qué función DAX usarías para promedios?',
      type: 'multiple',
      options: ['AVG', 'MEAN', 'AVERAGE', 'SUMA/CUENTA'],
      correct: 2,
      explanation: 'AVERAGE es la función DAX para calcular promedios.'
    },
    {
      id: 'M3Q7',
      question: '¿Verdadero o Falso: CALCULATE es una de las funciones DAX más importantes?',
      type: 'boolean',
      correct: 1,
      explanation: 'Verdadero. CALCULATE permite cambiar el contexto de filtro, es fundamental en DAX.'
    },
    {
      id: 'M3Q8',
      question: '¿Qué hace la función DIVIDE en DAX?',
      type: 'multiple',
      options: [
        'Divide en partes iguales',
        'Divide con manejo de errores de división por cero',
        'Divide documentos',
        'No existe'
      ],
      correct: 1,
      explanation: 'DIVIDE es una división segura que evita errores cuando el divisor es cero.'
    },
    {
      id: 'M3Q9',
      question: '¿Cuál es una ventaja de usar SUMX en lugar de SUM?',
      type: 'multiple',
      options: [
        'SUMX es más rápido',
        'SUMX permite expresiones complejas por fila',
        'No hay ventaja',
        'SUM no funciona'
      ],
      correct: 1,
      explanation: 'SUMX itera sobre filas permitiendo lógica compleja antes de sumar.'
    },
    {
      id: 'M3Q10',
      question: '¿Cuál es el formato correcto de una medida DAX?',
      type: 'multiple',
      options: [
        'Nombre Medida = Fórmula',
        'MEDIDA: Fórmula',
        'Fórmula AS Nombre',
        '=Nombre Medida Fórmula'
      ],
      correct: 0,
      explanation: 'La sintaxis es: NombreMedida = Fórmula'
    }
  ],
  4: [ // M4 - Visualizaciones básicas
    {
      id: 'M4Q1',
      question: '¿Cuál es el tipo de gráfico mejor para comparar valores?',
      type: 'multiple',
      options: [
        'Gráfico de líneas',
        'Gráfico de barras o columnas',
        'Gráfico de dona',
        'Dispersión'
      ],
      correct: 1,
      explanation: 'Los gráficos de barras/columnas son ideales para comparar valores entre categorías.'
    },
    {
      id: 'M4Q2',
      question: '¿Qué gráfico usarías para mostrar tendencias en el tiempo?',
      type: 'multiple',
      options: [
        'Tabla',
        'Gráfico de líneas',
        'Gráfico de barras',
        'Dona'
      ],
      correct: 1,
      explanation: 'Los gráficos de líneas son ideales para visualizar tendencias temporales.'
    },
    {
      id: 'M4Q3',
      question: '¿Cuál es el propósito de un gráfico de dona?',
      type: 'multiple',
      options: [
        'Mostrar tendencias',
        'Mostrar distribución de partes de un total',
        'Comparar números',
        'Mostrar relaciones'
      ],
      correct: 1,
      explanation: 'Los gráficos de dona muestran cómo se distribuyen partes en un todo (composición).'
    },
    {
      id: 'M4Q4',
      question: '¿Verdadero o Falso: Las tablas matriciales permiten jerarquías?',
      type: 'boolean',
      correct: 1,
      explanation: 'Verdadero. Las matrices permiten mostrar estructuras jerárquicas de filas y columnas.'
    },
    {
      id: 'M4Q5',
      question: '¿Qué es una tarjeta KPI en Power BI?',
      type: 'multiple',
      options: [
        'Un gráfico que muestra un solo número importante',
        'Una tabla de datos',
        'Un filtro',
        'Una forma de organizar datos'
      ],
      correct: 0,
      explanation: 'Una tarjeta muestra un único número o métrica importante de forma destacada.'
    },
    {
      id: 'M4Q6',
      question: '¿Cuándo usarías el formato condicional en una tabla?',
      type: 'multiple',
      options: [
        'Nunca',
        'Para resaltar valores importantes o problemas',
        'Solo para decorar',
        'No funciona en tablas'
      ],
      correct: 1,
      explanation: 'El formato condicional (semáforos, barras) ayuda a identificar patrones y problemas rápidamente.'
    },
    {
      id: 'M4Q7',
      question: '¿Qué es un segmentador en Power BI?',
      type: 'multiple',
      options: [
        'Un tipo de gráfico',
        'Un componente para filtrar datos',
        'Una medida DAX',
        'Un tipo de dato'
      ],
      correct: 1,
      explanation: 'Un segmentador es un elemento interactivo que filtra todos los visuales en la página.'
    },
    {
      id: 'M4Q8',
      question: '¿Verdadero o Falso: Todas las visualizaciones deben tener un título?',
      type: 'boolean',
      correct: 1,
      explanation: 'Verdadero. Los títulos claros ayudan a entender qué muestra cada visual.'
    },
    {
      id: 'M4Q9',
      question: '¿Qué es un tooltip en Power BI?',
      type: 'multiple',
      options: [
        'Un gráfico pequeño',
        'Un mensaje que aparece al pasar el cursor',
        'Un tipo de medida',
        'Una herramienta de dibujo'
      ],
      correct: 1,
      explanation: 'Los tooltips muestran información adicional cuando pasas el cursor sobre un elemento.'
    },
    {
      id: 'M4Q10',
      question: '¿Cuál es un principio clave en diseño de dashboards?',
      type: 'multiple',
      options: [
        'Más gráficos es mejor',
        'Menos es más - claridad y enfoque',
        'Colores muy brillantes',
        'Fuentes pequeñas'
      ],
      correct: 1,
      explanation: 'Los mejores dashboards son limpios, enfocados y fáciles de entender de un vistazo.'
    }
  ],
  5: [ // M5 - Interactividad
    {
      id: 'M5Q1',
      question: '¿Qué es un drillthrough en Power BI?',
      type: 'multiple',
      options: [
        'Un tipo de gráfico',
        'Una navegación contextual a otra página de detalle',
        'Un filtro',
        'Una medida'
      ],
      correct: 1,
      explanation: 'Drillthrough permite navegar de un resumen a detalles al hacer clic en un elemento.'
    },
    {
      id: 'M5Q2',
      question: '¿Verdadero o Falso: Los bookmarks guardan estados de filtros y visibilidad?',
      type: 'boolean',
      correct: 1,
      explanation: 'Verdadero. Los bookmarks capturan el estado completo del dashboard para volver a él.'
    },
    {
      id: 'M5Q3',
      question: '¿Cuál es la diferencia entre filtrar y resaltar en interacción visual?',
      type: 'multiple',
      options: [
        'No hay diferencia',
        'Filtrar oculta, resaltar desatura el resto',
        'Resaltar es más rápido',
        'No existen ambos'
      ],
      correct: 1,
      explanation: 'Filtrar oculta datos, resaltar muestra el relevante pero mantiene el contexto.'
    },
    {
      id: 'M5Q4',
      question: '¿Qué tipos de segmentadores existen?',
      type: 'multiple',
      options: [
        'Solo lista',
        'Solo botones',
        'Lista, botones, desplegable, rango de fechas, etc.',
        'Solo un tipo'
      ],
      correct: 2,
      explanation: 'Hay múltiples tipos de segmentadores para diferentes necesidades de filtrado.'
    },
    {
      id: 'M5Q5',
      question: '¿Verdadero o Falso: Las páginas en Power BI pueden tener nombres personalizados?',
      type: 'boolean',
      correct: 1,
      explanation: 'Verdadero. Puedes nominar las páginas de forma descriptiva.'
    },
    {
      id: 'M5Q6',
      question: '¿Qué es sincronización de segmentadores?',
      type: 'multiple',
      options: [
        'Tener el mismo segmentador en dos páginas',
        'Cuando un segmentador afecta múltiples visuales',
        'Cuando múltiples segmentadores usan el mismo campo',
        'No existe'
      ],
      correct: 1,
      explanation: 'Un segmentador sincronizado afecta todos los visuales conectados a él.'
    },
    {
      id: 'M5Q7',
      question: '¿Verdadero o Falso: Puedes crear botones con acciones en Power BI?',
      type: 'boolean',
      correct: 1,
      explanation: 'Verdadero. Los botones pueden ejecutar acciones como ir a otra página o activar bookmarks.'
    },
    {
      id: 'M5Q8',
      question: '¿Cuándo usarías un tooltip personalizado?',
      type: 'multiple',
      options: [
        'Nunca',
        'Para mostrar información adicional compleja',
        'Solo para números',
        'No funciona'
      ],
      correct: 1,
      explanation: 'Los tooltips personalizados pueden mostrar incluso mini-gráficos y tablas.'
    },
    {
      id: 'M5Q9',
      question: '¿Qué hace el "Editar interacciones" en Power BI?',
      type: 'multiple',
      options: [
        'Cambiar colores',
        'Definir cómo un visual afecta a otros',
        'Crear nuevas medidas',
        'Organizar datos'
      ],
      correct: 1,
      explanation: 'Editar interacciones define si un visual filtra, resalta o no afecta a otros.'
    },
    {
      id: 'M5Q10',
      question: '¿Cuál es una ventaja de los dashboards interactivos?',
      type: 'multiple',
      options: [
        'Son más lentos',
        'Permiten exploración autónoma de datos',
        'Reducen el análisis',
        'No hay ventaja'
      ],
      correct: 1,
      explanation: 'Los dashboards interactivos permiten que usuarios exploren datos sin ayuda de analistas.'
    }
  ],
  6: [ // M6 - Diseño profesional
    {
      id: 'M6Q1',
      question: '¿Cuál es el primer principio de diseño en dashboards?',
      type: 'multiple',
      options: [
        'Más colores',
        'Claridad',
        'Animaciones',
        'Tamaño máximo'
      ],
      correct: 1,
      explanation: 'La claridad es fundamental: el usuario debe entender el dashboard de inmediato.'
    },
    {
      id: 'M6Q2',
      question: '¿Verdadero o Falso: Más gráficos siempre significa mejor análisis?',
      type: 'boolean',
      correct: 0,
      explanation: 'Falso. Un dashboard sobrecargado confunde. Mantén solo los gráficos esenciales.'
    },
    {
      id: 'M6Q3',
      question: '¿Qué es una paleta de colores coherente?',
      type: 'multiple',
      options: [
        'Usar todos los colores disponibles',
        'Un conjunto limitado y consistente de colores',
        'Cambiar colores siempre',
        'Solo blanco y negro'
      ],
      correct: 1,
      explanation: 'Una paleta coherente (3-4 colores principales) crea profesionalismo y consistencia.'
    },
    {
      id: 'M6Q4',
      question: '¿Cuál es la importancia del contraste en un dashboard?',
      type: 'multiple',
      options: [
        'No importa',
        'Mejora la legibilidad para todos, incluyendo daltónicos',
        'Solo para estética',
        'Reduce el tamaño del archivo'
      ],
      correct: 1,
      explanation: 'Buen contraste asegura que todos los usuarios puedan leer el dashboard.'
    },
    {
      id: 'M6Q5',
      question: '¿Qué es un tema en Power BI?',
      type: 'multiple',
      options: [
        'Un tipo de gráfico',
        'Un archivo JSON que define colores y estilos globales',
        'Una página',
        'Una medida'
      ],
      correct: 1,
      explanation: 'Los temas aplican estilos consistentes a todo el dashboard automáticamente.'
    },
    {
      id: 'M6Q6',
      question: '¿Verdadero o Falso: La tipografía no es importante en dashboards?',
      type: 'boolean',
      correct: 0,
      explanation: 'Falso. La tipografía clara y consistente es crucial para legibilidad.'
    },
    {
      id: 'M6Q7',
      question: '¿Cuál es el Z-pattern en diseño?',
      type: 'multiple',
      options: [
        'Un tipo de gráfico',
        'Patrón de lectura natural: arriba-derecha, abajo-izquierda',
        'Una fórmula',
        'No existe'
      ],
      correct: 1,
      explanation: 'El Z-pattern es cómo los ojos se mueven naturalmente por una página.'
    },
    {
      id: 'M6Q8',
      question: '¿Qué es un KPI en diseño de dashboard?',
      type: 'multiple',
      options: [
        'Un tipo de gráfico',
        'Un indicador clave de rendimiento destacado',
        'Una dimensión',
        'Un error'
      ],
      correct: 1,
      explanation: 'Los KPIs son métricas clave que el usuario necesita ver de inmediato.'
    },
    {
      id: 'M6Q9',
      question: '¿Cuándo usarías un encabezado en un dashboard?',
      type: 'multiple',
      options: [
        'Nunca',
        'Para introducir el nombre, fecha de actualización y contexto',
        'Solo en documentos',
        'No funciona'
      ],
      correct: 1,
      explanation: 'Un encabezado claro introduce el dashboard y proporciona contexto importante.'
    },
    {
      id: 'M6Q10',
      question: '¿Cuál es el formato condicional más efectivo?',
      type: 'multiple',
      options: [
        'Colores aleatorios',
        'Semáforos: rojo, amarillo, verde',
        'Solo números',
        'No es importante'
      ],
      correct: 1,
      explanation: 'Los semáforos son intuitivos y universalmente comprendidos.'
    }
  ],
  7: [ // M7 - Análisis avanzado
    {
      id: 'M7Q1',
      question: '¿Qué es el análisis de Pareto?',
      type: 'multiple',
      options: [
        'Un tipo de gráfico',
        'El principio 80/20: el 80% de resultados viene del 20% de causas',
        'Una medida estadística',
        'Un error en datos'
      ],
      correct: 1,
      explanation: 'Pareto identifica los pocos factores críticos que generan la mayoría de resultados.'
    },
    {
      id: 'M7Q2',
      question: '¿Cuál es la utilidad de la clasificación ABC?',
      type: 'multiple',
      options: [
        'Ordenar alfabéticamente',
        'Segmentar elementos por importancia (A crítico, B importante, C marginal)',
        'No tiene utilidad',
        'Solo para nombres'
      ],
      correct: 1,
      explanation: 'ABC clasifica por importancia: A (crítico), B (importante), C (marginal).'
    },
    {
      id: 'M7Q3',
      question: '¿Qué es RANKX en DAX?',
      type: 'multiple',
      options: [
        'Una función de suma',
        'Una función que clasifica valores en ranking',
        'Una función de filtro',
        'No existe'
      ],
      correct: 1,
      explanation: 'RANKX asigna un ranking a valores basado en una expresión.'
    },
    {
      id: 'M7Q4',
      question: '¿Verdadero o Falso: El análisis de cohortes es útil para entender el comportamiento de clientes?',
      type: 'boolean',
      correct: 1,
      explanation: 'Verdadero. Las cohortes permiten seguir a grupos de clientes con características similares.'
    },
    {
      id: 'M7Q5',
      question: '¿Cuál es una tabla virtual en DAX?',
      type: 'multiple',
      options: [
        'Una tabla sin datos',
        'Una tabla creada dinámicamente con SUMMARIZE',
        'Una tabla temporal',
        'No existe'
      ],
      correct: 1,
      explanation: 'Las tablas virtuales se crean dinámicamente con funciones como SUMMARIZE.'
    },
    {
      id: 'M7Q6',
      question: '¿Qué es CALCULATE con FILTER?',
      type: 'multiple',
      options: [
        'Lo mismo que SUM',
        'Cambiar contexto con condiciones personalizadas',
        'Filtrar números',
        'No funciona'
      ],
      correct: 1,
      explanation: 'CALCULATE + FILTER permite cambiar el contexto de formas muy específicas.'
    },
    {
      id: 'M7Q7',
      question: '¿Verdadero o Falso: ADDCOLUMNS añade columnas a una tabla virtual?',
      type: 'boolean',
      correct: 1,
      explanation: 'Verdadero. ADDCOLUMNS extiende tablas virtuales con columnas adicionales.'
    },
    {
      id: 'M7Q8',
      question: '¿Cuándo usarías TOP N dinámico?',
      type: 'multiple',
      options: [
        'Nunca',
        'Para mostrar el top de elementos controlado por el usuario',
        'Solo números fijos',
        'No es posible'
      ],
      correct: 1,
      explanation: 'Top N dinámico permite al usuario elegir cuántos elementos mostrar.'
    },
    {
      id: 'M7Q9',
      question: '¿Qué es análisis de concentración?',
      type: 'multiple',
      options: [
        'Suma total',
        'Medir qué porcentaje de clientes genera qué porcentaje de ingresos',
        'Un tipo de gráfico',
        'No existe'
      ],
      correct: 1,
      explanation: 'Concentración identifica si pocos clientes generan la mayoría de ingresos.'
    },
    {
      id: 'M7Q10',
      question: '¿Cuál es la ventaja de los análisis avanzados?',
      type: 'multiple',
      options: [
        'Son más complejos',
        'Revelan insights ocultos y patrones no obvios',
        'Toman más tiempo',
        'No hay ventaja'
      ],
      correct: 1,
      explanation: 'Los análisis avanzados descubren oportunidades y riesgos que resúmenes simples pierden.'
    }
  ],
  8: [ // M8 - Publicación
    {
      id: 'M8Q1',
      question: '¿Qué es Power BI Service?',
      type: 'multiple',
      options: [
        'La versión de escritorio',
        'La versión en la nube para compartir dashboards',
        'Un tipo de gráfico',
        'Una medida'
      ],
      correct: 1,
      explanation: 'Power BI Service es la plataforma en la nube donde publicas y compartes tus dashboards.'
    },
    {
      id: 'M8Q2',
      question: '¿Cuál es la diferencia entre Desktop y Service?',
      type: 'multiple',
      options: [
        'No hay diferencia',
        'Desktop es para crear, Service es para compartir',
        'Service es más lento',
        'No se pueden combinar'
      ],
      correct: 1,
      explanation: 'Desktop: desarrollo local. Service: publicación y colaboración en la nube.'
    },
    {
      id: 'M8Q3',
      question: '¿Qué es un workspace en Power BI Service?',
      type: 'multiple',
      options: [
        'Un tipo de gráfico',
        'Un espacio colaborativo para equipos',
        'Una medida',
        'No existe'
      ],
      correct: 1,
      explanation: 'Los workspaces permiten que equipos colaboren en dashboards compartidos.'
    },
    {
      id: 'M8Q4',
      question: '¿Verdadero o Falso: Row Level Security permite que usuarios vean solo sus datos?',
      type: 'boolean',
      correct: 1,
      explanation: 'Verdadero. RLS filtra datos basado en la identidad del usuario.'
    },
    {
      id: 'M8Q5',
      question: '¿Qué es una actualización programada?',
      type: 'multiple',
      options: [
        'Actualizar manualmente',
        'Configurar que los datos se actualicen automáticamente en horarios específicos',
        'Una herramienta de análisis',
        'No es posible'
      ],
      correct: 1,
      explanation: 'Las actualizaciones programadas mantienen los datos frescos automáticamente.'
    },
    {
      id: 'M8Q6',
      question: '¿Cuál es una consideración importante de rendimiento?',
      type: 'multiple',
      options: [
        'Más columnas es mejor',
        'Reducir columnas innecesarias mejora rendimiento',
        'El tamaño no importa',
        'Usar muchos visuales es eficiente'
      ],
      correct: 1,
      explanation: 'Limpiar datos innecesarios mejora significativamente el rendimiento.'
    },
    {
      id: 'M8Q7',
      question: '¿Qué es un diccionario de datos?',
      type: 'multiple',
      options: [
        'Un tipo de visual',
        'Documentación que explica qué significa cada campo',
        'Una tabla de datos',
        'Un error'
      ],
      correct: 1,
      explanation: 'El diccionario documenta cada columna, medida y su propósito.'
    },
    {
      id: 'M8Q8',
      question: '¿Verdadero o Falso: Puedes compartir un dashboard solo con usuarios específicos?',
      type: 'boolean',
      correct: 1,
      explanation: 'Verdadero. Puedes controlar quién tiene acceso a cada dashboard.'
    },
    {
      id: 'M8Q9',
      question: '¿Qué son las buenas prácticas en nombramiento?',
      type: 'multiple',
      options: [
        'Nombres cortos sin importar claridad',
        'Nombres descriptivos, consistentes y en idioma uniforme',
        'Números y caracteres especiales',
        'No importa'
      ],
      correct: 1,
      explanation: 'Nombres claros y consistentes facilitan mantenimiento y comprensión.'
    },
    {
      id: 'M8Q10',
      question: '¿Cuál es una ventaja de publicar en Power BI Service?',
      type: 'multiple',
      options: [
        'Es más complicado',
        'Acceso desde cualquier lugar, actualizaciones automáticas, colaboración',
        'No hay ventaja',
        'Solo para empresas grandes'
      ],
      correct: 1,
      explanation: 'Service proporciona acceso remoto, colaboración y automatización.'
    }
  ],
  9: [ // M9 - Service Avanzado
    {
      id: 'M9Q1',
      question: '¿Qué es un Dataflow en Power BI Service?',
      type: 'multiple',
      options: [
        'Un tipo de gráfico',
        'Una transformación ETL reutilizable en la nube',
        'Una medida DAX',
        'Un reporte estático'
      ],
      correct: 1,
      explanation: 'Los Dataflows son transformaciones ETL que viven en Service y pueden ser consumidos por múltiples datasets.'
    },
    {
      id: 'M9Q2',
      question: '¿Cuál es la diferencia entre Admin, Member y Viewer en un workspace?',
      type: 'multiple',
      options: [
        'No hay diferencia',
        'Admin controla todo, Member edita, Viewer solo consume',
        'Solo Admin y Member existen',
        'Todos pueden hacer lo mismo'
      ],
      correct: 1,
      explanation: 'Admin tiene control total, Member puede editar y publicar, Viewer solo visualiza.'
    },
    {
      id: 'M9Q3',
      question: '¿Qué es un Datamart en Power BI?',
      type: 'multiple',
      options: [
        'Un gráfico de barras',
        'Un data warehouse auto-gestionado con endpoint SQL',
        'Un tipo de filtro',
        'Una medida calculada'
      ],
      correct: 1,
      explanation: 'Los Datamarts combinan almacenamiento y capacidades SQL para self-service analytics.'
    },
    {
      id: 'M9Q4',
      question: '¿Verdadero o Falso: Las Data Alerts pueden enviar notificaciones por email?',
      type: 'boolean',
      correct: 1,
      explanation: 'Verdadero. Las alertas de datos notifican cuando una métrica cruza un umbral definido.'
    },
    {
      id: 'M9Q5',
      question: '¿Qué es el Lineage view en Power BI Service?',
      type: 'multiple',
      options: [
        'Un tipo de gráfico',
        'La vista de linaje que muestra el flujo de datos entre fuentes, dataflows y reportes',
        'Una medida DAX',
        'Un estilo de diseño'
      ],
      correct: 1,
      explanation: 'Lineage view muestra cómo fluyen los datos desde fuentes hasta reportes finales.'
    },
    {
      id: 'M9Q6',
      question: '¿Cuál es el propósito del endorsement (Promoted/Certified)?',
      type: 'multiple',
      options: [
        'Decorar reportes',
        'Indicar calidad y confianza en datasets para otros usuarios',
        'Bloquear ediciones',
        'No tiene función'
      ],
      correct: 1,
      explanation: 'El endorsement marca datasets como confiables y aprobados para uso organizacional.'
    },
    {
      id: 'M9Q7',
      question: '¿Verdadero o Falso: Los Dataflows usan el formato Common Data Model?',
      type: 'boolean',
      correct: 1,
      explanation: 'Verdadero. Las entidades en Dataflows se almacenan en formato CDM estándar.'
    },
    {
      id: 'M9Q8',
      question: '¿Qué es el refresh incremental en Dataflows?',
      type: 'multiple',
      options: [
        'Actualizar todo el dataset',
        'Actualizar solo datos nuevos para mejorar performance',
        'Eliminar datos antiguos',
        'No existe'
      ],
      correct: 1,
      explanation: 'El refresh incremental solo procesa datos nuevos, reduciendo tiempo de actualización.'
    },
    {
      id: 'M9Q9',
      question: '¿Cuál es una ventaja de usar Workspaces colaborativos?',
      type: 'multiple',
      options: [
        'Trabajar aislado',
        'Compartir datasets y reportes con control de acceso granular',
        'No permite colaboración',
        'Solo para administradores'
      ],
      correct: 1,
      explanation: 'Los workspaces permiten colaboración controlada con diferentes niveles de permisos.'
    },
    {
      id: 'M9Q10',
      question: '¿Qué es Power Automate integrado con Power BI?',
      type: 'multiple',
      options: [
        'Un gráfico',
        'Automatización de flujos de trabajo basados en alertas de datos',
        'Un tipo de medida',
        'Un conector de datos'
      ],
      correct: 1,
      explanation: 'Power Automate puede disparar acciones automáticas basadas en Data Alerts de Power BI.'
    }
  ],
  10: [ // M10 - Fabric & Arquitectura
    {
      id: 'M10Q1',
      question: '¿Qué es Microsoft Fabric?',
      type: 'multiple',
      options: [
        'Solo una herramienta de visualización',
        'Una plataforma unificada SaaS que integra analytics y data engineering',
        'Un tipo de base de datos',
        'Un plugin de Excel'
      ],
      correct: 1,
      explanation: 'Fabric unifica Power BI, Data Factory, Synapse y Data Science en una sola plataforma SaaS.'
    },
    {
      id: 'M10Q2',
      question: '¿Qué es OneLake en Microsoft Fabric?',
      type: 'multiple',
      options: [
        'Un lago físico',
        'La capa de almacenamiento unificada basada en Delta Lake/Parquet',
        'Un tipo de gráfico',
        'Un conector de datos'
      ],
      correct: 1,
      explanation: 'OneLake es el almacenamiento central de Fabric, basado en formatos abiertos Delta Lake.'
    },
    {
      id: 'M10Q3',
      question: '¿Qué es un Lakehouse en Fabric?',
      type: 'multiple',
      options: [
        'Una casa junto al lago',
        'Una arquitectura que combina Data Lake y Data Warehouse',
        'Un tipo de visualización',
        'Una medida DAX'
      ],
      correct: 1,
      explanation: 'El Lakehouse combina la flexibilidad del Data Lake con la estructura del Data Warehouse.'
    },
    {
      id: 'M10Q4',
      question: '¿Verdadero o Falso: La arquitectura Medallion tiene capas Bronze, Silver y Gold?',
      type: 'boolean',
      correct: 1,
      explanation: 'Verdadero. Medallion organiza datos en Bronze (crudo), Silver (limpio) y Gold (agregado).'
    },
    {
      id: 'M10Q5',
      question: '¿Qué es Direct Lake en Power BI?',
      type: 'multiple',
      options: [
        'Un tipo de gráfico',
        'Un modo de conexión que combina velocidad de Import con frescura de DirectQuery',
        'Una medida DAX',
        'Un tipo de filtro'
      ],
      correct: 1,
      explanation: 'DirectLake lee directamente desde OneLake sin necesidad de importar ni usar DirectQuery.'
    },
    {
      id: 'M10Q6',
      question: '¿Cuál es la función de los Notebooks en Fabric?',
      type: 'multiple',
      options: [
        'Tomar notas de texto',
        'Ejecutar código Spark/Python para transformaciones complejas',
        'Crear dashboards',
        'No tienen función'
      ],
      correct: 1,
      explanation: 'Los Notebooks permiten ejecutar código PySpark/SparkSQL para procesamiento avanzado.'
    },
    {
      id: 'M10Q7',
      question: '¿Verdadero o Falso: Copilot en Power BI puede generar medidas DAX?',
      type: 'boolean',
      correct: 1,
      explanation: 'Verdadero. Copilot usa AI para generar fórmulas DAX desde descripciones en lenguaje natural.'
    },
    {
      id: 'M10Q8',
      question: '¿Qué es el visual Key Influencers?',
      type: 'multiple',
      options: [
        'Un gráfico de barras',
        'Un visual de AI que identifica factores que impactan una métrica',
        'Un tipo de filtro',
        'Una tabla'
      ],
      correct: 1,
      explanation: 'Key Influencers usa AI para descubrir qué factores influyen más en un resultado.'
    },
    {
      id: 'M10Q9',
      question: '¿Cuál es una ventaja de usar Pipelines en Fabric?',
      type: 'multiple',
      options: [
        'No tienen ventaja',
        'Orquestar flujos de datos complejos con múltiples actividades',
        'Solo copiar archivos',
        'No permiten automatización'
      ],
      correct: 1,
      explanation: 'Los Pipelines orquestan ingestas, transformaciones y ejecuciones de notebooks.'
    },
    {
      id: 'M10Q10',
      question: '¿Qué significa SaaS en el contexto de Microsoft Fabric?',
      type: 'multiple',
      options: [
        'Software as a System',
        'Software as a Service - no requiere infraestructura propia',
        'System as a Service',
        'Service as a Software'
      ],
      correct: 1,
      explanation: 'SaaS significa que Fabric es un servicio gestionado, sin necesidad de gestionar servidores.'
    }
  ],

  // 17: Lab: RRHH Analytics
  17: [
    {
      id: 'L17Q1',
      question: '¿Cuál es la fórmula correcta para calcular el costo total de nómina en Power Query?',
      type: 'multiple',
      options: [
        'salario * 0.5',
        'salario * 1.55',
        'salario + 1.55',
        'salario / 1.55'
      ],
      correct: 1,
      explanation: 'El factor 1.55 es el estándar para calcular el costo total de nómina en Colombia, que incluye prestaciones, aportes y otros beneficios.'
    },
    {
      id: 'L17Q2',
      question: '¿Qué KPI mide la permanencia de empleados en la empresa?',
      type: 'multiple',
      options: [
        'Turnover Rate',
        'Tenure',
        'Satisfaction Score',
        'Retention Rate'
      ],
      correct: 3,
      explanation: 'El Retention Rate (tasa de retención) mide la permanencia de empleados en la empresa. Turnover Rate mide la rotación, que es lo opuesto.'
    },
    {
      id: 'L17Q3',
      question: '¿Qué función de Power Query calcula los años de antigüedad?',
      type: 'multiple',
      options: [
        'Date.Subtract',
        'Duration.TotalDays / 365',
        'Date.Difference',
        'Date.Year'
      ],
      correct: 1,
      explanation: 'Para calcular años de antigüedad, se usa Duration.TotalDays para obtener la diferencia en días, dividido entre 365.'
    },
    {
      id: 'L17Q4',
      question: '¿Cómo se clasifica un empleado con 1-2 años de antigüedad?',
      type: 'multiple',
      options: [
        'Trainee',
        'Junior',
        'Mid-Level',
        'Senior'
      ],
      correct: 2,
      explanation: 'Un empleado con 1-2 años de antigüedad se clasifica como Mid-Level (nivel medio). Junior es para 0-1 año.'
    },
    {
      id: 'L17Q5',
      question: '¿Qué métrica indica la rotación de personal?',
      type: 'multiple',
      options: [
        'Retention Rate',
        'Turnover Rate',
        'Satisfaction Rate',
        'Engagement Score'
      ],
      correct: 1,
      explanation: 'El Turnover Rate (tasa de rotación) mide el porcentaje de empleados que abandonan la empresa.'
    },
    {
      id: 'L17Q6',
      question: '¿Cuál función DAX es mejor para analizar jerarquías organizacionales?',
      type: 'multiple',
      options: [
        'PATH',
        'RANKX',
        'PATHLENGTH',
        'PATHCONTAINS'
      ],
      correct: 0,
      explanation: 'La función PATH permite construir y analizar jerarquías organizacionales en Power BI.'
    },
    {
      id: 'L17Q7',
      question: '¿Qué nivel de seniority tiene un empleado con 5+ años de experiencia?',
      type: 'multiple',
      options: [
        'Junior',
        'Mid-Level',
        'Senior',
        'Trainee'
      ],
      correct: 2,
      explanation: 'Los empleados con 5+ años de experiencia se clasifican como Senior.'
    },
    {
      id: 'L17Q8',
      question: '¿Cómo se calcula el headcount por departamento?',
      type: 'multiple',
      options: [
        'COUNTROWS con Table.Group',
        'SUMX de empleados',
        'AVERAGEX de empleados',
        'DISTINCTCOUNT de departamentos'
      ],
      correct: 0,
      explanation: 'Se usa Table.Group para agrupar por departamento y COUNTROWS para contar empleados en cada grupo.'
    }
  ],

  // 18: Lab: Supply Chain
  18: [
    {
      id: 'L18Q1',
      question: '¿Qué es el análisis ABC de inventario?',
      type: 'multiple',
      options: [
        'Clasificación por precios',
        'Clasificación por valor de ventas',
        'Clasificación por valor de inventario',
        'Clasificación por ubicación'
      ],
      correct: 2,
      explanation: 'El análisis ABC clasifica productos por su valor de inventario: A (80% valor), B (15% valor), C (5% valor).'
    },
    {
      id: 'L18Q2',
      question: '¿Qué producto está bajo en stock cuando: stock < stock_minimo?',
      type: 'multiple',
      options: [
        'Sobrestock',
        'Stock óptimo',
        'Stock bajo',
        'Sin stock'
      ],
      correct: 2,
      explanation: 'Cuando el stock disponible es menor que el stock mínimo, el producto está en estado de stock bajo.'
    },
    {
      id: 'L18Q3',
      question: '¿Cuál es el cálculo correcto de rotación de inventario?',
      type: 'multiple',
      options: [
        'Stock / Ventas',
        'Ventas / Stock',
        'Ventas * Stock',
        'Stock - Ventas'
      ],
      correct: 1,
      explanation: 'La rotación de inventario = Ventas / Stock. Indica cuántas veces se agota el inventario en un período.'
    },
    {
      id: 'L18Q4',
      question: '¿Qué ubicación tiene mejor rotación si Bogotá=5, Medellín=3, Cali=4?',
      type: 'multiple',
      options: [
        'Bogotá',
        'Medellín',
        'Cali',
        'Todas iguales'
      ],
      correct: 0,
      explanation: 'Bogotá tiene la mayor rotación (5), lo que indica mejor eficiencia en movimiento de inventario.'
    },
    {
      id: 'L18Q5',
      question: '¿Qué categoría ABC contiene el 80% del valor?',
      type: 'multiple',
      options: [
        'Categoría A',
        'Categoría B',
        'Categoría C',
        'Todas iguales'
      ],
      correct: 0,
      explanation: 'La categoría A contiene aproximadamente el 80% del valor del inventario, B el 15%, y C el 5%.'
    },
    {
      id: 'L18Q6',
      question: '¿Cuál es el nivel de rotación 3+ llamado?',
      type: 'multiple',
      options: [
        'Lento',
        'Regular',
        'Rápido',
        'Óptimo'
      ],
      correct: 2,
      explanation: 'Una rotación de 3+ se considera "Rápida". Menos de 1 es lenta, 1-3 es regular.'
    },
    {
      id: 'L18Q7',
      question: '¿Qué función DAX identifica stock obsoleto?',
      type: 'multiple',
      options: [
        'LASTDATE',
        'LASTNONBLANK',
        'LASTDATE sobre ventas',
        'TODAY'
      ],
      correct: 2,
      explanation: 'Se usa LASTDATE sobre ventas para identificar cuándo fue la última venta. Si es >180 días, es obsoleto.'
    },
    {
      id: 'L18Q8',
      question: '¿Qué métrica mide el tiempo en inventario?',
      type: 'multiple',
      options: [
        'Inventory Turnover',
        'Days Sales of Inventory (DSI)',
        'Stock Level',
        'Reorder Point'
      ],
      correct: 1,
      explanation: 'DSI (Days Sales of Inventory) mide cuántos días toma vender todo el inventario actual.'
    }
  ],

  // 19: Lab: Marketing ROI
  19: [
    {
      id: 'L19Q1',
      question: '¿Cuál es la fórmula de ROI en marketing?',
      type: 'multiple',
      options: [
        '(Ingresos - Presupuesto) / Presupuesto',
        'Ingresos / Presupuesto',
        'Presupuesto / Ingresos',
        'Ingresos - Presupuesto'
      ],
      correct: 0,
      explanation: 'ROI = (Ingresos - Presupuesto) / Presupuesto * 100%. Mide el retorno por cada peso invertido.'
    },
    {
      id: 'L19Q2',
      question: '¿Qué es ROAS?',
      type: 'multiple',
      options: [
        'Return On Advertising Spend',
        'Return On Acquisition Spend',
        'Rate Of Advertising Spend',
        'Return On Annual Spend'
      ],
      correct: 0,
      explanation: 'ROAS = Ingresos / Presupuesto. Indica cuántos pesos se ganan por cada peso gastado en publicidad.'
    },
    {
      id: 'L19Q3',
      question: '¿Qué ROI se considera "Excelente"?',
      type: 'multiple',
      options: [
        '> 0%',
        '> 50%',
        '> 100%',
        '> 200%'
      ],
      correct: 2,
      explanation: 'Un ROI > 100% significa que se duplicó la inversión. Excelente: >100%, Buena: 50-100%.'
    },
    {
      id: 'L19Q4',
      question: '¿Qué mide la tasa de conversión?',
      type: 'multiple',
      options: [
        'Leads / Alcance',
        'Conversiones / Leads',
        'Conversiones / Alcance',
        'Alcance / Leads'
      ],
      correct: 1,
      explanation: 'Tasa de conversión = Conversiones / Leads. Mide qué % de leads se convierten en clientes.'
    },
    {
      id: 'L19Q5',
      question: '¿Cuál es el benchmark ROAS objetivo para e-commerce?',
      type: 'multiple',
      options: [
        '2:1',
        '3:1',
        '4:1',
        '5:1'
      ],
      correct: 2,
      explanation: 'Para e-commerce, el ROAS objetivo es 4:1 (4 pesos de ingresos por cada peso de gasto).'
    },
    {
      id: 'L19Q6',
      question: '¿Qué indica un CPL bajo?',
      type: 'multiple',
      options: [
        'Costo por lead eficiente',
        'Costo por lead alto',
        'Campaña ineficiente',
        'Mala calidad de leads'
      ],
      correct: 0,
      explanation: 'CPL (Cost Per Lead) bajo indica eficiencia: se obtienen leads a menor costo.'
    },
    {
      id: 'L19Q7',
      question: '¿Qué canal con ROI > 1.0 se clasifica como?',
      type: 'multiple',
      options: [
        'Estrella',
        'Prometedor',
        'Regular',
        'Ineficiente'
      ],
      correct: 0,
      explanation: 'ROI > 1.0 (100%) se clasifica como "Estrella". Es el canal más rentable.'
    },
    {
      id: 'L19Q8',
      question: '¿Cuál métrica mide el costo por adquisición de cliente?',
      type: 'multiple',
      options: [
        'CPL',
        'CPA',
        'CPC',
        'CPM'
      ],
      correct: 1,
      explanation: 'CPA (Cost Per Acquisition) mide el costo para adquirir un cliente. CPL es costo por lead.'
    }
  ]
}

export function getModuleQuiz(moduleId: number): QuizQuestion[] {
  return quizData[moduleId] || []
}
