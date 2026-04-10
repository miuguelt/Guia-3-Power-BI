# 🔌 Integración de Power BI Embedded

## Introducción

`PowerBIViewer.tsx` es un componente listo para integrar dashboards embebidos de Power BI en la plataforma educativa. Este documento explica cómo configurarlo y usarlo.

---

## ¿Por Qué Power BI Embedded?

### **Sin Embedded (Estado Actual)**
- ✅ Simuladores educativos (DAX Editor, Chart Canvas)
- ✅ Ejemplos de conceptos
- ❌ No hay dashboards "reales" de Power BI
- ❌ Estudiantes deben créer sus propios en Power BI Desktop

### **Con Embedded (Potencial)**
- ✅ Dashboards vivos dentro de la plataforma
- ✅ Ejemplos profesionales en tiempo real
- ✅ Aprendizaje más inmersivo
- ✅ Comparar con sus propios trabajos
- ✅ Profesional para portfolio

---

## Requisitos Previos

### **1. Cuenta de Azure AD**
- Microsoft account (trabajo o personal)
- Acceso a portal.azure.com
- Permisos para crear registros de aplicación

### **2. Power BI Service**
- Suscripción Power BI (Free o Pro)
- Workspace en Power BI
- Al menos 1 reporte publicado

### **3. Licencia (Opcional)**
- **Para desarrollo:** Power BI Free
- **Para producción:** Power BI Premium o Embedded Capacity
- (Sin estos, los usuarios necesitan licencia Power BI Pro)

---

## Paso 1: Crear Aplicación en Azure AD

1. Ve a **portal.azure.com**

2. Azure Active Directory → **App registrations** → **New registration**
   ```
   Nombre: "NovaTech Power BI Embedded"
   Tipos de cuenta: Accounts in this org directory
   Redirect URI: http://localhost:5173 (dev)
   ```

3. Copia estos valores:
   - **Client ID** (Application ID)
   - **Tenant ID** (Directory ID)

4. Certificados & secretos → **New client secret**
   - Copia el valor completo (no lo volverás a ver)
   - Guárdalo seguro

5. API permissions:
   - Add permission → Power BI Service
   - Delegated permissions: `Report.ReadWrite.All`
   - Application permissions: `Report.ReadWrite.All` (si usas app-owns-data)

---

## Paso 2: Obtener IDs de Power BI

1. Ve a **app.powerbi.com**

2. Abre un workspace:
   - Copia la URL
   - `workspace_id` está entre `/groups/` y `/reports` o `/dashboards`
   ```
   https://app.powerbi.com/groups/12345678-1234-1234-1234-123456789012/reports/...
                              ↑ workspace_id
   ```

3. Abre un reporte:
   - Copia la URL
   - `report_id` está al final
   ```
   https://app.powerbi.com/groups/.../reports/87654321-4321-4321-4321-210987654321
                                                ↑ report_id
   ```

---

## Paso 3: Configurar Variables de Entorno

Crea o edita `.env.local` en la raíz del proyecto:

```env
# Azure AD Credentials
VITE_POWERBI_CLIENT_ID=your_client_id_here
VITE_POWERBI_TENANT_ID=your_tenant_id_here

# Power BI IDs
VITE_POWERBI_WORKSPACE_ID=your_workspace_id_here
VITE_POWERBI_REPORT_ID=your_report_id_here

# Authentication (para server-side)
POWERBI_CLIENT_SECRET=your_client_secret_here

# Optional: Ambiente
VITE_POWERBI_ENV=development
```

**⚠️ Importante:**
- Nunca commitees `.env.local`
- El `.gitignore` ya lo excluye
- Las variables `VITE_*` son públicas (accesibles en el navegador)
- `POWERBI_CLIENT_SECRET` debe ser solo server-side (en `server/.env`)

---

## Paso 4: Instalar Paquete

```bash
npm install powerbi-client-react powerbi-client
```

Esto actualiza `package.json` y `package-lock.json`.

---

## Paso 5: Integrar el Componente

### **Opción A: Usar PowerBIViewer como está**

```tsx
import { PowerBIViewer } from '../components/simulators/PowerBIViewer'

export default function MyPage() {
  return <PowerBIViewer />
}
```

El componente:
- ✅ Muestra instrucciones de setup
- ✅ Muestra código de ejemplo
- ✅ Botón "Saltear configuración" para ver placeholder
- ✅ Links a documentación oficial

### **Opción B: Integrar Dashboard Embebido Personalizado**

Después de configurar credenciales, crea un archivo `PowerBIEmbed.tsx`:

```tsx
import React, { useEffect, useState } from 'react'
import { PowerBIEmbed } from 'powerbi-client-react'
import { models } from 'powerbi-client'

export const PowerBIEmbed: React.FC = () => {
  const [accessToken, setAccessToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getAccessToken = async () => {
      try {
        // Opción 1: User-owns-data (usuario inicia sesión)
        const response = await fetch('/api/powerbi/token', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' }
        })
        const data = await response.json()
        setAccessToken(data.token)
      } catch (error) {
        console.error('Error getting token:', error)
      } finally {
        setLoading(false)
      }
    }

    getAccessToken()
  }, [])

  if (loading) return <div>Cargando dashboard...</div>

  return (
    <PowerBIEmbed
      embedConfig={{
        type: 'report',
        id: import.meta.env.VITE_POWERBI_REPORT_ID,
        embedUrl: `https://app.powerbi.com/reportEmbed`,
        accessToken: accessToken!,
        tokenType: models.TokenType.Aad,
        permissions: models.Permissions.Read,
        settings: {
          panes: {
            filters: { expanded: false, visible: true },
            pageNavigation: { visible: true }
          },
          background: models.BackgroundType.White
        }
      }}
      eventHandlers={new Map([
        ['loaded', () => console.log('Dashboard cargado')],
        ['error', (error) => console.error('Error en dashboard:', error)]
      ])}
      cssClassName="power-bi-embed"
    />
  )
}
```

Estilos en `index.css`:

```css
.power-bi-embed {
  width: 100%;
  height: 600px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
}
```

### **Opción C: Integrar en un Módulo Específico**

Ejemplo: Agregar a `M4_VizBasicas.tsx`:

```tsx
import { PowerBIViewer } from '../components/simulators/PowerBIViewer'

export default function M4() {
  return (
    <div className="p-8 space-y-8">
      {/* ...contenido existente... */}

      <Card title="📊 Ejemplos en Vivo" icon="✨">
        <p className="text-gray-700 mb-4">
          Estos son dashboards reales creados con Power BI, embebidos en la plataforma.
          Observa cómo se aplican los conceptos que aprendiste.
        </p>
        <PowerBIViewer
          title="Dashboard: Ventas por Categoría"
          subtitle="Reporte profesional de análisis de ventas"
        />
      </Card>
    </div>
  )
}
```

---

## Server-Side: Obtener Token (Opcional)

Si implementas user-owns-data, necesitas un endpoint para obtener tokens:

**`server/routes/powerbi.js`:**

```javascript
import express from 'express'
import axios from 'axios'

const router = express.Router()

router.post('/powerbi/token', async (req, res) => {
  try {
    const response = await axios.post(
      `https://login.microsoftonline.com/${process.env.VITE_POWERBI_TENANT_ID}/oauth2/v2.0/token`,
      {
        client_id: process.env.VITE_POWERBI_CLIENT_ID,
        client_secret: process.env.POWERBI_CLIENT_SECRET,
        grant_type: 'client_credentials',
        scope: 'https://analysis.windows.net/.default'
      }
    )

    res.json({
      token: response.data.access_token,
      expiresIn: response.data.expires_in
    })
  } catch (error) {
    console.error('Error getting Power BI token:', error)
    res.status(500).json({ error: 'Failed to get token' })
  }
})

export default router
```

---

## Flujos de Autenticación

### **Flujo 1: User-Owns-Data (Recomendado para educación)**
```
Estudiante → Login en plataforma
          → Backend obtiene token con app secret
          → Token enviado al navegador
          → Frontend renderiza dashboard
          → Estudiante ve dashboard sin necesitar Power BI Pro
```

**Ventajas:**
- ✅ Una suscripción Power BI para múltiples usuarios
- ✅ Más económico
- ✅ Estudiantes no necesitan licencia

**Requisitos:**
- App tiene credential secreta (server-side)
- Endpoint `/api/powerbi/token`

### **Flujo 2: App-Owns-Data (Para producción)**
```
App → Autentica con Azure AD
   → Obtiene token long-lived
   → Renderiza dashboard para cualquiera (sin login Power BI)
   → Ideal para SaaS multi-tenant
```

**Ventajas:**
- ✅ Capacidad Embedded dedicada
- ✅ Escalable
- ✅ Multi-tenant

**Requisitos:**
- Power BI Premium capacity ($4,995 USD/mes)

---

## Testing Local

### **1. Verificar credenciales**

```bash
curl -X POST https://login.microsoftonline.com/YOUR_TENANT_ID/oauth2/v2.0/token \
  -d "client_id=YOUR_CLIENT_ID" \
  -d "client_secret=YOUR_CLIENT_SECRET" \
  -d "grant_type=client_credentials" \
  -d "scope=https://analysis.windows.net/.default"
```

Deberías obtener un `access_token`.

### **2. Probar endpoint local**

```bash
curl -X POST http://localhost:3001/api/powerbi/token
```

Deberías obtener `{ token: "...", expiresIn: 3600 }`.

### **3. Abrir en navegador**

```
http://localhost:5173
→ Navega a página con PowerBIViewer
→ Deberías ver el dashboard embebido (si credenciales son correctas)
```

---

## Troubleshooting

| Problema | Causa | Solución |
|----------|-------|----------|
| "Client_id not found" | Credenciales incorrectas | Verifica `.env.local` |
| "Access denied" | Permisos insuficientes | Comprueba API permissions en Azure AD |
| "Report not found" | Report ID incorrecto | Verifica workspace y report IDs |
| Token expirado | Token tiene TTL de 1 hora | Implementa refresh token logic |
| CORS error | Backend no permite requests | Verifica CORS en server/index.js |

---

## Mejores Prácticas

✅ **DO:**
- Guardar tokens en memoria (no localStorage)
- Refrescar tokens antes de expirar (máx 1 hora)
- Usar HTTPS en producción
- Logs de auditoría en server
- Rotar secrets regularmente

❌ **DON'T:**
- Commitear `.env` files
- Exponer secrets en código frontend
- Usar tokens sin expiración
- Confiar en VITE_ variables públicas para secrets
- Olvidar actualizar permisos en Azure AD

---

## Recursos

- 📖 [Power BI Embedded | Microsoft Learn](https://learn.microsoft.com/en-us/power-bi/developer/embedded/embedded-analytics-power-bi)
- 📖 [powerbi-client-react | GitHub](https://github.com/microsoft/PowerBI-React)
- 📖 [Service Principal & App Owns Data](https://learn.microsoft.com/en-us/power-bi/developer/embedded/embed-service-principal)
- 📖 [Token Refresh Guide](https://learn.microsoft.com/en-us/power-bi/developer/embedded/refresh-token-embedded)

---

## Próximos Pasos

1. **Inmediato:** Mostrar instrucciones con `PowerBIViewer` (ya está integrado)
2. **Corto plazo:** Obtener credenciales Azure AD + Power BI
3. **Mediano:** Implementar endpoint `/api/powerbi/token`
4. **Largo:** Agregar múltiples reportes, admin dashboard, auditoría

---

## Resumen

`PowerBIViewer` es un componente **production-ready** que:
- ✅ Muestra guía de setup detallada
- ✅ Proporciona código de ejemplo
- ✅ Funciona como placeholder elegante
- ✅ Escalable a dashboards reales
- ✅ Documentado completamente

**Una vez configurado, transformará la plataforma de educativa a profesional.** 🚀
