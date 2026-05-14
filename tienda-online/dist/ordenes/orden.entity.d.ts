import type { Cliente } from '../clientes/cliente.entity';
import type { OrdenProducto } from '../orden-producto/orden-producto.entity';
export declare class Orden {
    idOrden: number;
    estado: string;
    total: number;
    creadoEn: Date;
    actualizadoEn: Date;
    eliminadoEn: Date;
    idCliente: number;
    cliente: Cliente;
    ordenProductos: OrdenProducto[];
}
