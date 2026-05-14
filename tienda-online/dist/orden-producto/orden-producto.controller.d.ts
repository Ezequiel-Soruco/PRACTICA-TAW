import { OrdenProductoService } from './orden-producto.service';
import { CreateOrdenProductoDto } from './dto/create-orden-producto.dto';
import { UpdateOrdenProductoDto } from './dto/update-orden-producto.dto';
export declare class OrdenProductoController {
    private readonly ordenProductoService;
    constructor(ordenProductoService: OrdenProductoService);
    findAll(): Promise<import("./orden-producto.entity").OrdenProducto[]>;
    findOne(id: number): Promise<import("./orden-producto.entity").OrdenProducto>;
    create(dto: CreateOrdenProductoDto): Promise<import("./orden-producto.entity").OrdenProducto>;
    update(id: number, dto: UpdateOrdenProductoDto): Promise<import("./orden-producto.entity").OrdenProducto>;
    remove(id: number, productId: number): Promise<{
        message: string;
    }>;
}
