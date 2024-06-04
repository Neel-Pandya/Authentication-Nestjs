import { ConfigService } from '@nestjs/config';
import { JwtModuleOptions, JwtOptionsFactory } from '@nestjs/jwt';
import { IJWT } from 'src/config/env_configs/jwt.interface';

export class JwtOption implements JwtOptionsFactory {
  constructor(private readonly config: ConfigService<IJWT>) {}
  createJwtOptions(): JwtModuleOptions | Promise<JwtModuleOptions> {
    return {
      secret: this.config.get<string>('JWT.SECRET'),
      signOptions: {
        expiresIn: '1h',
      },
    };
  }
}
