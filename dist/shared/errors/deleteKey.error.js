"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeleteKeyError = void 0;
const app_error_1 = require("./app.error");
class DeleteKeyError extends app_error_1.AppError {
    constructor(message = "Invalid Delete Key") {
        super(message, 400);
        this.message = message;
    }
}
exports.DeleteKeyError = DeleteKeyError;
