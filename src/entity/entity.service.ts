import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { CreateEntityDto } from './dto/create-entity.dto.js';

@Injectable()
export class EntityService {
  private readonly logger = new Logger(EntityService.name);

  fetch() {
    return {
      title: 'Some title',
      id: 1,
      description: 'Some description',
    };
  }

  fetchById(id: string) {
    this.logger.log(id);
    if (id === 'abc') throw new NotFoundException('Entity not found');
    return {
      title: 'Title 2',
      id,
      description: 'Description of Title 2',
    };
  }

  create(dto: CreateEntityDto) {
    return dto;
  }
}
