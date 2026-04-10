// Tipos
export interface Venta {
  ID_Venta: string
  Fecha: string
  ID_Producto: string
  ID_Vendedor: string
  ID_Cliente: string
  ID_Region: string
  Cantidad: number
  Precio_Unitario: number
  Descuento_Porcentaje: number
  Costo_Envio: number
}

export interface Producto {
  ID_Producto: string
  Nombre_Producto: string
  Categoría: string
  Subcategoría: string
  Costo_Produccion: number
  Margen_Objetivo: number
}

export interface Vendedor {
  ID_Vendedor: string
  Nombre_Vendedor: string
  Equipo: string
  Fecha_Ingreso: string
  Meta_Mensual: number
}

export interface Region {
  ID_Region: string
  Nombre_Region: string
  País: string
  Zona: string
}

export interface Cliente {
  ID_Cliente: string
  Nombre_Cliente: string
  Tipo_Cliente: string
  Sector: string
  Fecha_Registro: string
}

export interface Meta {
  Mes: string
  Meta_Ventas_Global: number
  Meta_Unidades: number
}

// Datos: Ventas
export const ventasData: Venta[] = [
  { ID_Venta: 'V001', Fecha: '2024-01-05', ID_Producto: 'P001', ID_Vendedor: 'VND01', ID_Cliente: 'C001', ID_Region: 'R01', Cantidad: 2, Precio_Unitario: 2500000, Descuento_Porcentaje: 5, Costo_Envio: 35000 },
  { ID_Venta: 'V002', Fecha: '2024-01-08', ID_Producto: 'P005', ID_Vendedor: 'VND02', ID_Cliente: 'C002', ID_Region: 'R02', Cantidad: 1, Precio_Unitario: 1800000, Descuento_Porcentaje: 0, Costo_Envio: 28000 },
  { ID_Venta: 'V003', Fecha: '2024-01-12', ID_Producto: 'P003', ID_Vendedor: 'VND01', ID_Cliente: 'C003', ID_Region: 'R01', Cantidad: 3, Precio_Unitario: 180000, Descuento_Porcentaje: 10, Costo_Envio: 15000 },
  { ID_Venta: 'V004', Fecha: '2024-01-15', ID_Producto: 'P002', ID_Vendedor: 'VND03', ID_Cliente: 'C004', ID_Region: 'R03', Cantidad: 5, Precio_Unitario: 45000, Descuento_Porcentaje: 0, Costo_Envio: 8000 },
  { ID_Venta: 'V005', Fecha: '2024-01-20', ID_Producto: 'P004', ID_Vendedor: 'VND02', ID_Cliente: 'C005', ID_Region: 'R02', Cantidad: 1, Precio_Unitario: 1200000, Descuento_Porcentaje: 8, Costo_Envio: 25000 },
  { ID_Venta: 'V006', Fecha: '2024-02-02', ID_Producto: 'P001', ID_Vendedor: 'VND04', ID_Cliente: 'C006', ID_Region: 'R04', Cantidad: 1, Precio_Unitario: 2500000, Descuento_Porcentaje: 12, Costo_Envio: 35000 },
  { ID_Venta: 'V007', Fecha: '2024-02-10', ID_Producto: 'P006', ID_Vendedor: 'VND01', ID_Cliente: 'C007', ID_Region: 'R01', Cantidad: 2, Precio_Unitario: 95000, Descuento_Porcentaje: 0, Costo_Envio: 10000 },
  { ID_Venta: 'V008', Fecha: '2024-02-14', ID_Producto: 'P007', ID_Vendedor: 'VND03', ID_Cliente: 'C008', ID_Region: 'R03', Cantidad: 1, Precio_Unitario: 250000, Descuento_Porcentaje: 5, Costo_Envio: 18000 },
  { ID_Venta: 'V009', Fecha: '2024-02-20', ID_Producto: 'P008', ID_Vendedor: 'VND02', ID_Cliente: 'C009', ID_Region: 'R02', Cantidad: 4, Precio_Unitario: 120000, Descuento_Porcentaje: 15, Costo_Envio: 12000 },
  { ID_Venta: 'V010', Fecha: '2024-02-28', ID_Producto: 'P009', ID_Vendedor: 'VND04', ID_Cliente: 'C010', ID_Region: 'R04', Cantidad: 1, Precio_Unitario: 3500000, Descuento_Porcentaje: 3, Costo_Envio: 40000 },
  { ID_Venta: 'V011', Fecha: '2024-03-05', ID_Producto: 'P010', ID_Vendedor: 'VND01', ID_Cliente: 'C001', ID_Region: 'R01', Cantidad: 1, Precio_Unitario: 1800000, Descuento_Porcentaje: 0, Costo_Envio: 30000 },
  { ID_Venta: 'V012', Fecha: '2024-03-08', ID_Producto: 'P003', ID_Vendedor: 'VND03', ID_Cliente: 'C011', ID_Region: 'R03', Cantidad: 6, Precio_Unitario: 180000, Descuento_Porcentaje: 10, Costo_Envio: 15000 },
  { ID_Venta: 'V013', Fecha: '2024-03-12', ID_Producto: 'P001', ID_Vendedor: 'VND02', ID_Cliente: 'C012', ID_Region: 'R02', Cantidad: 1, Precio_Unitario: 2500000, Descuento_Porcentaje: 7, Costo_Envio: 35000 },
  { ID_Venta: 'V014', Fecha: '2024-03-18', ID_Producto: 'P005', ID_Vendedor: 'VND04', ID_Cliente: 'C013', ID_Region: 'R04', Cantidad: 2, Precio_Unitario: 1800000, Descuento_Porcentaje: 5, Costo_Envio: 28000 },
  { ID_Venta: 'V015', Fecha: '2024-03-22', ID_Producto: 'P002', ID_Vendedor: 'VND01', ID_Cliente: 'C014', ID_Region: 'R01', Cantidad: 10, Precio_Unitario: 45000, Descuento_Porcentaje: 20, Costo_Envio: 8000 },
  { ID_Venta: 'V016', Fecha: '2024-04-01', ID_Producto: 'P004', ID_Vendedor: 'VND03', ID_Cliente: 'C015', ID_Region: 'R03', Cantidad: 2, Precio_Unitario: 1200000, Descuento_Porcentaje: 0, Costo_Envio: 25000 },
  { ID_Venta: 'V017', Fecha: '2024-04-05', ID_Producto: 'P008', ID_Vendedor: 'VND02', ID_Cliente: 'C002', ID_Region: 'R02', Cantidad: 3, Precio_Unitario: 120000, Descuento_Porcentaje: 10, Costo_Envio: 12000 },
  { ID_Venta: 'V018', Fecha: '2024-04-10', ID_Producto: 'P001', ID_Vendedor: 'VND04', ID_Cliente: 'C016', ID_Region: 'R04', Cantidad: 1, Precio_Unitario: 2500000, Descuento_Porcentaje: 0, Costo_Envio: 35000 },
  { ID_Venta: 'V019', Fecha: '2024-04-15', ID_Producto: 'P009', ID_Vendedor: 'VND01', ID_Cliente: 'C017', ID_Region: 'R01', Cantidad: 1, Precio_Unitario: 3500000, Descuento_Porcentaje: 5, Costo_Envio: 40000 },
  { ID_Venta: 'V020', Fecha: '2024-04-20', ID_Producto: 'P006', ID_Vendedor: 'VND03', ID_Cliente: 'C018', ID_Region: 'R03', Cantidad: 5, Precio_Unitario: 95000, Descuento_Porcentaje: 0, Costo_Envio: 10000 },
  { ID_Venta: 'V021', Fecha: '2024-05-02', ID_Producto: 'P010', ID_Vendedor: 'VND02', ID_Cliente: 'C019', ID_Region: 'R02', Cantidad: 1, Precio_Unitario: 1800000, Descuento_Porcentaje: 10, Costo_Envio: 30000 },
  { ID_Venta: 'V022', Fecha: '2024-05-08', ID_Producto: 'P003', ID_Vendedor: 'VND04', ID_Cliente: 'C020', ID_Region: 'R04', Cantidad: 4, Precio_Unitario: 180000, Descuento_Porcentaje: 5, Costo_Envio: 15000 },
  { ID_Venta: 'V023', Fecha: '2024-05-15', ID_Producto: 'P007', ID_Vendedor: 'VND01', ID_Cliente: 'C003', ID_Region: 'R01', Cantidad: 2, Precio_Unitario: 250000, Descuento_Porcentaje: 0, Costo_Envio: 18000 },
  { ID_Venta: 'V024', Fecha: '2024-05-20', ID_Producto: 'P001', ID_Vendedor: 'VND03', ID_Cliente: 'C021', ID_Region: 'R03', Cantidad: 2, Precio_Unitario: 2500000, Descuento_Porcentaje: 8, Costo_Envio: 35000 },
  { ID_Venta: 'V025', Fecha: '2024-05-25', ID_Producto: 'P005', ID_Vendedor: 'VND02', ID_Cliente: 'C022', ID_Region: 'R02', Cantidad: 1, Precio_Unitario: 1800000, Descuento_Porcentaje: 0, Costo_Envio: 28000 },
  { ID_Venta: 'V026', Fecha: '2024-06-01', ID_Producto: 'P002', ID_Vendedor: 'VND04', ID_Cliente: 'C023', ID_Region: 'R04', Cantidad: 8, Precio_Unitario: 45000, Descuento_Porcentaje: 15, Costo_Envio: 8000 },
  { ID_Venta: 'V027', Fecha: '2024-06-10', ID_Producto: 'P004', ID_Vendedor: 'VND01', ID_Cliente: 'C024', ID_Region: 'R01', Cantidad: 1, Precio_Unitario: 1200000, Descuento_Porcentaje: 5, Costo_Envio: 25000 },
  { ID_Venta: 'V028', Fecha: '2024-06-15', ID_Producto: 'P008', ID_Vendedor: 'VND03', ID_Cliente: 'C008', ID_Region: 'R03', Cantidad: 2, Precio_Unitario: 120000, Descuento_Porcentaje: 0, Costo_Envio: 12000 },
  { ID_Venta: 'V029', Fecha: '2024-06-20', ID_Producto: 'P009', ID_Vendedor: 'VND02', ID_Cliente: 'C025', ID_Region: 'R02', Cantidad: 1, Precio_Unitario: 3500000, Descuento_Porcentaje: 10, Costo_Envio: 40000 },
  { ID_Venta: 'V030', Fecha: '2024-06-28', ID_Producto: 'P001', ID_Vendedor: 'VND04', ID_Cliente: 'C026', ID_Region: 'R04', Cantidad: 1, Precio_Unitario: 2500000, Descuento_Porcentaje: 0, Costo_Envio: 35000 },
  { ID_Venta: 'V031', Fecha: '2024-07-03', ID_Producto: 'P006', ID_Vendedor: 'VND01', ID_Cliente: 'C027', ID_Region: 'R01', Cantidad: 3, Precio_Unitario: 95000, Descuento_Porcentaje: 5, Costo_Envio: 10000 },
  { ID_Venta: 'V032', Fecha: '2024-07-10', ID_Producto: 'P010', ID_Vendedor: 'VND03', ID_Cliente: 'C028', ID_Region: 'R03', Cantidad: 2, Precio_Unitario: 1800000, Descuento_Porcentaje: 0, Costo_Envio: 30000 },
  { ID_Venta: 'V033', Fecha: '2024-07-15', ID_Producto: 'P003', ID_Vendedor: 'VND02', ID_Cliente: 'C029', ID_Region: 'R02', Cantidad: 5, Precio_Unitario: 180000, Descuento_Porcentaje: 12, Costo_Envio: 15000 },
  { ID_Venta: 'V034', Fecha: '2024-07-22', ID_Producto: 'P005', ID_Vendedor: 'VND04', ID_Cliente: 'C030', ID_Region: 'R04', Cantidad: 1, Precio_Unitario: 1800000, Descuento_Porcentaje: 8, Costo_Envio: 28000 },
  { ID_Venta: 'V035', Fecha: '2024-07-28', ID_Producto: 'P001', ID_Vendedor: 'VND01', ID_Cliente: 'C001', ID_Region: 'R01', Cantidad: 1, Precio_Unitario: 2500000, Descuento_Porcentaje: 0, Costo_Envio: 35000 },
  { ID_Venta: 'V036', Fecha: '2024-08-05', ID_Producto: 'P007', ID_Vendedor: 'VND03', ID_Cliente: 'C031', ID_Region: 'R03', Cantidad: 3, Precio_Unitario: 250000, Descuento_Porcentaje: 5, Costo_Envio: 18000 },
  { ID_Venta: 'V037', Fecha: '2024-08-12', ID_Producto: 'P002', ID_Vendedor: 'VND02', ID_Cliente: 'C032', ID_Region: 'R02', Cantidad: 12, Precio_Unitario: 45000, Descuento_Porcentaje: 10, Costo_Envio: 8000 },
  { ID_Venta: 'V038', Fecha: '2024-08-18', ID_Producto: 'P004', ID_Vendedor: 'VND04', ID_Cliente: 'C033', ID_Region: 'R04', Cantidad: 1, Precio_Unitario: 1200000, Descuento_Porcentaje: 0, Costo_Envio: 25000 },
  { ID_Venta: 'V039', Fecha: '2024-08-25', ID_Producto: 'P008', ID_Vendedor: 'VND01', ID_Cliente: 'C034', ID_Region: 'R01', Cantidad: 6, Precio_Unitario: 120000, Descuento_Porcentaje: 8, Costo_Envio: 12000 },
  { ID_Venta: 'V040', Fecha: '2024-08-30', ID_Producto: 'P009', ID_Vendedor: 'VND03', ID_Cliente: 'C035', ID_Region: 'R03', Cantidad: 1, Precio_Unitario: 3500000, Descuento_Porcentaje: 15, Costo_Envio: 40000 },
  { ID_Venta: 'V041', Fecha: '2024-09-03', ID_Producto: 'P001', ID_Vendedor: 'VND02', ID_Cliente: 'C036', ID_Region: 'R02', Cantidad: 2, Precio_Unitario: 2500000, Descuento_Porcentaje: 5, Costo_Envio: 35000 },
  { ID_Venta: 'V042', Fecha: '2024-09-10', ID_Producto: 'P010', ID_Vendedor: 'VND04', ID_Cliente: 'C037', ID_Region: 'R04', Cantidad: 1, Precio_Unitario: 1800000, Descuento_Porcentaje: 0, Costo_Envio: 30000 },
  { ID_Venta: 'V043', Fecha: '2024-09-18', ID_Producto: 'P003', ID_Vendedor: 'VND01', ID_Cliente: 'C038', ID_Region: 'R01', Cantidad: 3, Precio_Unitario: 180000, Descuento_Porcentaje: 10, Costo_Envio: 15000 },
  { ID_Venta: 'V044', Fecha: '2024-09-22', ID_Producto: 'P006', ID_Vendedor: 'VND03', ID_Cliente: 'C039', ID_Region: 'R03', Cantidad: 4, Precio_Unitario: 95000, Descuento_Porcentaje: 0, Costo_Envio: 10000 },
  { ID_Venta: 'V045', Fecha: '2024-09-28', ID_Producto: 'P005', ID_Vendedor: 'VND02', ID_Cliente: 'C040', ID_Region: 'R02', Cantidad: 2, Precio_Unitario: 1800000, Descuento_Porcentaje: 7, Costo_Envio: 28000 },
  { ID_Venta: 'V046', Fecha: '2024-10-05', ID_Producto: 'P001', ID_Vendedor: 'VND04', ID_Cliente: 'C041', ID_Region: 'R04', Cantidad: 1, Precio_Unitario: 2500000, Descuento_Porcentaje: 0, Costo_Envio: 35000 },
  { ID_Venta: 'V047', Fecha: '2024-10-12', ID_Producto: 'P004', ID_Vendedor: 'VND01', ID_Cliente: 'C042', ID_Region: 'R01', Cantidad: 2, Precio_Unitario: 1200000, Descuento_Porcentaje: 12, Costo_Envio: 25000 },
  { ID_Venta: 'V048', Fecha: '2024-10-18', ID_Producto: 'P007', ID_Vendedor: 'VND03', ID_Cliente: 'C043', ID_Region: 'R03', Cantidad: 1, Precio_Unitario: 250000, Descuento_Porcentaje: 5, Costo_Envio: 18000 },
  { ID_Venta: 'V049', Fecha: '2024-10-25', ID_Producto: 'P002', ID_Vendedor: 'VND02', ID_Cliente: 'C044', ID_Region: 'R02', Cantidad: 15, Precio_Unitario: 45000, Descuento_Porcentaje: 20, Costo_Envio: 8000 },
  { ID_Venta: 'V050', Fecha: '2024-10-30', ID_Producto: 'P008', ID_Vendedor: 'VND04', ID_Cliente: 'C045', ID_Region: 'R04', Cantidad: 3, Precio_Unitario: 120000, Descuento_Porcentaje: 0, Costo_Envio: 12000 },
  { ID_Venta: 'V051', Fecha: '2024-11-05', ID_Producto: 'P009', ID_Vendedor: 'VND01', ID_Cliente: 'C046', ID_Region: 'R01', Cantidad: 1, Precio_Unitario: 3500000, Descuento_Porcentaje: 8, Costo_Envio: 40000 },
  { ID_Venta: 'V052', Fecha: '2024-11-10', ID_Producto: 'P001', ID_Vendedor: 'VND03', ID_Cliente: 'C047', ID_Region: 'R03', Cantidad: 1, Precio_Unitario: 2500000, Descuento_Porcentaje: 0, Costo_Envio: 35000 },
  { ID_Venta: 'V053', Fecha: '2024-11-18', ID_Producto: 'P010', ID_Vendedor: 'VND02', ID_Cliente: 'C048', ID_Region: 'R02', Cantidad: 2, Precio_Unitario: 1800000, Descuento_Porcentaje: 5, Costo_Envio: 30000 },
  { ID_Venta: 'V054', Fecha: '2024-11-22', ID_Producto: 'P003', ID_Vendedor: 'VND04', ID_Cliente: 'C049', ID_Region: 'R04', Cantidad: 7, Precio_Unitario: 180000, Descuento_Porcentaje: 15, Costo_Envio: 15000 },
  { ID_Venta: 'V055', Fecha: '2024-11-28', ID_Producto: 'P005', ID_Vendedor: 'VND01', ID_Cliente: 'C050', ID_Region: 'R01', Cantidad: 1, Precio_Unitario: 1800000, Descuento_Porcentaje: 0, Costo_Envio: 28000 },
  { ID_Venta: 'V056', Fecha: '2024-12-02', ID_Producto: 'P006', ID_Vendedor: 'VND03', ID_Cliente: 'C051', ID_Region: 'R03', Cantidad: 2, Precio_Unitario: 95000, Descuento_Porcentaje: 10, Costo_Envio: 10000 },
  { ID_Venta: 'V057', Fecha: '2024-12-10', ID_Producto: 'P001', ID_Vendedor: 'VND02', ID_Cliente: 'C052', ID_Region: 'R02', Cantidad: 2, Precio_Unitario: 2500000, Descuento_Porcentaje: 5, Costo_Envio: 35000 },
  { ID_Venta: 'V058', Fecha: '2024-12-15', ID_Producto: 'P004', ID_Vendedor: 'VND04', ID_Cliente: 'C053', ID_Region: 'R04', Cantidad: 1, Precio_Unitario: 1200000, Descuento_Porcentaje: 0, Costo_Envio: 25000 },
  { ID_Venta: 'V059', Fecha: '2024-12-20', ID_Producto: 'P007', ID_Vendedor: 'VND01', ID_Cliente: 'C054', ID_Region: 'R01', Cantidad: 4, Precio_Unitario: 250000, Descuento_Porcentaje: 8, Costo_Envio: 18000 },
  { ID_Venta: 'V060', Fecha: '2024-12-28', ID_Producto: 'P009', ID_Vendedor: 'VND03', ID_Cliente: 'C055', ID_Region: 'R03', Cantidad: 1, Precio_Unitario: 3500000, Descuento_Porcentaje: 0, Costo_Envio: 40000 },
]

// Datos: Productos
export const productosData: Producto[] = [
  { ID_Producto: 'P001', Nombre_Producto: 'Laptop Pro 15', Categoría: 'Computadores', Subcategoría: 'Laptops', Costo_Produccion: 1500000, Margen_Objetivo: 40 },
  { ID_Producto: 'P002', Nombre_Producto: 'Mouse Inalámbrico MX', Categoría: 'Accesorios', Subcategoría: 'Periféricos', Costo_Produccion: 18000, Margen_Objetivo: 60 },
  { ID_Producto: 'P003', Nombre_Producto: 'Teclado Mecánico RGB', Categoría: 'Accesorios', Subcategoría: 'Periféricos', Costo_Produccion: 72000, Margen_Objetivo: 60 },
  { ID_Producto: 'P004', Nombre_Producto: 'Monitor UltraWide 27', Categoría: 'Monitores', Subcategoría: 'Pantallas', Costo_Produccion: 720000, Margen_Objetivo: 40 },
  { ID_Producto: 'P005', Nombre_Producto: 'Laptop Air 13', Categoría: 'Computadores', Subcategoría: 'Laptops', Costo_Produccion: 1080000, Margen_Objetivo: 40 },
  { ID_Producto: 'P006', Nombre_Producto: 'Webcam ProHD 1080', Categoría: 'Accesorios', Subcategoría: 'Video', Costo_Produccion: 38000, Margen_Objetivo: 60 },
  { ID_Producto: 'P007', Nombre_Producto: 'Disco SSD NVMe 1TB', Categoría: 'Almacenamiento', Subcategoría: 'Discos', Costo_Produccion: 125000, Margen_Objetivo: 50 },
  { ID_Producto: 'P008', Nombre_Producto: 'Mouse Gamer Elite', Categoría: 'Accesorios', Subcategoría: 'Periféricos', Costo_Produccion: 48000, Margen_Objetivo: 60 },
  { ID_Producto: 'P009', Nombre_Producto: 'Laptop Gamer X17', Categoría: 'Computadores', Subcategoría: 'Laptops', Costo_Produccion: 2100000, Margen_Objetivo: 40 },
  { ID_Producto: 'P010', Nombre_Producto: 'Monitor Curvo 32 4K', Categoría: 'Monitores', Subcategoría: 'Pantallas', Costo_Produccion: 1080000, Margen_Objetivo: 40 },
]

// Datos: Vendedores
export const vendedoresData: Vendedor[] = [
  { ID_Vendedor: 'VND01', Nombre_Vendedor: 'Carlos Méndez', Equipo: 'Equipo Alpha', Fecha_Ingreso: '2021-03-15', Meta_Mensual: 8000000 },
  { ID_Vendedor: 'VND02', Nombre_Vendedor: 'María López', Equipo: 'Equipo Beta', Fecha_Ingreso: '2022-01-10', Meta_Mensual: 7500000 },
  { ID_Vendedor: 'VND03', Nombre_Vendedor: 'Andrés García', Equipo: 'Equipo Alpha', Fecha_Ingreso: '2020-06-20', Meta_Mensual: 8500000 },
  { ID_Vendedor: 'VND04', Nombre_Vendedor: 'Luisa Fernández', Equipo: 'Equipo Beta', Fecha_Ingreso: '2023-02-01', Meta_Mensual: 7000000 },
]

// Datos: Regiones
export const regionesData: Region[] = [
  { ID_Region: 'R01', Nombre_Region: 'Bogotá', País: 'Colombia', Zona: 'Andina' },
  { ID_Region: 'R02', Nombre_Region: 'Medellín', País: 'Colombia', Zona: 'Andina' },
  { ID_Region: 'R03', Nombre_Region: 'Cali', País: 'Colombia', Zona: 'Pacífica' },
  { ID_Region: 'R04', Nombre_Region: 'Barranquilla', País: 'Colombia', Zona: 'Caribe' },
]

// Datos: Clientes
export const clientesData: Cliente[] = [
  { ID_Cliente: 'C001', Nombre_Cliente: 'TechCorp S.A.', Tipo_Cliente: 'Corporativo', Sector: 'Tecnología', Fecha_Registro: '2022-01-10' },
  { ID_Cliente: 'C002', Nombre_Cliente: 'Distribuidora López', Tipo_Cliente: 'PYME', Sector: 'Comercio', Fecha_Registro: '2022-03-15' },
  { ID_Cliente: 'C003', Nombre_Cliente: 'Universidad Nacional', Tipo_Cliente: 'Educación', Sector: 'Educación', Fecha_Registro: '2021-06-20' },
  { ID_Cliente: 'C004', Nombre_Cliente: 'Clínica San José', Tipo_Cliente: 'Corporativo', Sector: 'Salud', Fecha_Registro: '2023-01-05' },
  { ID_Cliente: 'C005', Nombre_Cliente: 'Constructora Andes', Tipo_Cliente: 'Corporativo', Sector: 'Construcción', Fecha_Registro: '2022-08-12' },
  { ID_Cliente: 'C006', Nombre_Cliente: 'StartupX', Tipo_Cliente: 'PYME', Sector: 'Tecnología', Fecha_Registro: '2023-05-18' },
  { ID_Cliente: 'C007', Nombre_Cliente: 'Colegio Moderno', Tipo_Cliente: 'Educación', Sector: 'Educación', Fecha_Registro: '2021-09-01' },
  { ID_Cliente: 'C008', Nombre_Cliente: 'Farmacia Central', Tipo_Cliente: 'PYME', Sector: 'Salud', Fecha_Registro: '2022-04-22' },
  { ID_Cliente: 'C009', Nombre_Cliente: 'Gaming House', Tipo_Cliente: 'PYME', Sector: 'Entretenimiento', Fecha_Registro: '2023-07-10' },
  { ID_Cliente: 'C010', Nombre_Cliente: 'Banco Nacional', Tipo_Cliente: 'Corporativo', Sector: 'Finanzas', Fecha_Registro: '2021-02-28' },
  { ID_Cliente: 'C011', Nombre_Cliente: 'Restaurante El Sabor', Tipo_Cliente: 'PYME', Sector: 'Gastronomía', Fecha_Registro: '2023-03-14' },
  { ID_Cliente: 'C012', Nombre_Cliente: 'Consultora Global', Tipo_Cliente: 'Corporativo', Sector: 'Consultoría', Fecha_Registro: '2022-11-05' },
  { ID_Cliente: 'C013', Nombre_Cliente: 'Tienda Digital', Tipo_Cliente: 'PYME', Sector: 'Comercio', Fecha_Registro: '2023-08-20' },
  { ID_Cliente: 'C014', Nombre_Cliente: 'Alcaldía Municipal', Tipo_Cliente: 'Gobierno', Sector: 'Gobierno', Fecha_Registro: '2021-01-15' },
  { ID_Cliente: 'C015', Nombre_Cliente: 'Hotel Premium', Tipo_Cliente: 'Corporativo', Sector: 'Turismo', Fecha_Registro: '2022-06-30' },
  { ID_Cliente: 'C016', Nombre_Cliente: 'Agencia Creativa', Tipo_Cliente: 'PYME', Sector: 'Marketing', Fecha_Registro: '2023-04-10' },
  { ID_Cliente: 'C017', Nombre_Cliente: 'Firma Legal Asociados', Tipo_Cliente: 'Corporativo', Sector: 'Legal', Fecha_Registro: '2022-09-18' },
  { ID_Cliente: 'C018', Nombre_Cliente: 'Centro Deportivo', Tipo_Cliente: 'PYME', Sector: 'Deporte', Fecha_Registro: '2023-06-25' },
  { ID_Cliente: 'C019', Nombre_Cliente: 'Editorial Moderna', Tipo_Cliente: 'PYME', Sector: 'Medios', Fecha_Registro: '2022-07-12' },
  { ID_Cliente: 'C020', Nombre_Cliente: 'Transportes Rápidos', Tipo_Cliente: 'Corporativo', Sector: 'Logística', Fecha_Registro: '2021-11-08' },
  { ID_Cliente: 'C021', Nombre_Cliente: 'Inmobiliaria Sur', Tipo_Cliente: 'Corporativo', Sector: 'Inmobiliario', Fecha_Registro: '2022-02-14' },
  { ID_Cliente: 'C022', Nombre_Cliente: 'Tienda Eco', Tipo_Cliente: 'PYME', Sector: 'Comercio', Fecha_Registro: '2023-09-01' },
  { ID_Cliente: 'C023', Nombre_Cliente: 'Laboratorio BioTech', Tipo_Cliente: 'Corporativo', Sector: 'Ciencia', Fecha_Registro: '2021-05-20' },
  { ID_Cliente: 'C024', Nombre_Cliente: 'Estudio Arquitectura', Tipo_Cliente: 'PYME', Sector: 'Construcción', Fecha_Registro: '2023-02-28' },
  { ID_Cliente: 'C025', Nombre_Cliente: 'Aseguradora Confianza', Tipo_Cliente: 'Corporativo', Sector: 'Seguros', Fecha_Registro: '2022-10-15' },
  { ID_Cliente: 'C026', Nombre_Cliente: 'Café Artesanal', Tipo_Cliente: 'PYME', Sector: 'Gastronomía', Fecha_Registro: '2023-11-05' },
  { ID_Cliente: 'C027', Nombre_Cliente: 'Fundación Esperanza', Tipo_Cliente: 'ONG', Sector: 'Social', Fecha_Registro: '2021-04-10' },
  { ID_Cliente: 'C028', Nombre_Cliente: 'Imprenta Express', Tipo_Cliente: 'PYME', Sector: 'Medios', Fecha_Registro: '2022-12-01' },
  { ID_Cliente: 'C029', Nombre_Cliente: 'Supermercado Fresh', Tipo_Cliente: 'Corporativo', Sector: 'Comercio', Fecha_Registro: '2021-08-22' },
  { ID_Cliente: 'C030', Nombre_Cliente: 'Veterinaria Amigos', Tipo_Cliente: 'PYME', Sector: 'Salud', Fecha_Registro: '2023-10-12' },
  { ID_Cliente: 'C031', Nombre_Cliente: 'Cooperativa Agrícola', Tipo_Cliente: 'PYME', Sector: 'Agricultura', Fecha_Registro: '2022-05-18' },
  { ID_Cliente: 'C032', Nombre_Cliente: 'Radio Activa', Tipo_Cliente: 'PYME', Sector: 'Medios', Fecha_Registro: '2023-01-20' },
  { ID_Cliente: 'C033', Nombre_Cliente: 'Club Social Elite', Tipo_Cliente: 'Corporativo', Sector: 'Entretenimiento', Fecha_Registro: '2021-07-15' },
  { ID_Cliente: 'C034', Nombre_Cliente: 'Carpintería Don José', Tipo_Cliente: 'PYME', Sector: 'Manufactura', Fecha_Registro: '2023-04-30' },
  { ID_Cliente: 'C035', Nombre_Cliente: 'Instituto Técnico', Tipo_Cliente: 'Educación', Sector: 'Educación', Fecha_Registro: '2022-02-08' },
  { ID_Cliente: 'C036', Nombre_Cliente: 'Exportadora del Café', Tipo_Cliente: 'Corporativo', Sector: 'Agricultura', Fecha_Registro: '2021-03-25' },
  { ID_Cliente: 'C037', Nombre_Cliente: 'Floristería Bella', Tipo_Cliente: 'PYME', Sector: 'Comercio', Fecha_Registro: '2023-08-14' },
  { ID_Cliente: 'C038', Nombre_Cliente: 'Centro Médico Vida', Tipo_Cliente: 'Corporativo', Sector: 'Salud', Fecha_Registro: '2022-06-10' },
  { ID_Cliente: 'C039', Nombre_Cliente: 'Librería Sapiens', Tipo_Cliente: 'PYME', Sector: 'Educación', Fecha_Registro: '2023-05-22' },
  { ID_Cliente: 'C040', Nombre_Cliente: 'Empresa de Energía', Tipo_Cliente: 'Corporativo', Sector: 'Energía', Fecha_Registro: '2021-10-30' },
  { ID_Cliente: 'C041', Nombre_Cliente: 'Panadería Dulce', Tipo_Cliente: 'PYME', Sector: 'Gastronomía', Fecha_Registro: '2023-07-08' },
  { ID_Cliente: 'C042', Nombre_Cliente: 'Agencia de Viajes Sol', Tipo_Cliente: 'PYME', Sector: 'Turismo', Fecha_Registro: '2022-08-25' },
  { ID_Cliente: 'C043', Nombre_Cliente: 'Taller Mecánico Pro', Tipo_Cliente: 'PYME', Sector: 'Automotriz', Fecha_Registro: '2023-03-18' },
  { ID_Cliente: 'C044', Nombre_Cliente: 'Papelería Escolar', Tipo_Cliente: 'PYME', Sector: 'Comercio', Fecha_Registro: '2022-01-28' },
  { ID_Cliente: 'C045', Nombre_Cliente: 'Gimnasio FitLife', Tipo_Cliente: 'PYME', Sector: 'Deporte', Fecha_Registro: '2023-09-15' },
  { ID_Cliente: 'C046', Nombre_Cliente: 'Compañía Minera', Tipo_Cliente: 'Corporativo', Sector: 'Minería', Fecha_Registro: '2021-06-05' },
  { ID_Cliente: 'C047', Nombre_Cliente: 'Estudio Fotográfico', Tipo_Cliente: 'PYME', Sector: 'Marketing', Fecha_Registro: '2023-02-12' },
  { ID_Cliente: 'C048', Nombre_Cliente: 'Colegio Bilingüe', Tipo_Cliente: 'Educación', Sector: 'Educación', Fecha_Registro: '2022-04-08' },
  { ID_Cliente: 'C049', Nombre_Cliente: 'Ferretería Industrial', Tipo_Cliente: 'PYME', Sector: 'Construcción', Fecha_Registro: '2023-06-20' },
  { ID_Cliente: 'C050', Nombre_Cliente: 'Notaría Primera', Tipo_Cliente: 'PYME', Sector: 'Legal', Fecha_Registro: '2022-09-30' },
  { ID_Cliente: 'C051', Nombre_Cliente: 'Spa & Wellness', Tipo_Cliente: 'PYME', Sector: 'Salud', Fecha_Registro: '2023-11-10' },
  { ID_Cliente: 'C052', Nombre_Cliente: 'Fábrica de Muebles', Tipo_Cliente: 'Corporativo', Sector: 'Manufactura', Fecha_Registro: '2021-12-15' },
  { ID_Cliente: 'C053', Nombre_Cliente: 'Pet Shop Amigos', Tipo_Cliente: 'PYME', Sector: 'Comercio', Fecha_Registro: '2023-08-28' },
  { ID_Cliente: 'C054', Nombre_Cliente: 'Academia de Idiomas', Tipo_Cliente: 'PYME', Sector: 'Educación', Fecha_Registro: '2022-03-05' },
  { ID_Cliente: 'C055', Nombre_Cliente: 'Productora Audiovisual', Tipo_Cliente: 'PYME', Sector: 'Medios', Fecha_Registro: '2023-10-01' },
]

// Datos: Metas mensuales
export const metasData: Meta[] = [
  { Mes: '2024-01', Meta_Ventas_Global: 12000000, Meta_Unidades: 25 },
  { Mes: '2024-02', Meta_Ventas_Global: 11000000, Meta_Unidades: 22 },
  { Mes: '2024-03', Meta_Ventas_Global: 13000000, Meta_Unidades: 28 },
  { Mes: '2024-04', Meta_Ventas_Global: 12500000, Meta_Unidades: 26 },
  { Mes: '2024-05', Meta_Ventas_Global: 11500000, Meta_Unidades: 24 },
  { Mes: '2024-06', Meta_Ventas_Global: 13500000, Meta_Unidades: 30 },
  { Mes: '2024-07', Meta_Ventas_Global: 12000000, Meta_Unidades: 25 },
  { Mes: '2024-08', Meta_Ventas_Global: 14000000, Meta_Unidades: 30 },
  { Mes: '2024-09', Meta_Ventas_Global: 13000000, Meta_Unidades: 27 },
  { Mes: '2024-10', Meta_Ventas_Global: 15000000, Meta_Unidades: 32 },
  { Mes: '2024-11', Meta_Ventas_Global: 14500000, Meta_Unidades: 30 },
  { Mes: '2024-12', Meta_Ventas_Global: 16000000, Meta_Unidades: 35 },
]

export const novatechData = {
  ventas: ventasData,
  productos: productosData,
  vendedores: vendedoresData,
  regiones: regionesData,
  clientes: clientesData,
  metas: metasData,
}

export default novatechData
