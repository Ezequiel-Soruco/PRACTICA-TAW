-- ============================================================
--  tienda_online.sql
--  Base de datos para el backend NestJS - Tienda Online
--  Compatible con MySQL 5.7+ / MariaDB (XAMPP)
-- ============================================================

-- 1. Crear y seleccionar la base de datos
CREATE DATABASE IF NOT EXISTS tienda_online
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE tienda_online;

-- ============================================================
-- 2. Tabla: clientes
-- ============================================================
CREATE TABLE IF NOT EXISTS clientes (
  idCliente       INT            NOT NULL AUTO_INCREMENT,
  nombres         VARCHAR(100)   NOT NULL,
  paterno         VARCHAR(100)   NOT NULL,
  materno         VARCHAR(100)   NOT NULL,
  email           VARCHAR(150)   NOT NULL UNIQUE,
  creadoEn        DATETIME(6)    NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  actualizadoEn   DATETIME(6)    NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  eliminadoEn     DATETIME(6)    NULL,
  PRIMARY KEY (idCliente)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 3. Tabla: categorias
-- ============================================================
CREATE TABLE IF NOT EXISTS categorias (
  idCategoria     INT            NOT NULL AUTO_INCREMENT,
  nombre          VARCHAR(100)   NOT NULL,
  descripcion     TEXT           NULL,
  creadoEn        DATETIME(6)    NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  actualizadoEn   DATETIME(6)    NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  eliminadoEn     DATETIME(6)    NULL,
  PRIMARY KEY (idCategoria)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 4. Tabla: productos
-- ============================================================
CREATE TABLE IF NOT EXISTS productos (
  idProducto      INT              NOT NULL AUTO_INCREMENT,
  nombre          VARCHAR(150)     NOT NULL,
  descripcion     TEXT             NULL,
  precio          DECIMAL(10, 2)   NOT NULL,
  stock           INT              NOT NULL DEFAULT 0,
  creadoEn        DATETIME(6)      NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  actualizadoEn   DATETIME(6)      NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  eliminadoEn     DATETIME(6)      NULL,
  idCategoria     INT              NOT NULL,
  PRIMARY KEY (idProducto),
  CONSTRAINT fk_productos_categoria
    FOREIGN KEY (idCategoria) REFERENCES categorias (idCategoria)
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 5. Tabla: ordenes
-- ============================================================
CREATE TABLE IF NOT EXISTS ordenes (
  idOrden         INT              NOT NULL AUTO_INCREMENT,
  estado          VARCHAR(50)      NOT NULL DEFAULT 'pendiente',
  total           DECIMAL(10, 2)   NOT NULL DEFAULT 0.00,
  creadoEn        DATETIME(6)      NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  actualizadoEn   DATETIME(6)      NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  eliminadoEn     DATETIME(6)      NULL,
  idCliente       INT              NOT NULL,
  PRIMARY KEY (idOrden),
  CONSTRAINT fk_ordenes_cliente
    FOREIGN KEY (idCliente) REFERENCES clientes (idCliente)
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 6. Tabla: orden_producto
-- ============================================================
CREATE TABLE IF NOT EXISTS orden_producto (
  idOrdenProducto   INT              NOT NULL AUTO_INCREMENT,
  cantidad          INT              NOT NULL,
  precio_unitario   DECIMAL(10, 2)   NOT NULL,
  creadoEn          DATETIME(6)      NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  actualizadoEn     DATETIME(6)      NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  eliminadoEn       DATETIME(6)      NULL,
  idOrden           INT              NOT NULL,
  idProducto        INT              NOT NULL,
  PRIMARY KEY (idOrdenProducto),
  CONSTRAINT fk_op_orden
    FOREIGN KEY (idOrden) REFERENCES ordenes (idOrden)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_op_producto
    FOREIGN KEY (idProducto) REFERENCES productos (idProducto)
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 7. Datos de ejemplo (opcional - puedes borrar este bloque)
-- ============================================================

-- Categorias
INSERT INTO categorias (nombre, descripcion) VALUES
  ('Electrónica',   'Dispositivos electrónicos y accesorios'),
  ('Ropa',          'Prendas de vestir para todas las edades'),
  ('Hogar',         'Artículos para el hogar y decoración'),
  ('Deportes',      'Equipamiento y ropa deportiva'),
  ('Libros',        'Libros físicos y materiales educativos');

-- Clientes
INSERT INTO clientes (nombres, paterno, materno, email) VALUES
  ('Ana',     'García',    'López',    'ana.garcia@email.com'),
  ('Carlos',  'Martínez',  'Ruiz',     'carlos.martinez@email.com'),
  ('Lucía',   'Fernández', 'Torres',   'lucia.fernandez@email.com');

-- Productos
INSERT INTO productos (nombre, descripcion, precio, stock, idCategoria) VALUES
  ('Auriculares Bluetooth',  'Auriculares inalámbricos con cancelación de ruido', 59.99,  50, 1),
  ('Camiseta Deportiva',     'Camiseta transpirable para entrenamiento',           19.99, 200, 2),
  ('Lámpara de Escritorio',  'Lámpara LED ajustable con USB',                      34.99,  75, 3),
  ('Pelota de Fútbol',       'Balón oficial talla 5',                              29.99,  30, 4),
  ('Clean Code',             'Libro de Robert C. Martin sobre código limpio',      25.00,  40, 5),
  ('Teclado Mecánico',       'Teclado mecánico con switches Cherry MX',            89.99,  20, 1);

-- Ordenes
INSERT INTO ordenes (estado, total, idCliente) VALUES
  ('pendiente',  79.98, 1),
  ('completada', 25.00, 2),
  ('pendiente',  89.99, 3);

-- Orden_Producto
INSERT INTO orden_producto (cantidad, precio_unitario, idOrden, idProducto) VALUES
  (1, 59.99, 1, 1),  -- Ana: 1x Auriculares
  (1, 19.99, 1, 2),  -- Ana: 1x Camiseta
  (1, 25.00, 2, 5),  -- Carlos: 1x Clean Code
  (1, 89.99, 3, 6);  -- Lucía: 1x Teclado Mecánico

-- ============================================================
-- FIN DEL SCRIPT
-- ============================================================

