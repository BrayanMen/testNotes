import { useState } from 'react';
import { useCategories, useCategoriesCRUD } from '../hooks/useCategories';
import { FaPlus, FaTags, FaTrashAlt } from 'react-icons/fa';
import clsx from 'clsx';

interface SidebarProps {
    selectedCategoryId?: string;
    onSelectCategory: (id: string | undefined) => void;
}

export const CategorySidebar = ({ selectedCategoryId, onSelectCategory }: SidebarProps) => {
    const [isCreating, setIsCreating] = useState(false);
    const [newCategoryName, setNewCategoryName] = useState('');

    const { data: categories, isLoading } = useCategories();
    const { createCategory, deleteCategory } = useCategoriesCRUD();

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newCategoryName.trim()) return;

        createCategory.mutate(
            { name: newCategoryName },
            {
                onSuccess: () => {
                    setNewCategoryName('');
                    setIsCreating(false);
                },
            }
        );
    };

    return (
        <aside className="w-64 shrink-0 hidden md:block px-8 py-10 border-r border-red-600/30 min-h-[calc(100vh)]">
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-xl text-slate-200 bg-amber-400/30 backdrop-blur-3xl px-2 py-1 rounded-full border-2 border-amber-400 uppercase tracking-wider">
                    Categories
                </h3>
                <button
                    onClick={() => setIsCreating(!isCreating)}
                    className="p-1 hover:bg-amber-400/30 rounded text-green-500 hover:text-amber-400 transition-all ease-in "
                    title="New Category"
                >
                    <FaPlus size={20} />
                </button>
            </div>

            {isCreating && (
                <form onSubmit={handleCreate} className="my-5 animate-fade-in-down">
                    <input
                        autoFocus
                        type="text"
                        placeholder="Name..."
                        className="w-full px-3 py-1.5 text-lg border border-slate-200 rounded-md focus:ring-2 focus:ring-amber-400 outline-none"
                        value={newCategoryName}
                        onChange={e => setNewCategoryName(e.target.value)}
                    />
                    <div className="flex gap-2 mt-2 justify-end">
                        <button
                            type="button"
                            onClick={() => setIsCreating(false)}
                            className="text-base font-semibold bg-red-600/30 text-red-400 px-2 py-1 rounded hover:bg-red-600 "
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={createCategory.isPending}
                            className="text-base font-semibold bg-amber-400/30 hover:text-black text-white px-2 py-1 rounded hover:bg-amber-400 disabled:opacity-50"
                        >
                            {createCategory.isPending ? '...' : 'Save'}
                        </button>
                    </div>
                </form>
            )}

            <nav className="space-y-1">
                <button
                    onClick={() => onSelectCategory(undefined)}
                    className={clsx(
                        'w-full flex items-center gap-2 px-3 py-2 text-base font-medium rounded-lg transition-colors',
                        !selectedCategoryId
                            ? 'bg-slate-300/30 text-amber-400'
                            : 'text-amber-400/50 hover:bg-slate-300/30'
                    )}
                >
                    <FaTags size={15} />
                    All Notes
                </button>

                {isLoading ? (
                    <p className="text-xs text-amber-400 px-3 py-2">Loading...</p>
                ) : (
                    categories?.map(cat => (
                        <div
                            key={cat.id}
                            className="group flex text-base gap-5 items-center justify-between"
                        >
                            <button
                                onClick={() => onSelectCategory(String(cat.id))}
                                className={clsx(
                                    'flex-1 flex items-center gap-2 px-3 py-2 font-medium rounded-lg transition-colors text-left truncate',
                                    selectedCategoryId === String(cat.id)
                                        ? 'bg-slate-300/30 text-amber-400'
                                        : 'text-amber-400/30 hover:bg-slate-300/30'
                                )}
                            >
                                <span className="w-3 h-3 rounded-full bg-amber-400" />
                                {cat.name}
                            </button>
                            
                            <button
                                onClick={() => {
                                    if (window.confirm('¿Borrar categoría?'))
                                        deleteCategory.mutate(String(cat.id));
                                }}
                                className="opacity-0 group-hover:opacity-100 p-1.5 text-slate-400 hover:text-red-600 transition-all"
                                title="Borrar categoría"
                            >
                                <FaTrashAlt size={14} />
                            </button>
                        </div>
                    ))
                )}
            </nav>
        </aside>
    );
};
