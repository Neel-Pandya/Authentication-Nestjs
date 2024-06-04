import { ArgumentMetadata, Injectable, PipeTransform } from '@nestjs/common';
import { ZodSchema } from 'zod';

@Injectable()
export class ZodPipe implements PipeTransform {
  constructor(private readonly schema: ZodSchema) {}
  transform(record: Record<string, any>, metadata: ArgumentMetadata) {
    const value = this.schema.parse(record);
    return value;
  }
}
