"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UnknownUrlError = void 0;
const app_error_1 = require("./app.error");
class UnknownUrlError extends app_error_1.AppError {
    constructor(message = "Unknown URL") {
        super(message, 404);
        this.message = message;
    }
}
exports.UnknownUrlError = UnknownUrlError;
