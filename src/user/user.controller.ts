import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  UploadedFile,
  UseFilters,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { UserService } from './user.service';
import { createUserDto } from 'src/dto/user.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { fileOptions } from 'src/common/file.options';
import { User } from './entities/user.entity';
import { ZodPipe } from 'src/helpers/pipes/zod.pipe';
import {
  UserRegisterSchema,
  loginSchema,
} from 'src/helpers/validation/user.validation';
import { fileValidation } from 'src/common/file.validation';
import { IApiResponse } from 'src/common/api.response.types';
import { AuthService } from 'src/auth/auth.service';
import { AuthGuard } from 'src/guard/auth.guard';
import { Request } from 'express';
import { z } from 'zod';
import { CloudinaryService } from 'src/cloudinary/cloudinary.service';
import { UploadApiResponse } from 'cloudinary';

@Controller('user')
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly cloudinaryService: CloudinaryService,
    private readonly authService: AuthService,
  ) {}

  @UseGuards(AuthGuard)
  @Get()
  async Users(@Req() request: Request) {
    return request['user'];
  }
  @Post('register')
  @HttpCode(HttpStatus.OK)
  @UseInterceptors(FileInterceptor('file'))
  async register(
    @Body(new ZodPipe(UserRegisterSchema)) userBody: User,
    @UploadedFile() file: Express.Multer.File,
  ) {
    fileValidation(file);
    const filename = file.filename;
    const { secure_url } = await this.cloudinaryService.uploadImage(file);
    const user = await this.userService.createUser(userBody, secure_url);
    if (user) {
      return {
        status: 200,
        message: 'User Created Successfully',
      };
    } else
      throw new BadRequestException({
        status: 400,
        message: 'Error in creating the user',
      });
  }

  @Post('/login')
  @HttpCode(200)
  async login(
    @Body(new ZodPipe(loginSchema)) body: z.infer<typeof loginSchema>,
  ): Promise<IApiResponse> {
    const { token, user } = await this.authService.authenticate(body);
    return {
      status: HttpStatus.OK,
      message: 'Logged In Successfully',
      data: {
        access_token: token,
        user,
      },
    };
  }
}
