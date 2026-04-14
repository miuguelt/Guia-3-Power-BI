import { useState } from 'react'
import { Card } from '../components/ui/Card'
import { CodeBlock } from '../components/ui/CodeBlock'
import { VideoTutorial } from '../components/ui/VideoTutorial'
import { useToast } from '../components/ui/Toast'
import { useProgressStore } from '../store/progress'
import { 
  CheckCircle, Circle, Globe, Users, MapPin, BarChart3, 
  Target, ArrowRight, ArrowLeft, Award, BookOpen, PlayCircle
} from 'lucide-react'

// Datos de demografía mundial para el proyecto
export const demografiaData = [
  { Pais: 'China', Continente: 'Asia', Poblacion: 1425887000, EsperanzaVida: 78.6, MortalidadInfantil: 5.0 },
  { Pais: 'India', Continente: 'Asia', Poblacion: 1428627000, EsperanzaVida: 70.4, MortalidadInfantil: 25.5 },
  { Pais: 'Estados Unidos', Continente: 'América del Norte', Poblacion: 340000000, EsperanzaVida: 78.5, MortalidadInfantil: 5.4 },
  { Pais: 'Indonesia', Continente: 'Asia', Poblacion: 277500000, EsperanzaVida: 72.0, MortalidadInfantil: 16.7 },
  { Pais: 'Pakistán', Continente: 'Asia', Poblacion: 240500000, EsperanzaVida: 68.1, MortalidadInfantil: 55.0 },
  { Pais: 'Brasil', Continente: 'América del Sur', Poblacion: 216400000, EsperanzaVida: 75.9, MortalidadInfantil: 11.6 },
  { Pais: 'Nigeria', Continente: 'África', Poblacion: 223800000, EsperanzaVida: 55.0, MortalidadInfantil: 72.0 },
  { Pais: 'Bangladesh', Continente: 'Asia', Poblacion: 173100000, EsperanzaVida: 74.3, MortalidadInfantil: 22.6 },
  { Pais: 'Rusia', Continente: 'Europa', Poblacion: 144400000, EsperanzaVida: 71.3, MortalidadInfantil: 4.4 },
  { Pais: 'México', Continente: 'América del Norte', Poblacion: 128500000, EsperanzaVida: 75.0, MortalidadInfantil: 11.9 },
  { Pais: 'Japón', Continente: 'Asia', Poblacion: 123300000, EsperanzaVida: 84.8, MortalidadInfantil: 1.6 },
  { Pais: 'Etiopía', Continente: 'África', Poblacion: 126500000, EsperanzaVida: 65.0, MortalidadInfantil: 35.0 },
  { Pais: 'Filipinas', Continente: 'Asia', Poblacion: 117300000, EsperanzaVida: 72.0, MortalidadInfantil: 15.0 },
  { Pais: 'Egipto', Continente: 'África', Poblacion: 112700000, EsperanzaVida: 71.8, MortalidadInfantil: 17.0 },
  { Pais: 'Vietnam', Continente: 'Asia', Poblacion: 98800000, EsperanzaVida: 73.6, MortalidadInfantil: 16.0 },
  { Pais: 'Turquía', Continente: 'Asia', Poblacion: 86000000, EsperanzaVida: 77.7, MortalidadInfantil: 8.4 },
  { Pais: 'Irán', Continente: 'Asia', Poblacion: 89170000, EsperanzaVida: 77.3, MortalidadInfantil: 9.7 },
  { Pais: 'Alemania', Continente: 'Europa', Poblacion: 83200000, EsperanzaVida: 81.0, MortalidadInfantil: 3.2 },
  { Pais: 'Tailandia', Continente: 'Asia', Poblacion: 71800000, EsperanzaVida: 77.7, MortalidadInfantil: 6.7 },
  { Pais: 'Francia', Continente: 'Europa', Poblacion: 64700000, EsperanzaVida: 82.7, MortalidadInfantil: 3.5 },
  { Pais: 'Reino Unido', Continente: 'Europa', Poblacion: 67700000, EsperanzaVida: 81.3, MortalidadInfantil: 3.6 },
  { Pais: 'Italia', Continente: 'Europa', Poblacion: 58900000, EsperanzaVida: 83.5, MortalidadInfantil: 2.3 },
  { Pais: 'Sudáfrica', Continente: 'África', Poblacion: 60400000, EsperanzaVida: 64.1, MortalidadInfantil: 25.0 },
  { Pais: 'Tanzania', Continente: 'África', Poblacion: 67400000, EsperanzaVida: 65.0, MortalidadInfantil: 37.0 },
  { Pais: 'Kenia', Continente: 'África', Poblacion: 55100000, EsperanzaVida: 64.0, MortalidadInfantil: 32.0 },
  { Pais: 'Colombia', Continente: 'América del Sur', Poblacion: 52000000, EsperanzaVida: 77.3, MortalidadInfantil: 11.0 },
  { Pais: 'Argentina', Continente: 'América del Sur', Poblacion: 46000000, EsperanzaVida: 76.6, MortalidadInfantil: 8.4 },
  { Pais: 'Canadá', Continente: 'América del Norte', Poblacion: 40000000, EsperanzaVida: 82.9, MortalidadInfantil: 4.3 },
  { Pais: 'Australia', Continente: 'Oceanía', Poblacion: 26600000, EsperanzaVida: 83.9, MortalidadInfantil: 3.1 },
  { Pais: 'Chile', Continente: 'América del Sur', Poblacion: 19600000, EsperanzaVida: 80.2, MortalidadInfantil: 6.0 },
]

// Fases del proyecto con checklist
const fases = [
  {
    id: 1,
    titulo: 'Fase 1: Carga de Datos',
    icon: <BookOpen className="w-6 h-6" />,
    descripcion: 'Importar y verificar los datos demográficos mundiales en Power BI.',
    checks: [
      { id: 'f1c1', texto: 'Importar archivo CSV "Datos_Demografia_Mundial.csv"' },
      { id: 'f1c2', texto: 'Verificar tipos de datos: Población como número entero' },
      { id: 'f1c3', texto: 'Confirmar que Esperanza de Vida está en formato decimal' },
    ]
  },
  {
    id: 2,
    titulo: 'Fase 2: Modelado - Columna Calculada',
    icon: <BarChart3 className="w-6 h-6" />,
    descripcion: 'Crear una columna calculada para clasificar países por rango de población.',
    checks: [
      { id: 'f2c1', texto: 'Crear nueva columna calculada "Rango Poblacion"' },
      { id: 'f2c2', texto: 'Usar función SWITCH con TRUE() para múltiples condiciones' },
      { id: 'f2c3', texto: 'Verificar que los 5 rangos se aplican correctamente' },
    ],
    formulaDAX: `Rango Población = SWITCH(
    TRUE(),
    Demografia[Poblacion] <= 25000000, "0-25 M",
    Demografia[Poblacion] <= 50000000, "25-50 M",
    Demografia[Poblacion] <= 75000000, "50-75 M",
    Demografia[Poblacion] <= 100000000, "75-100 M",
    "100M+"
)`
  },
  {
    id: 3,
    titulo: 'Fase 3: Segmentadores de Datos',
    icon: <Target className="w-6 h-6" />,
    descripcion: 'Configurar filtros interactivos para explorar los datos por continente y rango.',
    checks: [
      { id: 'f3c1', texto: 'Agregar slicer para Continente (diseño horizontal)' },
      { id: 'f3c2', texto: 'Agregar slicer para Rango de Población' },
      { id: 'f3c3', texto: 'Configurar slicers para selección múltiple' },
    ]
  },
  {
    id: 4,
    titulo: 'Fase 4: Tablas y Matrices',
    icon: <Users className="w-6 h-6" />,
    descripcion: 'Crear visualizaciones tabulares con jerarquías de datos.',
    checks: [
      { id: 'f4c1', texto: 'Crear matriz con jerarquía: Continente → País' },
      { id: 'f4c2', texto: 'Incluir columnas: Población, Esperanza de Vida, Mortalidad Infantil' },
      { id: 'f4c3', texto: 'Aplicar formato numérico con separadores de miles' },
    ]
  },
  {
    id: 5,
    titulo: 'Fase 5: Visualizaciones Geográficas',
    icon: <MapPin className="w-6 h-6" />,
    descripcion: 'Construir mapas y gráficos de distribución geográfica.',
    checks: [
      { id: 'f5c1', texto: 'Crear mapa de burbujas: País en ubicación, Población en tamaño' },
      { id: 'f5c2', texto: 'Agregar tooltip con Esperanza de Vida' },
      { id: 'f5c3', texto: 'Crear treemap: Continente en grupo, Población en valor' },
    ]
  },
  {
    id: 6,
    titulo: 'Fase 6: Análisis y Conclusiones',
    icon: <Globe className="w-6 h-6" />,
    descripcion: 'Responder preguntas de análisis utilizando el dashboard construido.',
    checks: [
      { id: 'f6c1', texto: 'Identificar el país más poblado de Asia' },
      { id: 'f6c2', texto: 'Analizar correlación entre población y esperanza de vida' },
      { id: 'f6c3', texto: 'Detectar países con mortalidad infantil > 30‰' },
    ],
    ejercicios: [
      {
        pregunta: '1. ¿Cuál es el país más poblado de Asia según los datos?',
        respuesta: 'India (1,428,627,000 habitantes)',
        ayuda: 'Usa el slicer de Continente para filtrar Asia y ordena por Población.'
      },
      {
        pregunta: '2. ¿Qué relación observas entre tamaño poblacional y esperanza de vida?',
        respuesta: 'No hay correlación directa. Ej: Japón (123M) tiene alta esperanza (84.8), mientras que Nigeria (223M) tiene baja esperanza (55.0).',
        ayuda: 'Compara países grandes vs pequeños en la matriz.'
      },
      {
        pregunta: '3. ¿Qué países tienen mortalidad infantil mayor a 30 por mil?',
        respuesta: 'Nigeria (72.0), Etiopía (35.0), Tanzania (37.0), Kenia (32.0), Pakistán (55.0)',
        ayuda: 'Filtra la tabla donde Mortalidad Infantil > 30.'
      }
    ]
  }
]

const M4B_ProyectoDemografico = () => {
  const updateModuleProgress = useProgressStore((s) => s.updateModuleProgress)
  const { addToast } = useToast()
  const [faseActual, setFaseActual] = useState(0)
  const [checksCompletados, setChecksCompletados] = useState<Set<string>>(new Set())
  const [ejercicioActual, setEjercicioActual] = useState(0)
  const [mostrarRespuesta, setMostrarRespuesta] = useState<number | null>(null)

  const toggleCheck = (checkId: string) => {
    const nuevos = new Set(checksCompletados)
    if (nuevos.has(checkId)) {
      nuevos.delete(checkId)
    } else {
      nuevos.add(checkId)
    }
    setChecksCompletados(nuevos)
    
    // Verificar si la fase actual está completada
    const checksFaseActual = fases[faseActual].checks
    const completadosFase = checksFaseActual.filter(c => nuevos.has(c.id)).length
    if (completadosFase === checksFaseActual.length && faseActual < fases.length - 1) {
      // Opcional: avanzar automáticamente o mostrar notificación
    }
  }

  const faseCompletada = (faseIndex: number) => {
    const checksFase = fases[faseIndex].checks
    return checksFase.every(c => checksCompletados.has(c.id))
  }

  const progresoTotal = Math.round((checksCompletados.size / 18) * 100) // 18 checks totales

  const completarProyecto = () => {
    if (progresoTotal >= 80) {
      updateModuleProgress(11, { completed: true, quizScore: 100 })
      addToast({
        type: 'success',
        message: '¡Felicitaciones! Has completado el Proyecto Demográfico Mundial.',
        duration: 4000
      })
    }
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      {/* Header del Proyecto */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-4">
          <Globe className="w-10 h-10" />
          <h1 className="text-3xl font-bold">Proyecto: Dashboard Demográfico Mundial</h1>
        </div>
        <p className="text-lg opacity-90 mb-4">
          Guía didáctica basada en el material SENA. Construye un dashboard interactivo 
          para analizar la población, esperanza de vida y mortalidad infantil de 30 países.
        </p>
        <div className="flex items-center gap-4">
          <div className="bg-white/20 rounded-full px-4 py-2">
            <span className="font-semibold">Progreso: {progresoTotal}%</span>
          </div>
          <div className="flex-1 bg-white/20 rounded-full h-3">
            <div 
              className="bg-white h-3 rounded-full transition-all duration-500"
              style={{ width: `${progresoTotal}%` }}
            />
          </div>
        </div>
      </div>

      {/* Navegación de Fases */}
      <div className="grid grid-cols-6 gap-2">
        {fases.map((fase, index) => (
          <button
            key={fase.id}
            onClick={() => { setFaseActual(index); setEjercicioActual(0); setMostrarRespuesta(null); }}
            className={`p-3 rounded-lg text-center transition-all ${
              faseActual === index 
                ? 'bg-emerald-600 text-white shadow-lg' 
                : faseCompletada(index)
                ? 'bg-emerald-100 text-emerald-700 border-2 border-emerald-500'
                : 'bg-gray-100 hover:bg-gray-200'
            }`}
          >
            <div className="flex justify-center mb-1">{fase.icon}</div>
            <div className="text-xs font-semibold">Fase {fase.id}</div>
            {faseCompletada(index) && <CheckCircle className="w-4 h-4 mx-auto mt-1" />}
          </button>
        ))}
      </div>

      {/* Contenido de la Fase Actual */}
      <Card title={`Fase ${fases[faseActual].id}: ${fases[faseActual].titulo}`}>
        <div className="space-y-6">
          {/* Descripción */}
          <p className="text-gray-600 text-lg">{fases[faseActual].descripcion}</p>

          {/* Fórmula DAX si aplica */}
          {fases[faseActual].formulaDAX && (
            <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
              <h4 className="font-semibold text-blue-900 mb-2">Fórmula DAX a implementar:</h4>
              <CodeBlock code={fases[faseActual].formulaDAX} language="dax" copyable={true} />
            </div>
          )}

          {/* Checklist */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="font-semibold text-gray-900 mb-4">Checklist de esta fase:</h4>
            <div className="space-y-3">
              {fases[faseActual].checks.map((check) => (
                <label 
                  key={check.id}
                  className="flex items-start gap-3 cursor-pointer hover:bg-white p-2 rounded transition"
                >
                  <input
                    type="checkbox"
                    checked={checksCompletados.has(check.id)}
                    onChange={() => toggleCheck(check.id)}
                    className="mt-1 w-5 h-5 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                  />
                  <span className={`${checksCompletados.has(check.id) ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                    {check.texto}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Ejercicios de Análisis (solo Fase 6) */}
          {fases[faseActual].ejercicios && (
            <div className="bg-amber-50 rounded-lg p-6 border-l-4 border-amber-500">
              <h4 className="font-semibold text-amber-900 mb-4 flex items-center gap-2">
                <Award className="w-5 h-5" />
                Ejercicios de Análisis
              </h4>
              <div className="space-y-4">
                {fases[faseActual].ejercicios.map((ej, idx) => (
                  <div key={idx} className="bg-white rounded-lg p-4 shadow-sm">
                    <p className="font-medium text-gray-800 mb-2">{ej.pregunta}</p>
                    <button
                      onClick={() => setMostrarRespuesta(mostrarRespuesta === idx ? null : idx)}
                      className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
                    >
                      {mostrarRespuesta === idx ? 'Ocultar respuesta' : 'Ver respuesta y ayuda'}
                    </button>
                    {mostrarRespuesta === idx && (
                      <div className="mt-3 p-3 bg-emerald-50 rounded-lg">
                        <p className="text-emerald-800 font-medium">Respuesta: {ej.respuesta}</p>
                        <p className="text-emerald-600 text-sm mt-1">💡 Ayuda: {ej.ayuda}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Navegación entre fases */}
          <div className="flex justify-between pt-4 border-t">
            <button
              onClick={() => { setFaseActual(Math.max(0, faseActual - 1)); setEjercicioActual(0); setMostrarRespuesta(null); }}
              disabled={faseActual === 0}
              className="px-4 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-30 flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Anterior
            </button>
            
            {faseActual === fases.length - 1 ? (
              <button
                onClick={completarProyecto}
                disabled={progresoTotal < 80}
                className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50 flex items-center gap-2"
              >
                <Award className="w-4 h-4" />
                Completar Proyecto
              </button>
            ) : (
              <button
                onClick={() => { setFaseActual(Math.min(fases.length - 1, faseActual + 1)); setEjercicioActual(0); setMostrarRespuesta(null); }}
                className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 flex items-center gap-2"
              >
                Siguiente
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </Card>

      {/* Preview de Datos */}
      <Card title="📊 Datos Disponibles para el Proyecto">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 text-left">País</th>
                <th className="p-3 text-left">Continente</th>
                <th className="p-3 text-right">Población</th>
                <th className="p-3 text-right">Esperanza Vida</th>
                <th className="p-3 text-right">Mortalidad Infantil (‰)</th>
              </tr>
            </thead>
            <tbody>
              {demografiaData.slice(0, 10).map((pais, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="p-3 font-medium">{pais.Pais}</td>
                  <td className="p-3">{pais.Continente}</td>
                  <td className="p-3 text-right">{pais.Poblacion.toLocaleString()}</td>
                  <td className="p-3 text-right">{pais.EsperanzaVida} años</td>
                  <td className="p-3 text-right">{pais.MortalidadInfantil}‰</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-sm text-gray-500 mt-2 text-center">
            Mostrando 10 de {demografiaData.length} países. 
            <strong> Descarga el CSV completo desde la carpeta del proyecto.</strong>
          </p>
        </div>
      </Card>

      {/* Recursos Adicionales */}
      <Card title="📚 Recursos de Aprendizaje SENA" icon={<BookOpen size={20} />}>
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-blue-50 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 mb-2">Funciones DAX Clave</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• <strong>SWITCH:</strong> Clasificación múltiple</li>
              <li>• <strong>TRUE():</strong> Condiciones booleanas</li>
              <li>• <strong>FORMAT:</strong> Formato de números</li>
            </ul>
          </div>
          <div className="bg-emerald-50 rounded-lg p-4">
            <h4 className="font-semibold text-emerald-900 mb-2">Visualizaciones Incluidas</h4>
            <ul className="text-sm text-emerald-800 space-y-1">
              <li>• <strong>Slicers:</strong> Filtros interactivos</li>
              <li>• <strong>Matriz:</strong> Tabla jerárquica</li>
              <li>• <strong>Mapa:</strong> Distribución geográfica</li>
              <li>• <strong>Treemap:</strong> Jerarquía visual</li>
            </ul>
          </div>
        </div>
        
        <Card title="Video Tutorial" icon={<PlayCircle size={18} />} subtitle="Proyecto demográfico paso a paso">
          <VideoTutorial 
            title="Tutorial de Power BI: Análisis de Datos"
            duration="25:20"
            youtubeId="C8HatpMK9Hw"
            description="Dashboard demográfico completo con mapas, filtros y análisis de población."
          />
        </Card>
      </Card>
    </div>
  )
}

export default M4B_ProyectoDemografico
