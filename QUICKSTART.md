# 🚀 Inicio Rápido — Plataforma Power BI Educativa

## 1️⃣ Descarga e Instalación (5 minutos)

```bash
# Frontend (en carpeta raíz)
npm install
npm run dev

# Backend (en otra terminal)
cd server
npm install
npm start
```

✅ Frontend abierto en http://localhost:5173
✅ Backend escuchando en http://localhost:3001

---

## 2️⃣ Prueba Rápida (10 minutos)

### Frontend:
1. Abre http://localhost:5173
2. Haz clic en "Proyecto Final" en el menú
3. Verás **8 fases interactivas** con checks
4. Marca algunos checks de la Fase 1
5. La Fase 2 se desbloqueará automáticamente
6. En el header, haz clic **"Guardar"** → verás checkmark ✓

### Backend:
1. Abre otra terminal y verifica:
   ```bash
   curl http://localhost:3001/api/health
   ```
   Deberías ver:
   ```json
   {
     "ok": true,
     "timestamp": "...",
     "uptime": 234.567,
     "environment": "development"
   }
   ```

---

## 3️⃣ Prueba de Sincronización (5 minutos)

### Local → Nube:
1. En el header, ve a tu **Tu ID** y haz clic **"Copiar"**
2. Completa algunos checks en el Proyecto Final
3. Haz clic **"Guardar"** en el header
4. Verás ✓ y "Guardado: HH:MM:SS"
5. En terminal, verifica:
   ```bash
   curl http://localhost:3001/api/progress/<tu-uuid>
   ```
   Deberías ver tu progreso JSON

### Nube → Local (Otro Dispositivo):
1. En el header, haz clic **"Cambiar"**
2. Pega tu UUID en el modal
3. Haz clic **"Cargar"**
4. ✓ Tu progreso se restaura completamente

---

## 📚 8 Módulos Disponibles

1. **M0:** Preparación (Power BI Setup)
2. **M1:** Fundamentos (Conceptos BI)
3. **M2:** Power Query (ETL)
4. **M3:** DAX Esencial (35 medidas + editor)
5. **M4:** Visualizaciones Básicas (5 tipos de gráficos)
6. **M5:** Interactividad (Slicers, drillthrough)
7. **M6:** Diseño Profesional (Colores, tema)
8. **M7:** Análisis Avanzado (Pareto, ranking)
9. **M8:** Publicación (Service, RLS)
10. **Proyecto Final:** Dashboard profesional guiado

---

## 🎮 Simuladores Interactivos

### DAX Editor (en M3)
- Editor con syntax highlighting
- Prueba formulas contra datos NovaTech
- Ejemplos precargados

### Chart Canvas (en M4)
- Selector de tipo: barras, líneas, dona
- Visualización en tiempo real
- Tabla de datos debajo

### Data Table Viewer (en M3)
- Busca, filtra, ordena
- Soporta Ventas y Productos
- Paginación (20 filas)

---

## 📊 Quiz Interactivo

Cada módulo tiene:
- 10 preguntas (90 total)
- Tipos: múltiple choice, verdadero/falso, DAX
- Requiere ≥70% para pasar
- Score guardado automáticamente

---

## 🎯 Proyecto Final — Asistente Interactivo

**Nuevo en Fase 2:** Guía de 8 fases con 27 checks

Sigue estos pasos en Power BI Desktop:

1. **Fase 1: Preparación** (3 checks)
   - Importa 5 tablas NovaTech
   - Crea relaciones estrella
   - Verifica errores

2. **Fase 2: Medidas DAX** (4 checks)
   - Crea carpeta "Medidas"
   - 8 medidas de Ventas
   - 5 medidas de Rentabilidad
   - 5 medidas de Tiempo

3. **Fase 3-7: Páginas** (4, 3, 3, 3, 3 checks)
   - Resumen Ejecutivo
   - Análisis Ventas
   - Rentabilidad
   - Clientes
   - Equipo Comercial

4. **Fase 8: Final** (5 checks)
   - Aplica tema NovaTech
   - Tooltips en visuales
   - Prueba navegación
   - Publica en Service
   - Graba video

Al completar todas → Módulo "Proyecto Final" ✅

---

## 🔧 Troubleshooting

### Backend no conecta:
```bash
# Verifica que esté corriendo
curl http://localhost:3001/api/health

# Si falla, reinicia:
cd server && npm start
```

### Sync error "Connection refused":
- Verifica que backend esté corriendo en terminal 2
- Verifica que vite proxy está configurado (vite.config.ts)
- Browser console (F12) mostrará error exacto

### Progreso se borra:
- No uses "Clear Storage" en DevTools
- localStorage persiste automáticamente
- Si quieres resetear: abre DevTools → Application → Clear All

---

## 📈 Progreso Esperado

| Hito | Tiempo | ¿Completado? |
|------|--------|------------|
| Instalar dependencias | 2 min | ✅ |
| Probar módulos | 10 min | ✅ |
| Completar 1-2 módulos | 1-2 hrs | 👤 |
| Completar todos | 40 hrs | 👤 |
| Proyecto Final | 6-8 hrs | 👤 |

---

## 📞 Soporte Rápido

**Pregunta:** ¿Dónde veo mi progreso guardado?
**Respuesta:** 
- Localmente: DevTools → Application → LocalStorage → `novatech-progress`
- En nube: POST a `/api/progress/:userId`

**Pregunta:** ¿Puedo usar esto sin el backend?
**Respuesta:** Sí, funciona 100% offline. El backend es opcional para sincronización.

**Pregunta:** ¿Cómo cambio de usuario?
**Respuesta:** Header → botón "Cambiar" → ingresa otro UUID

**Pregunta:** ¿Dónde están los datos de NovaTech?
**Respuesta:** `src/data/novatech.ts` (arrays TypeScript estáticos)

---

## ✨ Características Clave

- ✅ **Offline-first:** Funciona completamente sin internet
- ✅ **Sincronización opcional:** Guarda en la nube cuando quieras
- ✅ **Multi-dispositivo:** Recupera sesión en otro PC
- ✅ **Progreso persistente:** No pierdes trabajo (localStorage + SQLite)
- ✅ **Quiz interactivo:** Retroalimentación inmediata
- ✅ **Simuladores reales:** Practica antes de Power BI Desktop
- ✅ **Proyecto guiado:** Asistente paso a paso

---

**¡Listo para aprender Power BI! 🎉**

Comienza con cualquier módulo. El asistente del Proyecto Final está esperando en la sección final.
