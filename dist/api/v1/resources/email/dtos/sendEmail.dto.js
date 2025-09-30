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
exports.SendEmailDto = void 0;
const class_validator_1 = require("class-validator");
class SendEmailDto {
}
exports.SendEmailDto = SendEmailDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsDefined)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(50, { message: "First name can not exceed 50 characters." }),
    (0, class_validator_1.MinLength)(1, { message: "First name can not shorter than 1 character." }),
    __metadata("design:type", String)
], SendEmailDto.prototype, "firstName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsDefined)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(50, { message: "First name can not exceed 50 characters." }),
    (0, class_validator_1.MinLength)(1, { message: "First name can not shorter than 1 character." }),
    __metadata("design:type", String)
], SendEmailDto.prototype, "lastName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsDefined)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.MaxLength)(100, { message: "Email can not exceed 100 characters." }),
    (0, class_validator_1.MinLength)(10, { message: "Email can not be shorter than 10 characters." }),
    __metadata("design:type", String)
], SendEmailDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(50, { message: "Phone number can not exceed 50 characters." }),
    (0, class_validator_1.MinLength)(10, {
        message: "Phone number can not be less than 10 characters.",
    }),
    __metadata("design:type", String)
], SendEmailDto.prototype, "phoneNumber", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsDefined)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(1000, { message: "Message can not exceed 1000 characters." }),
    (0, class_validator_1.MinLength)(10, { message: "Message can not be less than 10 characters." }),
    __metadata("design:type", String)
], SendEmailDto.prototype, "message", void 0);
