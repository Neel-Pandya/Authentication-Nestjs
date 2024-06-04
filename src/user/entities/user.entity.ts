import {
  BadRequestException,
  HttpStatus,
  Type,
  UnauthorizedException,
} from '@nestjs/common';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Model } from 'mongoose';
import { UserSchemaTypes } from 'src/common/gender.enum';
import * as bcrypt from 'bcryptjs';

@Schema()
export class User {
  @Prop({ required: [true, 'Name is required'] })
  name: string;

  @Prop({ required: [true, 'Email is required'], unique: true, index: true })
  email: string;

  @Prop({ required: [true, 'Password is required'] })
  password: string;

  @Prop({ required: [true, 'Mobile is required'] })
  mobile: number;

  @Prop({
    required: [true, 'Gender is required'],
    enum: UserSchemaTypes,
    type: String,
  })
  gender: UserSchemaTypes;

  @Prop({ required: [true, 'profile is required'] })
  file: string;

  validatePassword: (user: any) => Promise<boolean>;

  authenticate: (email: string, password: string) => Promise<UserDocument>;
}

export const UserSchema = SchemaFactory.createForClass(User);
export const USER_MODEL = User.name;
export type UserDocument = User & Document;

export interface IAuth extends UserDocument {
  authenticate: (email: string, password: string) => Promise<UserDocument>;
}

UserSchema.pre('save', async function (next) {
  const user: Document<User> = await this.model().findOne({
    email: this.email,
  });

  if (user)
    throw new BadRequestException({
      status: 400,
      message: 'User Already exists',
    });
  else {
    const hashedPassword = await bcrypt.hash(this.password, 10);
    this.password = hashedPassword;
  }
  next();
});

UserSchema.method(
  'validatePassword',
  async function (password: string, hashedPassword: string) {
    const passwordMatched = await bcrypt.compare(password, hashedPassword);
    return passwordMatched;
  },
);
UserSchema.static(
  'authenticate',
  async function (email: string, password: string): Promise<Document> {
    const user = await this.findOne({
      email: email,
    });

    if (!user) {
      throw new UnauthorizedException({
        status: HttpStatus.UNAUTHORIZED,
        message: 'User Not Found',
      });
    }
    const validatePassword = await user.validatePassword(
      password,
      user.password,
    );
    if (!validatePassword) {
      throw new UnauthorizedException({
        status: HttpStatus.UNAUTHORIZED,
        message: 'Invalid password',
      });
    }
    return user;
  },
);
