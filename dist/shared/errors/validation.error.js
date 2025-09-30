"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomValidationError = void 0;
const app_error_1 = require("./app.error");
class CustomValidationError extends app_error_1.AppError {
    constructor(message = "Validation error") {
        super(message, 400);
        this.message = message;
    }
}
exports.CustomValidationError = CustomValidationError;
