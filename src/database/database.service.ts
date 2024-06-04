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
    const uri = this.config.get<string>('Database.URI');
    const name = this.config.get<string>('Database.NAME');
    return {
      uri,
    };
  }
}
