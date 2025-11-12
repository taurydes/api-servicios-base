import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { EmailModule } from './email/email.module';
import { HealthModule } from './health/health.module';
import { FilesModule } from './files/files.module';
import * as dotenv from 'dotenv';
import { QueuesModule } from './queues/queues.module';
import { BullBoardModule } from './queues/bull-board/bull-board.module';
import { LoggingMiddleware } from './common/middleware.ts/logging.middleware';
import configuration from './configuration';
import { getMainConnection } from './database/getMainConnection';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { PermissionModule } from './permission/permission.module';
import { RoleModule } from './role/role.module';
import { UserModule } from './user/user.module';
import { PermissionsGuard } from './auth/guards/permission.guard';
import { HeaderTokenGuard } from './auth/guards/headerToken.guard';

dotenv.config();

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
    }),
    getMainConnection(), // Conexión principal a la base de datos
    EmailModule,
    HealthModule,
    QueuesModule,
    BullBoardModule,
    FilesModule,
    AuthModule,
    UserModule,
    RoleModule,
    PermissionModule,
    // Otros módulos...
  ],
  providers: [
    PermissionsGuard,
    HeaderTokenGuard,
    // otros providers...
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggingMiddleware).forRoutes('*');
  }
}
