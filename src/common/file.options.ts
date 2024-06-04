import { BadRequestException } from '@nestjs/common';
import { MulterOptions } from '@nestjs/platform-express/multer/interfaces/multer-options.interface';
import { diskStorage } from 'multer';

const Mimes = ['image/jpg', 'image/png', 'image/jpeg'];

export const fileOptions: MulterOptions = {
  dest: './uploads',
  storage: diskStorage({
    destination(req, file, callback) {
      callback(null, './uploads');
    },
    filename(req, file, callback) {
      const randomString = Date.now().toString();
      const mimeType = file.mimetype.replace('image/', '.');
      const fileName = randomString.concat(mimeType);
      callback(null, fileName);
    },
  }),
  fileFilter(req, file, callback) {
    if (Mimes.includes(file.mimetype)) {
      callback(null, true);
    } else {
      callback(
        new BadRequestException({
          status: 400,
          message: 'Invalid file types only jpg, jpeg, png allowed',
        }),
        false,
      );
    }
  },
};
