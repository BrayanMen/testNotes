import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { NoteRepository } from './repositories/note.repository';
import { CategoryRepository } from 'src/categories/repositories/categories.repository';
import { Note } from './entities/note.entity';
import { Category } from 'src/categories/entities/category.entity';
import { FilterNoteDto } from './dto/filter-note.dto';

@Injectable()
export class NotesService {
  constructor(
    private readonly noteRepo: NoteRepository,
    private readonly categoriesRepo: CategoryRepository,
  ) {}

  async create(createNoteDto: CreateNoteDto): Promise<Note> {
    const { title, content, categoryIds } = createNoteDto;

    let categories: Category[] = [];
    if (categoryIds && categoryIds.length > 0) {
      categories = await this.categoriesRepo.findByIds(categoryIds);
      if (categories.length !== categoryIds.length) {
        throw new BadRequestException('Arrays of IDS is not equal');
      }
    }

    const note = await this.noteRepo.createNote({
      title,
      content,
      categories,
      archived: false,
    });
    return note;
  }

  findAll(filter?: FilterNoteDto): Promise<Note[]> {
    if (!filter) {
      return this.noteRepo.findAll();
    }
    const { archived, categoryIds } = filter;

    if (archived !== undefined && categoryIds && categoryIds.length > 0) {
      return this.noteRepo.findByCategories(categoryIds, archived);
    }

    if (archived !== undefined) {
      return this.noteRepo.findByArchived(archived);
    }
    if (categoryIds && categoryIds.length > 0) {
      return this.noteRepo.findByCategoryIds(categoryIds);
    }
    return this.noteRepo.findAll();
  }

  async findOne(id: string): Promise<Note> {
    const note = await this.noteRepo.findById(id);
    if (!note) {
      throw new NotFoundException('Note not found');
    }
    return note;
  }

  async update(id: string, updateNoteDto: UpdateNoteDto): Promise<Note> {
    const note = await this.findOne(id);
    const { categoryIds, ...updateData } = updateNoteDto;

    if (categoryIds !== undefined) {
      if (categoryIds.length > 0) {
        const categories = await this.categoriesRepo.findByIds(categoryIds);
        if (categories.length !== categoryIds.length) {
          throw new BadRequestException('Arrays of IDS is not equal');
        }
        note.categories = categories;
        await this.noteRepo.attachCategories(note, categories);
      } else {
        note.categories = [];
        await this.noteRepo.attachCategories(note, []);
      }
    }
    if (Object.keys(updateData).length > 0) {
      const updateNote = await this.noteRepo.updateNote(id, updateData);
      return updateNote || note;
    }

    const newNote = await this.noteRepo.findById(id);

    if (!newNote) {
      throw new NotFoundException('Note not found');
    }

    return newNote || note;
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.noteRepo.deleteNote(id);
  }

  async archive(id: string): Promise<Note> {
    await this.findOne(id);
    const archiveNote = await this.noteRepo.setArchive(id, true);
    if (!archiveNote) {
      throw new BadRequestException(`Error to archive note`);
    }
    return archiveNote;
  }

  async unarchive(id: string): Promise<Note> {
    await this.findOne(id);
    const unarchiveNote = await this.noteRepo.setArchive(id, false);
    if (!unarchiveNote) {
      throw new BadRequestException(`Error to archive note`);
    }
    return unarchiveNote;
  }

  async addCategory(id: string, categoryIds: string[]): Promise<Note> {
    const note = await this.findOne(id);
    const categories = await this.categoriesRepo.findByIds(categoryIds);

    if (categories.length !== categoryIds.length) {
      throw new BadRequestException('Arrays of IDS is not equal');
    }

    const existCategoryIds = note.categories.map((c) => c.id);
    const newCategory = categories.filter(
      (c) => !existCategoryIds.includes(c.id),
    );
    note.categories = [...note.categories, ...newCategory];
    return this.noteRepo.attachCategories(note, note.categories);
  }

  async removeCategory(id: string, categoryIds: string[]): Promise<Note> {
    const note = await this.findOne(id);

    note.categories = note.categories.filter(
      (c) => !categoryIds.includes(c.id),
    );
    return this.noteRepo.attachCategories(note, note.categories);
  }
}
