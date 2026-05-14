import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsPositive, IsString, Min, MinLength } from 'class-validator';

export class CreateProductoDto {
  @ApiProperty({ example: 'Laptop HP 15"', description: 'Nombre del producto' })
  @IsString()
  @MinLength(1)
  nombre: string;

  @ApiProperty({
    example: 'Laptop con procesador Intel Core i5',
    description: 'Descripción del producto',
    required: false,
  })
  @IsOptional()
  @IsString()
  descripcion?: string;

  @ApiProperty({ example: 1299.99, description: 'Precio del producto' })
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  precio: number;

  @ApiProperty({ example: 50, description: 'Stock disponible del producto' })
  @IsNumber()
  @Min(0)
  stock: number;

  @ApiProperty({ example: 1, description: 'ID de la categoría a la que pertenece el producto' })
  @IsNumber()
  @IsPositive()
  idCategoria: number;
}
