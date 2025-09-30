"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const router = (0, express_1.Router)();
const middlewares_1 = require("../../../middlewares");
const sendEmail_dto_1 = require("../../../../../api/v1/resources/email/dtos/sendEmail.dto");
const controller_1 = require("./controller");
router.post("/", (0, middlewares_1.validator)(sendEmail_dto_1.SendEmailDto), controller_1.sendEmails);
exports.default = router;
