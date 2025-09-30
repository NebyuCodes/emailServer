"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotAuthorizedError = void 0;
const app_error_1 = require("./app.error");
class NotAuthorizedError extends app_error_1.AppError {
    constructor(message = "Not Authorized") {
        super(message, 403);
        this.message = message;
    }
}
exports.NotAuthorizedError = NotAuthorizedError;
