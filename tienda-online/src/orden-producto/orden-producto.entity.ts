import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import type { Orden } from '../ordenes/orden.entity';
import type { Producto } from '../productos/producto.entity';

@Entity('orden_producto')
export class OrdenProducto {
  @PrimaryGeneratedColumn({ name: 'idOrdenProducto' })
  idOrdenProducto: number;

  @Column({ type: 'int' })
  cantidad: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, name: 'precio_unitario' })
  precio_unitario: number;

  @CreateDateColumn({ name: 'creadoEn' })
  creadoEn: Date;

  @UpdateDateColumn({ name: 'actualizadoEn' })
  actualizadoEn: Date;

  @DeleteDateColumn({ name: 'eliminadoEn' })
  eliminadoEn: Date;

  @Column({ name: 'idOrden' })
  idOrden: number;

  @Column({ name: 'idProducto' })
  idProducto: number;

  @ManyToOne('Orden', 'ordenProductos', { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'idOrden' })
  orden: Orden;

  @ManyToOne('Producto', 'ordenProductos', { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'idProducto' })
  producto: Producto;
}

