import { Body, Controller, Get, HttpStatus, Param, Post } from '@nestjs/common';
import { EntityService } from './entity.service.js';
import {
  ApiBody,
  ApiCreatedResponse,
  ApiHeader,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreateEntityDto } from './dto/create-entity.dto.js';

@ApiTags('Entity')
@Controller('entity')
export class EntityController {
  constructor(private readonly entityService: EntityService) {}

  // Method GET docs
  @ApiOperation({
    description: 'Returns some entity',
    summary: 'Get some entity',
  })
  @ApiResponse({ status: HttpStatus.OK, description: 'Some entity found' })
  @Get()
  fetch() {
    return this.entityService.fetch();
  }
  // END
  // ================================================================

  // Method GET by ID docs
  @ApiOperation({
    description: 'Returns entity by ID',
    summary: 'Get entity by ID',
  })
  @ApiHeader({
    name: 'X-Auth-Token',
    description: 'Authorization token',
  })
  // Attention: next 2 decorators (@ApiParam and @ApiQuery)
  // Can be replaced with decorators @Param and @Query
  // in method signature
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'Entity ID',
  })
  @ApiQuery({
    name: 'Query param',
    type: 'number',
    description: 'Value of query param (e.g. for filter)',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Entity found',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Entity not found',
  })
  @Get(':id')
  fetchById(@Param('id') id: string) {
    return this.entityService.fetchById(id);
  }
  // END
  // ================================================================

  // Method POST docs
  @ApiOperation({
    description: 'Creates new entity',
    summary: 'Create entity',
  })
  // Attention: decorator @ApiParam can be replaced with decorator
  // @Body in method signature
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        title: {
          type: 'string',
          example: 'Entity 1',
        },
        someCode: {
          type: 'number',
          example: 1,
        },
        someData: {
          type: 'string[]',
          example: ['Bla bla', 'Blabla', 'Bla'],
        },
      },
    },
  })

  // Alternative for @ApiResponse decorator
  /** 
  @ApiOkResponse({ description: 'Entity created' })
  @ApiNotFoundResponse({
    description: 'Entity not created',
    example: {
      status: 404,
      message: 'Not found',
      timestamp: '2026-01-01',
      path: '/entity',
    },
  })
  */
  @ApiCreatedResponse({ description: 'Entity created' })
  @Post()
  create(@Body() dto: CreateEntityDto) {
    return this.entityService.create(dto);
  }
}
