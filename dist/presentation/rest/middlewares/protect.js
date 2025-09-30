"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.protect = void 0;
const errors_1 = require("../../../shared/errors");
const utils_1 = require("../../../utils");
const di_1 = require("../../../di");
/**
 *
 * @param req
 * @param res
 * @param next
 * @returns
 */
const protect = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // Get the Bearer JWT Token
        let token = "";
        if (req.headers.authorization &&
            req.headers.authorization.split(" ")[0] === "Bearer") {
            token = req.headers.authorization.split(" ")[1];
        }
        if (!token)
            return next(new errors_1.NoTokenError());
        // Verify the Token
        const decodedData = (0, utils_1.verifyToken)(token);
        if (decodedData.role === "admin") {
            // Check if there is an admin
            const admin = yield di_1.adminService.getAdmin(decodedData.id);
            if (!admin)
                return next(new errors_1.AppError("Admin does not exists", 400));
            // Check if the admin account is active
            if (!admin.isActive)
                return next(new errors_1.AppError("Admin account is not active", 400));
            // Check if the admin is still using a default password
            if (admin.isDefaultPassword)
                return next(new errors_1.AppError("You are still using a default password. Please update the default password.", 400));
            // Check if the admin updates a password
            if (admin.isPasswordChanged)
                return next(new errors_1.AppError("You have recently changed a password. Please login again.", 400));
            // Check if the admin updates an email or phone number
            if (admin.isEmailOrPhoneNumberChanged)
                return next(new errors_1.AppError("You changed your email or phone number. Please login again.", 400));
            req.admin = admin;
        }
        next();
    }
    catch (error) {
        next(error);
    }
});
exports.protect = protect;
