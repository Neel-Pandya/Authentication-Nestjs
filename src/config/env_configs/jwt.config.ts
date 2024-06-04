import { registerAs } from '@nestjs/config';

export const JWTConfig = registerAs('JWT', () => {
  return {
    SECRET: process.env.JWT_SECRET,
  };
});
