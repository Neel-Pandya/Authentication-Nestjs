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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
const common_1 = require("@nestjs/common");
const user_service_1 = require("./user.service");
const platform_express_1 = require("@nestjs/platform-express");
const user_entity_1 = require("./entities/user.entity");
const zod_pipe_1 = require("../helpers/pipes/zod.pipe");
const user_validation_1 = require("../helpers/validation/user.validation");
const file_validation_1 = require("../common/file.validation");
const auth_service_1 = require("../auth/auth.service");
const auth_guard_1 = require("../guard/auth.guard");
const zod_1 = require("zod");
const cloudinary_service_1 = require("../cloudinary/cloudinary.service");
let UserController = class UserController {
    constructor(userService, cloudinaryService, authService) {
        this.userService = userService;
        this.cloudinaryService = cloudinaryService;
        this.authService = authService;
    }
    async Users(request) {
        return request['user'];
    }
    async register(userBody, file) {
        (0, file_validation_1.fileValidation)(file);
        const filename = file.filename;
        const { secure_url } = await this.cloudinaryService.uploadImage(file);
        const user = await this.userService.createUser(userBody, secure_url);
        if (user) {
            return {
                status: 200,
                message: 'User Created Successfully',
            };
        }
        else
            throw new common_1.BadRequestException({
                status: 400,
                message: 'Error in creating the user',
            });
    }
    async login(body) {
        const { token, user } = await this.authService.authenticate(body);
        return {
            status: common_1.HttpStatus.OK,
            message: 'Logged In Successfully',
            data: {
                access_token: token,
                user,
            },
        };
    }
};
exports.UserController = UserController;
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Get)(),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "Users", null);
__decorate([
    (0, common_1.Post)('register'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file')),
    __param(0, (0, common_1.Body)(new zod_pipe_1.ZodPipe(user_validation_1.UserRegisterSchema))),
    __param(1, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [user_entity_1.User, Object]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "register", null);
__decorate([
    (0, common_1.Post)('/login'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Body)(new zod_pipe_1.ZodPipe(user_validation_1.loginSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [void 0]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "login", null);
exports.UserController = UserController = __decorate([
    (0, common_1.Controller)('user'),
    __metadata("design:paramtypes", [user_service_1.UserService,
        cloudinary_service_1.CloudinaryService,
        auth_service_1.AuthService])
], UserController);
//# sourceMappingURL=user.controller.js.map