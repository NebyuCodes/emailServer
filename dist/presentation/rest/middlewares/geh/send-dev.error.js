"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendDevError = void 0;
/**
 *
 * @param {AppError} err
 * @param {Response} res
 * @returns {}
 */
const sendDevError = (err, res) => {
    res.status(err.statusCode).json({
        status: err.status,
        message: err.message,
        error: err,
        errorStack: err.stack,
    });
};
exports.sendDevError = sendDevError;
