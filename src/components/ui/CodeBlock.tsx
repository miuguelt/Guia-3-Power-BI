import { FC, useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { useToast } from './Toast'

interface CodeBlockProps {
  code: string
  language?: string
  title?: string
  copyable?: boolean
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  language = 'dax',
  title,
  copyable = true
}) => {
  const [copied, setCopied] = useState(false)
  const { addToast } = useToast()

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    addToast({
      type: 'success',
      message: 'Código copiado al portapapeles',
      duration: 2000
    })
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="my-4 rounded-lg overflow-hidden bg-gray-900">
      {title && (
        <div className="bg-gray-800 px-4 py-2 text-sm text-gray-300 font-mono">
          {title}
        </div>
      )}
      <div className="relative">
        <pre className="p-4 overflow-x-auto">
          <code className={`language-${language}`}>{code}</code>
        </pre>
        {copyable && (
          <button
            onClick={handleCopy}
            className="absolute top-4 right-4 p-2 bg-gray-700 hover:bg-gray-600 rounded text-gray-300 transition"
            title="Copiar código"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>
        )}
      </div>
    </div>
  )
}
