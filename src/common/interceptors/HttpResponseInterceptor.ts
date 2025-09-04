import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class HttpResponseInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => {
        // Si la respuesta ya tiene 'data', no la anides de nuevo
        if (data && typeof data === 'object' && 'data' in data) {
          return {
            code: context.switchToHttp().getResponse().statusCode,
            ...data,
          };
        }
        // Si es un objeto simple, envuélvelo en 'data'
        return {
          code: context.switchToHttp().getResponse().statusCode,
          data,
        };
      }),
    );
  }
}