"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotFoundError = void 0;
const app_error_1 = require("./app.error");
class NotFoundError extends app_error_1.AppError {
    constructor(message = "Resource can not be found.") {
        super(message, 404);
        this.message = message;
    }
}
exports.NotFoundError = NotFoundError;
