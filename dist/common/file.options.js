"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fileOptions = void 0;
const common_1 = require("@nestjs/common");
const multer_1 = require("multer");
const Mimes = ['image/jpg', 'image/png', 'image/jpeg'];
exports.fileOptions = {
    dest: './uploads',
    storage: (0, multer_1.diskStorage)({
        destination(req, file, callback) {
            callback(null, './uploads');
        },
        filename(req, file, callback) {
            const randomString = Date.now().toString();
            const mimeType = file.mimetype.replace('image/', '.');
            const fileName = randomString.concat(mimeType);
            callback(null, fileName);
        },
    }),
    fileFilter(req, file, callback) {
        if (Mimes.includes(file.mimetype)) {
            callback(null, true);
        }
        else {
            callback(new common_1.BadRequestException({
                status: 400,
                message: 'Invalid file types only jpg, jpeg, png allowed',
            }), false);
        }
    },
};
//# sourceMappingURL=file.options.js.map