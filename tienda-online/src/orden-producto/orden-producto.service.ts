import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrdenProducto } from './orden-producto.entity';
import { CreateOrdenProductoDto } from './dto/create-orden-producto.dto';
import { UpdateOrdenProductoDto } from './dto/update-orden-producto.dto';
import { OrdenesService } from '../ordenes/ordenes.service';
import { ProductosService } from '../productos/productos.service';

@Injectable()
export class OrdenProductoService {
  constructor(
    @InjectRepository(OrdenProducto)
    private readonly ordenProductoRepo: Repository<OrdenProducto>,
    private readonly ordenesService: OrdenesService,
    private readonly productosService: ProductosService,
  ) {}

  findAll(): Promise<OrdenProducto[]> {
    return this.ordenProductoRepo.find({
      relations: ['orden', 'producto'],
    });
  }

  async findOne(id: number): Promise<OrdenProducto> {
    const op = await this.ordenProductoRepo.findOne({
      where: { idOrdenProducto: id },
      relations: ['orden', 'producto', 'orden.cliente'],
    });
    if (!op) {
      throw new NotFoundException(`OrdenProducto con id ${id} no encontrado`);
    }
    return op;
  }

  async create(dto: CreateOrdenProductoDto): Promise<OrdenProducto> {
    // Verifica que orden y producto existan
    await this.ordenesService.findOne(dto.idOrden);
    await this.productosService.findOne(dto.idProducto);

    const op = this.ordenProductoRepo.create(dto);
    return this.ordenProductoRepo.save(op);
  }

  async update(id: number, dto: UpdateOrdenProductoDto): Promise<OrdenProducto> {
    const op = await this.findOne(id);
    if (dto.idOrden) await this.ordenesService.findOne(dto.idOrden);
    if (dto.idProducto) await this.productosService.findOne(dto.idProducto);
    Object.assign(op, dto);
    return this.ordenProductoRepo.save(op);
  }

  async removeProductoFromOrden(
    idOrdenProducto: number,
    idProducto: number,
  ): Promise<{ message: string }> {
    const op = await this.ordenProductoRepo.findOne({
      where: {
        idOrdenProducto,
        idProducto,
      },
    });
    if (!op) {
      throw new NotFoundException(
        `No se encontró el producto con id ${idProducto} en la orden_producto con id ${idOrdenProducto}`,
      );
    }
    await this.ordenProductoRepo.softDelete(op.idOrdenProducto);
    return {
      message: `Producto con id ${idProducto} eliminado de la orden_producto con id ${idOrdenProducto}`,
    };
  }
}
