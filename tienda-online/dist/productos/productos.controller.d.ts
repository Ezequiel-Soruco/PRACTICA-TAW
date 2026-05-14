import { ProductosService } from './productos.service';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
export declare class ProductosController {
    private readonly productosService;
    constructor(productosService: ProductosService);
    findAll(): Promise<import("./producto.entity").Producto[]>;
    findOne(id: number): Promise<import("./producto.entity").Producto>;
    create(dto: CreateProductoDto): Promise<import("./producto.entity").Producto>;
    update(id: number, dto: UpdateProductoDto): Promise<import("./producto.entity").Producto>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
