import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseConfig } from './env_configs/database.config';
import { JWTConfig } from './env_configs/jwt.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      expandVariables: true,
      isGlobal: true,
      load: [DatabaseConfig, JWTConfig],
    }),
  ],
  exports: [ConfigModule],
})
export class ConfigsModule {}
