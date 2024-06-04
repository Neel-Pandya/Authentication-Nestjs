import { Injectable } from '@nestjs/common';
import { JsonWebTokenError, JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { loginSchema } from 'src/helpers/validation/user.validation';

import {
  IAuth,
  USER_MODEL,
  User,
  UserDocument,
} from 'src/user/entities/user.entity';
import { z } from 'zod';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    @InjectModel(USER_MODEL) private readonly userModel: IAuth,
  ) {}

  async authenticate(
    body: z.infer<typeof loginSchema>,
  ): Promise<{ token: string; user: UserDocument }> {
    const user = await this.userModel.authenticate(body.email, body.password);
    const token = await this.jwtService.signAsync({ user });
    return {
      token,
      user,
    };
  }
}
