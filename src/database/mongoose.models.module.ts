import { Module } from '@nestjs/common';
import { ModelDefinition, MongooseModule } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { USER_MODEL, UserSchema } from 'src/user/entities/user.entity';

const Models: ModelDefinition[] = [
  {
    name: USER_MODEL,
    schema: UserSchema,
  },
];
@Module({
  imports: [MongooseModule.forFeature(Models)],
  exports: [MongooseModule],
})
export class MongooseModelsModule {}
export const userModel = mongoose.model(USER_MODEL, UserSchema);
