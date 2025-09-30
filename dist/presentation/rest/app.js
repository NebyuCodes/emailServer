"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const config_1 = require("../../config");
const errors_1 = require("../../shared/errors");
const middlewares_1 = require("../rest/middlewares");
const routes_1 = require("./routes");
const app = (0, express_1.default)();
exports.app = app;
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)());
// app.use(csurf());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: false }));
// Check API Key
app.use((req, res, next) => {
    const apiKey = req.headers["x-api-key"];
    if (!apiKey)
        return next(new errors_1.ApiKeyNotFoundError());
    if (config_1.configs.api_key !== apiKey)
        return next(new errors_1.InvalidApiKeyError());
    next();
});
// Use routers
(0, routes_1.v1)(app);
// Handle Unknown URL
app.use("*", (req, res, next) => {
    return next(new errors_1.UnknownUrlError());
});
// Global error handler
app.use(middlewares_1.geh);
