/// <reference types="multer" />
import { UserService } from './user.service';
import { User } from './entities/user.entity';
import { loginSchema } from 'src/helpers/validation/user.validation';
import { IApiResponse } from 'src/common/api.response.types';
import { AuthService } from 'src/auth/auth.service';
import { Request } from 'express';
import { z } from 'zod';
export declare class UserController {
    private readonly userService;
    private readonly authService;
    constructor(userService: UserService, authService: AuthService);
    Users(request: Request): Promise<any>;
    register(userBody: User, file: Express.Multer.File): Promise<IApiResponse>;
    login(body: z.infer<typeof loginSchema>): Promise<IApiResponse>;
}
