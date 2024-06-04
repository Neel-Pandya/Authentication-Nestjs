import { userModel } from 'src/database/mongoose.models.module';
import { z } from 'zod';

export const UserRegisterSchema = z.object({
  name: z.string({ required_error: 'Name is required' }),
  email: z
    .string({ required_error: 'Email is required' })
    .email('Please provide valid email'),
  password: z.string({ required_error: 'Password is required' }),
  mobile: z.string({ required_error: 'Mobile is required' }).refine(
    (mobile: string) => {
      return mobile.length == 10;
    },
    { message: 'Mobile number must contains 10 Digits' },
  ),
  gender: z.enum(['MALE', 'FEMALE'], {
    message: 'Gender must be either MALE or FEMALE',
  }),
});

export const loginSchema = z.object({
  email: z.string({ required_error: 'Email is required' }),
  password: z.string({ required_error: 'Password is required' }),
});
