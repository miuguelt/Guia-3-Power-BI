import { useState, useMemo } from 'react'
import { FC } from 'react'
import { ventasData, productosData } from '../../data/novatech'
import { Search } from 'lucide-react'

export const DataTableViewer: FC = () => {
  const [selectedTable, setSelectedTable] = useState<'ventas' | 'productos'>('ventas')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState<string>('')
  const [sortDesc, setSortDesc] = useState(false)

  const tables: Record<string, { name: string; description: string; data: any[]; columns: string[] }> = {
    ventas: {
      name: 'Tabla Ventas',
      description: '60 transacciones con información de ventas',
      data: ventasData as any[],
      columns: ['ID_Venta', 'Fecha', 'ID_Producto', 'Cantidad', 'Precio_Unitario', 'Descuento_Porcentaje'],
    },
    productos: {
      name: 'Tabla Productos',
      description: '10 productos de NovaTech',
      data: productosData as any[],
      columns: ['ID_Producto', 'Nombre_Producto', 'Categoría', 'Costo_Produccion', 'Margen_Objetivo'],
    },
  }

  const currentTable = tables[selectedTable]

  const filteredData = useMemo(() => {
    let result: any[] = currentTable.data

    if (searchTerm) {
      result = result.filter((row: any) =>
        Object.values(row).some((val) =>
          String(val).toLowerCase().includes(searchTerm.toLowerCase())
        )
      )
    }

    if (sortBy) {
      result = [...result].sort((a: any, b: any) => {
        const aVal = a[sortBy]
        const bVal = b[sortBy]
        const comparison = aVal > bVal ? 1 : -1
        return sortDesc ? -comparison : comparison
      })
    }

    return result
  }, [currentTable, searchTerm, sortBy, sortDesc])

  const handleSort = (column: string) => {
    if (sortBy === column) {
      setSortDesc(!sortDesc)
    } else {
      setSortBy(column)
      setSortDesc(false)
    }
  }

  return (
    <div className="space-y-4">
      {/* Encabezado */}
      <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
        <h3 className="font-semibold text-purple-900 mb-2">Visor de Datos — Explora NovaTech</h3>
        <p className="text-sm text-purple-800">
          Selecciona una tabla y busca, filtra u ordena los datos. Así es como ves tus datos en Vista de Datos de Power BI.
        </p>
      </div>

      {/* Selector de tabla */}
      <div className="flex gap-2">
        {Object.entries(tables).map(([key, value]) => (
          <button
            key={key}
            onClick={() => {
              setSelectedTable(key as any)
              setSearchTerm('')
              setSortBy('')
            }}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              selectedTable === key
                ? 'bg-novatech-primary text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {value.name}
          </button>
        ))}
      </div>

      {/* Info tabla */}
      <div className="bg-blue-50 p-3 rounded text-sm text-blue-800 border-l-4 border-blue-400">
        <p><strong>{currentTable.name}</strong> — {currentTable.description}</p>
        <p className="mt-1">Total de registros: <strong>{currentTable.data.length}</strong></p>
      </div>

      {/* Buscar */}
      <div className="relative">
        <Search className="absolute left-3 top-3 text-gray-400" size={18} />
        <input
          type="text"
          placeholder="Buscar en esta tabla..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input-field pl-10"
        />
      </div>

      {/* Tabla */}
      <div className="overflow-x-auto border border-gray-200 rounded-lg">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 border-b">
            <tr>
              {currentTable.columns.map((col) => (
                <th
                  key={col}
                  onClick={() => handleSort(col)}
                  className="px-4 py-2 text-left font-semibold text-gray-900 cursor-pointer hover:bg-gray-200 transition"
                >
                  <div className="flex items-center gap-2">
                    {col}
                    {sortBy === col && (
                      <span className="text-novatech-primary">{sortDesc ? '↓' : '↑'}</span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredData.slice(0, 20).map((row: any, idx: number) => (
              <tr
                key={idx}
                className={`border-b ${
                  idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                } hover:bg-blue-50 transition`}
              >
                {currentTable.columns.map((col) => (
                  <td key={col} className="px-4 py-2">
                    {typeof row[col] === 'number'
                      ? row[col].toLocaleString('es-CO', {
                          minimumFractionDigits: 0,
                          maximumFractionDigits: 2,
                        })
                      : String(row[col])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredData.length > 20 && (
        <p className="text-xs text-gray-500 text-center">
          Mostrando 20 de {filteredData.length} registros. Usa búsqueda para filtrar.
        </p>
      )}

      {filteredData.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500">
            No se encontraron resultados para "<strong>{searchTerm}</strong>"
          </p>
        </div>
      )}

      {/* Tips */}
      <div className="bg-yellow-50 p-3 rounded text-xs text-yellow-800 border-l-4 border-yellow-400">
        <p className="font-semibold mb-1">💡 Funcionalidades:</p>
        <ul className="list-disc list-inside space-y-1">
          <li>Busca por cualquier valor (prueba "Laptop", "2024-01", etc.)</li>
          <li>Haz clic en encabezados para ordenar por columna</li>
          <li>En Power BI, aquí también puedes crear columnas calculadas y transformar datos</li>
        </ul>
      </div>
    </div>
  )
}
