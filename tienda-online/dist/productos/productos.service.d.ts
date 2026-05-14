import { Repository } from 'typeorm';
import { Producto } from './producto.entity';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { CategoriasService } from '../categorias/categorias.service';
export declare class ProductosService {
    private readonly productoRepo;
    private readonly categoriasService;
    constructor(productoRepo: Repository<Producto>, categoriasService: CategoriasService);
    findAll(): Promise<Producto[]>;
    findOne(id: number): Promise<Producto>;
    create(dto: CreateProductoDto): Promise<Producto>;
    update(id: number, dto: UpdateProductoDto): Promise<Producto>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
