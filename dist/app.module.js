"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const user_module_1 = require("./user/user.module");
const config_module_1 = require("./config/config.module");
const database_module_1 = require("./database/database.module");
const mongoose_models_module_1 = require("./database/mongoose.models.module");
const core_1 = require("@nestjs/core");
const zod_filter_1 = require("./helpers/filters/zod.filter");
const auth_module_1 = require("./auth/auth.module");
const jwt_1 = require("@nestjs/jwt");
const mailer_module_1 = require("./mailer/mailer.module");
const cloudinary_provider_1 = require("./cloudinary/cloudinary.provider");
const cloudinary_service_1 = require("./cloudinary/cloudinary.service");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        imports: [
            config_module_1.ConfigsModule,
            database_module_1.DatabaseModule,
            mongoose_models_module_1.MongooseModelsModule,
            jwt_1.JwtModule.register({
                global: true,
                secret: process.env.JWT_SECRET,
            }),
            auth_module_1.AuthModule,
            mailer_module_1.MailModule,
            user_module_1.UserModule,
        ],
        controllers: [],
        providers: [
            {
                provide: core_1.APP_FILTER,
                useClass: zod_filter_1.ZodFilter,
            },
            cloudinary_provider_1.CloudinaryProvider,
            cloudinary_service_1.CloudinaryService,
        ],
        exports: [
            config_module_1.ConfigsModule,
            database_module_1.DatabaseModule,
            mongoose_models_module_1.MongooseModelsModule,
            auth_module_1.AuthModule,
            cloudinary_provider_1.CloudinaryProvider,
            cloudinary_service_1.CloudinaryService,
            mailer_module_1.MailModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map