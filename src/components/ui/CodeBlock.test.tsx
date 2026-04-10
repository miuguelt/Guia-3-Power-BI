import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { CodeBlock } from './CodeBlock'
import { ToastProvider } from './Toast'

// Mock clipboard
Object.assign(navigator, {
  clipboard: {
    writeText: vi.fn(),
  },
})

const renderWithToast = (ui: React.ReactElement) => {
  return render(<ToastProvider>{ui}</ToastProvider>)
}

describe('CodeBlock', () => {
  it('renders code with correct language label', () => {
    const { container } = renderWithToast(
      <CodeBlock code="SUM(Ventas[Monto])" language="dax" title="Ejemplo DAX" />
    )

    expect(screen.getByText('Ejemplo DAX')).toBeInTheDocument()
    expect(container.textContent).toContain('dax')
    expect(container.querySelector('code')).toBeInTheDocument()
  })

  it('copies code to clipboard when copy button is clicked', async () => {
    const code = 'SUM(Ventas[Monto])'
    renderWithToast(<CodeBlock code={code} language="dax" />)

    const copyButton = screen.getByTitle('Copiar código')
    fireEvent.click(copyButton)

    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(code)
  })

  it('renders without title when not provided', () => {
    const { container } = renderWithToast(<CodeBlock code="test" language="sql" />)

    // Language label is not shown when there's no title
    expect(container.querySelector('.bg-gray-800')).not.toBeInTheDocument()
    expect(container.querySelector('code')).toBeInTheDocument()
  })

  it('applies correct CSS classes for styling', () => {
    const { container } = renderWithToast(
      <CodeBlock code="test" language="python" title="Test" />
    )

    expect(container.querySelector('.bg-gray-900')).toBeInTheDocument()
    expect(container.querySelector('pre')).toBeInTheDocument()
    expect(container.querySelector('code')).toBeInTheDocument()
    expect(container.querySelector('.bg-gray-800')).toBeInTheDocument() // Title bar
  })
})
