"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.geh = void 0;
const errors_1 = require("../../../../shared/errors");
const config_1 = require("../../../../config");
const send_dev_error_1 = require("./send-dev.error");
const send_prod_error_1 = require("./send-prod.error");
const duplicateError_1 = require("../../../../shared/errors/duplicateError");
const geh = (err, req, res, next) => {
    err.status = err.status || "ERROR";
    err.statusCode = err.statusCode || 500;
    if (err.message.includes("11000")) {
        if (err.message.includes("email")) {
            err = new duplicateError_1.DuplicateError("Email already exists");
        }
        else if (err.message.includes("phone_number")) {
            err = new duplicateError_1.DuplicateError("Phone number already exists");
        }
        else if (err.message.includes("title")) {
            err = new duplicateError_1.DuplicateError("Title already exists");
        }
        else if (err.message.includes("links")) {
            err = new duplicateError_1.DuplicateError("Link URL already exists");
        }
        else if (err.message.includes("name")) {
            err = new duplicateError_1.DuplicateError("Name already exists");
        }
    }
    if (err.name === "JsonWebTokenError") {
        err = new errors_1.AppError("JWT Token Malformed", 401);
    }
    if (err.name === "TokenExpiredError") {
        err = new errors_1.AppError("Token Expired.", 401);
    }
    // Local, Dev, QA, or Production error
    if (config_1.configs.env === "local" || config_1.configs.env === "development") {
        (0, send_dev_error_1.sendDevError)(err, res);
    }
    else if (config_1.configs.env === "qa" || config_1.configs.env === "production") {
        (0, send_prod_error_1.sendProd)(err, res);
    }
};
exports.geh = geh;
