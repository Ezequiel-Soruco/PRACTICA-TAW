import type { Categoria } from '../categorias/categoria.entity';
import type { OrdenProducto } from '../orden-producto/orden-producto.entity';
export declare class Producto {
    idProducto: number;
    nombre: string;
    descripcion: string;
    precio: number;
    stock: number;
    creadoEn: Date;
    actualizadoEn: Date;
    eliminadoEn: Date;
    idCategoria: number;
    categoria: Categoria;
    ordenProductos: OrdenProducto[];
}
