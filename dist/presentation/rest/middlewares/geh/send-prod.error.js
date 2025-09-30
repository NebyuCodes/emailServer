"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendProd = void 0;
/**
 *
 * @param {AppError} err
 * @param {Response} res
 * @returns {}
 */
const sendProd = (err, res) => {
    if (err.isOperational) {
        res.status(err.statusCode).json({
            status: err.status,
            message: err.message,
        });
    }
    else {
        res.status(500).json({
            status: "ERROR",
            message: "Opps!! Unknown error. Please try again.",
        });
    }
};
exports.sendProd = sendProd;
