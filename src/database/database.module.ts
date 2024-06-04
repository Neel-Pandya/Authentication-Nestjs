import { Module } from '@nestjs/common';
import { ModelDefinition, MongooseModule } from '@nestjs/mongoose';
import { DatabaseService } from './database.service';
import { USER_MODEL, UserSchema } from 'src/user/entities/user.entity';

@Module({
  imports: [
    MongooseModule.forRootAsync({
      useClass: DatabaseService,
    }),
  ],
})
export class DatabaseModule {}
