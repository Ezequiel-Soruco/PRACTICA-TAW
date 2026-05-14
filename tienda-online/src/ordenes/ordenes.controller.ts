import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { OrdenesService } from './ordenes.service';
import { CreateOrdenDto } from './dto/create-orden.dto';
import { UpdateOrdenDto } from './dto/update-orden.dto';

@ApiTags('Órdenes')
@Controller('ordenes')
export class OrdenesController {
  constructor(private readonly ordenesService: OrdenesService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todas las órdenes (incluye cliente)' })
  @ApiResponse({ status: 200, description: 'Lista de órdenes retornada exitosamente.' })
  findAll() {
    return this.ordenesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una orden por ID con todos sus productos' })
  @ApiParam({ name: 'id', type: Number, description: 'ID de la orden' })
  @ApiResponse({ status: 200, description: 'Orden encontrada con cliente y productos.' })
  @ApiResponse({ status: 404, description: 'Orden no encontrada.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.ordenesService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Crear una nueva orden asociada a un cliente existente' })
  @ApiBody({ type: CreateOrdenDto, description: 'Datos de la orden a crear' })
  @ApiResponse({ status: 201, description: 'Orden creada exitosamente.' })
  @ApiResponse({ status: 400, description: 'Datos inválidos.' })
  @ApiResponse({ status: 404, description: 'Cliente con idCliente no encontrado.' })
  create(@Body() dto: CreateOrdenDto) {
    return this.ordenesService.create(dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar el estado de una orden' })
  @ApiParam({ name: 'id', type: Number, description: 'ID de la orden' })
  @ApiBody({ type: UpdateOrdenDto, description: 'Campos a actualizar de la orden' })
  @ApiResponse({ status: 200, description: 'Orden actualizada exitosamente.' })
  @ApiResponse({ status: 404, description: 'Orden no encontrada.' })
  @ApiResponse({ status: 400, description: 'Datos inválidos.' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateOrdenDto) {
    return this.ordenesService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una orden (soft delete)' })
  @ApiParam({ name: 'id', type: Number, description: 'ID de la orden' })
  @ApiResponse({ status: 200, description: 'Orden eliminada exitosamente.' })
  @ApiResponse({ status: 404, description: 'Orden no encontrada.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.ordenesService.remove(id);
  }
}
