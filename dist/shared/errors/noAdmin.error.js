"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NoAdminFound = void 0;
const app_error_1 = require("./app.error");
class NoAdminFound extends app_error_1.AppError {
    constructor(message = "Admin does not exists") {
        super(message, 404);
        this.message = message;
    }
}
exports.NoAdminFound = NoAdminFound;
