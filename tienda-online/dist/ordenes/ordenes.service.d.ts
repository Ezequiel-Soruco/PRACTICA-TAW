import { Repository } from 'typeorm';
import { Orden } from './orden.entity';
import { CreateOrdenDto } from './dto/create-orden.dto';
import { UpdateOrdenDto } from './dto/update-orden.dto';
import { ClientesService } from '../clientes/clientes.service';
export declare class OrdenesService {
    private readonly ordenRepo;
    private readonly clientesService;
    constructor(ordenRepo: Repository<Orden>, clientesService: ClientesService);
    findAll(): Promise<Orden[]>;
    findOne(id: number): Promise<Orden>;
    create(dto: CreateOrdenDto): Promise<Orden>;
    update(id: number, dto: UpdateOrdenDto): Promise<Orden>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
