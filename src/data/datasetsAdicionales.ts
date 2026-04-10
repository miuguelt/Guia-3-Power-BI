export interface DatasetField {
  name: string
  type: 'Texto' | 'Número' | 'Fecha' | 'Moneda' | 'Porcentaje' | 'Booleano'
  description: string
}

export interface Dataset {
  id: string
  name: string
  category: 'Retail' | 'RRHH' | 'Finanzas' | 'Logística' | 'General'
  description: string
  icon: string
  color: string
  rowCount: number
  fields: DatasetField[]
  sampleData: Record<string, (string | number | boolean | null)[]>
  suggestedAnalyses: string[]
  suggestedKPIs: string[]
  downloadUrl?: string
}

export const additionalDatasets: Dataset[] = [
  {
    id: 'retail-ventas',
    name: 'Retail Supermercado',
    category: 'Retail',
    description: 'Datos de ventas de una cadena de supermercados con múltiples sucursales, productos, y transacciones. Ideal para practicar análisis de ventas por categoría, margen, y comportamiento del cliente.',
    icon: '🛒',
    color: 'blue',
    rowCount: 15000,
    fields: [
      { name: 'ID_Transaccion', type: 'Texto', description: 'Identificador único de la transacción' },
      { name: 'Fecha', type: 'Fecha', description: 'Fecha de la venta (2023-2024)' },
      { name: 'ID_Sucursal', type: 'Texto', description: 'Código de la sucursal (S001-S050)' },
      { name: 'Ciudad', type: 'Texto', description: 'Ciudad donde está ubicada la sucursal' },
      { name: 'Region', type: 'Texto', description: 'Región geográfica (Norte, Sur, Este, Oeste)' },
      { name: 'ID_Producto', type: 'Texto', description: 'Código único del producto' },
      { name: 'Nombre_Producto', type: 'Texto', description: 'Nombre descriptivo del producto' },
      { name: 'Categoria', type: 'Texto', description: 'Categoría del producto (Bebidas, Lácteos, Panadería, etc.)' },
      { name: 'Subcategoria', type: 'Texto', description: 'Subcategoría más específica' },
      { name: 'Marca', type: 'Texto', description: 'Marca del producto' },
      { name: 'Cantidad', type: 'Número', description: 'Unidades vendidas' },
      { name: 'Precio_Unitario', type: 'Moneda', description: 'Precio de venta por unidad' },
      { name: 'Costo_Unitario', type: 'Moneda', description: 'Costo del producto para el supermercado' },
      { name: 'Descuento_Aplicado', type: 'Porcentaje', description: 'Porcentaje de descuento aplicado' },
      { name: 'Metodo_Pago', type: 'Texto', description: 'Efectivo, Tarjeta, Transferencia' },
      { name: 'ID_Cliente', type: 'Texto', description: 'Identificador del cliente (null para compras anónimas)' },
      { name: 'Tipo_Cliente', type: 'Texto', description: 'Regular, Ocasional, VIP' }
    ],
    sampleData: {
      'ID_Transaccion': ['TXN00001', 'TXN00002', 'TXN00003', 'TXN00004', 'TXN00005'],
      'Fecha': ['2024-01-15', '2024-01-15', '2024-01-16', '2024-01-16', '2024-01-17'],
      'ID_Sucursal': ['S001', 'S001', 'S015', 'S023', 'S001'],
      'Ciudad': ['Bogotá', 'Bogotá', 'Medellín', 'Cali', 'Bogotá'],
      'Region': ['Centro', 'Centro', 'Norte', 'Oeste', 'Centro'],
      'Nombre_Producto': ['Leche Entera 1L', 'Pan Tajado', 'Gaseosa Cola 2L', 'Arroz 1kg', 'Jabón Líquido'],
      'Categoria': ['Lácteos', 'Panadería', 'Bebidas', 'Granos', 'Aseo'],
      'Marca': ['Alpina', 'Bimbo', 'Coca-Cola', 'Diana', 'Ariel'],
      'Cantidad': [2, 1, 3, 2, 1],
      'Precio_Unitario': [4500, 3800, 5200, 3200, 8900],
      'Costo_Unitario': [3200, 2100, 3500, 2400, 6200],
      'Descuento_Aplicado': [0, 0.1, 0, 0, 0.15],
      'Metodo_Pago': ['Tarjeta', 'Efectivo', 'Tarjeta', 'Transferencia', 'Tarjeta'],
      'Tipo_Cliente': ['Regular', 'Ocasional', 'VIP', 'Regular', 'Regular']
    },
    suggestedAnalyses: [
      'Análisis de ventas por categoría y subcategoría',
      'Rentabilidad por producto (margen bruto)',
      'Desempeño por región y sucursal',
      'Análisis de descuentos y su impacto',
      'Comportamiento de compra por tipo de cliente',
      'Tendencias temporales (diaria, mensual, estacional)',
      'Análisis de métodos de pago preferidos',
      'Productos más vendidos por región'
    ],
    suggestedKPIs: [
      'Ventas Totales',
      'Margen Bruto %',
      'Ticket Promedio',
      'Unidades por Transacción',
      'Clientes VIP vs Total',
      'Rotación de Inventario (estimada)',
      'Efectividad de Descuentos',
      'Crecimiento vs Mes Anterior'
    ]
  },
  {
    id: 'rrhh-empleados',
    name: 'RRHH - Gestión de Talento',
    category: 'RRHH',
    description: 'Datos completos de empleados incluyendo información personal, contratación, desempeño, salarios, y capacitaciones. Perfecto para dashboards de RRHH y análisis de fuerza laboral.',
    icon: '👥',
    color: 'green',
    rowCount: 2500,
    fields: [
      { name: 'ID_Empleado', type: 'Texto', description: 'Identificador único del empleado' },
      { name: 'Nombre_Completo', type: 'Texto', description: 'Nombre completo del empleado' },
      { name: 'Genero', type: 'Texto', description: 'Masculino, Femenino' },
      { name: 'Fecha_Nacimiento', type: 'Fecha', description: 'Fecha de nacimiento' },
      { name: 'Edad', type: 'Número', description: 'Edad calculada en años' },
      { name: 'Departamento', type: 'Texto', description: 'Área: Ventas, TI, Marketing, HR, Operaciones, Finanzas' },
      { name: 'Cargo', type: 'Texto', description: 'Título del puesto' },
      { name: 'Nivel_Jerarquico', type: 'Texto', description: 'Junior, Semi-Senior, Senior, Manager, Director, VP' },
      { name: 'Fecha_Contratacion', type: 'Fecha', description: 'Fecha de ingreso a la empresa' },
      { name: 'Antiguedad_Anios', type: 'Número', description: 'Años de servicio en la empresa' },
      { name: 'Tipo_Contrato', type: 'Texto', description: 'Indefinido, Fijo, Prestación de Servicios' },
      { name: 'Salario_Base', type: 'Moneda', description: 'Salario mensual base' },
      { name: 'Salario_Total', type: 'Moneda', description: 'Salario con bonificaciones' },
      { name: 'Ciudad_Sede', type: 'Texto', description: 'Ubicación física del empleado' },
      { name: 'Modalidad', type: 'Texto', description: 'Presencial, Remoto, Híbrido' },
      { name: 'Estado', type: 'Texto', description: 'Activo, Inactivo, Licencia' },
      { name: 'Fecha_Desvinculacion', type: 'Fecha', description: 'Fecha de salida (null si está activo)' },
      { name: 'Motivo_Desvinculacion', type: 'Texto', description: 'Renuncia, Despido, Fin Contrato, etc.' },
      { name: 'Calificacion_Desempenio', type: 'Número', description: 'Calificación anual 1-5' },
      { name: 'Horas_Capacitacion_Anio', type: 'Número', description: 'Horas de entrenamiento en el año' },
      { name: 'Tiene_Beneficios_Salud', type: 'Booleano', description: '¿Tiene seguro médico privado?' }
    ],
    sampleData: {
      'ID_Empleado': ['EMP0001', 'EMP0002', 'EMP0003', 'EMP0004', 'EMP0005'],
      'Nombre_Completo': ['Ana María González', 'Carlos Rodríguez', 'María José López', 'Juan Pablo Silva', 'Laura Martínez'],
      'Genero': ['Femenino', 'Masculino', 'Femenino', 'Masculino', 'Femenino'],
      'Edad': [32, 28, 45, 38, 29],
      'Departamento': ['Ventas', 'TI', 'Marketing', 'Operaciones', 'HR'],
      'Cargo': ['Ejecutiva de Ventas', 'Desarrollador Backend', 'Coordinadora de Marca', 'Supervisor de Planta', 'Analista de Reclutamiento'],
      'Nivel_Jerarquico': ['Semi-Senior', 'Senior', 'Senior', 'Manager', 'Junior'],
      'Antiguedad_Anios': [3, 2, 7, 5, 1],
      'Tipo_Contrato': ['Indefinido', 'Indefinido', 'Indefinido', 'Indefinido', 'Fijo'],
      'Salario_Base': [3500000, 5200000, 4800000, 6200000, 2800000],
      'Salario_Total': [4200000, 5800000, 5500000, 7000000, 3100000],
      'Ciudad_Sede': ['Bogotá', 'Medellín', 'Bogotá', 'Cali', 'Bogotá'],
      'Modalidad': ['Híbrido', 'Remoto', 'Presencial', 'Presencial', 'Presencial'],
      'Estado': ['Activo', 'Activo', 'Activo', 'Activo', 'Inactivo'],
      'Motivo_Desvinculacion': [null, null, null, null, 'Renuncia'],
      'Calificacion_Desempenio': [4.5, 4.8, 4.2, 4.6, 3.8],
      'Horas_Capacitacion_Anio': [40, 60, 32, 24, 16],
      'Tiene_Beneficios_Salud': [true, true, true, true, false]
    },
    suggestedAnalyses: [
      'Distribución de empleados por departamento y nivel',
      'Análisis de rotación de personal (turnover)',
      'Distribución salarial por departamento y nivel',
      'Análisis de desempeño promedio por departamento',
      'Brecha salarial de género',
      'Distribución de modalidad de trabajo (presencial vs remoto)',
      'Análisis de antigüedad y retención',
      'Relación entre capacitación y desempeño',
      'Costo total de nómina por departamento',
      'Distribución etaria de la fuerza laboral'
    ],
    suggestedKPIs: [
      'Headcount Total',
      'Turnover Rate %',
      'Costo por Empleado',
      'Promedio de Antigüedad',
      'Índice de Desempeño Promedio',
      '% Empleados con Beneficios',
      '% Modalidad Remota',
      'Tiempo Medio de Permanencia',
      'Diversidad de Género %',
      'ROI de Capacitación'
    ]
  },
  {
    id: 'finanzas-contabilidad',
    name: 'Finanzas - Estados Financieros',
    category: 'Finanzas',
    description: 'Datos contables completos con cuentas del PUC (Plan Único de Cuentas), transacciones mensuales, presupuesto vs real, y flujo de caja. Ideal para practicar análisis financiero y construcción de estados financieros.',
    icon: '💰',
    color: 'purple',
    rowCount: 8500,
    fields: [
      { name: 'ID_Transaccion', type: 'Texto', description: 'Identificador único contable' },
      { name: 'Fecha', type: 'Fecha', description: 'Fecha del asiento contable' },
      { name: 'Anio', type: 'Número', description: 'Año fiscal' },
      { name: 'Mes', type: 'Número', description: 'Mes del período' },
      { name: 'Codigo_Cuenta', type: 'Texto', description: 'Código PUC (ej: 110505 - Caja)' },
      { name: 'Nombre_Cuenta', type: 'Texto', description: 'Nombre descriptivo de la cuenta' },
      { name: 'Clase_Cuenta', type: 'Texto', description: 'Activo, Pasivo, Patrimonio, Ingresos, Gastos' },
      { name: 'Grupo_Cuenta', type: 'Texto', description: 'Agrupación de cuentas (Circulante, Fijo, etc.)' },
      { name: 'Nivel_Cuenta', type: 'Número', description: 'Nivel en el plan de cuentas (1-8)' },
      { name: 'Tipo_Movimiento', type: 'Texto', description: 'Débito o Crédito' },
      { name: 'Valor', type: 'Moneda', description: 'Monto del movimiento' },
      { name: 'Centro_Costo', type: 'Texto', description: 'Centro de costo asignado' },
      { name: 'Area_Negocio', type: 'Texto', description: 'División de la empresa' },
      { name: 'Tercero_Tipo', type: 'Texto', description: 'Cliente, Proveedor, Empleado, Banco' },
      { name: 'Tercero_Nombre', type: 'Texto', description: 'Nombre del tercero relacionado' },
      { name: 'Documento_Soporte', type: 'Texto', description: 'Factura, Comprobante, etc.' },
      { name: 'Concepto', type: 'Texto', description: 'Descripción del movimiento' },
      { name: 'Presupuesto_Anio', type: 'Moneda', description: 'Presupuesto anual aprobado' },
      { name: 'Es_Ajuste', type: 'Booleano', description: '¿Es asiento de ajuste?' },
      { name: 'Usuario_Creador', type: 'Texto', description: 'Usuario que registró el asiento' }
    ],
    sampleData: {
      'ID_Transaccion': ['CNT-2024-0001', 'CNT-2024-0002', 'CNT-2024-0003', 'CNT-2024-0004', 'CNT-2024-0005'],
      'Fecha': ['2024-01-05', '2024-01-08', '2024-01-10', '2024-01-12', '2024-01-15'],
      'Anio': [2024, 2024, 2024, 2024, 2024],
      'Mes': [1, 1, 1, 1, 1],
      'Codigo_Cuenta': ['110505', '220505', '510506', '416005', '111005'],
      'Nombre_Cuenta': ['Caja General', 'Proveedores Nacionales', 'Gastos de Personal', 'Ingresos por Servicios', 'Bancos'],
      'Clase_Cuenta': ['Activo', 'Pasivo', 'Gastos', 'Ingresos', 'Activo'],
      'Grupo_Cuenta': ['Circulante', 'Circulante', 'Operacionales', 'Operacionales', 'Circulante'],
      'Tipo_Movimiento': ['Débito', 'Crédito', 'Débito', 'Crédito', 'Débito'],
      'Valor': [5000000, 3500000, 12000000, 25000000, 15000000],
      'Centro_Costo': ['Administración', 'Operaciones', 'Administración', 'Ventas', 'Tesorería'],
      'Area_Negocio': ['Corporativo', 'Operaciones', 'Corporativo', 'Comercial', 'Corporativo'],
      'Tercero_Tipo': ['Cliente', 'Proveedor', 'Empleado', 'Cliente', 'Banco'],
      'Tercero_Nombre': ['ABC S.A.S.', 'Suministros Ltda.', 'Nómina Enero', 'XYZ Corp', 'Bancolombia'],
      'Concepto': ['Recaudo cliente', 'Compra insumos', 'Pago nómina', 'Facturación servicios', 'Consignación'],
      'Presupuesto_Anio': [0, 50000000, 150000000, 300000000, 0],
      'Es_Ajuste': [false, false, false, false, false]
    },
    suggestedAnalyses: [
      'Estado de Resultados (P&L) mensual y acumulado',
      'Balance General comparativo',
      'Análisis de variación Presupuesto vs Real',
      'Flujo de Caja operativo, de inversión y financiación',
      'Análisis de gastos por centro de costo',
      'Composición de ingresos por área de negocio',
      'Ratio de liquidez y solvencia',
      'Análisis de proveedores y cuentas por pagar',
      'Rentabilidad por línea de negocio',
      'Tendencias de ingresos y gastos mensuales'
    ],
    suggestedKPIs: [
      'Ingresos Totales',
      'Utilidad Neta',
      'Margen Bruto %',
      'Margen Operacional %',
      'Margen Neto %',
      'EBITDA',
      'Variación Presupuesto %',
      'Ratio de Liquidez',
      'Capital de Trabajo',
      'Rotación de Cartera',
      'Costo por Empleado',
      'Gasto Administrativo %'
    ]
  },
  {
    id: 'logistica-envios',
    name: 'Logística - Gestión de Envíos',
    category: 'Logística',
    description: 'Datos completos de operaciones logísticas incluyendo envíos, rutas, transportistas, tiempos de entrega, y costos. Perfecto para dashboards de logística y análisis de cadena de suministro.',
    icon: '🚚',
    color: 'orange',
    rowCount: 12000,
    fields: [
      { name: 'ID_Envio', type: 'Texto', description: 'Número de guía único' },
      { name: 'Fecha_Orden', type: 'Fecha', description: 'Fecha en que se creó la orden' },
      { name: 'Fecha_Despacho', type: 'Fecha', description: 'Fecha de salida del almacén' },
      { name: 'Fecha_Entrega', type: 'Fecha', description: 'Fecha de entrega al cliente (null si pendiente)' },
      { name: 'Estado_Envio', type: 'Texto', description: 'Pendiente, En Tránsito, Entregado, Devuelto, Cancelado' },
      { name: 'ID_Cliente', type: 'Texto', description: 'Código del cliente destinatario' },
      { name: 'Nombre_Cliente', type: 'Texto', description: 'Nombre del cliente' },
      { name: 'Tipo_Cliente', type: 'Texto', description: 'Mayorista, Minorista, Corporativo' },
      { name: 'Ciudad_Origen', type: 'Texto', description: 'Ciudad de origen del envío' },
      { name: 'Ciudad_Destino', type: 'Texto', description: 'Ciudad de destino' },
      { name: 'Region_Destino', type: 'Texto', description: 'Región geográfica de destino' },
      { name: 'Distancia_KM', type: 'Número', description: 'Distancia estimada en kilómetros' },
      { name: 'ID_Transportista', type: 'Texto', description: 'Código de la empresa transportadora' },
      { name: 'Nombre_Transportista', type: 'Texto', description: 'Nombre del transportista' },
      { name: 'Tipo_Transporte', type: 'Texto', description: 'Terrestre, Aéreo, Marítimo' },
      { name: 'Modalidad_Envio', type: 'Texto', description: 'Express (24h), Standard (3-5d), Económico (5-7d)' },
      { name: 'Peso_KG', type: 'Número', description: 'Peso total en kilogramos' },
      { name: 'Volumen_M3', type: 'Número', description: 'Volumen en metros cúbicos' },
      { name: 'Numero_Paquetes', type: 'Número', description: 'Cantidad de paquetes' },
      { name: 'Valor_Mercancia', type: 'Moneda', description: 'Valor declarado de la carga' },
      { name: 'Costo_Envio', type: 'Moneda', description: 'Costo pagado por el envío' },
      { name: 'Tiempo_Estimado_Horas', type: 'Número', description: 'Tiempo prometido de entrega' },
      { name: 'Tiempo_Real_Horas', type: 'Número', description: 'Tiempo real transcurrido (null si pendiente)' },
      { name: 'Cumplimiento_SLA', type: 'Booleano', description: '¿Se entregó dentro del tiempo prometido?' },
      { name: 'Motivo_Demora', type: 'Texto', description: 'Razón si hubo retraso (null si a tiempo)' },
      { name: 'Nivel_Satisfaccion', type: 'Número', description: 'Calificación 1-5 del cliente (null si no calificó)' }
    ],
    sampleData: {
      'ID_Envio': ['ENV00001', 'ENV00002', 'ENV00003', 'ENV00004', 'ENV00005'],
      'Fecha_Orden': ['2024-01-10', '2024-01-11', '2024-01-12', '2024-01-13', '2024-01-14'],
      'Fecha_Despacho': ['2024-01-10', '2024-01-11', '2024-01-12', '2024-01-14', '2024-01-15'],
      'Fecha_Entrega': ['2024-01-12', '2024-01-13', null, '2024-01-16', '2024-01-18'],
      'Estado_Envio': ['Entregado', 'Entregado', 'En Tránsito', 'Entregado', 'Entregado'],
      'Nombre_Cliente': ['Distribuidora El Sol', 'Comercial del Norte', 'Industrias SAS', 'Tienda La Esquina', 'Mayorista ABC'],
      'Tipo_Cliente': ['Mayorista', 'Corporativo', 'Corporativo', 'Minorista', 'Mayorista'],
      'Ciudad_Origen': ['Bogotá', 'Bogotá', 'Medellín', 'Bogotá', 'Cali'],
      'Ciudad_Destino': ['Medellín', 'Barranquilla', 'Cali', 'Bogotá', 'Pereira'],
      'Distancia_KM': [420, 1050, 480, 0, 320],
      'Nombre_Transportista': ['Servientrega', 'Interrapidísimo', 'TCC', 'Coordinadora', 'Deprisa'],
      'Tipo_Transporte': ['Terrestre', 'Aéreo', 'Terrestre', 'Terrestre', 'Terrestre'],
      'Modalidad_Envio': ['Standard', 'Express', 'Standard', 'Express', 'Económico'],
      'Peso_KG': [45.5, 12.3, 230.0, 5.2, 78.0],
      'Volumen_M3': [0.8, 0.2, 4.5, 0.1, 1.2],
      'Numero_Paquetes': [3, 1, 12, 1, 5],
      'Valor_Mercancia': [2500000, 850000, 12000000, 150000, 3200000],
      'Costo_Envio': [45000, 85000, 180000, 25000, 38000],
      'Tiempo_Estimado_Horas': [72, 24, 96, 24, 120],
      'Tiempo_Real_Horas': [48, 22, null, 52, 96],
      'Cumplimiento_SLA': [true, true, null, false, true],
      'Motivo_Demora': [null, null, null, 'Tráfico', null],
      'Nivel_Satisfaccion': [5, 5, null, 4, 3]
    },
    suggestedAnalyses: [
      'Análisis de tiempos de entrega por transportista y ruta',
      'Cumplimiento de SLA (Service Level Agreement)',
      'Costo promedio por kg y por km recorrido',
      'Análisis de satisfacción del cliente por transportista',
      'Distribución de envíos por modalidad y tipo de cliente',
      'Análisis de devoluciones y cancelaciones',
      'Rendimiento por región geográfica',
      'Análisis de capacidad: peso y volumen transportado',
      'Eficiencia de rutas más transitadas',
      'Comparación de costos entre transportistas',
      'Análisis de mercancía de alto valor',
      'Tendencias de envíos por período'
    ],
    suggestedKPIs: [
      'OTIF % (On Time In Full)',
      'Tiempo Promedio de Entrega',
      'Costo por Kg Promedio',
      'Costo por KM',
      'NPS (Net Promoter Score) Promedio',
      '% Envíos Express',
      'Tasa de Devolución',
      'Utilización de Capacidad %',
      'Envíos por Transportista',
      'Cobertura Geográfica',
      'Valor de Mercancía Transportada',
      'Satisfacción Promedio'
    ]
  },
  {
    id: 'produccion-fabrica',
    name: 'Manufactura - Control de Producción',
    category: 'General',
    description: 'Datos de producción industrial incluyendo órdenes de fabricación, líneas de producción, eficiencia, defectos, y costos. Ideal para análisis de productividad y calidad.',
    icon: '⚙️',
    color: 'teal',
    rowCount: 6000,
    fields: [
      { name: 'ID_Orden', type: 'Texto', description: 'Número de orden de producción' },
      { name: 'Fecha_Produccion', type: 'Fecha', description: 'Fecha de fabricación' },
      { name: 'Turno', type: 'Texto', description: 'Mañana, Tarde, Noche' },
      { name: 'Linea_Produccion', type: 'Texto', description: 'Línea física: L01, L02, L03, etc.' },
      { name: 'ID_Producto', type: 'Texto', description: 'SKU del producto fabricado' },
      { name: 'Nombre_Producto', type: 'Texto', description: 'Descripción del producto' },
      { name: 'Categoria_Producto', type: 'Texto', description: 'Tipo de producto' },
      { name: 'Cantidad_Planificada', type: 'Número', description: 'Unidades que se debían producir' },
      { name: 'Cantidad_Producida', type: 'Número', description: 'Unidades realmente fabricadas' },
      { name: 'Cantidad_Defectuosa', type: 'Número', description: 'Unidades rechazadas por calidad' },
      { name: 'Tiempo_Planificado_Horas', type: 'Número', description: 'Horas estimadas de producción' },
      { name: 'Tiempo_Real_Horas', type: 'Número', description: 'Horas reales utilizadas' },
      { name: 'Operarios_Asignados', type: 'Número', description: 'Cantidad de trabajadores' },
      { name: 'Costo_Materiales', type: 'Moneda', description: 'Costo de materia prima' },
      { name: 'Costo_Mano_Obra', type: 'Moneda', description: 'Costo de operarios' },
      { name: 'Costo_Indirectos', type: 'Moneda', description: 'Costos indirectos de fabricación' },
      { name: 'Costo_Total', type: 'Moneda', description: 'Costo total de la orden' },
      { name: 'Estado_Orden', type: 'Texto', description: 'Completada, En Proceso, Retrasada, Cancelada' },
      { name: 'Causa_No_Calidad', type: 'Texto', description: 'Motivo de defectos (null si no aplica)' },
      { name: 'Supervisor', type: 'Texto', description: 'Nombre del supervisor de turno' }
    ],
    sampleData: {
      'ID_Orden': ['OP-2024-001', 'OP-2024-002', 'OP-2024-003', 'OP-2024-004', 'OP-2024-005'],
      'Fecha_Produccion': ['2024-01-15', '2024-01-15', '2024-01-16', '2024-01-16', '2024-01-17'],
      'Turno': ['Mañana', 'Tarde', 'Mañana', 'Noche', 'Mañana'],
      'Linea_Produccion': ['L01', 'L02', 'L01', 'L03', 'L02'],
      'Nombre_Producto': ['Silla Ergonómica', 'Mesa Ejecutiva', 'Silla Estándar', 'Escritorio', 'Mesa Redonda'],
      'Categoria_Producto': ['Sillas', 'Mesas', 'Sillas', 'Escritorios', 'Mesas'],
      'Cantidad_Planificada': [500, 200, 800, 150, 300],
      'Cantidad_Producida': [485, 195, 780, 140, 295],
      'Cantidad_Defectuosa': [12, 5, 25, 8, 3],
      'Tiempo_Planificado_Horas': [8, 8, 8, 8, 8],
      'Tiempo_Real_Horas': [8.5, 8.2, 8, 9, 7.8],
      'Operarios_Asignados': [8, 6, 10, 5, 7],
      'Costo_Materiales': [2500000, 1800000, 3200000, 2100000, 1400000],
      'Costo_Mano_Obra': [800000, 600000, 1000000, 500000, 700000],
      'Costo_Indirectos': [400000, 300000, 500000, 250000, 350000],
      'Costo_Total': [3700000, 2700000, 4700000, 2850000, 2450000],
      'Estado_Orden': ['Completada', 'Completada', 'Completada', 'Retrasada', 'Completada'],
      'Causa_No_Calidad': ['Ajuste Máquina', null, 'Material Defectuoso', 'Error Humano', null],
      'Supervisor': ['Juan Pérez', 'María López', 'Juan Pérez', 'Carlos Ruiz', 'María López']
    },
    suggestedAnalyses: [
      'Eficiencia de producción por línea y turno',
      'Análisis de defectos y calidad (PPM)',
      'Costo unitario por producto y categoría',
      'Productividad por operario y línea',
      'Análisis de causas de retrasos',
      'Comparación de costos: planificado vs real',
      'OEE (Overall Equipment Effectiveness)',
      'Análisis de capacidad y cuellos de botella',
      'Rendimiento por supervisor',
      'Tendencias de producción mensual'
    ],
    suggestedKPIs: [
      'OEE %',
      'Eficiencia de Producción %',
      'Tasa de Defectos (PPM)',
      'Costo Unitario Promedio',
      'Productividad por Operario',
      'Tiempo de Ciclo',
      'Cumplimiento de Plan %',
      'Scrap Rate %',
      'Uptime de Líneas %',
      'Costo por Hora de Producción'
    ]
  },
  {
    id: 'healthcare-clinica',
    name: 'Healthcare - Gestión Clínica',
    category: 'General',
    description: 'Datos médicos de una clínica incluyendo pacientes, citas, doctores, tratamientos, facturación y seguimiento. Ideal para dashboards de salud y análisis de gestión hospitalaria.',
    icon: '🏥',
    color: 'red',
    rowCount: 25000,
    fields: [
      { name: 'ID_Cita', type: 'Texto', description: 'Identificador único de la cita médica' },
      { name: 'Fecha_Cita', type: 'Fecha', description: 'Fecha programada de la consulta' },
      { name: 'Hora_Cita', type: 'Texto', description: 'Hora de la cita (HH:MM)' },
      { name: 'ID_Paciente', type: 'Texto', description: 'Código único del paciente' },
      { name: 'Nombre_Paciente', type: 'Texto', description: 'Nombre completo del paciente' },
      { name: 'Edad', type: 'Número', description: 'Edad en años' },
      { name: 'Genero', type: 'Texto', description: 'Masculino, Femenino, Otro' },
      { name: 'Tipo_Paciente', type: 'Texto', description: 'Particular, EPS, Seguro Privado, Empresarial' },
      { name: 'ID_Doctor', type: 'Texto', description: 'Código del médico tratante' },
      { name: 'Nombre_Doctor', type: 'Texto', description: 'Nombre del médico' },
      { name: 'Especialidad', type: 'Texto', description: 'Cardiología, Medicina General, Pediatría, etc.' },
      { name: 'Sede_Clinica', type: 'Texto', description: 'Ubicación de la consulta' },
      { name: 'Tipo_Consulta', type: 'Texto', description: 'Primera vez, Control, Urgencias, Telemedicina' },
      { name: 'Estado_Cita', type: 'Texto', description: 'Atendida, Cancelada, No Show, Reprogramada' },
      { name: 'Duracion_Minutos', type: 'Número', description: 'Tiempo de consulta' },
      { name: 'Diagnostico_Principal', type: 'Texto', description: 'CIE-10 principal' },
      { name: 'Costo_Consulta', type: 'Moneda', description: 'Valor de la consulta' },
      { name: 'Costo_Medicamentos', type: 'Moneda', description: 'Valor recetado' },
      { name: 'Costo_Examenes', type: 'Moneda', description: 'Valor exámenes ordenados' },
      { name: 'Costo_Total', type: 'Moneda', description: 'Costo total del servicio' },
      { name: 'Satisfaccion_Paciente', type: 'Número', description: 'Calificación 1-5 de la atención' },
      { name: 'Requiere_Cirugia', type: 'Booleano', description: '¿Fue derivado a cirugía?' },
      { name: 'Requiere_Procedimiento', type: 'Booleano', description: '¿Requiere procedimiento especial?' }
    ],
    sampleData: {
      'ID_Cita': ['CITA-2024-0001', 'CITA-2024-0002', 'CITA-2024-0003', 'CITA-2024-0004', 'CITA-2024-0005'],
      'Fecha_Cita': ['2024-01-15', '2024-01-15', '2024-01-16', '2024-01-16', '2024-01-17'],
      'Hora_Cita': ['08:00', '08:30', '09:00', '09:30', '10:00'],
      'Nombre_Paciente': ['Carlos Mendoza', 'Ana Lucía Torres', 'Roberto Gómez', 'María Fernanda Ruiz', 'Juan Esteban Silva'],
      'Edad': [45, 32, 58, 28, 12],
      'Genero': ['Masculino', 'Femenino', 'Masculino', 'Femenino', 'Masculino'],
      'Tipo_Paciente': ['EPS', 'Particular', 'Seguro Privado', 'EPS', 'Empresarial'],
      'Nombre_Doctor': ['Dr. Andrés Pérez', 'Dra. Carmen López', 'Dr. Jorge Ramírez', 'Dra. Carmen López', 'Dr. Felipe Martínez'],
      'Especialidad': ['Cardiología', 'Medicina General', 'Neumología', 'Medicina General', 'Pediatría'],
      'Sede_Clinica': ['Sede Norte', 'Sede Centro', 'Sede Norte', 'Sede Sur', 'Sede Centro'],
      'Tipo_Consulta': ['Control', 'Primera vez', 'Urgencias', 'Control', 'Primera vez'],
      'Estado_Cita': ['Atendida', 'Atendida', 'Atendida', 'Cancelada', 'Atendida'],
      'Duracion_Minutos': [25, 35, 45, 0, 30],
      'Diagnostico_Principal': ['Hipertensión', 'Gripe', 'Asma', null, 'Vacunación'],
      'Costo_Consulta': [85000, 120000, 150000, 0, 90000],
      'Costo_Medicamentos': [45000, 38000, 120000, 0, 0],
      'Costo_Examenes': [125000, 0, 250000, 0, 0],
      'Costo_Total': [255000, 158000, 520000, 0, 90000],
      'Satisfaccion_Paciente': [5, 4, 5, null, 5],
      'Requiere_Cirugia': [false, false, false, false, false],
      'Requiere_Procedimiento': [true, false, true, false, false]
    },
    suggestedAnalyses: [
      'Análisis de productividad por doctor y especialidad',
      'Tasa de cancelaciones y no-shows',
      'Distribución de pacientes por tipo y edad',
      'Análisis de costos por especialidad y sede',
      'Satisfacción del paciente por doctor',
      'Tendencias de citas por mes y día de semana',
      'Análisis de derivaciones a cirugía y procedimientos',
      'Revenue por sede y tipo de paciente',
      'Análisis de diagnósticos más frecuentes',
      'Tiempo promedio de consulta por especialidad',
      'Ocupación de horarios por sede',
      'Análisis de urgencias vs consultas programadas'
    ],
    suggestedKPIs: [
      'Citas Atendidas por Día',
      'Tasa de Asistencia %',
      'Tiempo Promedio de Espera',
      'Satisfacción Promedio',
      'Revenue por Cita',
      'Ocupación de Doctores %',
      'Tasa de Cancelación %',
      'Pacientes Nuevos vs Recurrentes',
      'Costo Promedio por Paciente',
      'Cirugías Derivadas',
      'Ingresos por Sede',
      'Eficiencia de Consultorios %'
    ]
  },
  {
    id: 'ecommerce-analytics',
    name: 'E-commerce - Analytics Digital',
    category: 'Retail',
    description: 'Datos completos de una tienda online incluyendo pedidos, productos, clientes, sesiones web, campañas de marketing y funnel de conversión. Perfecto para análisis de comportamiento digital y CRO.',
    icon: '🛍️',
    color: 'pink',
    rowCount: 50000,
    fields: [
      { name: 'ID_Pedido', type: 'Texto', description: 'Número de orden único' },
      { name: 'Fecha_Pedido', type: 'Fecha', description: 'Fecha de la compra' },
      { name: 'Hora_Pedido', type: 'Texto', description: 'Hora de la transacción' },
      { name: 'ID_Cliente', type: 'Texto', description: 'Código de cliente' },
      { name: 'Nombre_Cliente', type: 'Texto', description: 'Nombre del comprador' },
      { name: 'Email_Cliente', type: 'Texto', description: 'Correo electrónico' },
      { name: 'Ciudad_Envio', type: 'Texto', description: 'Ciudad de entrega' },
      { name: 'Region_Envio', type: 'Texto', description: 'Región/Departamento' },
      { name: 'Segmento_Cliente', type: 'Texto', description: 'Nuevo, Recurrente, VIP, Inactivo' },
      { name: 'Canal_Adqusicion', type: 'Texto', description: 'Orgánico, Paid, Social, Email, Directo' },
      { name: 'Campana_Marketing', type: 'Texto', description: 'Campaña que generó la venta (null si orgánico)' },
      { name: 'ID_Producto', type: 'Texto', description: 'SKU del producto' },
      { name: 'Nombre_Producto', type: 'Texto', description: 'Nombre del artículo' },
      { name: 'Categoria_Producto', type: 'Texto', description: 'Línea de producto' },
      { name: 'Subcategoria', type: 'Texto', description: 'Categoría específica' },
      { name: 'Marca', type: 'Texto', description: 'Fabricante' },
      { name: 'Cantidad', type: 'Número', description: 'Unidades compradas' },
      { name: 'Precio_Unitario', type: 'Moneda', description: 'Precio del producto' },
      { name: 'Descuento_Aplicado', type: 'Porcentaje', description: '% de descuento' },
      { name: 'Costo_Envio', type: 'Moneda', description: 'Valor del envío' },
      { name: 'Total_Pedido', type: 'Moneda', description: 'Valor total de la orden' },
      { name: 'Metodo_Pago', type: 'Texto', description: 'Tarjeta, PSE, Efecty, Contraentrega' },
      { name: 'Estado_Pedido', type: 'Texto', description: 'Completado, Procesando, Enviado, Devuelto, Cancelado' },
      { name: 'Dias_Entrega', type: 'Número', description: 'Días hasta la entrega' },
      { name: 'Sesiones_Pre_Compra', type: 'Número', description: 'Visitas al sitio antes de comprar' },
      { name: 'Device_Type', type: 'Texto', description: 'Desktop, Mobile, Tablet' }
    ],
    sampleData: {
      'ID_Pedido': ['EC-2024-10001', 'EC-2024-10002', 'EC-2024-10003', 'EC-2024-10004', 'EC-2024-10005'],
      'Fecha_Pedido': ['2024-01-15', '2024-01-15', '2024-01-16', '2024-01-16', '2024-01-17'],
      'Hora_Pedido': ['10:30', '14:45', '09:15', '20:20', '11:00'],
      'Nombre_Cliente': ['Laura Martínez', 'Carlos Ruiz', 'Ana Gómez', 'Pedro Sánchez', 'María López'],
      'Email_Cliente': ['laura@email.com', 'carlos@email.com', 'ana@email.com', 'pedro@email.com', 'maria@email.com'],
      'Ciudad_Envio': ['Bogotá', 'Medellín', 'Cali', 'Barranquilla', 'Bogotá'],
      'Segmento_Cliente': ['VIP', 'Nuevo', 'Recurrente', 'Nuevo', 'Recurrente'],
      'Canal_Adqusicion': ['Paid', 'Orgánico', 'Social', 'Email', 'Directo'],
      'Campana_Marketing': ['Black Friday', null, 'Instagram Ads', 'Newsletter Enero', null],
      'Nombre_Producto': ['Zapatillas Runner Pro', 'Audífonos Bluetooth', 'Mochila Laptop', 'Reloj Smart', 'Camiseta Deportiva'],
      'Categoria_Producto': ['Calzado', 'Electrónica', 'Accesorios', 'Tecnología', 'Ropa'],
      'Marca': ['Nike', 'Sony', 'Samsonite', 'Apple', 'Adidas'],
      'Cantidad': [1, 2, 1, 1, 3],
      'Precio_Unitario': [450000, 280000, 180000, 1200000, 85000],
      'Descuento_Aplicado': [0.20, 0.10, 0.15, 0, 0.25],
      'Costo_Envio': [15000, 0, 12000, 0, 18000],
      'Total_Pedido': [375000, 504000, 165000, 1200000, 209250],
      'Metodo_Pago': ['Tarjeta', 'PSE', 'Tarjeta', 'Tarjeta', 'Efecty'],
      'Estado_Pedido': ['Completado', 'Completado', 'Enviado', 'Completado', 'Procesando'],
      'Dias_Entrega': [2, 3, null, 1, null],
      'Sesiones_Pre_Compra': [5, 1, 8, 12, 3],
      'Device_Type': ['Mobile', 'Desktop', 'Mobile', 'Desktop', 'Mobile']
    },
    suggestedAnalyses: [
      'Funnel de conversión: visitas → pedidos',
      'Análisis de carrito abandonado',
      'CLV (Customer Lifetime Value) por segmento',
      'CAC (Customer Acquisition Cost) por canal',
      'Análisis de cohortes: retención de clientes',
      'Productos más vendidos por categoría y marca',
      'Análisis de estacionalidad y días de la semana',
      'Tasa de devoluciones por categoría',
      'Performance de campañas de marketing (ROAS)',
      'Análisis de dispositivos: mobile vs desktop',
      'Tiempo promedio de conversión',
      'Análisis de envío gratis vs pago'
    ],
    suggestedKPIs: [
      'GMV (Gross Merchandise Value)',
      'AOV (Average Order Value)',
      'Tasa de Conversión %',
      'CAC por Canal',
      'ROAS (Return on Ad Spend)',
      'Tasa de Retención 30 días',
      'LTV:CAC Ratio',
      'Tasa de Devolución %',
      'Pedidos por Cliente',
      'Revenue por Dispositivo',
      'Tiempo Medio de Entrega',
      'NPS Score'
    ]
  },
  {
    id: 'educacion-institucion',
    name: 'Educación - Analytics Académico',
    category: 'General',
    description: 'Datos de una institución educativa incluyendo estudiantes, cursos, matrículas, calificaciones, asistencia y desempeño. Ideal para dashboards de gestión educativa y seguimiento académico.',
    icon: '🎓',
    color: 'indigo',
    rowCount: 18000,
    fields: [
      { name: 'ID_Estudiante', type: 'Texto', description: 'Código único del estudiante' },
      { name: 'Nombre_Estudiante', type: 'Texto', description: 'Nombre completo' },
      { name: 'Genero', type: 'Texto', description: 'Masculino, Femenino' },
      { name: 'Edad', type: 'Número', description: 'Edad en años' },
      { name: 'Programa_Academico', type: 'Texto', description: 'Carrera o programa' },
      { name: 'Facultad', type: 'Texto', description: 'Facultad a la que pertenece' },
      { name: 'Nivel_Academico', type: 'Texto', description: 'Pregrado, Posgrado, Tecnología' },
      { name: 'Semestre_Actual', type: 'Número', description: 'Semestre cursado (1-10)' },
      { name: 'Estado_Estudiante', type: 'Texto', description: 'Activo, Inactivo, Graduado, Retirado' },
      { name: 'Anio_Ingreso', type: 'Número', description: 'Año de matrícula' },
      { name: 'Tipo_Admsion', type: 'Texto', description: 'Regular, Transferencia, Readmitido' },
      { name: 'ID_Curso', type: 'Texto', description: 'Código de la asignatura' },
      { name: 'Nombre_Curso', type: 'Texto', description: 'Nombre de la materia' },
      { name: 'Creditos', type: 'Número', description: 'Créditos académicos' },
      { name: 'Docente', type: 'Texto', description: 'Profesor asignado' },
      { name: 'Calificacion_Final', type: 'Número', description: 'Nota definitiva (0-5)' },
      { name: 'Aprobo', type: 'Booleano', description: '¿Aprobó la materia?' },
      { name: 'Asistencia_Porcentaje', type: 'Porcentaje', description: '% de asistencia' },
      { name: 'Periodo_Academico', type: 'Texto', description: '2024-1, 2024-2, etc.' },
      { name: 'Costo_Matricula', type: 'Moneda', description: 'Valor de matrícula del período' },
      { name: 'Becado', type: 'Booleano', description: '¿Tiene beca?' },
      { name: 'Tipo_Beca', type: 'Texto', description: 'Merito, Deportiva, Económica, Ninguna' },
      { name: 'Descuento_Beca', type: 'Porcentaje', description: '% de descuento aplicado' }
    ],
    sampleData: {
      'ID_Estudiante': ['EST-2024-001', 'EST-2024-002', 'EST-2024-003', 'EST-2024-004', 'EST-2024-005'],
      'Nombre_Estudiante': ['Juan Carlos Medina', 'María Alejandra Torres', 'Andrés Felipe Gómez', 'Laura Cristina Ruiz', 'Sergio Andrés Martínez'],
      'Genero': ['Masculino', 'Femenino', 'Masculino', 'Femenino', 'Masculino'],
      'Edad': [20, 22, 19, 21, 23],
      'Programa_Academico': ['Ingeniería Industrial', 'Administración', 'Derecho', 'Psicología', 'Medicina'],
      'Facultad': ['Ingeniería', 'Ciencias Económicas', 'Derecho', 'Ciencias Sociales', 'Salud'],
      'Nivel_Academico': ['Pregrado', 'Pregrado', 'Pregrado', 'Pregrado', 'Pregrado'],
      'Semestre_Actual': [5, 7, 3, 6, 8],
      'Estado_Estudiante': ['Activo', 'Activo', 'Activo', 'Activo', 'Activo'],
      'Anio_Ingreso': [2022, 2021, 2023, 2022, 2021],
      'Tipo_Admsion': ['Regular', 'Regular', 'Regular', 'Transferencia', 'Regular'],
      'Nombre_Curso': ['Estadística II', 'Marketing Digital', 'Derecho Constitucional', 'Psicología del Desarrollo', 'Anatomía'],
      'Creditos': [3, 3, 4, 3, 6],
      'Docente': ['Prof. García', 'Dra. López', 'Dr. Martínez', 'Dra. Sánchez', 'Dr. Ramírez'],
      'Calificacion_Final': [4.2, 4.5, 3.8, 4.0, 4.7],
      'Aprobo': [true, true, true, true, true],
      'Asistencia_Porcentaje': [0.92, 0.95, 0.85, 0.88, 0.96],
      'Periodo_Academico': ['2024-1', '2024-1', '2024-1', '2024-1', '2024-1'],
      'Costo_Matricula': [4500000, 4200000, 4800000, 3900000, 6500000],
      'Becado': [true, false, true, false, false],
      'Tipo_Beca': ['Merito', 'Ninguna', 'Económica', 'Ninguna', 'Ninguna'],
      'Descuento_Beca': [0.50, 0, 0.30, 0, 0]
    },
    suggestedAnalyses: [
      'Tasa de retención y deserción por programa',
      'Promedio académico por facultad y programa',
      'Análisis de asistencia vs calificación',
      'Distribución de estudiantes por semestre',
      'Ingresos por matrículas y becas otorgadas',
      'Rendimiento de estudiantes becados vs no becados',
      'Análisis de cursos con mayor tasa de reprobación',
      'Comparación de calificaciones por docente',
      'Progresión académica por cohorte de ingreso',
      'Análisis de transferencias y readmisiones',
      'Distribución de estudiantes por edad y género',
      'Eficiencia terminal y graduación'
    ],
    suggestedKPIs: [
      'Tasa de Retención %',
      'Promedio Académico Institucional',
      'Tasa de Deserción %',
      'Estudiantes Activos',
      'Ingresos por Matrícula',
      'Valor de Becas Otorgadas',
      'Tasa de Aprobación %',
      'Asistencia Promedio %',
      'Tiempo Medio a la Graduación',
      'Estudiantes por Docente',
      'Carga Académica Promedio',
      'Satisfacción Estudiantil'
    ]
  },
  {
    id: 'manufactura-calidad',
    name: 'Manufactura - Control de Calidad',
    category: 'General',
    description: 'Datos de control de calidad incluyendo inspecciones, defectos, proveedores, máquinas y operarios. Perfecto para análisis Six Sigma, Pareto de defectos y SPC.',
    icon: '🔬',
    color: 'cyan',
    rowCount: 15000,
    fields: [
      { name: 'ID_Inspeccion', type: 'Texto', description: 'Código de inspección' },
      { name: 'Fecha_Inspeccion', type: 'Fecha', description: 'Fecha del control' },
      { name: 'Turno', type: 'Texto', description: 'Mañana, Tarde, Noche' },
      { name: 'ID_Lote', type: 'Texto', description: 'Número de lote' },
      { name: 'Producto', type: 'Texto', description: 'Nombre del producto' },
      { name: 'Linea_Produccion', type: 'Texto', description: 'Línea de fabricación' },
      { name: 'Maquina', type: 'Texto', description: 'Máquina utilizada' },
      { name: 'Operario', type: 'Texto', description: 'Operario responsable' },
      { name: 'Cantidad_Producida', type: 'Número', description: 'Unidades fabricadas' },
      { name: 'Cantidad_Inspeccionada', type: 'Número', description: 'Muestra inspeccionada' },
      { name: 'Cantidad_Defectuosa', type: 'Número', description: 'Unidades rechazadas' },
      { name: 'Tipo_Defecto', type: 'Texto', description: 'Tipo de no conformidad' },
      { name: 'Severidad', type: 'Texto', description: 'Leve, Moderado, Crítico' },
      { name: 'Causa_Raiz', type: 'Texto', description: 'Causa del defecto' },
      { name: 'Proveedor_Material', type: 'Texto', description: 'Proveedor de insumos' },
      { name: 'Costo_Rework', type: 'Moneda', description: 'Costo de retrabajo' },
      { name: 'Costo_Scrap', type: 'Moneda', description: 'Costo de desperdicio' },
      { name: 'Resultado', type: 'Texto', description: 'Aprobado, Rechazado, Condicional' },
      { name: 'Tiempo_Inspeccion_Min', type: 'Número', description: 'Duración del control' },
      { name: 'Inspector', type: 'Texto', description: 'Inspector de calidad' }
    ],
    sampleData: {
      'ID_Inspeccion': ['INSP-2024-0001', 'INSP-2024-0002', 'INSP-2024-0003', 'INSP-2024-0004', 'INSP-2024-0005'],
      'Fecha_Inspeccion': ['2024-01-15', '2024-01-15', '2024-01-16', '2024-01-16', '2024-01-17'],
      'Turno': ['Mañana', 'Tarde', 'Mañana', 'Noche', 'Mañana'],
      'ID_Lote': ['L-2024-001', 'L-2024-002', 'L-2024-003', 'L-2024-004', 'L-2024-005'],
      'Producto': ['Componente A', 'Componente B', 'Ensamble C', 'Pieza D', 'Componente A'],
      'Linea_Produccion': ['L01', 'L02', 'L01', 'L03', 'L01'],
      'Maquina': ['TOR-001', 'FRE-002', 'TOR-001', 'CNC-003', 'TOR-001'],
      'Operario': ['Juan Pérez', 'María López', 'Carlos Ruiz', 'Ana Martínez', 'Juan Pérez'],
      'Cantidad_Producida': [500, 350, 800, 200, 550],
      'Cantidad_Inspeccionada': [50, 35, 80, 20, 55],
      'Cantidad_Defectuosa': [2, 1, 5, 0, 3],
      'Tipo_Defecto': ['Dimensión fuera', 'Acabado', 'Dimensión fuera', null, 'Porosidad'],
      'Severidad': ['Leve', 'Leve', 'Moderado', null, 'Moderado'],
      'Causa_Raiz': ['Desgaste herramienta', 'Ajuste máquina', 'Error programación', null, 'Material defectuoso'],
      'Proveedor_Material': ['Metalúrgica ABC', 'Plásticos XYZ', 'Metalúrgica ABC', 'Químicos DEF', 'Metalúrgica ABC'],
      'Costo_Rework': [150000, 80000, 450000, 0, 220000],
      'Costo_Scrap': [50000, 0, 120000, 0, 80000],
      'Resultado': ['Condicional', 'Aprobado', 'Rechazado', 'Aprobado', 'Condicional'],
      'Tiempo_Inspeccion_Min': [45, 30, 60, 25, 50],
      'Inspector': ['Ing. Rodríguez', 'Tec. Gómez', 'Ing. Rodríguez', 'Tec. Silva', 'Ing. Rodríguez']
    },
    suggestedAnalyses: [
      'Análisis Pareto de defectos (80/20)',
      'Tasa de defectos por máquina y operario',
      'Análisis de costos de no-calidad',
      'Control estadístico de procesos (SPC)',
      'Análisis de proveedores y material',
      'Tendencias de calidad por período',
      'Análisis de causas raíz (Ishikawa digital)',
      'Eficiencia de inspectores',
      'Correlación entre defectos y turno',
      'Análisis de severidad de defectos',
      'First Pass Yield (FPY) por línea',
      'Análisis de capacidad de procesos (Cp, Cpk)'
    ],
    suggestedKPIs: [
      'First Pass Yield %',
      'PPM (Partes Por Millón)',
      'Costo de No-Calidad',
      'Tasa de Defectos %',
      'Costo de Rework',
      'Costo de Scrap',
      'OEE (Overall Equipment Effectiveness)',
      'Tiempo Medio de Inspección',
      'Defectos por Mil Unidades',
      'Cpk (Índice de Capacidad)',
      'Supplier Quality %',
      'On-Time Inspection %'
    ]
  },
  {
    id: 'rrhh-empleados',
    name: 'RRHH - Gestión de Talento',
    category: 'General',
    description: 'Datos de empleados incluyendo departamentos, cargos, salarios, antigüedad y estado laboral. Ideal para análisis de fuerza laboral, rotación y compensaciones.',
    icon: '👥',
    color: 'blue',
    rowCount: 15,
    fields: [
      { name: 'id_empleado', type: 'Texto', description: 'Código único del empleado' },
      { name: 'nombre', type: 'Texto', description: 'Nombre completo del empleado' },
      { name: 'departamento', type: 'Texto', description: 'Departamento al que pertenece' },
      { name: 'cargo', type: 'Texto', description: 'Cargo o posición' },
      { name: 'salario_base', type: 'Moneda', description: 'Salario base mensual en COP' },
      { name: 'fecha_contratacion', type: 'Fecha', description: 'Fecha de ingreso a la empresa' },
      { name: 'antiguedad_anos', type: 'Número', description: 'Años de servicio en la empresa' },
      { name: 'estado', type: 'Texto', description: 'Activo, Inactivo, Vacaciones, etc.' }
    ],
    sampleData: {
      'id_empleado': ['E001', 'E002', 'E003', 'E004', 'E005'],
      'nombre': ['Carlos Rodríguez', 'Ana María López', 'Juan Pablo Gómez', 'Laura Martínez', 'Diego Hernández'],
      'departamento': ['Ventas', 'Marketing', 'IT', 'Finanzas', 'Ventas'],
      'cargo': ['Ejecutivo de Ventas', 'Coordinadora de Marketing', 'Desarrollador Senior', 'Analista Financiero', 'Gerente de Ventas'],
      'salario_base': [2800000, 3200000, 4500000, 3500000, 5500000],
      'fecha_contratacion': ['2019-03-15', '2018-07-01', '2017-11-20', '2020-01-10', '2016-05-25'],
      'antiguedad_anos': [5, 6, 7, 4, 8],
      'estado': ['Activo', 'Activo', 'Activo', 'Activo', 'Activo']
    },
    suggestedAnalyses: [
      'Distribución de empleados por departamento',
      'Análisis de salarios por cargo y antigüedad',
      'Tasa de rotación y retención de talento',
      'Costo total de nómina por departamento',
      'Pirámide organizacional (jerarquías)',
      'Análisis de antigüedad promedio',
      'Comparativa de compensaciones',
      'Distribución de cargos por área',
      'Análisis de contrataciones por período',
      'Dashboard de headcount y crecimiento'
    ],
    suggestedKPIs: [
      'Headcount Total',
      'Costo de Nómina',
      'Rotación de Personal %',
      'Antigüedad Promedio',
      'Salario Promedio',
      'Empleados por Departamento',
      'Tasa de Retención %',
      'Tiempo Medio de Permanencia',
      'Distribución por Nivel Jerárquico',
      'Costo por Empleado'
    ]
  },
  {
    id: 'logistica-inventario',
    name: 'Logística - Control de Inventario',
    category: 'General',
    description: 'Datos de inventario incluyendo productos, categorías, niveles de stock, ubicaciones y rotación. Perfecto para dashboards de supply chain y gestión de almacén.',
    icon: '📦',
    color: 'orange',
    rowCount: 15,
    fields: [
      { name: 'id_producto', type: 'Texto', description: 'Código único del producto' },
      { name: 'nombre_producto', type: 'Texto', description: 'Nombre descriptivo del producto' },
      { name: 'categoria', type: 'Texto', description: 'Categoría o familia del producto' },
      { name: 'stock_actual', type: 'Número', description: 'Cantidad actual en inventario' },
      { name: 'stock_minimo', type: 'Número', description: 'Nivel mínimo permitido' },
      { name: 'stock_maximo', type: 'Número', description: 'Nivel máximo de almacenamiento' },
      { name: 'ubicacion_almacen', type: 'Texto', description: 'Zona o ubicación en almacén' },
      { name: 'costo_unitario', type: 'Moneda', description: 'Costo por unidad en COP' },
      { name: 'valor_total_stock', type: 'Moneda', description: 'Valor total del stock (calculado)' },
      { name: 'rotacion_mensual', type: 'Número', description: 'Unidades vendidas por mes' }
    ],
    sampleData: {
      'id_producto': ['P1001', 'P1002', 'P1003', 'P1004', 'P1005'],
      'nombre_producto': ['Laptop Dell XPS 15', 'Monitor LG 27" 4K', 'Teclado Mecánico Keychron', 'Mouse Logitech MX Master', 'Webcam Logitech C920'],
      'categoria': ['Computadores', 'Periféricos', 'Periféricos', 'Periféricos', 'Accesorios'],
      'stock_actual': [45, 78, 156, 203, 89],
      'stock_minimo': [20, 30, 50, 75, 40],
      'stock_maximo': [100, 150, 300, 400, 200],
      'ubicacion_almacen': ['Zona A1', 'Zona B2', 'Zona B1', 'Zona B1', 'Zona C3'],
      'costo_unitario': [4500000, 1200000, 350000, 280000, 450000],
      'valor_total_stock': [202500000, 93600000, 54600000, 56840000, 40050000],
      'rotacion_mensual': [12, 15, 22, 28, 14]
    },
    suggestedAnalyses: [
      'Análisis ABC de inventario (80/20)',
      'Productos con stock bajo (below minimum)',
      'Valoración de inventario por categoría',
      'Rotación de inventario y productos lentos',
      'Análisis de espacio de almacén por zona',
      'Cobertura de stock por producto',
      'Análisis de sobre-stock y obsolescencia',
      'Tendencias de rotación mensual',
      'Comparativa stock actual vs óptimo',
      'Dashboard de disponibilidad de productos'
    ],
    suggestedKPIs: [
      'Valor Total de Inventario',
      'Rotación de Inventario',
      'Stock de Seguridad %',
      'Productos Sin Stock',
      'Productos Sobre-stock',
      'Días de Inventario Disponible',
      'Precisión de Inventario %',
      'Costo de Almacenamiento',
      'Productos con Rotación Baja',
      'Fill Rate %'
    ]
  },
  {
    id: 'marketing-campanas',
    name: 'Marketing - Análisis de Campañas',
    category: 'General',
    description: 'Datos de campañas de marketing digital incluyendo plataformas, inversiones, impresiones, clics, conversiones y ROI. Ideal para análisis de performance marketing.',
    icon: '📢',
    color: 'rose',
    rowCount: 10,
    fields: [
      { name: 'id_campaña', type: 'Texto', description: 'Código único de la campaña' },
      { name: 'nombre_campaña', type: 'Texto', description: 'Nombre descriptivo de la campaña' },
      { name: 'plataforma', type: 'Texto', description: 'Plataforma publicitaria' },
      { name: 'fecha_inicio', type: 'Fecha', description: 'Fecha de inicio de la campaña' },
      { name: 'fecha_fin', type: 'Fecha', description: 'Fecha de finalización' },
      { name: 'duracion_dias', type: 'Número', description: 'Duración en días' },
      { name: 'inversion_total', type: 'Moneda', description: 'Inversión total en COP' },
      { name: 'impresiones', type: 'Número', description: 'Total de impresiones' },
      { name: 'clics', type: 'Número', description: 'Total de clics' },
      { name: 'ctr', type: 'Porcentaje', description: 'Click-through rate' },
      { name: 'cpc', type: 'Moneda', description: 'Costo por clic' },
      { name: 'conversiones', type: 'Número', description: 'Total de conversiones' },
      { name: 'cost_por_conversion', type: 'Moneda', description: 'Costo por adquisición' },
      { name: 'roi', type: 'Número', description: 'Return on Investment' }
    ],
    sampleData: {
      'id_campaña': ['C001', 'C002', 'C003', 'C004', 'C005'],
      'nombre_campaña': ['Venta de Verano 2024', 'Back to School', 'Lanzamiento Producto X', 'Black Friday 2024', 'Cyber Monday'],
      'plataforma': ['Facebook Ads', 'Instagram Ads', 'Google Ads', 'Meta Ads', 'Google Ads'],
      'fecha_inicio': ['2024-06-01', '2024-07-15', '2024-05-10', '2024-11-20', '2024-12-02'],
      'fecha_fin': ['2024-06-30', '2024-08-15', '2024-06-10', '2024-11-30', '2024-12-05'],
      'duracion_dias': [30, 32, 32, 11, 4],
      'inversion_total': [15000000, 12000000, 20000000, 35000000, 18000000],
      'impresiones': [2450000, 1890000, 3200000, 5800000, 2100000],
      'clics': [36750, 30240, 48000, 104400, 37800],
      'ctr': [0.015, 0.016, 0.015, 0.018, 0.018],
      'cpc': [408, 397, 417, 335, 476],
      'conversiones': [1840, 1512, 2400, 5220, 1890],
      'cost_por_conversion': [8152, 7937, 8333, 6705, 9524],
      'roi': [4.6, 5.1, 4.8, 6.5, 3.8]
    },
    suggestedAnalyses: [
      'Comparativa de ROI por plataforma',
      'Análisis de CTR y engagement',
      'Eficiencia de costos por campaña',
      'Tendencias de conversión por período',
      'Análisis de estacionalidad (verano, black friday)',
      'Comparativa Facebook vs Google Ads',
      'Análisis de costo por adquisición (CPA)',
      'Correlación entre inversión y conversiones',
      'Análisis de duración óptima de campañas',
      'Dashboard de performance multicanal'
    ],
    suggestedKPIs: [
      'ROI Promedio',
      'CTR Promedio %',
      'CPC Promedio',
      'Costo por Conversión',
      'Total de Conversiones',
      'Inversión Total',
      'Impresiones Totales',
      'Tasa de Conversión %',
      'Engagement Rate',
      'Alcance vs Frecuencia'
    ]
  }
]

// Función para generar CSV a partir de los datos de muestra (y extrapolar)
export const generateDatasetCSV = (dataset: Dataset): string => {
  // Usar los datos de muestra como base
  const fields = dataset.fields.map(f => f.name)
  
  // Header
  let csv = fields.join(',') + '\n'
  
  // Datos de muestra
  const sampleCount = dataset.sampleData[fields[0]]?.length || 0
  
  for (let i = 0; i < sampleCount; i++) {
    const row = fields.map(field => {
      const value = dataset.sampleData[field]?.[i]
      if (value === null || value === undefined) return ''
      if (typeof value === 'string' && value.includes(',')) return `"${value}"`
      return String(value)
    })
    csv += row.join(',') + '\n'
  }
  
  // Nota informativa al final
  csv += `\n# Este dataset contiene ${dataset.rowCount} registros totales`
  csv += `\n# Categoría: ${dataset.category}`
  csv += `\n# Descargado de: NovaTech Power BI Learning Platform`
  
  return csv
}

// Función para exportar schema a texto
export const exportDatasetSchema = (dataset: Dataset): string => {
  let text = `DATASET: ${dataset.name}\n`
  text += `${'='.repeat(60)}\n\n`
  text += `Categoría: ${dataset.category}\n`
  text += `Registros: ${dataset.rowCount.toLocaleString()}\n`
  text += `Descripción: ${dataset.description}\n\n`
  
  text += `CAMPOS:\n`
  text += `${'-'.repeat(60)}\n\n`
  
  dataset.fields.forEach(field => {
    text += `• ${field.name}\n`
    text += `  Tipo: ${field.type}\n`
    text += `  Descripción: ${field.description}\n\n`
  })
  
  text += `\nANÁLISIS SUGERIDOS:\n`
  text += `${'-'.repeat(60)}\n\n`
  dataset.suggestedAnalyses.forEach(analysis => {
    text += `• ${analysis}\n`
  })
  
  text += `\n\nKPIs SUGERIDOS:\n`
  text += `${'-'.repeat(60)}\n\n`
  dataset.suggestedKPIs.forEach(kpi => {
    text += `• ${kpi}\n`
  })
  
  return text
}

// Agrupar datasets por categoría
export const getDatasetsByCategory = () => {
  const grouped: Record<string, Dataset[]> = {}
  
  additionalDatasets.forEach(dataset => {
    if (!grouped[dataset.category]) {
      grouped[dataset.category] = []
    }
    grouped[dataset.category].push(dataset)
  })
  
  return grouped
}

export default additionalDatasets
