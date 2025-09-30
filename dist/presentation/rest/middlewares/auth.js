"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.auth = void 0;
const errors_1 = require("../../../shared/errors");
const auth = (...roles) => {
    return (req, res, next) => {
        const user = req.admin;
        if (!roles.includes(user.role))
            return next(new errors_1.NotAuthorizedError());
        next();
    };
};
exports.auth = auth;
