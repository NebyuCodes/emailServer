"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validator = validator;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const errors_1 = require("../../../shared/errors");
/**
 * @param {T} DtoClass
 * @returns {}
 */
function validator(DtoClass) {
    return (req, res, next) => __awaiter(this, void 0, void 0, function* () {
        const instance = (0, class_transformer_1.plainToInstance)(DtoClass, req.body);
        const errors = yield (0, class_validator_1.validate)(instance);
        if (errors.length > 0)
            return next(new errors_1.CustomValidationError(errors
                .map((error) => Object.values(error.constraints).join(""))
                .join(",\n")));
        next();
    });
}
