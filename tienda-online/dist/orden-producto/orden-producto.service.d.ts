import { Repository } from 'typeorm';
import { OrdenProducto } from './orden-producto.entity';
import { CreateOrdenProductoDto } from './dto/create-orden-producto.dto';
import { UpdateOrdenProductoDto } from './dto/update-orden-producto.dto';
import { OrdenesService } from '../ordenes/ordenes.service';
import { ProductosService } from '../productos/productos.service';
export declare class OrdenProductoService {
    private readonly ordenProductoRepo;
    private readonly ordenesService;
    private readonly productosService;
    constructor(ordenProductoRepo: Repository<OrdenProducto>, ordenesService: OrdenesService, productosService: ProductosService);
    findAll(): Promise<OrdenProducto[]>;
    findOne(id: number): Promise<OrdenProducto>;
    create(dto: CreateOrdenProductoDto): Promise<OrdenProducto>;
    update(id: number, dto: UpdateOrdenProductoDto): Promise<OrdenProducto>;
    removeProductoFromOrden(idOrdenProducto: number, idProducto: number): Promise<{
        message: string;
    }>;
}
