import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Orden } from './orden.entity';
import { CreateOrdenDto } from './dto/create-orden.dto';
import { UpdateOrdenDto } from './dto/update-orden.dto';
import { ClientesService } from '../clientes/clientes.service';

@Injectable()
export class OrdenesService {
  constructor(
    @InjectRepository(Orden)
    private readonly ordenRepo: Repository<Orden>,
    private readonly clientesService: ClientesService,
  ) {}

  findAll(): Promise<Orden[]> {
    return this.ordenRepo.find({ relations: ['cliente'] });
  }

  async findOne(id: number): Promise<Orden> {
    const orden = await this.ordenRepo.findOne({
      where: { idOrden: id },
      relations: ['cliente', 'ordenProductos', 'ordenProductos.producto'],
    });
    if (!orden) {
      throw new NotFoundException(`Orden con id ${id} no encontrada`);
    }
    return orden;
  }

  async create(dto: CreateOrdenDto): Promise<Orden> {
    // Verifica que el cliente exista
    await this.clientesService.findOne(dto.idCliente);
    const orden = this.ordenRepo.create(dto);
    return this.ordenRepo.save(orden);
  }

  async update(id: number, dto: UpdateOrdenDto): Promise<Orden> {
    const orden = await this.findOne(id);
    if (dto.idCliente) {
      await this.clientesService.findOne(dto.idCliente);
    }
    Object.assign(orden, dto);
    return this.ordenRepo.save(orden);
  }

  async remove(id: number): Promise<{ message: string }> {
    const orden = await this.findOne(id);
    await this.ordenRepo.softDelete(orden.idOrden);
    return { message: `Orden con id ${id} eliminada correctamente` };
  }
}
