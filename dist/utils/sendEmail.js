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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendEmail = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const config_1 = require("../config");
const sendEmail = (data) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const transporter = nodemailer_1.default.createTransport({
            host: config_1.configs.email.host,
            port: config_1.configs.email.port,
            secure: true,
            auth: {
                user: config_1.configs.email.user,
                pass: config_1.configs.email.password,
            },
            tls: {
                rejectUnauthorized: false,
            },
        });
        const htmlContent = `
    <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
      <h2 style="color:#4CAF50;">New Contact Message</h2>
      <p><b>Name:</b> ${data.customerData.firstName} ${data.customerData.lastName}</p>
      ${data.customerData.phoneNumber
            ? `<p><b>Phone:</b> ${data.customerData.phoneNumber}</p>`
            : ""}
      <p><b>Message:</b></p>
      <div style="background:#f9f9f9; padding:15px; border-radius:5px;">
        ${data.message}
      </div>
      <p style="margin-top:20px; font-size:12px; color:#777;">
        This email was generated from your contact form.
      </p>
    </div>
  `;
        const info = yield transporter.sendMail({
            from: data.from,
            to: config_1.configs.email.user,
            subject: data.subject,
            text: data.message,
            html: htmlContent,
        });
    }
    catch (error) {
        console.error(error);
    }
});
exports.sendEmail = sendEmail;
