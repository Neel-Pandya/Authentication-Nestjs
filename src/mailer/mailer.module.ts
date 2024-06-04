import { Module } from '@nestjs/common';
import { MailerModule } from '@nestjs-modules/mailer';
@Module({
  imports: [
    MailerModule.forRoot({
      transport: {
        host: 'smtp.gmail.com',
        service: 'gmail',
        port: 587,
        auth: {
          user: process.env.MAIL_AUTH,
          pass: process.env.MAIL_PASSWORD,
        },
      },
    }),
  ],
  exports: [MailModule],
})
export class MailModule {}
