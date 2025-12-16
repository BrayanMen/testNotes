import { useForm } from 'react-hook-form';
import { useNotesCRUD } from '../hooks/useNotes';
import { useCategories } from '../../categories/hooks/useCategories';
import type { CreateNoteDto, Note } from '../../../interfaces/notes.interface';
import { useState } from 'react';
import clsx from 'clsx';
import { FaTruckLoading } from 'react-icons/fa';

interface Props {
    onClose: () => void;
    noteEdit?: Note | null;
}

export const NoteForm = ({ onClose, noteEdit }: Props) => {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<CreateNoteDto>({
        defaultValues: {
            title: noteEdit?.title || '',
            content: noteEdit?.content || '',
        },
    });
    const { createNote, updatedNote } = useNotesCRUD();
    const { data: categories } = useCategories();

    const [selectedCats, setSelectedCats] = useState<string[]>(() =>
        noteEdit ? noteEdit.categories.map(c => String(c.id)) : []
    );

    const toggleCategory = (id: string) => {
        setSelectedCats(prev =>
            prev.includes(id) ? prev.filter(catId => catId !== id) : [...prev, id]
        );
    };

    const onSubmit = async (data: CreateNoteDto) => {
        const payload = {
            ...data,
            categoryIds: selectedCats,
        };

        if (noteEdit) {
            updatedNote.mutate({ id: noteEdit.id, note: payload }, { onSuccess: () => onClose() });
        } else {
            createNote.mutate(payload, {
                onSuccess: () => onClose(),
            });
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-400">Title</label>
                <input
                    {...register('title', { required: 'The title is required' })}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all placeholder:text-zinc-600"
                    placeholder="Example: Project idea..."
                    autoFocus
                />
                {errors.title && (
                    <span className="text-red-500 text-xs">{errors.title.message}</span>
                )}
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-400">Content</label>
                <textarea
                    {...register('content', { required: 'Write something...' })}
                    rows={4}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all placeholder:text-zinc-600 resize-none"
                    placeholder="Note details..."
                />
                {errors.content && (
                    <span className="text-red-500 text-xs">{errors.content.message}</span>
                )}
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-300">Tags:</label>
                <div className="flex flex-wrap gap-2 pt-2">
                    {categories?.map(cat => {
                        const isSelected = selectedCats.includes(String(cat.id));
                        return (
                            <button
                                key={cat.id}
                                type="button"
                                onClick={() => toggleCategory(String(cat.id))}
                                className={clsx(
                                    'px-3 py-1.5 text-sm font-medium transition-all border rounded-md',
                                    isSelected
                                        ? 'bg-amber-500 text-black border-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.3)]'
                                        : 'bg-zinc-800 text-zinc-400 border-zinc-700 hover:border-zinc-500 hover:text-zinc-200'
                                )}
                            >
                                {cat.name}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="pt-4 flex justify-end gap-3">
                <button
                    type="button"
                    onClick={onClose}
                    className="text-sm font-semibold text-zinc-400 hover:text-white px-3 py-2 transition-colors"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center gap-2 text-sm font-bold bg-amber-500 text-black px-4 py-2 rounded-lg hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/20 disabled:opacity-50"
                >
                    {isSubmitting && <FaTruckLoading className="animate-spin" size={16} />}
                    {noteEdit ? 'Save Changes' : 'Create Note'}
                </button>
            </div>
        </form>
    );
};
