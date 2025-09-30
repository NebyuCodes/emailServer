"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bootstrapRest = void 0;
const http_1 = require("http");
const app_1 = require("./app");
/**
 * @param {}
 * @returns {}
 */
const bootstrapRest = () => {
    const port = process.env.PORT || 3000;
    const server = (0, http_1.createServer)(app_1.app);
    server.listen(port, () => {
        console.info(`Listening on ${port}...`);
    });
    process.on("SIGINT", () => {
        server.close(() => {
            console.warn(`Server is closing`);
        });
    });
};
exports.bootstrapRest = bootstrapRest;
