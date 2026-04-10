import { FC, useState, useEffect, useRef } from 'react'
import { Copy, Check } from 'lucide-react'
import { useToast } from './Toast'

// Prism se carga dinámicamente para evitar problemas de bundling
let Prism: typeof import('prismjs') | null = null

const loadPrism = async () => {
  if (Prism) return Prism
  try {
    const prismModule = await import('prismjs')
    Prism = prismModule.default || prismModule
    
    // Cargar lenguajes dinámicamente
    await Promise.all([
      // @ts-ignore - prismjs components don't have type declarations
      import('prismjs/components/prism-sql'),
      // @ts-ignore - prismjs components don't have type declarations
      import('prismjs/components/prism-powershell'),
      // @ts-ignore - prismjs components don't have type declarations
      import('prismjs/components/prism-json'),
      // @ts-ignore - prismjs components don't have type declarations
      import('prismjs/components/prism-javascript'),
      // @ts-ignore - prismjs components don't have type declarations
      import('prismjs/components/prism-typescript'),
      // @ts-ignore - prismjs components don't have type declarations
      import('prismjs/components/prism-markdown'),
      // @ts-ignore - prismjs components don't have type declarations
      import('prismjs/components/prism-python'),
      // @ts-ignore - prismjs components don't have type declarations
      import('prismjs/components/prism-bash')
    ])
    
    return Prism
  } catch (e) {
    console.warn('Failed to load Prism:', e)
    return null
  }
}

interface CodeBlockProps {
  code: string
  language?: string
  title?: string
  copyable?: boolean
}

// Mapeo de lenguajes personalizados a lenguajes Prism existentes
const languageMap: Record<string, string> = {
  'dax': 'sql',        // DAX usa sintaxis similar a SQL
  'm': 'python',       // Power Query M usa sintaxis similar a Python
  'powerquery': 'python',
  'power-query': 'python',
  'sql': 'sql',
  'powershell': 'powershell',
  'json': 'json',
  'javascript': 'javascript',
  'typescript': 'typescript',
  'markdown': 'markdown',
  'python': 'python',
  'bash': 'bash',
  'shell': 'bash',
  'plaintext': 'plaintext',
  'text': 'plaintext'
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  language = 'dax',
  title,
  copyable = true
}) => {
  const [copied, setCopied] = useState(false)
  const { addToast } = useToast()
  const codeRef = useRef<HTMLElement>(null)

  const mappedLanguage = languageMap[language.toLowerCase()] || 'plaintext'

  useEffect(() => {
    let mounted = true
    
    const highlight = async () => {
      const prism = await loadPrism()
      if (!mounted || !prism || !codeRef.current) return
      
      try {
        if (prism.highlightElement) {
          prism.highlightElement(codeRef.current)
        }
      } catch (e) {
        console.warn('Prism highlight failed:', e)
      }
    }
    
    highlight()
    
    return () => {
      mounted = false
    }
  }, [code, mappedLanguage])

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
    <div className="my-4 rounded-lg overflow-hidden bg-gray-900 border border-gray-800">
      {title && (
        <div className="bg-gray-800 px-4 py-2 text-sm text-gray-300 font-mono flex items-center justify-between">
          <span>{title}</span>
          <span className="text-xs text-gray-500 uppercase">{language}</span>
        </div>
      )}
      <div className="relative">
        <pre className="p-4 overflow-x-auto !bg-gray-900 !m-0">
          <code
            ref={codeRef}
            className={`language-${mappedLanguage} !bg-gray-900 !text-gray-100`}
          >
            {code}
          </code>
        </pre>
        {copyable && (
          <button
            onClick={handleCopy}
            className="absolute top-3 right-3 p-2 bg-gray-700/80 hover:bg-gray-600 rounded-lg text-gray-300 transition-all border border-gray-600/50 shadow-lg"
            title="Copiar código"
          >
            {copied ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
          </button>
        )}
      </div>
    </div>
  )
}
