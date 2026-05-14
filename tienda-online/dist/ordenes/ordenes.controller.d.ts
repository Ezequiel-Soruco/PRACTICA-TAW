import { OrdenesService } from './ordenes.service';
import { CreateOrdenDto } from './dto/create-orden.dto';
import { UpdateOrdenDto } from './dto/update-orden.dto';
export declare class OrdenesController {
    private readonly ordenesService;
    constructor(ordenesService: OrdenesService);
    findAll(): Promise<import("./orden.entity").Orden[]>;
    findOne(id: number): Promise<import("./orden.entity").Orden>;
    create(dto: CreateOrdenDto): Promise<import("./orden.entity").Orden>;
    update(id: number, dto: UpdateOrdenDto): Promise<import("./orden.entity").Orden>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
