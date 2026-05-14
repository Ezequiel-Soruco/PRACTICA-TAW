import type { Producto } from '../productos/producto.entity';
export declare class Categoria {
    idCategoria: number;
    nombre: string;
    descripcion: string;
    creadoEn: Date;
    actualizadoEn: Date;
    eliminadoEn: Date;
    productos: Producto[];
}
