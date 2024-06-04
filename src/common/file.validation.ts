import { BadRequestException } from '@nestjs/common';

export const fileValidation = (file: Express.Multer.File) => {
  if (!file)
    throw new BadRequestException({
      status: 400,
      message: 'Please Upload a file',
    });
};
