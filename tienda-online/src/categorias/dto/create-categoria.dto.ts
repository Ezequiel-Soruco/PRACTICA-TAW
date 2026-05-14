import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, MinLength } from 'class-validator';

export class CreateCategoriaDto {
  @ApiProperty({ example: 'Electrónica', description: 'Nombre de la categoría' })
  @IsString()
  @MinLength(1)
  nombre: string;

  @ApiProperty({
    example: 'Dispositivos electrónicos y accesorios',
    description: 'Descripción de la categoría',
    required: false,
  })
  @IsOptional()
  @IsString()
  descripcion?: string;
}
