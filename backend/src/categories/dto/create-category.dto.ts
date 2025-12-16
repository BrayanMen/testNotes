import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateCategoryDto {
  @ApiProperty({
    description: 'Category name',
    example: 'Finance, Dailys, Food',
    maxLength: 50,
  })
  @IsString()
  @IsNotEmpty({ message: 'The name is necessary' })
  @MaxLength(50, { message: 'Cannot exceed 50 Char' })
  name: string;
}
