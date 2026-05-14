import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class CreateClienteDto {
  @ApiProperty({ example: 'Juan', description: 'Nombres del cliente' })
  @IsString()
  @MinLength(1)
  nombres: string;

  @ApiProperty({ example: 'García', description: 'Apellido paterno del cliente' })
  @IsString()
  @MinLength(1)
  paterno: string;

  @ApiProperty({ example: 'López', description: 'Apellido materno del cliente' })
  @IsString()
  @MinLength(1)
  materno: string;

  @ApiProperty({ example: 'juan.garcia@email.com', description: 'Email del cliente' })
  @IsEmail()
  email: string;
}
