"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NoTokenError = void 0;
const app_error_1 = require("./app.error");
class NoTokenError extends app_error_1.AppError {
    constructor(message = "Please login.") {
        super(message, 400);
        this.message = message;
    }
}
exports.NoTokenError = NoTokenError;
