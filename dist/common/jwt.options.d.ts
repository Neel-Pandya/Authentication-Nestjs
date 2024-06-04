import { ConfigService } from '@nestjs/config';
import { JwtModuleOptions, JwtOptionsFactory } from '@nestjs/jwt';
import { IJWT } from 'src/config/env_configs/jwt.interface';
export declare class JwtOption implements JwtOptionsFactory {
    private readonly config;
    constructor(config: ConfigService<IJWT>);
    createJwtOptions(): JwtModuleOptions | Promise<JwtModuleOptions>;
}
