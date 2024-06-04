"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.USER_MODEL = exports.UserSchema = exports.User = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const gender_enum_1 = require("../../common/gender.enum");
const bcrypt = require("bcryptjs");
let User = class User {
};
exports.User = User;
__decorate([
    (0, mongoose_1.Prop)({ required: [true, 'Name is required'] }),
    __metadata("design:type", String)
], User.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: [true, 'Email is required'], unique: true, index: true }),
    __metadata("design:type", String)
], User.prototype, "email", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: [true, 'Password is required'] }),
    __metadata("design:type", String)
], User.prototype, "password", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: [true, 'Mobile is required'] }),
    __metadata("design:type", Number)
], User.prototype, "mobile", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: [true, 'Gender is required'],
        enum: gender_enum_1.UserSchemaTypes,
        type: String,
    }),
    __metadata("design:type", String)
], User.prototype, "gender", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: [true, 'profile is required'] }),
    __metadata("design:type", String)
], User.prototype, "file", void 0);
exports.User = User = __decorate([
    (0, mongoose_1.Schema)()
], User);
exports.UserSchema = mongoose_1.SchemaFactory.createForClass(User);
exports.USER_MODEL = User.name;
exports.UserSchema.pre('save', async function (next) {
    const user = await this.model().findOne({
        email: this.email,
    });
    if (user)
        throw new common_1.BadRequestException({
            status: 400,
            message: 'User Already exists',
        });
    else {
        const hashedPassword = await bcrypt.hash(this.password, 10);
        this.password = hashedPassword;
    }
    next();
});
exports.UserSchema.method('validatePassword', async function (password, hashedPassword) {
    const passwordMatched = await bcrypt.compare(password, hashedPassword);
    return passwordMatched;
});
exports.UserSchema.static('authenticate', async function (email, password) {
    const user = await this.findOne({
        email: email,
    });
    if (!user) {
        throw new common_1.UnauthorizedException({
            status: common_1.HttpStatus.UNAUTHORIZED,
            message: 'User Not Found',
        });
    }
    const validatePassword = await user.validatePassword(password, user.password);
    if (!validatePassword) {
        throw new common_1.UnauthorizedException({
            status: common_1.HttpStatus.UNAUTHORIZED,
            message: 'Invalid password',
        });
    }
    return user;
});
//# sourceMappingURL=user.entity.js.map