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
import { OrdenProductoService } from './orden-producto.service';
import { CreateOrdenProductoDto } from './dto/create-orden-producto.dto';
import { UpdateOrdenProductoDto } from './dto/update-orden-producto.dto';

@ApiTags('Orden-Producto')
@Controller('orden_producto')
export class OrdenProductoController {
  constructor(private readonly ordenProductoService: OrdenProductoService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todos los registros de orden_producto' })
  @ApiResponse({ status: 200, description: 'Lista de orden_producto retornada exitosamente.' })
  findAll() {
    return this.ordenProductoService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un orden_producto por ID con sus productos' })
  @ApiParam({ name: 'id', type: Number, description: 'ID del registro orden_producto' })
  @ApiResponse({ status: 200, description: 'OrdenProducto encontrado con detalle.' })
  @ApiResponse({ status: 404, description: 'OrdenProducto no encontrado.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.ordenProductoService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Agregar un producto a una orden (crear orden_producto)' })
  @ApiBody({ type: CreateOrdenProductoDto, description: 'Datos de la relación orden-producto' })
  @ApiResponse({ status: 201, description: 'OrdenProducto creado exitosamente.' })
  @ApiResponse({ status: 400, description: 'Datos inválidos.' })
  @ApiResponse({ status: 404, description: 'Orden o Producto no encontrado.' })
  create(@Body() dto: CreateOrdenProductoDto) {
    return this.ordenProductoService.create(dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar cantidad o precio_unitario de un orden_producto' })
  @ApiParam({ name: 'id', type: Number, description: 'ID del registro orden_producto' })
  @ApiBody({ type: UpdateOrdenProductoDto, description: 'Campos a actualizar' })
  @ApiResponse({ status: 200, description: 'OrdenProducto actualizado exitosamente.' })
  @ApiResponse({ status: 404, description: 'OrdenProducto no encontrado.' })
  @ApiResponse({ status: 400, description: 'Datos inválidos.' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateOrdenProductoDto) {
    return this.ordenProductoService.update(id, dto);
  }

  @Delete(':id/productos/:productId')
  @ApiOperation({ summary: 'Quitar un producto de la orden (soft delete)' })
  @ApiParam({ name: 'id', type: Number, description: 'ID del registro orden_producto' })
  @ApiParam({ name: 'productId', type: Number, description: 'ID del producto a quitar' })
  @ApiResponse({ status: 200, description: 'Producto quitado de la orden exitosamente.' })
  @ApiResponse({ status: 404, description: 'OrdenProducto o Producto no encontrado.' })
  remove(
    @Param('id', ParseIntPipe) id: number,
    @Param('productId', ParseIntPipe) productId: number,
  ) {
    return this.ordenProductoService.removeProductoFromOrden(id, productId);
  }
}
