import {
  BadRequestException,
  CanActivate,
  ExecutionContext,
  HttpStatus,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JsonWebTokenError, JwtService } from '@nestjs/jwt';
import { Response, Request } from 'express';
import { Observable } from 'rxjs';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const ctx = context.switchToHttp();
    const request = ctx.getRequest<Request>();
    const headers = request.headers['authorization'];
    if (!headers)
      throw new UnauthorizedException({
        status: HttpStatus.UNAUTHORIZED,
        message: 'Please Provide a token',
      });
    try {
      const token = headers.split(' ')[1];
      const user = this.jwtService.verify(token, {
        secret: process.env.JWT_SECRET,
      });
      request['user'] = user;
    } catch (error: any) {
      const jwtError: JsonWebTokenError = error;
      throw new BadRequestException({
        status: 400,
        message: jwtError.message,
      });
    }
    return true;
  }
}
