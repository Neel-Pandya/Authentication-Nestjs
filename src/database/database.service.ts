import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  MongooseModuleOptions,
  MongooseOptionsFactory,
} from '@nestjs/mongoose';
import { IDatabaseType } from 'src/config/env_configs/database.interface';

@Injectable()
export class DatabaseService implements MongooseOptionsFactory {
  constructor(private readonly config: ConfigService<IDatabaseType>) {}

  createMongooseOptions():
    | MongooseModuleOptions
    | Promise<MongooseModuleOptions> {
    const environment = this.config.get<string>('Database.ENV');
    let uri: string;
    const name = this.config.get<string>('Database.NAME');

    if (environment == 'prod') {
      uri =
        'mongodb+srv://npandya2601:<npandya2601>@cluster0.bqa66gj.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';
    } else {
      uri = 'mongodb://localhost:27017';
    }
    return {
      uri,
    };
  }
}
