import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmailModule } from './email/email.module';
import { HealthModule } from './health/health.module';
import * as dotenv from 'dotenv';
import { QueuesModule } from './queues/queues.module';
import { BullBoardModule } from './queues/bull-board/bull-board.module';

dotenv.config();

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      autoLoadEntities: true,
      synchronize: true,
    }),
    EmailModule,
    HealthModule,
    QueuesModule,
    BullBoardModule
  ],
})
export class AppModule {}
