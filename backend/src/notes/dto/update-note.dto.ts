import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { CreateNoteDto } from './create-note.dto';
import { IsBoolean, IsOptional } from 'class-validator';

export class UpdateNoteDto extends PartialType(CreateNoteDto) {
  @ApiPropertyOptional({
    description: 'Archive status',
    example: false,
  })
  @IsOptional()
  @IsBoolean()
  archived?: boolean;
}
