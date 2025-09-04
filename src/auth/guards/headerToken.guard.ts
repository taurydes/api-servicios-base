import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  HttpException,
  HttpStatus,
} from '@nestjs/common';

@Injectable()
export class HeaderTokenGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();
    const token = process.env.TOKEN_VALIDATOR;
    const headerParam =
      req.headers['token'] || req.headers['Token'] || req.headers['TOKEN'];
    if (headerParam === token) {
      return true;
    }
    throw new HttpException(
      { message: 'No autorizado', code: 403 },
      HttpStatus.FORBIDDEN,
    );
  }
}
