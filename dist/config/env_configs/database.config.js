"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseConfig = void 0;
const config_1 = require("@nestjs/config");
exports.DatabaseConfig = (0, config_1.registerAs)('Database', () => {
    return {
        URI: process.env.DB_URI,
        NAME: process.env.DB_NAME,
        ENV: process.env.NODE_ENV,
    };
});
//# sourceMappingURL=database.config.js.map