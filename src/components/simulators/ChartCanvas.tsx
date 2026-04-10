import { useState } from 'react'
import { FC } from 'react'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { RotateCw } from 'lucide-react'

export const ChartCanvas: FC = () => {
  const [chartType, setChartType] = useState<'bar' | 'line' | 'pie'>('bar')

  // Datos de ejemplo basados en NovaTech
  const ventasPorCategoria = [
    { name: 'Computadores', ventas: 12500000, unidades: 8 },
    { name: 'Monitores', ventas: 4800000, unidades: 4 },
    { name: 'Accesorios', ventas: 1500000, unidades: 25 },
    { name: 'Almacenamiento', ventas: 250000, unidades: 1 },
  ]

  const ventasPorMes = [
    { mes: 'Enero', ventas: 2100000, meta: 2000000 },
    { mes: 'Febrero', ventas: 1800000, meta: 2000000 },
    { mes: 'Marzo', ventas: 3200000, meta: 2000000 },
    { mes: 'Abril', ventas: 2900000, meta: 2500000 },
    { mes: 'Mayo', ventas: 2100000, meta: 2000000 },
    { mes: 'Junio', ventas: 3100000, meta: 2500000 },
  ]

  const COLORS = ['#2E86AB', '#A23B72', '#F18F01', '#C73E1D', '#44BBA4']

  const chartConfigs = {
    bar: {
      name: 'Gráfico de Barras',
      description: 'Ideal para comparar categorías',
      data: ventasPorCategoria,
    },
    line: {
      name: 'Gráfico de Líneas',
      description: 'Ideal para tendencias en el tiempo',
      data: ventasPorMes,
    },
    pie: {
      name: 'Gráfico Dona',
      description: 'Ideal para composición/partes de un total',
      data: ventasPorCategoria,
    },
  }

  const config = chartConfigs[chartType]

  return (
    <div className="space-y-4">
      {/* Encabezado */}
      <div className="bg-green-50 p-4 rounded-lg border border-green-200">
        <h3 className="font-semibold text-green-900 mb-2">Canvas de Gráficos — Visualiza Datos NovaTech</h3>
        <p className="text-sm text-green-800">
          Selecciona un tipo de gráfico para ver cómo se visualizan los datos. En Power BI real, crearías estos con drag-and-drop.
        </p>
      </div>

      {/* Selector de tipo */}
      <div className="flex gap-2 flex-wrap">
        {Object.entries(chartConfigs).map(([key, value]) => (
          <button
            key={key}
            onClick={() => setChartType(key as any)}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              chartType === key
                ? 'bg-novatech-primary text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {value.name}
          </button>
        ))}
      </div>

      {/* Info actual */}
      <div className="bg-blue-50 p-3 rounded text-sm text-blue-800 border-l-4 border-blue-400">
        <p><strong>Tipo actual:</strong> {config.name}</p>
        <p>{config.description}</p>
      </div>

      {/* Canvas del gráfico */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 flex justify-center min-h-96">
        {chartType === 'bar' && (
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={ventasPorCategoria}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value) => `$${(value as number).toLocaleString()}`} />
              <Legend />
              <Bar dataKey="ventas" fill="#2E86AB" name="Ventas (COP)" />
            </BarChart>
          </ResponsiveContainer>
        )}

        {chartType === 'line' && (
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={ventasPorMes}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mes" />
              <YAxis />
              <Tooltip formatter={(value) => `$${(value as number).toLocaleString()}`} />
              <Legend />
              <Line type="monotone" dataKey="ventas" stroke="#2E86AB" name="Ventas Reales" strokeWidth={2} />
              <Line type="monotone" dataKey="meta" stroke="#F18F01" name="Meta" strokeWidth={2} strokeDasharray="5 5" />
            </LineChart>
          </ResponsiveContainer>
        )}

        {chartType === 'pie' && (
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={ventasPorCategoria}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={120}
                paddingAngle={5}
                dataKey="ventas"
              >
                {ventasPorCategoria.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `$${(value as number).toLocaleString()}`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Tabla de datos */}
      <div>
        <p className="text-xs font-semibold text-gray-600 mb-2">Datos del Gráfico:</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead className="bg-gray-100">
              <tr>
                {chartType === 'line' 
                  ? Object.keys(ventasPorMes[0] || {}).map((key) => (
                      <th key={key} className="border p-2 text-left font-semibold">{key}</th>
                    ))
                  : Object.keys(ventasPorCategoria[0] || {}).map((key) => (
                      <th key={key} className="border p-2 text-left font-semibold">{key}</th>
                    ))
                }
              </tr>
            </thead>
            <tbody>
              {(chartType === 'line' ? ventasPorMes : ventasPorCategoria).map((row, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  {Object.values(row).map((val, colIdx) => (
                    <td key={colIdx} className="border p-2">
                      {typeof val === 'number' ? `$${val.toLocaleString()}` : val}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tips */}
      <div className="bg-yellow-50 p-3 rounded text-xs text-yellow-800 border-l-4 border-yellow-400">
        <p className="font-semibold mb-1">💡 Cómo crear esto en Power BI Desktop:</p>
        <ol className="list-decimal list-inside space-y-1">
          <li>Haz clic en tipo de gráfico (Barras, Líneas, etc.)</li>
          <li>Arrastra campos al panel de Campos (Eje X, Valores, Leyenda)</li>
          <li>El gráfico se dibuja automáticamente con tus datos</li>
          <li>Formatea colores, títulos, etiquetas en Formato Visual</li>
        </ol>
      </div>
    </div>
  )
}
