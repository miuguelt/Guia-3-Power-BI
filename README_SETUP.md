# NovaTech Power BI — Plataforma Educativa Completa

## 📋 Configuración Rápida

Este proyecto incluye una aplicación React frontend + backend Express con sincronización en la nube.

### 1️⃣ Frontend (React + Vite)

```bash
# En la carpeta raíz del proyecto
npm install
npm run dev
```

Abrirá en `http://localhost:5173`

### 2️⃣ Backend (Express + SQLite)

```bash
# En la carpeta `server/`
cd server
npm install
npm start
```

Ejecutará en `http://localhost:3001`

### ⚙️ Configuración Completa

1. **Terminal 1 — Frontend:**
   ```bash
   npm install
   npm run dev
   ```
   - Abrirá automáticamente http://localhost:5173
   - Incluye proxy a `/api` → localhost:3001

2. **Terminal 2 — Backend:**
   ```bash
   cd server
   npm install
   npm start
   ```
   - API escuchando en http://localhost:3001
   - Base de datos SQLite: `server/novatech.db`

### ✨ Características

#### Frontend (React)
- 8 módulos educativos + proyecto final integrador
- 3 simuladores funcionales (DAX Editor, Chart Canvas, Data Viewer)
- Sistema de quiz interactivo (≥70% para pasar)
- Asistente interactivo del Proyecto Final (8 fases, 27 checks)
- Progreso guardado en localStorage (offline-first)

#### Backend (Express)
- Sincronización de progreso con base de datos
- API REST con endpoints `/api/progress/:userId`
- SQLite para persistencia
- Recuperación de sesiones por ID de usuario

#### Sync UI (Header)
- Botón "Guardar" para sincronizar progreso
- Indicador de estado (pending, success, error)
- Campo con tu ID de usuario (copiable)
- Botón "Cambiar" para cargar otra sesión
- Timestamp de último sincronismo

---

## 🔄 Flujo de Sincronización

1. **Local:** El usuario completa módulos → guardado en localStorage automáticamente
2. **Manual:** Haz clic en "Guardar" en el header → sincroniza a backend
3. **Recuperar:** Copia tu ID en otro dispositivo → haz clic "Cambiar" → ingresa ID → restaura todo

---

## 📁 Estructura del Proyecto

```
Guia 3 Power BI/
├── src/
│   ├── pages/           ← 10 páginas (M0-M8, ProyectoFinal, Home)
│   ├── components/
│   │   ├── simulators/  ← DAXEditor, ChartCanvas, DataTableViewer
│   │   ├── layout/      ← Header (con sync UI), Sidebar, etc.
│   │   ├── ui/          ← Card, ProTip, StepGuide, etc.
│   │   └── quiz/        ← ModuleQuiz system
│   ├── store/           ← Zustand (progress + sync)
│   ├── lib/             ← daxSimulator
│   └── data/            ← novatech.ts, quizData.ts
├── server/
│   ├── index.js         ← Express server
│   ├── db.js            ← SQLite init
│   └── routes/
│       └── progress.js  ← GET/POST /api/progress/:userId
├── package.json         ← Frontend deps
└── server/package.json  ← Backend deps
```

---

## 🧪 Pruebas Rápidas

### Health Check (Backend)
```bash
curl http://localhost:3001/api/health
# Respuesta: { "ok": true, "timestamp": "...", "uptime": ..., "environment": "..." }
```

### Sincronizar Progreso (Backend)
```bash
curl -X POST http://localhost:3001/api/progress/test-user-123 \
  -H "Content-Type: application/json" \
  -d '{"progress": [...], "displayName": "Mi Nombre"}'
```

### Frontend
- Abre http://localhost:5173
- Completa algunos checks en el Proyecto Final
- Haz clic "Guardar" en el header
- Verás "✓ Guardado: HH:MM:SS"

---

## ⚠️ Notas de Desarrollo

- **Offline-first:** Los cambios se guardan localmente de inmediato
- **Sincronización manual:** Haz clic en "Guardar" cuando quieras enviar a la nube
- **Sin autenticación:** Este es un ambiente educativo. Para producción, añade JWT/OAuth
- **SQLite local:** La base de datos se crea en `server/novatech.db`. Para producción, usa PostgreSQL

---

## 🚀 Build para Producción

```bash
npm run build
```

Genera carpeta `dist/` lista para deploy en Vercel, Netlify, etc.

---

## 📊 Progreso Esperado

**Fase 1 — Frontend:** ✅ 40 archivos React, 3 simuladores, 8 módulos completos
**Fase 2A — Proyecto Guiado:** ✅ Asistente interactivo con 8 fases
**Fase 2B — Backend:** ✅ Express + SQLite + API REST
**Fase 2C — Sync UI:** ✅ Header con sync, load session, user ID

---

¡Felicidades! Tu plataforma educativa completa está lista para aprender Power BI. 🎉
