import {
  type MiddlewareConsumer,
  Module,
  type NestModule,
} from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { LogMiddleware } from './common/middleware/logger.middleware.js';
import { functionalLogger } from './common/middleware/logger.functional.js';
import { EntityModule } from './entity/entity.module.js';

@Module({
  imports: [EntityModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(functionalLogger, LogMiddleware).forRoutes('*');
  }
}
