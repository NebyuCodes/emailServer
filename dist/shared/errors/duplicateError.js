"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DuplicateError = void 0;
const app_error_1 = require("./app.error");
class DuplicateError extends app_error_1.AppError {
    constructor(message = "Data Already exists") {
        super(message, 400);
        this.message = message;
    }
}
exports.DuplicateError = DuplicateError;
