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
import type { Cliente } from '../clientes/cliente.entity';
import type { OrdenProducto } from '../orden-producto/orden-producto.entity';

@Entity('ordenes')
export class Orden {
  @PrimaryGeneratedColumn({ name: 'idOrden' })
  idOrden: number;

  @Column({ type: 'varchar', length: 50, default: 'pendiente' })
  estado: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  total: number;

  @CreateDateColumn({ name: 'creadoEn' })
  creadoEn: Date;

  @UpdateDateColumn({ name: 'actualizadoEn' })
  actualizadoEn: Date;

  @DeleteDateColumn({ name: 'eliminadoEn' })
  eliminadoEn: Date;

  @Column({ name: 'idCliente' })
  idCliente: number;

  @ManyToOne('Cliente', 'ordenes', { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'idCliente' })
  cliente: Cliente;

  @OneToMany('OrdenProducto', 'orden')
  ordenProductos: OrdenProducto[];
}

