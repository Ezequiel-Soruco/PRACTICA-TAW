import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import type { Categoria } from '../categorias/categoria.entity';
import type { OrdenProducto } from '../orden-producto/orden-producto.entity';

@Entity('productos')
export class Producto {
  @PrimaryGeneratedColumn({ name: 'idProducto' })
  idProducto: number;

  @Column({ type: 'varchar', length: 150 })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  precio: number;

  @Column({ type: 'int', default: 0 })
  stock: number;

  @CreateDateColumn({ name: 'creadoEn' })
  creadoEn: Date;

  @UpdateDateColumn({ name: 'actualizadoEn' })
  actualizadoEn: Date;

  @DeleteDateColumn({ name: 'eliminadoEn' })
  eliminadoEn: Date;

  @Column({ name: 'idCategoria' })
  idCategoria: number;

  @ManyToOne('Categoria', 'productos', { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'idCategoria' })
  categoria: Categoria;

  @OneToMany('OrdenProducto', 'producto')
  ordenProductos: OrdenProducto[];
}

