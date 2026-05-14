"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdenProductoService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const orden_producto_entity_1 = require("./orden-producto.entity");
const ordenes_service_1 = require("../ordenes/ordenes.service");
const productos_service_1 = require("../productos/productos.service");
let OrdenProductoService = class OrdenProductoService {
    constructor(ordenProductoRepo, ordenesService, productosService) {
        this.ordenProductoRepo = ordenProductoRepo;
        this.ordenesService = ordenesService;
        this.productosService = productosService;
    }
    findAll() {
        return this.ordenProductoRepo.find({
            relations: ['orden', 'producto'],
        });
    }
    async findOne(id) {
        const op = await this.ordenProductoRepo.findOne({
            where: { idOrdenProducto: id },
            relations: ['orden', 'producto', 'orden.cliente'],
        });
        if (!op) {
            throw new common_1.NotFoundException(`OrdenProducto con id ${id} no encontrado`);
        }
        return op;
    }
    async create(dto) {
        await this.ordenesService.findOne(dto.idOrden);
        await this.productosService.findOne(dto.idProducto);
        const op = this.ordenProductoRepo.create(dto);
        return this.ordenProductoRepo.save(op);
    }
    async update(id, dto) {
        const op = await this.findOne(id);
        if (dto.idOrden)
            await this.ordenesService.findOne(dto.idOrden);
        if (dto.idProducto)
            await this.productosService.findOne(dto.idProducto);
        Object.assign(op, dto);
        return this.ordenProductoRepo.save(op);
    }
    async removeProductoFromOrden(idOrdenProducto, idProducto) {
        const op = await this.ordenProductoRepo.findOne({
            where: {
                idOrdenProducto,
                idProducto,
            },
        });
        if (!op) {
            throw new common_1.NotFoundException(`No se encontró el producto con id ${idProducto} en la orden_producto con id ${idOrdenProducto}`);
        }
        await this.ordenProductoRepo.softDelete(op.idOrdenProducto);
        return {
            message: `Producto con id ${idProducto} eliminado de la orden_producto con id ${idOrdenProducto}`,
        };
    }
};
exports.OrdenProductoService = OrdenProductoService;
exports.OrdenProductoService = OrdenProductoService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(orden_producto_entity_1.OrdenProducto)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        ordenes_service_1.OrdenesService,
        productos_service_1.ProductosService])
], OrdenProductoService);
//# sourceMappingURL=orden-producto.service.js.map