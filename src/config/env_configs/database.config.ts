import { registerAs } from '@nestjs/config';

export const DatabaseConfig = registerAs('Database', () => {
  return {
    URI: process.env.DB_URI,
    NAME: process.env.DB_NAME,
    ENV: process.env.NODE_ENV,
  };
});
