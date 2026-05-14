import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producto } from './producto.entity';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { CategoriasService } from '../categorias/categorias.service';

@Injectable()
export class ProductosService {
  constructor(
    @InjectRepository(Producto)
    private readonly productoRepo: Repository<Producto>,
    private readonly categoriasService: CategoriasService,
  ) {}

  findAll(): Promise<Producto[]> {
    return this.productoRepo.find({ relations: ['categoria'] });
  }

  async findOne(id: number): Promise<Producto> {
    const producto = await this.productoRepo.findOne({
      where: { idProducto: id },
      relations: ['categoria'],
    });
    if (!producto) {
      throw new NotFoundException(`Producto con id ${id} no encontrado`);
    }
    return producto;
  }

  async create(dto: CreateProductoDto): Promise<Producto> {
    // Verifica que la categoría exista (lanza NotFoundException si no)
    await this.categoriasService.findOne(dto.idCategoria);
    const producto = this.productoRepo.create(dto);
    return this.productoRepo.save(producto);
  }

  async update(id: number, dto: UpdateProductoDto): Promise<Producto> {
    const producto = await this.findOne(id);
    if (dto.idCategoria) {
      await this.categoriasService.findOne(dto.idCategoria);
    }
    Object.assign(producto, dto);
    return this.productoRepo.save(producto);
  }

  async remove(id: number): Promise<{ message: string }> {
    const producto = await this.findOne(id);
    await this.productoRepo.softDelete(producto.idProducto);
    return { message: `Producto con id ${id} eliminado correctamente` };
  }
}
