import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNumber, IsPositive, Min } from 'class-validator';

export class CreateOrdenProductoDto {
  @ApiProperty({ example: 1, description: 'ID de la orden' })
  @IsInt()
  @IsPositive()
  idOrden: number;

  @ApiProperty({ example: 2, description: 'ID del producto' })
  @IsInt()
  @IsPositive()
  idProducto: number;

  @ApiProperty({ example: 3, description: 'Cantidad del producto en la orden' })
  @IsInt()
  @Min(1)
  cantidad: number;

  @ApiProperty({ example: 499.99, description: 'Precio unitario del producto al momento de la orden' })
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  precio_unitario: number;
}
