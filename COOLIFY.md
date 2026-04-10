# Despliegue en Coolify

Esta guía explica cómo desplegar la aplicación NovaTech Power BI en Coolify usando Docker.

## Archivos de Configuración

- `Dockerfile` - Configuración multi-stage para construir la imagen
- `docker-compose.yml` - Configuración del servicio para Coolify
- `nginx.conf` - Configuración de Nginx para servir la app estática
- `.dockerignore` - Archivos excluidos del build

## Pasos para Desplegar en Coolify

### 1. Preparar el Repositorio en GitHub

Asegúrate de que estos archivos estén en tu repositorio:
```
├── Dockerfile
├── docker-compose.yml
├── nginx.conf
├── .dockerignore
├── package.json
└── src/
```

### 2. Configurar en Coolify

1. **Crear un nuevo recurso**:
   - Ve a tu instancia de Coolify
   - Click en "+ New Resource"
   - Selecciona "Docker Compose"

2. **Configurar Git Source**:
   - Selecciona GitHub como fuente
   - Autoriza a Coolify para acceder a tus repositorios
   - Selecciona el repositorio de NovaTech Power BI

3. **Configuración de Build**:
   - **Base Directory**: `/`
   - **Docker Compose File**: `docker-compose.yml`
   - Coolify detectará automáticamente el Dockerfile

4. **Variables de Entorno** (opcional):
   - `PORT`: Puerto para exponer la aplicación (default: 80)

5. **Desplegar**:
   - Click en "Deploy"
   - Coolify construirá la imagen y desplegará la aplicación

### 3. Configuración de Dominio

1. En la configuración del recurso, ve a "Settings" → "Domains"
2. Agrega tu dominio personalizado o usa el dominio proporcionado por Coolify
3. Configura SSL/TLS si es necesario

### 4. Verificación

Una vez desplegado, verifica que:
- La aplicación carga correctamente
- El routing funciona (navega entre diferentes páginas)
- Los assets estáticos se sirven correctamente

## Solución de Problemas

### El build falla
- Verifica que `package.json` y `package-lock.json` estén en el repositorio
- Revisa los logs de build en Coolify para ver errores específicos

### La app no carga
- Verifica que el puerto esté correctamente expuesto (80)
- Revisa los logs del contenedor en Coolify

### Rutas no funcionan (404)
- El archivo `nginx.conf` maneja el client-side routing de React
- Asegúrate de que esté incluido en el repositorio

## Comandos Útiles

```bash
# Build local (para pruebas)
docker-compose up --build

# Ver logs
docker logs novatech-powerbi
```

## Notas Importantes

- La aplicación se sirve como estática (SPA) usando Nginx
- El build multi-stage optimiza la imagen final
- Se incluye healthcheck para monitoreo
- Gzip está habilitado para mejor rendimiento
