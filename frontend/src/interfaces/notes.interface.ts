import type { Category } from "./categories.interface";

export interface Note {
    id: string;
    title: string;
    content: string;
    archived: boolean;
    categories: Category[];
    createdAt: string;
    updatedAt: string;
}

export interface CreateNoteDto {
    title: string;
    content: string;
    categoryIds?: string[];
}

export interface UpdateNoteDto {
    title?: string;
    content?: string;
    archived?: boolean;
    categoryIds?: string[];
}

export interface FilterParams {
    archived?: boolean;
    categoryIds?: string[];
}

export type NoteFilter = 'all' | 'active' | 'archived';
