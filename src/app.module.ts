import { Global, MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { ConfigsModule } from './config/config.module';
import { DatabaseModule } from './database/database.module';
import { MongooseModelsModule } from './database/mongoose.models.module';
import { APP_FILTER } from '@nestjs/core';
import { MongooseError } from 'mongoose';
import { ZodFilter } from './helpers/filters/zod.filter';
import { UserController } from './user/user.controller';
import { AuthModule } from './auth/auth.module';
import { JwtModule } from '@nestjs/jwt';
import { JwtOption } from './common/jwt.options';
import { MailModule } from './mailer/mailer.module';
import { CloudinaryProvider } from './cloudinary/cloudinary.provider';
import { CloudinaryService } from './cloudinary/cloudinary.service';

@Global()
@Module({
  imports: [
    ConfigsModule,
    DatabaseModule,
    MongooseModelsModule,
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET,
    }),
    AuthModule,
    MailModule,
    UserModule,
  ],
  controllers: [],
  providers: [
    {
      provide: APP_FILTER,
      useClass: ZodFilter,
    },
    CloudinaryProvider,
    CloudinaryService,
  ],
  exports: [
    ConfigsModule,
    DatabaseModule,
    MongooseModelsModule,
    AuthModule,
    CloudinaryProvider,
    CloudinaryService,
    MailModule,
  ],
})
export class AppModule {}
