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
exports.ProductosService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const producto_entity_1 = require("./producto.entity");
const categorias_service_1 = require("../categorias/categorias.service");
let ProductosService = class ProductosService {
    constructor(productoRepo, categoriasService) {
        this.productoRepo = productoRepo;
        this.categoriasService = categoriasService;
    }
    findAll() {
        return this.productoRepo.find({ relations: ['categoria'] });
    }
    async findOne(id) {
        const producto = await this.productoRepo.findOne({
            where: { idProducto: id },
            relations: ['categoria'],
        });
        if (!producto) {
            throw new common_1.NotFoundException(`Producto con id ${id} no encontrado`);
        }
        return producto;
    }
    async create(dto) {
        await this.categoriasService.findOne(dto.idCategoria);
        const producto = this.productoRepo.create(dto);
        return this.productoRepo.save(producto);
    }
    async update(id, dto) {
        const producto = await this.findOne(id);
        if (dto.idCategoria) {
            await this.categoriasService.findOne(dto.idCategoria);
        }
        Object.assign(producto, dto);
        return this.productoRepo.save(producto);
    }
    async remove(id) {
        const producto = await this.findOne(id);
        await this.productoRepo.softDelete(producto.idProducto);
        return { message: `Producto con id ${id} eliminado correctamente` };
    }
};
exports.ProductosService = ProductosService;
exports.ProductosService = ProductosService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(producto_entity_1.Producto)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        categorias_service_1.CategoriasService])
], ProductosService);
//# sourceMappingURL=productos.service.js.map