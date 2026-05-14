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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Orden = void 0;
const typeorm_1 = require("typeorm");
let Orden = class Orden {
};
exports.Orden = Orden;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'idOrden' }),
    __metadata("design:type", Number)
], Orden.prototype, "idOrden", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 50, default: 'pendiente' }),
    __metadata("design:type", String)
], Orden.prototype, "estado", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], Orden.prototype, "total", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'creadoEn' }),
    __metadata("design:type", Date)
], Orden.prototype, "creadoEn", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'actualizadoEn' }),
    __metadata("design:type", Date)
], Orden.prototype, "actualizadoEn", void 0);
__decorate([
    (0, typeorm_1.DeleteDateColumn)({ name: 'eliminadoEn' }),
    __metadata("design:type", Date)
], Orden.prototype, "eliminadoEn", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'idCliente' }),
    __metadata("design:type", Number)
], Orden.prototype, "idCliente", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)('Cliente', 'ordenes', { onDelete: 'RESTRICT' }),
    (0, typeorm_1.JoinColumn)({ name: 'idCliente' }),
    __metadata("design:type", Function)
], Orden.prototype, "cliente", void 0);
__decorate([
    (0, typeorm_1.OneToMany)('OrdenProducto', 'orden'),
    __metadata("design:type", Array)
], Orden.prototype, "ordenProductos", void 0);
exports.Orden = Orden = __decorate([
    (0, typeorm_1.Entity)('ordenes')
], Orden);
//# sourceMappingURL=orden.entity.js.map