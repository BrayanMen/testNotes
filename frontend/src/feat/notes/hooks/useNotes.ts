import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type {
    CreateNoteDto,
    FilterParams,
    UpdateNoteDto,
} from '../../../interfaces/notes.interface';
import { notesApi } from '../../../api/api';
import { toast } from 'react-toastify';

export const useNotes = (filters?: FilterParams) => {
    return useQuery({
        queryKey: ['notes', { filters }],
        queryFn: () => notesApi.getAllNotes(filters),
        staleTime: 1000 * 60,
    });
};

export const useNotesById = (id: string) => {
    return useQuery({
        queryKey: ['note', id],
        queryFn: () => notesApi.getNoteById(id),
        enabled: !!id,
    });
};

export const useNotesCRUD = () => {
    const queryClient = useQueryClient();
    const createNote = useMutation({
        mutationFn: (newNote: CreateNoteDto) => notesApi.createNote(newNote),
        onSuccess: () => {
            toast.success('Note created successfully');
            queryClient.invalidateQueries({ queryKey: ['notes'] });
        },
        onError: () => toast.error('Error creating note'),
    });

    const updatedNote = useMutation({
        mutationFn: ({ id, note }: { id: string; note: UpdateNoteDto }) =>
            notesApi.updateNote(id, note),
        onSuccess: () => {
            toast.success('Updated note');
            queryClient.invalidateQueries({ queryKey: ['notes'] });
        },
        onError: () => toast.error('Error updating note'),
    });

    const archiveNote = useMutation({
        mutationFn: (id: string) => notesApi.archiveNote(id),
        onSuccess: () => {
            toast.success('Archived note');
            queryClient.invalidateQueries({ queryKey: ['notes'] });
        },
        onError: () => toast.error('Error archiving note'),
    });

    const unarchiveNote = useMutation({
        mutationFn: (id: string) => notesApi.unarchiveNote(id),
        onSuccess: () => {
            toast.success('Unarchived note');
            queryClient.invalidateQueries({ queryKey: ['notes'] });
        },
        onError: () => toast.error('Error unarchiving note'),
    });

    const deleteNote = useMutation({
        mutationFn: (id: string) => notesApi.deleteNote(id),
        onSuccess: () => {
            toast.success('Note deleted');
            queryClient.invalidateQueries({ queryKey: ['notes'] });
        },
        onError: () => toast.error('Error deleting note'),
    });

    const addCategoryNote = useMutation({
        mutationFn: ({ noteId, categoryIds }: { noteId: string; categoryIds: string[] }) =>
            notesApi.addCategoriesInNote(noteId, categoryIds),
        onSuccess: () => {
            toast.success('Category updated');
            queryClient.invalidateQueries({ queryKey: ['notes'] });
        },
        onError: () => toast.error('Error adding category to a note'),
    });

    const removeCategoryNote = useMutation({
        mutationFn: ({ noteId, categoryIds }: { noteId: string; categoryIds: string[] }) =>
            notesApi.removeCategoriesInNote(noteId, categoryIds),
        onSuccess: () => {
            toast.success('Category removed');
            queryClient.invalidateQueries({ queryKey: ['notes'] });
        },
        onError: () => toast.error('Error removing category from a note'),
    });

    return {
        createNote,
        archiveNote,
        unarchiveNote,
        deleteNote,
        addCategoryNote,
        updatedNote,
        removeCategoryNote
    };
};
