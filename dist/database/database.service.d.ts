import { ConfigService } from '@nestjs/config';
import { MongooseModuleOptions, MongooseOptionsFactory } from '@nestjs/mongoose';
import { IDatabaseType } from 'src/config/env_configs/database.interface';
export declare class DatabaseService implements MongooseOptionsFactory {
    private readonly config;
    constructor(config: ConfigService<IDatabaseType>);
    createMongooseOptions(): MongooseModuleOptions | Promise<MongooseModuleOptions>;
}
