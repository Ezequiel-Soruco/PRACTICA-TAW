import type { Orden } from '../ordenes/orden.entity';
import type { Producto } from '../productos/producto.entity';
export declare class OrdenProducto {
    idOrdenProducto: number;
    cantidad: number;
    precio_unitario: number;
    creadoEn: Date;
    actualizadoEn: Date;
    eliminadoEn: Date;
    idOrden: number;
    idProducto: number;
    orden: Orden;
    producto: Producto;
}
