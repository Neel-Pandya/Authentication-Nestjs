"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JwtOption = void 0;
class JwtOption {
    constructor(config) {
        this.config = config;
    }
    createJwtOptions() {
        return {
            secret: this.config.get('JWT.SECRET'),
            signOptions: {
                expiresIn: '1h',
            },
        };
    }
}
exports.JwtOption = JwtOption;
//# sourceMappingURL=jwt.options.js.map