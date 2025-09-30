"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppError = void 0;
class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.isOperational = true;
        this.message = message;
        this.statusCode = statusCode;
        this.status = `${this.statusCode}`.startsWith("4") ? "FAIL" : "ERROR";
        Error.captureStackTrace(this, this.constructor);
    }
}
exports.AppError = AppError;
