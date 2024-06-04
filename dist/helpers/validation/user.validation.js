"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginSchema = exports.UserRegisterSchema = void 0;
const zod_1 = require("zod");
exports.UserRegisterSchema = zod_1.z.object({
    name: zod_1.z.string({ required_error: 'Name is required' }),
    email: zod_1.z
        .string({ required_error: 'Email is required' })
        .email('Please provide valid email'),
    password: zod_1.z.string({ required_error: 'Password is required' }),
    mobile: zod_1.z.string({ required_error: 'Mobile is required' }).refine((mobile) => {
        return mobile.length == 10;
    }, { message: 'Mobile number must contains 10 Digits' }),
    gender: zod_1.z.enum(['MALE', 'FEMALE'], {
        message: 'Gender must be either MALE or FEMALE',
    }),
});
exports.loginSchema = zod_1.z.object({
    email: zod_1.z.string({ required_error: 'Email is required' }),
    password: zod_1.z.string({ required_error: 'Password is required' }),
});
//# sourceMappingURL=user.validation.js.map