import { useState } from 'react'
import { FC } from 'react'
import { AlertCircle, Key, Settings } from 'lucide-react'

/**
 * PowerBIViewer — Placeholder para Power BI Embedded
 *
 * Este componente muestra cómo integrar Power BI Embedded en la plataforma.
 * Para usarlo en producción, necesitas:
 * 1. Workspace ID de Power BI
 * 2. Report ID
 * 3. Client ID (Azure AD)
 * 4. Client Secret
 *
 * Referencias:
 * - https://learn.microsoft.com/en-us/power-bi/developer/embedded/embedded-analytics-power-bi
 * - Paquete: powerbi-client-react
 */

interface PowerBIViewerProps {
  title?: string
  subtitle?: string
}

export const PowerBIViewer: FC<PowerBIViewerProps> = ({
  title = 'Dashboards de Ejemplo — Power BI Embedded',
  subtitle = 'Aquí aparecerían los dashboards de ejemplo una vez configurados'
}) => {
  const [showSetup, setShowSetup] = useState(true)

  return (
    <div className="space-y-4">
      {/* Encabezado */}
      <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
        <h3 className="font-semibold text-purple-900 mb-2">{title}</h3>
        <p className="text-sm text-purple-800">{subtitle}</p>
      </div>

      {showSetup ? (
        <>
          {/* Setup Guide */}
          <div className="bg-orange-50 border-l-4 border-orange-400 p-4 rounded-lg">
            <div className="flex gap-3">
              <AlertCircle className="text-orange-600 flex-shrink-0 mt-0.5" size={20} />
              <div className="flex-1">
                <h4 className="font-semibold text-orange-900 mb-2">
                  ⚙️ Configuración Requerida
                </h4>
                <p className="text-sm text-orange-800 mb-4">
                  Power BI Embedded no está configurado. Para habilitar dashboards embebidos,
                  necesitas credenciales de Azure AD y Power BI Service.
                </p>

                <div className="space-y-3">
                  {/* Step 1 */}
                  <div className="bg-white p-3 rounded border border-orange-200">
                    <h5 className="font-semibold text-orange-900 mb-2">
                      Paso 1: Crear Aplicación en Azure AD
                    </h5>
                    <ol className="text-xs text-orange-800 space-y-1 list-decimal list-inside">
                      <li>Ve a portal.azure.com</li>
                      <li>Azure Active Directory → App registrations → New registration</li>
                      <li>Copia: <code className="bg-gray-100 px-1">Client ID</code> y{' '}
                        <code className="bg-gray-100 px-1">Tenant ID</code>
                      </li>
                      <li>Crea un Client Secret → copia el valor</li>
                    </ol>
                  </div>

                  {/* Step 2 */}
                  <div className="bg-white p-3 rounded border border-orange-200">
                    <h5 className="font-semibold text-orange-900 mb-2">
                      Paso 2: Obtener IDs de Power BI
                    </h5>
                    <ol className="text-xs text-orange-800 space-y-1 list-decimal list-inside">
                      <li>Ve a app.powerbi.com</li>
                      <li>Abre un workspace → Más opciones → Ver todo</li>
                      <li>Copia el Workspace ID de la URL</li>
                      <li>Abre un reporte → Copia el Report ID de la URL</li>
                    </ol>
                  </div>

                  {/* Step 3 */}
                  <div className="bg-white p-3 rounded border border-orange-200">
                    <h5 className="font-semibold text-orange-900 mb-2">
                      Paso 3: Guardar en Variables de Entorno
                    </h5>
                    <code className="text-xs bg-gray-900 text-green-400 p-2 rounded block overflow-x-auto mb-2">
{`VITE_POWERBI_CLIENT_ID=tu_client_id
VITE_POWERBI_TENANT_ID=tu_tenant_id
VITE_POWERBI_WORKSPACE_ID=tu_workspace_id
VITE_POWERBI_REPORT_ID=tu_report_id`}
                    </code>
                    <p className="text-xs text-orange-700 italic">
                      Archivo: .env.local en la raíz del proyecto
                    </p>
                  </div>

                  {/* Step 4 */}
                  <div className="bg-white p-3 rounded border border-orange-200">
                    <h5 className="font-semibold text-orange-900 mb-2">
                      Paso 4: Instalar Paquete
                    </h5>
                    <code className="text-xs bg-gray-900 text-green-400 p-2 rounded block">
                      npm install powerbi-client-react
                    </code>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Features cuando esté configurado */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h4 className="font-semibold text-blue-900 mb-2">📊 Características de Embedded</h4>
              <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
                <li>Dashboards en vivo</li>
                <li>Reportes interactivos</li>
                <li>Sincronización en tiempo real</li>
                <li>Sin necesidad de Power BI Service</li>
                <li>Embebidos en cualquier aplicación</li>
              </ul>
            </div>

            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <h4 className="font-semibold text-green-900 mb-2">✅ Beneficios</h4>
              <ul className="text-sm text-green-800 space-y-1 list-disc list-inside">
                <li>Enseña con datos reales</li>
                <li>Experiencia profesional</li>
                <li>Integración completa</li>
                <li>API programable</li>
                <li>Sin costos adicionales*</li>
              </ul>
            </div>
          </div>

          <div className="text-xs text-gray-600 italic">
            *Requiere licencia Power BI Premium o capacidad Embedded
          </div>

          <button
            onClick={() => setShowSetup(false)}
            className="w-full btn-primary py-3"
          >
            Saltear configuración (Ver componente vacío)
          </button>
        </>
      ) : (
        <>
          {/* Placeholder cuando está vacío */}
          <div className="aspect-video bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center">
            <div className="text-center">
              <div className="text-5xl mb-3">📊</div>
              <p className="text-gray-600 font-semibold mb-1">Espacio reservado para Power BI Embedded</p>
              <p className="text-xs text-gray-500 mb-4">
                Los reportes aparecerán aquí una vez configurados
              </p>
              <button
                onClick={() => setShowSetup(true)}
                className="text-sm btn-secondary"
              >
                Ver instrucciones de setup
              </button>
            </div>
          </div>

          {/* Código de ejemplo */}
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <h4 className="font-semibold text-gray-900 mb-2">Código de Integración (Ejemplo)</h4>
            <code className="text-xs bg-gray-900 text-green-400 p-3 rounded block overflow-x-auto whitespace-pre-wrap break-words">
{`import { PowerBIEmbed } from 'powerbi-client-react'
import { models } from 'powerbi-client'

<PowerBIEmbed
  embedConfig={{
    type: 'report',
    id: import.meta.env.VITE_POWERBI_REPORT_ID,
    embedUrl: \`https://app.powerbi.com/reportEmbed\`,
    accessToken: powerbiToken,
    tokenType: models.TokenType.Aad,
    permissions: models.Permissions.All,
    settings: {
      panes: { filters: { expanded: false } },
      background: models.BackgroundType.White,
    }
  }}
/>`}
            </code>
          </div>

          {/* Recursos */}
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h4 className="font-semibold text-blue-900 mb-2">📚 Recursos</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>
                📖{' '}
                <a
                  href="https://learn.microsoft.com/en-us/power-bi/developer/embedded/embedded-analytics-power-bi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-blue-600"
                >
                  Documentación oficial Power BI Embedded
                </a>
              </li>
              <li>
                📖{' '}
                <a
                  href="https://github.com/microsoft/PowerBI-React"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-blue-600"
                >
                  Repositorio powerbi-client-react
                </a>
              </li>
              <li>
                📖{' '}
                <a
                  href="https://learn.microsoft.com/en-us/power-bi/developer/embedded/get-started"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-blue-600"
                >
                  Guía de inicio rápido
                </a>
              </li>
            </ul>
          </div>
        </>
      )}
    </div>
  )
}
