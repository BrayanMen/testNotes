import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { CategoryRepository } from './repositories/categories.repository';
import { Category } from './entities/category.entity';

@Injectable()
export class CategoriesService {
  constructor(private readonly categoriesRepo: CategoryRepository) {}

  async create(createCategoryDto: CreateCategoryDto) {
    const { name } = createCategoryDto;
    const existCategory = await this.categoriesRepo.findByName(name);
    if (existCategory) {
      throw new ConflictException(`Category ${name} exists`);
    }
    const newCategory = await this.categoriesRepo.createCategory({
      name,
    });
    return newCategory;
  }

  async findAll(): Promise<Category[]> {
    return this.categoriesRepo.findAll();
  }

  async findOne(id: string) {
    const category = await this.categoriesRepo.findById(id);
    if (!category) {
      throw new NotFoundException(`Category not found`);
    }
    return category;
  }

  async update(
    id: string,
    updateCategoryDto: UpdateCategoryDto,
  ): Promise<Category> {
    await this.findOne(id);

    if (updateCategoryDto.name) {
      const existCategoryName = await this.categoriesRepo.findByName(
        updateCategoryDto.name,
      );
      if (existCategoryName && existCategoryName.id !== id) {
        throw new ConflictException(`Category name exists`);
      }
    }
    const updated = await this.categoriesRepo.updateCategory(
      id,
      updateCategoryDto,
    );
    if (!updated) {
      throw new BadRequestException(`Error to update category`);
    }
    return updated;
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id);
    await this.categoriesRepo.deleteCategory(id);
  }
}
