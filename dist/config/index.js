"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.configs = void 0;
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
const configs = {
    env: process.env.NODE_ENV,
    db: {
        dev: process.env.DB_DEV_REMOTE,
        qa: process.env.DB_QA_REMOTE,
        prod: process.env.DB_PROD_REMOTE,
        local: process.env.DB_LOCAL,
    },
    jwt: {
        secret: process.env.JWT_SECRET,
        expires_in: process.env.JWT_EXPIRES_IN,
    },
    api_key: process.env.API_KEY,
    delete_key: process.env.DELETE_KEY,
    email: {
        user: process.env.EMAIL_USER,
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        password: process.env.EMAIL_PASSWORD,
    },
};
exports.configs = configs;
