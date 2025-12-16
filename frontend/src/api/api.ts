import axios from 'axios';
import type {
    CreateNoteDto,
    FilterParams,
    Note,
    UpdateNoteDto,
} from '../interfaces/notes.interface';
import type { Category, CategoryDto } from '../interfaces/categories.interface';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const api = axios.create({
    baseURL: API_BASE,
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.response.use(
    response => response,
    error => {
        const message = error.response?.data?.message || error.message || 'Error: ';
        console.error('API Error:', message);
        return Promise.reject(error);
    }
);

export const notesApi = {
    getAllNotes: async (filters?: FilterParams): Promise<Note[]> => {
        const params = new URLSearchParams();

        if (filters?.archived !== undefined) {
            params.append('archived', String(filters.archived));
        }

        if (filters?.categoryIds && filters.categoryIds.length > 0) {
            filters.categoryIds.forEach(id => {
                params.append('categoryIds', id);
            });
        }

        const { data } = await api.get<Note[]>(`/notes?${params.toString()}`);
        return data;
    },

    getNoteById: async (id: string): Promise<Note> => {
        const { data } = await api.get<Note>(`/notes/${id}`);
        return data;
    },

    createNote: async (note: CreateNoteDto): Promise<Note> => {
        const { data } = await api.post<Note>('/notes', note);
        return data;
    },

    updateNote: async (id: string, note: UpdateNoteDto): Promise<Note> => {
        const { data } = await api.patch<Note>(`/notes/${id}`, note);
        return data;
    },

    deleteNote: async (id: string): Promise<void> => {
        await api.delete(`/notes/${id}`);
    },

    archiveNote: async (id: string): Promise<Note> => {
        const { data } = await api.patch<Note>(`/notes/${id}/archive`);
        return data;
    },

    unarchiveNote: async (id: string): Promise<Note> => {
        const { data } = await api.patch<Note>(`/notes/${id}/unarchive`);
        return data;
    },

    addCategoriesInNote: async (id: string, categoryIds: string[]): Promise<Note> => {
        const { data } = await api.post<Note>(`/notes/${id}/category`, { categoryIds });
        return data;
    },

    removeCategoriesInNote: async (id: string, categoryIds: string[]): Promise<Note> => {
        const { data } = await api.delete<Note>(`/notes/${id}/category`, {
            data: { categoryIds },
        });
        return data;
    },
};

export const categoriesApi = {
    getAllCategories: async (): Promise<Category[]> => {
        const { data } = await api.get<Category[]>('/categories');
        return data;
    },

    getCatgeoryById: async (id: string): Promise<Category> => {
        const { data } = await api.get<Category>(`/categories/${id}`);
        return data;
    },

    createCategory: async (category: CategoryDto): Promise<Category> => {
        const { data } = await api.post<Category>('/categories', category);
        return data;
    },

    updateCategory: async (id: string, category: CategoryDto): Promise<Category> => {
        const { data } = await api.patch<Category>(`/categories/${id}`, category);
        return data;
    },

    deleteCategory: async (id: string): Promise<void> => {
        await api.delete(`/categories/${id}`);
    },
};
