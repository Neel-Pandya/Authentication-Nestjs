import {
  BadRequestException,
  Injectable,
  Logger,
  ValidationError,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { createUserDto } from 'src/dto/user.dto';
import { USER_MODEL, User, UserDocument } from './entities/user.entity';
import { Document, Model } from 'mongoose';
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class UserService {
  private readonly logger: Logger;
  constructor(
    @InjectModel(USER_MODEL) private readonly userModel: Model<UserDocument>,
    private readonly mailservice: MailerService,
  ) {
    this.logger = new Logger();
  }
  async createUser(
    { email, gender, mobile, name, password }: User,
    file: string,
  ): Promise<Document> {
    const user: UserDocument = new this.userModel({
      email,
      password,
      file,
      gender,
      mobile,
      name,
    });
    if (await user.save()) {
      await this.mailservice.sendMail({
        date: Date.now().toLocaleString('en-IN'),
        to: user.email,
        subject: 'Registration Mail',
        text: `Hello ${user.name} Your account is created successfully stay upadated for upcoming features`,
      });
    }
    return user;
  }

  async getUsers(): Promise<UserDocument[]> {
    const users: Array<UserDocument> = await this.userModel.find();
    return users;
  }

  async login() {}
}
