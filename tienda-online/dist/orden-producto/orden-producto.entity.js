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
exports.OrdenProducto = void 0;
const typeorm_1 = require("typeorm");
let OrdenProducto = class OrdenProducto {
};
exports.OrdenProducto = OrdenProducto;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'idOrdenProducto' }),
    __metadata("design:type", Number)
], OrdenProducto.prototype, "idOrdenProducto", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], OrdenProducto.prototype, "cantidad", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2, name: 'precio_unitario' }),
    __metadata("design:type", Number)
], OrdenProducto.prototype, "precio_unitario", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'creadoEn' }),
    __metadata("design:type", Date)
], OrdenProducto.prototype, "creadoEn", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'actualizadoEn' }),
    __metadata("design:type", Date)
], OrdenProducto.prototype, "actualizadoEn", void 0);
__decorate([
    (0, typeorm_1.DeleteDateColumn)({ name: 'eliminadoEn' }),
    __metadata("design:type", Date)
], OrdenProducto.prototype, "eliminadoEn", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'idOrden' }),
    __metadata("design:type", Number)
], OrdenProducto.prototype, "idOrden", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'idProducto' }),
    __metadata("design:type", Number)
], OrdenProducto.prototype, "idProducto", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)('Orden', 'ordenProductos', { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'idOrden' }),
    __metadata("design:type", Function)
], OrdenProducto.prototype, "orden", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)('Producto', 'ordenProductos', { onDelete: 'RESTRICT' }),
    (0, typeorm_1.JoinColumn)({ name: 'idProducto' }),
    __metadata("design:type", Function)
], OrdenProducto.prototype, "producto", void 0);
exports.OrdenProducto = OrdenProducto = __decorate([
    (0, typeorm_1.Entity)('orden_producto')
], OrdenProducto);
//# sourceMappingURL=orden-producto.entity.js.map