"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JWTConfig = void 0;
const config_1 = require("@nestjs/config");
exports.JWTConfig = (0, config_1.registerAs)('JWT', () => {
    return {
        SECRET: process.env.JWT_SECRET,
    };
});
//# sourceMappingURL=jwt.config.js.map