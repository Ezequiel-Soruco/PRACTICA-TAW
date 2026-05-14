import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsPositive, IsString } from 'class-validator';

export class CreateOrdenDto {
  @ApiProperty({ example: 1, description: 'ID del cliente que realiza la orden' })
  @IsNumber()
  @IsPositive()
  idCliente: number;

  @ApiProperty({
    example: 'pendiente',
    description: 'Estado de la orden (pendiente, procesando, enviado, entregado, cancelado)',
    required: false,
  })
  @IsOptional()
  @IsString()
  estado?: string;

  @ApiProperty({ example: 1299.99, description: 'Total de la orden', required: false })
  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 2 })
  total?: number;
}
