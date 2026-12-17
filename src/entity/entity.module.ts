import { Module } from '@nestjs/common';
import { EntityService } from './entity.service.js';
import { EntityController } from './entity.controller.js';

@Module({
  controllers: [EntityController],
  providers: [EntityService],
})
export class EntityModule {}
