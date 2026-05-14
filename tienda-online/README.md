# 🛒 Tienda Online API

API REST para gestionar una tienda online con **NestJS + TypeORM + MySQL (XAMPP)**.

## 🗂️ Módulos

| Módulo | Ruta base |
|---|---|
| Clientes | `/clientes` |
| Categorías | `/categorias` |
| Productos | `/productos` |
| Órdenes | `/ordenes` |
| Orden-Producto | `/orden_producto` |

## 🔗 Relaciones

- **Categoría → Producto**: 1 a N (una categoría tiene muchos productos)
- **Cliente → Orden**: 1 a N (un cliente puede tener muchas órdenes)
- **Orden ↔ Producto**: N a M (a través de la tabla `orden_producto`)

## ⚙️ Requisitos previos

- [Node.js](https://nodejs.org/) v18 o superior
- [npm](https://www.npmjs.com/) v9 o superior
- **XAMPP** (con los servicios de Apache y MySQL activados)

---

## 🚀 Instrucciones para correr el proyecto localmente

Sigue estos pasos cuidadosamente para ejecutar el proyecto en tu computadora:

### 1. Iniciar XAMPP y Base de Datos
1. Abre el panel de control de **XAMPP**.
2. Enciende los módulos de **Apache** y **MySQL** haciendo clic en "Start".
3. Ve a [http://localhost/phpmyadmin](http://localhost/phpmyadmin).
4. Crea una base de datos vacía llamada **`tienda_online`** (o importa directamente el archivo `tienda_online.sql` que se encuentra en la raíz del proyecto).

### 2. Abrir la terminal en la carpeta correcta
Si abriste tu terminal en una carpeta superior (como `PracticaTAW`), asegúrate de entrar a la carpeta del proyecto de NestJS:
```bash
cd tienda-online
```

### 3. Instalar las dependencias
Debes descargar todas las librerías necesarias de Node (esto creará la carpeta `node_modules`):
```bash
npm install
```

### 4. Configurar variables de entorno
Asegúrate de tener un archivo `.env` en la raíz del proyecto (`tienda-online/.env`) con la conexión a XAMPP:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASS=
DB_NAME=tienda_online
PORT=3000
```
*(Nota: En XAMPP, el usuario por defecto es `root` y la contraseña va vacía).*

### 5. Iniciar el servidor en modo desarrollo
Ejecuta el siguiente comando para levantar el servidor:
```bash
npm run start:dev
```
Si todo salió bien, verás el mensaje: `🚀 Servidor corriendo en: http://localhost:3000`

### 6. Probar los endpoints (Swagger)
Abre tu navegador y ve a la siguiente dirección para probar todos los endpoints de forma visual sin necesidad de Postman:
👉 **[http://localhost:3000/api-docs](http://localhost:3000/api-docs)**

---

## 📋 Resumen de Endpoints disponibles

### Clientes (`/clientes`)
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/clientes` | Listar todos los clientes |
| GET | `/clientes/:id` | Obtener cliente por ID |
| POST | `/clientes` | Crear un cliente |
| PATCH | `/clientes/:id` | Actualizar un cliente |
| DELETE | `/clientes/:id` | Eliminar un cliente |

### Categorías (`/categorias`)
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/categorias` | Listar todas las categorías |
| GET | `/categorias/:id` | Obtener categoría por ID (incluye productos) |
| POST | `/categorias` | Crear una categoría |
| PATCH | `/categorias/:id` | Actualizar una categoría |
| DELETE | `/categorias/:id` | Eliminar una categoría |

### Productos (`/productos`)
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/productos` | Listar todos los productos |
| GET | `/productos/:id` | Obtener producto por ID (incluye categoría) |
| POST | `/productos` | Crear un producto |
| PATCH | `/productos/:id` | Actualizar un producto |
| DELETE | `/productos/:id` | Eliminar un producto |

### Órdenes (`/ordenes`)
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/ordenes` | Listar todas las órdenes |
| GET | `/ordenes/:id` | Obtener orden por ID (incluye productos) |
| POST | `/ordenes` | Crear una orden |
| PATCH | `/ordenes/:id` | Actualizar estado de orden |
| DELETE | `/ordenes/:id` | Eliminar una orden |

### Orden-Producto (`/orden_producto`)
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/orden_producto` | Listar todos los orden_producto |
| GET | `/orden_producto/:id` | Obtener orden_producto por ID |
| POST | `/orden_producto` | Agregar producto a orden |
| PATCH | `/orden_producto/:id` | Actualizar cantidad o precio |
| DELETE | `/orden_producto/:id/productos/:productId` | Quitar producto de orden |

## 📦 Scripts disponibles
```bash
npm run start:dev    # Desarrollo con hot-reload
npm run start        # Producción
npm run build        # Compilar proyecto
```
