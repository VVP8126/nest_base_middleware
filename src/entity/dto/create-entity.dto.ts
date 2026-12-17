import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

// Example of DTO documentation:
export class CreateEntityDto {
  @ApiProperty({
    description: 'Entity title',
    example: 'Title 1',
    type: String,
  })
  title: string;

  @ApiProperty({
    description: 'Code of Entity',
    example: 111,
    type: Number,
  })
  someCode: number;

  @ApiPropertyOptional({
    description: 'Optional description',
    example: 'Bla bla bla bla',
    type: String,
  })
  description?: string;

  @ApiProperty({
    description: 'Set of characteristics',
    example: ['Bla bla', 'Blabla', 'Bla'],
    type: [String],
  })
  someData: string[];
}
