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
exports.OrdenesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const orden_entity_1 = require("./orden.entity");
const clientes_service_1 = require("../clientes/clientes.service");
let OrdenesService = class OrdenesService {
    constructor(ordenRepo, clientesService) {
        this.ordenRepo = ordenRepo;
        this.clientesService = clientesService;
    }
    findAll() {
        return this.ordenRepo.find({ relations: ['cliente'] });
    }
    async findOne(id) {
        const orden = await this.ordenRepo.findOne({
            where: { idOrden: id },
            relations: ['cliente', 'ordenProductos', 'ordenProductos.producto'],
        });
        if (!orden) {
            throw new common_1.NotFoundException(`Orden con id ${id} no encontrada`);
        }
        return orden;
    }
    async create(dto) {
        await this.clientesService.findOne(dto.idCliente);
        const orden = this.ordenRepo.create(dto);
        return this.ordenRepo.save(orden);
    }
    async update(id, dto) {
        const orden = await this.findOne(id);
        if (dto.idCliente) {
            await this.clientesService.findOne(dto.idCliente);
        }
        Object.assign(orden, dto);
        return this.ordenRepo.save(orden);
    }
    async remove(id) {
        const orden = await this.findOne(id);
        await this.ordenRepo.softDelete(orden.idOrden);
        return { message: `Orden con id ${id} eliminada correctamente` };
    }
};
exports.OrdenesService = OrdenesService;
exports.OrdenesService = OrdenesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(orden_entity_1.Orden)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        clientes_service_1.ClientesService])
], OrdenesService);
//# sourceMappingURL=ordenes.service.js.map