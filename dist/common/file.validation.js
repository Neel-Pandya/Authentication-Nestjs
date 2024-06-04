"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fileValidation = void 0;
const common_1 = require("@nestjs/common");
const fileValidation = (file) => {
    if (!file)
        throw new common_1.BadRequestException({
            status: 400,
            message: 'Please Upload a file',
        });
};
exports.fileValidation = fileValidation;
//# sourceMappingURL=file.validation.js.map