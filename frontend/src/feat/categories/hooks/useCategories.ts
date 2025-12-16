import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { categoriesApi } from '../../../api/api';
import type { CategoryDto } from '../../../interfaces/categories.interface';
import { toast } from 'react-toastify';

export const useCategories = () => {
    return useQuery({
        queryKey: ['categories'],
        queryFn: () => categoriesApi.getAllCategories(),
        staleTime: 1000 * 60 * 5,
    });
};

export const useCategoriesById = (id: string) => {
    return useQuery({
        queryKey: ['category', id],
        queryFn: () => categoriesApi.getCatgeoryById(id),
        enabled: !!id,
    });
};

export const useCategoriesCRUD = () => {
    const queryClient = useQueryClient();

    const createCategory = useMutation({
        mutationFn: (newCategory: CategoryDto) => categoriesApi.createCategory(newCategory),
        onSuccess: () => {
            toast.success('Category created');
            queryClient.invalidateQueries({ queryKey: ['categories'] });
        },
        onError: () => toast.error('Error creating category'),
    });

    const updateCategory = useMutation({
        mutationFn: ({ id, category }: { id: string; category: CategoryDto }) =>
            categoriesApi.updateCategory(id, category),
        onSuccess: () => {
            toast.success('Category updated');
            queryClient.invalidateQueries({ queryKey: ['categories'] });
            queryClient.invalidateQueries({ queryKey: ['notes'] });
        },
        onError: () => toast.error('Error updating category'),
    });

    const deleteCategory = useMutation({
        mutationFn: (id: string) => categoriesApi.deleteCategory(id),
        onSuccess: () => {
            toast.success('Category deleted');
            queryClient.invalidateQueries({ queryKey: ['categories'] });
            queryClient.invalidateQueries({ queryKey: ['notes'] });
        },
        onError: () => toast.error('Error deleting category'),
    });

    return{
        createCategory,
        updateCategory,
        deleteCategory
    }
};
