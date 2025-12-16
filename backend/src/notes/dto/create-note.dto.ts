import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsArray,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
} from 'class-validator';

export class CreateNoteDto {
  @ApiProperty({
    description: 'Note title',
    example: 'go shopping',
    maxLength: 50,
  })
  @IsString()
  @IsNotEmpty({ message: 'The title is necessary' })
  @MaxLength(50, { message: 'Cannot exceed 50 Char' })
  title: string;

  @ApiProperty({
    description: 'Note content',
    example: 'Buy onions, tomatoes and carrots',
    maxLength: 500,
  })
  @IsString()
  @IsNotEmpty({ message: 'The content is necessary' })
  @MaxLength(500, { message: 'Cannot exceed 500 Char' })
  content: string;

  @ApiPropertyOptional({
    description: 'Array of Category IDs',
    example: ['c1d9e1a1-...', 'a7f8b2c4-...'],
  })
  @IsOptional()
  @IsArray()
  @IsUUID('4', { each: true })
  categoryIds?: string[];
}
