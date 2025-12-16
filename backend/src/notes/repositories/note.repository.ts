import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Note } from '../entities/note.entity';
import { Category } from 'src/categories/entities/category.entity';

@Injectable()
export class NoteRepository {
  constructor(
    @InjectRepository(Note)
    private readonly repo: Repository<Note>,
  ) {}

  async createNote(data: Partial<Note>): Promise<Note> {
    const note = this.repo.create(data);
    return this.repo.save(note);
  }

  async findAll(): Promise<Note[]> {
    return this.repo.find({
      relations: ['categories'],
      order: { updatedAt: 'DESC' },
    });
  }

  async findById(id: string): Promise<Note | null> {
    return this.repo.findOne({
      where: { id },
      relations: ['categories'],
    });
  }

  async findByArchived(archived: boolean): Promise<Note[]> {
    return this.repo.find({
      where: { archived },
      relations: ['categories'],
      order: { updatedAt: 'DESC' },
    });
  }

  async findByCategoryIds(categoryIds: string[]): Promise<Note[]> {
    if (!categoryIds || categoryIds.length === 0) {
      return [];
    }
    return this.repo
      .createQueryBuilder('note')
      .leftJoinAndSelect('note.categories', 'category')
      .where('category.id IN (:...categoryIds)', { categoryIds })
      .orderBy('note.updatedAt', 'DESC')
      .getMany();
  }

  async findByCategories(
    categoryIds: string[],
    archived?: boolean,
  ): Promise<Note[]> {
    if (!categoryIds || categoryIds.length === 0) {
      return [];
    }

    const query = this.repo
      .createQueryBuilder('note')
      .leftJoinAndSelect('note.categories', 'category')
      .where('category.id IN (:...categoryIds)', { categoryIds })
      .orderBy('note.createdAt', 'DESC');

    if (archived !== undefined) {
      query.andWhere('note.archived = :archived', { archived });
    }

    return query.getMany();
  }

  async updateNote(id: string, data: Partial<Note>): Promise<Note | null> {
    await this.repo.update(id, data);
    return this.findById(id);
  }

  async setArchive(id: string, archived: boolean): Promise<Note | null> {
    return this.updateNote(id, { archived });
  }

  async deleteNote(id: string): Promise<void> {
    await this.repo.delete(id);
  }

  async attachCategories(note: Note, categories: Category[]): Promise<Note> {
    note.categories = categories;
    return this.repo.save(note);
  }
}
