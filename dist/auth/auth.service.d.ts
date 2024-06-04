import { JwtService } from '@nestjs/jwt';
import { loginSchema } from 'src/helpers/validation/user.validation';
import { IAuth, UserDocument } from 'src/user/entities/user.entity';
import { z } from 'zod';
export declare class AuthService {
    private readonly jwtService;
    private readonly userModel;
    constructor(jwtService: JwtService, userModel: IAuth);
    authenticate(body: z.infer<typeof loginSchema>): Promise<{
        token: string;
        user: UserDocument;
    }>;
}
