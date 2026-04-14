import { useState } from 'react'
import { Card } from '../components/ui/Card'
import { ProTip } from '../components/ui/ProTip'
import { CodeBlock } from '../components/ui/CodeBlock'
import { VideoTutorial } from '../components/ui/VideoTutorial'
import { DownloadDataset } from '../components/ui/DownloadDataset'
import { CheckCircle, Circle, ArrowRight, PlayCircle, Target, Database, FileSpreadsheet, Globe, Trophy } from 'lucide-react'
import { StudyTimer } from '../components/StudyTimer'

// Estados del laboratorio
interface TaskState {
  completed: boolean
  userCode: string
  validated: boolean
  correct: boolean | null
}

const Lab1_ETLComplejo = () => {
  const [activeTask, setActiveTask] = useState(0)
  
  const [tasks, setTasks] = useState<TaskState[]>([
    { completed: false, userCode: '', validated: false, correct: null },
    { completed: false, userCode: '', validated: false, correct: null },
    { completed: false, userCode: '', validated: false, correct: null },
    { completed: false, userCode: '', validated: false, correct: null },
    { completed: false, userCode: '', validated: false, correct: null },
  ])

  const completedCount = tasks.filter(t => t.completed).length
  const progressPercentage = (completedCount / 5) * 100

  const validateTask = (taskIndex: number, expectedPatterns: string[]) => {
    const userCode = tasks[taskIndex].userCode.toLowerCase()
    const isCorrect = expectedPatterns.every(pattern => 
      userCode.includes(pattern.toLowerCase())
    )
    
    const newTasks = [...tasks]
    newTasks[taskIndex] = {
      ...newTasks[taskIndex],
      validated: true,
      correct: isCorrect,
      completed: isCorrect
    }
    setTasks(newTasks)
  }

  const tasksContent = [
    {
      title: 'Tarea 1: Merge de Fuentes',
      icon: '🔗',
      difficulty: 'Intermedio',
      description: 'Debes combinar datos de ventas (Excel) con información de clientes (SQL Server) usando Power Query.',
      scenario: `Tienes dos fuentes:
• Ventas_Excel: ID_Cliente, Producto, Fecha, Monto
• Clientes_SQL: ID_Cliente, Nombre, Ciudad, Segmento

Crea una consulta que combine ambas usando el ID_Cliente.`,
      hints: ['Table.NestedJoin', 'Table.ExpandTableColumn', 'Inner Join'],
      expectedPatterns: ['nestedjoin', 'inner', 'id_cliente'],
      solution: `let
    // Importar datos de Excel
    Ventas = Excel.Workbook(File.Contents("Ventas.xlsx")){[Item="Hoja1"]}[Data],
    
    // Importar datos de SQL
    Clientes = Sql.Databases("servidor"){[Name="BD"]}[Schema="dbo"][Name="Clientes"],
    
    // Realizar el merge
    VentasConClientes = Table.NestedJoin(
        Ventas, 
        {"ID_Cliente"}, 
        Clientes, 
        {"ID_Cliente"}, 
        "InfoCliente", 
        JoinKind.Inner
    ),
    
    // Expandir columnas necesarias
    Resultado = Table.ExpandTableColumn(
        VentasConClientes, 
        "InfoCliente", 
        {"Nombre", "Ciudad", "Segmento"}, 
        {"Cliente", "Ciudad", "Segmento"}
    )
in
    Resultado`,
      validationMessage: '✅ ¡Correcto! Has realizado un merge exitoso combinando datos de Excel y SQL.'
    },
    {
      title: 'Tarea 2: Parámetros Dinámicos',
      icon: '⚙️',
      difficulty: 'Avanzado',
      description: 'Crea un parámetro para filtrar automáticamente los datos por año, permitiendo que el usuario cambie el año sin modificar el código.',
      scenario: `El usuario necesita analizar datos de diferentes años.
En lugar de filtrar manualmente, crea un parámetro "Año" que:
• Tenga un valor por defecto (2024)
• Se use para filtrar la tabla de ventas
• Se pueda cambiar fácilmente`,
      hints: ['Crear parámetro', 'Number.FromText', 'Table.SelectRows'],
      expectedPatterns: ['param', 'selectrows', 'año'],
      solution: `// PASO 1: Crear el parámetro en Power Query
// Nombre: AnioParametro
// Tipo: Texto
// Valor actual: "2024"

// PASO 2: Usar el parámetro en la consulta
let
    // Leer datos fuente
    Origen = Excel.CurrentWorkbook(){[Name="Ventas"]}[Content],
    
    // Cambiar tipo de Fecha
    FechaTipada = Table.TransformColumnTypes(Origen, {{"Fecha", type date}}),
    
    // Filtrar por año usando el parámetro
    FiltradoPorAño = Table.SelectRows(
        FechaTipada, 
        each Date.Year([Fecha]) = Number.FromText(AnioParametro)
    )
in
    FiltradoPorAño`,
      validationMessage: '✅ ¡Excelente! Los parámetros permiten flexibilidad sin modificar el código.'
    },
    {
      title: 'Tarea 3: Transformaciones Condicionales',
      icon: '🔄',
      difficulty: 'Intermedio',
      description: 'Crea una columna calculada que categorice los clientes según su volumen de compras usando lógica condicional.',
      scenario: `Categoriza clientes en:
• "VIP": Si compras > $10,000,000
• "Premium": Si compras entre $5M y $10M
• "Estándar": Si compras entre $1M y $5M
• "Nuevo": Si compras < $1M

Usa la función Table.AddColumn con condicionales.`,
      hints: ['Table.AddColumn', 'if...then...else', 'Table.Group'],
      expectedPatterns: ['addcolumn', 'if', 'then'],
      solution: `let
    // Datos de origen
    Origen = Excel.CurrentWorkbook(){[Name="Clientes"]}[Content],
    
    // Agrupar ventas por cliente
    VentasPorCliente = Table.Group(
        Origen, 
        {"ID_Cliente", "Nombre"}, 
        {{"TotalCompras", each List.Sum([Monto]), type number}}
    ),
    
    // Agregar columna de categorización
    ConCategoria = Table.AddColumn(
        VentasPorCliente,
        "Categoria",
        each 
            if [TotalCompras] > 10000000 then "VIP"
            else if [TotalCompras] > 5000000 then "Premium"
            else if [TotalCompras] > 1000000 then "Estándar"
            else "Nuevo",
        type text
    )
in
    ConCategoria`,
      validationMessage: '✅ ¡Perfecto! Las transformaciones condicionales son clave para la segmentación.'
    },
    {
      title: 'Tarea 4: Manejo de Errores',
      icon: '🛡️',
      difficulty: 'Avanzado',
      description: 'Implementa manejo de errores para datos inconsistentes, evitando que la carga falle completamente.',
      scenario: `La columna "Cantidad" tiene valores como:
• "10" (texto que parece número)
• "N/A" (texto inválido)
• 25 (número correcto)
• "" (vacío)

Crea una transformación que:
• Convierta textos numéricos a números
• Reemplace valores inválidos por 0
• No falle ante datos inconsistentes`,
      hints: ['try...otherwise', 'Number.FromText', 'Table.TransformColumns'],
      expectedPatterns: ['try', 'otherwise', 'number.fromtext'],
      solution: `let
    // Datos de origen
    Origen = Excel.CurrentWorkbook(){[Name="Datos"]}[Content],
    
    // Función personalizada para convertir con manejo de errores
    ConvertirCantidad = (valor) => 
        try 
            Number.FromText(Text.From(valor)) 
        otherwise 
            0,
    
    // Aplicar transformación con manejo de errores
    Limpiado = Table.TransformColumns(
        Origen,
        {{"Cantidad", ConvertirCantidad, type number}}
    ),
    
    // Agregar columna de validación
    ConValidacion = Table.AddColumn(
        Limpiado,
        "EsValido",
        each try [Cantidad] > 0 otherwise false,
        type logical
    )
in
    ConValidacion`,
      validationMessage: '✅ ¡Muy bien! El manejo de errores es crítico en ETL de producción.'
    },
    {
      title: 'Tarea 5: Funciones Custom',
      icon: '🔧',
      difficulty: 'Experto',
      description: 'Crea una función reutilizable en M que estandarice nombres de clientes (quita espacios, mayúsculas correctas).',
      scenario: `Los nombres de clientes llegan inconsistentes:
• "  JUAN PÉREZ  "
• "maría lópez"
• "CARLOS    GÓMEZ"

Crea una función que:
• Elimine espacios al inicio y final
• Ponga mayúscula inicial en cada palabra
• Elimine espacios múltiples entre palabras`,
      hints: ['función personalizada', 'Text.Trim', 'Text.Proper', 'Text.Split'],
      expectedPatterns: ['=>', 'text.proper', 'text.trim'],
      solution: `// Función personalizada reutilizable
let
    // Definir la función de estandarización
    EstandarizarNombre = (nombre as text) as text =>
        let
            // Eliminar espacios al inicio y final
            SinEspaciosExtremos = Text.Trim(nombre),
            
            // Eliminar espacios múltiples entre palabras
            Palabras = Text.Split(SinEspaciosExtremos, " "),
            PalabrasSinVacios = List.Select(Palabras, each _ <> ""),
            NombreLimpio = Text.Combine(PalabrasSinVacios, " "),
            
            // Capitalizar correctamente
            NombreEstandarizado = Text.Proper(NombreLimpio)
        in
            NombreEstandarizado,
    
    // Aplicar a los datos
    Origen = Excel.CurrentWorkbook(){[Name="Clientes"]}[Content],
    
    // Usar la función en AddColumn
    ConNombresLimpios = Table.AddColumn(
        Origen,
        "Nombre_Estandarizado",
        each EstandarizarNombre([Nombre_Original]),
        type text
    )
in
    ConNombresLimpios`,
      validationMessage: '✅ ¡Excelente! Las funciones custom permiten reutilización y consistencia.'
    }
  ]

  const currentTask = tasksContent[activeTask]

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-teal-600 to-emerald-600 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-2xl">
          <div className="bg-white/20 text-white text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full w-fit mb-4 border border-white/30">
            Laboratorio Práctico 1
          </div>
          <h1 className="text-5xl font-black tracking-tighter mb-4 leading-none">
            ETL <span className="text-yellow-300">Complejo</span>
          </h1>
          <p className="text-white/90 text-lg leading-relaxed mb-4">
            Domina transformaciones avanzadas en Power Query: merges de múltiples fuentes, 
            parámetros dinámicos, manejo de errores y funciones personalizadas en M.
          </p>
          <div className="flex items-center gap-4 text-sm font-bold text-white/80">
            <span className="flex items-center gap-2">
              <Database size={18} /> Múltiples Fuentes
            </span>
            <span className="flex items-center gap-2">
              <FileSpreadsheet size={18} /> Excel + SQL + API
            </span>
            <span className="flex items-center gap-2">
              <Globe size={18} /> M Language
            </span>
          </div>
        </div>
        <div className="absolute top-0 right-0 p-12 opacity-10 hidden md:block">
          <Database size={180} />
        </div>
      </div>

      {/* Study Timer */}
      <StudyTimer moduleId={13} moduleName="Lab: ETL Complejo" />

      {/* Progress Bar */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-black text-gray-900 uppercase tracking-tighter">Progreso del Laboratorio</h2>
          <span className="text-2xl font-black text-teal-600">{completedCount} / 5</span>
        </div>
        <div className="w-full bg-gray-100 h-4 rounded-full overflow-hidden border border-gray-200">
          <div 
            className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all duration-700 shadow-lg shadow-teal-500/20"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        {completedCount === 5 && (
          <div className="mt-4 p-4 bg-green-50 rounded-2xl border border-green-100 flex items-center gap-3 animate-bounce">
            <Trophy className="text-green-600" size={24} />
            <p className="text-sm font-black text-green-700 uppercase tracking-tighter">¡Laboratorio completado! ETL Master 🏆</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Task List Sidebar */}
        <div className="space-y-4">
          {tasksContent.map((task, idx) => (
            <div
              key={idx}
              onClick={() => setActiveTask(idx)}
              className={`p-4 rounded-2xl cursor-pointer transition-all border-2 ${
                activeTask === idx 
                  ? 'border-teal-500 bg-teal-50' 
                  : tasks[idx].completed 
                    ? 'border-green-200 bg-green-50' 
                    : 'border-gray-100 bg-white hover:border-teal-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${
                    tasks[idx].completed ? 'bg-green-500 text-white' : 'bg-gray-100'
                  }`}>
                    {tasks[idx].completed ? <CheckCircle size={20} /> : task.icon}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">Tarea {idx + 1}</p>
                    <p className="text-xs text-gray-500">{task.difficulty}</p>
                  </div>
                </div>
                {tasks[idx].completed && <CheckCircle size={20} className="text-green-500" />}
              </div>
            </div>
          ))}
        </div>

        {/* Main Task Content */}
        <div className="xl:col-span-2 space-y-6">
          <Card 
            title={`${currentTask.title}`} 
            icon={<PlayCircle size={22} className="text-teal-600" />}
            subtitle={`Dificultad: ${currentTask.difficulty}`}
          >
            <div className="space-y-6">
              {/* Description */}
              <div className="bg-teal-50/50 p-5 rounded-2xl border border-teal-100">
                <p className="text-gray-700 font-medium leading-relaxed">{currentTask.description}</p>
              </div>

              {/* Scenario */}
              <div>
                <h4 className="text-sm font-black text-gray-900 uppercase tracking-tighter mb-3 flex items-center gap-2">
                  <Target size={16} className="text-teal-600" /> Escenario
                </h4>
                <div className="bg-gray-900 rounded-xl p-5 font-mono text-sm text-gray-300 whitespace-pre-wrap">
                  {currentTask.scenario}
                </div>
              </div>

              {/* Hints */}
              <div>
                <h4 className="text-sm font-black text-gray-900 uppercase tracking-tighter mb-3">💡 Pistas</h4>
                <div className="flex flex-wrap gap-2">
                  {currentTask.hints.map((hint, i) => (
                    <span key={i} className="px-3 py-1 bg-yellow-50 text-yellow-700 rounded-full text-xs font-bold border border-yellow-100">
                      {hint}
                    </span>
                  ))}
                </div>
              </div>

              {/* Code Input */}
              <div>
                <h4 className="text-sm font-black text-gray-900 uppercase tracking-tighter mb-3">Tu Solución en M</h4>
                <textarea
                  value={tasks[activeTask].userCode}
                  onChange={(e) => {
                    const newTasks = [...tasks]
                    newTasks[activeTask].userCode = e.target.value
                    setTasks(newTasks)
                  }}
                  placeholder="Escribe tu código M aquí..."
                  className="w-full h-48 p-4 bg-gray-900 text-green-400 font-mono text-sm rounded-xl border-2 border-gray-700 focus:border-teal-500 focus:outline-none resize-none"
                  spellCheck={false}
                />
              </div>

              {/* Validation */}
              {tasks[activeTask].validated && (
                <div className={`p-4 rounded-2xl border-2 ${
                  tasks[activeTask].correct 
                    ? 'bg-green-50 border-green-200' 
                    : 'bg-red-50 border-red-200'
                }`}>
                  <p className={`font-bold ${tasks[activeTask].correct ? 'text-green-700' : 'text-red-700'}`}>
                    {tasks[activeTask].correct 
                      ? currentTask.validationMessage 
                      : '❌ Revisa tu código. Asegúrate de usar las funciones sugeridas.'}
                  </p>
                </div>
              )}

              {/* Solution (shown after validation) */}
              {tasks[activeTask].validated && tasks[activeTask].correct && (
                <div>
                  <h4 className="text-sm font-black text-gray-900 uppercase tracking-tighter mb-3">✅ Solución Oficial</h4>
                  <CodeBlock code={currentTask.solution} language="m" />
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={() => validateTask(activeTask, currentTask.expectedPatterns)}
                  className="flex-1 py-4 bg-teal-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-teal-700 transition-all shadow-lg shadow-teal-600/20"
                >
                  Validar Solución
                </button>
                {!tasks[activeTask].validated && (
                  <button
                    onClick={() => {
                      const newTasks = [...tasks]
                      newTasks[activeTask] = { ...newTasks[activeTask], validated: true, correct: true, completed: true }
                      setTasks(newTasks)
                    }}
                    className="px-6 py-4 bg-gray-100 text-gray-600 rounded-2xl font-bold text-xs hover:bg-gray-200 transition-all"
                  >
                    Ver Solución
                  </button>
                )}
              </div>
            </div>
          </Card>

          {/* Pro Tip */}
          <ProTip>
            <strong>Consejo de ETL:</strong> Siempre guarda una copia de tus consultas originales antes de hacer cambios complejos. Power Query tiene historial limitado.
          </ProTip>

          {/* Video Tutorial */}
          <Card title="Video Guía" icon={<PlayCircle size={20} />} subtitle="Demostración paso a paso">
            <VideoTutorial 
              title="Curso de Power BI (2025)"
              duration="2:20:00"
              youtubeId="vufMFnWpINo"
              description="ETL avanzado: merge de fuentes Excel, SQL y web en Power Query. Transformaciones complejas."
            />
          </Card>

          {/* Datasets */}
          <Card title="Datasets de Práctica" icon={<Database size={20} />} subtitle="Archivos para este laboratorio">
            <div className="grid grid-cols-2 gap-3">
              <DownloadDataset 
                filename="etl_ventas_multifuentes.xlsx"
                displayName="Datos Multifuentes"
                description="Excel con pestañas de ventas, clientes y productos"
                recordCount={150}
              />
              <DownloadDataset 
                filename="etl_datos_sucios.csv"
                displayName="Datos con Errores"
                description="Dataset para práctica de limpieza y manejo de errores"
                recordCount={200}
              />
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Lab1_ETLComplejo
