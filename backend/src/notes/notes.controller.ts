import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
  Query,
  ParseUUIDPipe,
} from '@nestjs/common';
import { NotesService } from './notes.service';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { FilterNoteDto } from './dto/filter-note.dto';
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Note } from './entities/note.entity';

@ApiTags('Notes')
@Controller('notes')
export class NotesController {
  constructor(private readonly notesService: NotesService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Create a new note',
    description: 'Create a note.',
  })
  @ApiResponse({
    status: 201,
    description: 'The note has been successfully created.',
    type: Note,
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid input data or Category IDs not found.',
  })
  create(@Body() createNoteDto: CreateNoteDto) {
    return this.notesService.create(createNoteDto);
  }
  ///////////////////////////////////////////////////////////////////////////////////
  @Get()
  @ApiOperation({
    summary: 'List all notes',
    description:
      'Get a list of notes with optional filtering by archive, status or categories.',
  })
  @ApiResponse({
    status: 200,
    description: 'List of notes retrieved successfully.',
    type: [Note],
  })
  findAll(@Query() filterDto: FilterNoteDto) {
    return this.notesService.findAll(filterDto);
  }
  ///////////////////////////////////////////////////////////////////////////////////
  @Get(':id')
  @ApiOperation({ summary: 'Get a note by ID' })
  @ApiParam({ name: 'id', description: 'UUID of the note' })
  @ApiResponse({ status: 200, description: 'Note details.', type: Note })
  @ApiResponse({ status: 404, description: 'Note not found.' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.notesService.findOne(id);
  }
  ///////////////////////////////////////////////////////////////////////////////////
  @Patch(':id')
  @ApiOperation({
    summary: 'Update a note',
    description:
      'Updates title, content, or replaces the category list completely.',
  })
  @ApiResponse({
    status: 200,
    description: 'Note updated successfully.',
    type: Note,
  })
  @ApiResponse({ status: 404, description: 'Note not found.' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateNoteDto: UpdateNoteDto,
  ) {
    return this.notesService.update(id, updateNoteDto);
  }
  ///////////////////////////////////////////////////////////////////////////////////
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a note' })
  @ApiResponse({ status: 204, description: 'Note deleted successfully.' })
  @ApiResponse({ status: 404, description: 'Note not found.' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.notesService.remove(id);
  }
  ///////////////////////////////////////////////////////////////////////////////////
  @Patch(':id/archive')
  @ApiOperation({ summary: 'Archive a note' })
  @ApiResponse({ status: 200, description: 'Note archived.', type: Note })
  archive(@Param('id', ParseUUIDPipe) id: string) {
    return this.notesService.archive(id);
  }
  ///////////////////////////////////////////////////////////////////////////////////
  @Patch(':id/unarchive')
  @ApiOperation({ summary: 'Unarchive a note' })
  @ApiResponse({ status: 200, description: 'Note unarchived.', type: Note })
  unarchive(@Param('id', ParseUUIDPipe) id: string) {
    return this.notesService.unarchive(id);
  }
  ///////////////////////////////////////////////////////////////////////////////////
  @Post(':id/category')
  @ApiOperation({
    summary: 'Add categories to a note',
    description:
      'Appends new categories to the existing ones (Non-destructive merge).',
  })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        categoryIds: {
          type: 'array',
          items: { type: 'string', format: 'uuid' },
        },
      },
    },
  })
  @ApiResponse({ status: 201, description: 'Categories added.', type: Note })
  addCategory(
    @Param('id', ParseUUIDPipe) id: string,
    @Body('categoryIds') categoryIds: string[],
  ) {
    return this.notesService.addCategory(id, categoryIds);
  }
  ///////////////////////////////////////////////////////////////////////////////////
  @Delete(':id/category')
  @ApiOperation({ summary: 'Remove specific categories from a note' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        categoryIds: {
          type: 'array',
          items: { type: 'string', format: 'uuid' },
        },
      },
    },
  })
  @ApiResponse({ status: 200, description: 'Categories removed.', type: Note })
  removeCategories(
    @Param('id', ParseUUIDPipe) id: string,
    @Body('categoryIds') categoryIds: string[],
  ) {
    return this.notesService.removeCategory(id, categoryIds);
  }
}
