"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.v1 = void 0;
const email_1 = __importDefault(require("./email"));
/**
 * @param {}
 * @returns {}
 */
const v1 = (app) => {
    app.use("/api/v1/email", email_1.default);
};
exports.v1 = v1;
