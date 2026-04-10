import { FC } from 'react'
import { Download, FileSpreadsheet, CheckCircle } from 'lucide-react'
import { useToast } from './Toast'

interface DownloadDatasetProps {
  filename: string
  displayName: string
  description?: string
  recordCount?: number
  fileType?: 'CSV' | 'Excel'
}

export const DownloadDataset: React.FC<DownloadDatasetProps> = ({
  filename,
  displayName,
  description,
  recordCount,
  fileType = 'CSV'
}) => {
  const { addToast } = useToast()

  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = `/datasets/${filename}`
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    addToast({
      type: 'success',
      message: `Descargado: ${displayName}`,
      duration: 3000
    })
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 hover:border-blue-300 hover:shadow-sm transition">
      <div className="flex items-start gap-3">
        <div className="p-2 bg-blue-50 rounded-lg">
          <FileSpreadsheet size={20} className="text-blue-600" />
        </div>
        
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-gray-900 text-sm truncate">{displayName}</h4>
          {description && (
            <p className="text-xs text-gray-500 mt-1">{description}</p>
          )}
          
          <div className="flex items-center gap-3 mt-2">
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
              {fileType}
            </span>
            {recordCount && (
              <span className="text-xs text-gray-500">
                {recordCount} registros
              </span>
            )}
          </div>
        </div>

        <button
          onClick={handleDownload}
          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
          title="Descargar"
        >
          <Download size={18} />
        </button>
      </div>
    </div>
  )
}
