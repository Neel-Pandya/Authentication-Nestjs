import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  Injectable,
  Logger,
} from '@nestjs/common';
import { MongooseError } from 'mongoose';

@Injectable()
@Catch(MongooseError)
export class MongooseErrorFilter implements ExceptionFilter {
  private readonly logger: Logger;
  constructor() {
    this.logger = new Logger();
  }
  catch(exception: MongooseError, host: ArgumentsHost) {
    this.logger.error(exception.message);
  }
}
