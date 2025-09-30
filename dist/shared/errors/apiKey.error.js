"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiKeyNotFoundError = exports.InvalidApiKeyError = void 0;
const app_error_1 = require("./app.error");
class InvalidApiKeyError extends app_error_1.AppError {
    constructor(message = "Invalid API Key.") {
        super(message, 400);
        this.message = message;
    }
}
exports.InvalidApiKeyError = InvalidApiKeyError;
class ApiKeyNotFoundError extends app_error_1.AppError {
    constructor(message = "API Key not found.") {
        super(message, 401);
        this.message = message;
    }
}
exports.ApiKeyNotFoundError = ApiKeyNotFoundError;
