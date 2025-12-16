import { FaArchive, FaPencilAlt, FaTags, FaTrash } from 'react-icons/fa';
import type { Note } from '../../../interfaces/notes.interface';
import clsx from 'clsx';

interface NoteCardProps {
    note: Note;
    onArchive: (id: string) => void;
    onDelete: (id: string) => void;
    onUnarchive: (id: string) => void;
    onEdit: (note: Note) => void;
}
export const NoteCard = ({ note, onArchive, onDelete, onUnarchive, onEdit }: NoteCardProps) => {
    const handlerToggleArchive = (e: React.MouseEvent) => {
        e.stopPropagation();
        const statusNote = note.archived ? onUnarchive(note.id) : onArchive(note.id);
        return statusNote;
    };
    return (
        <article
            className={clsx(
                'animate-fade-in-up animate-duration-300 min-w-3xs',
                'group relative flex flex-col h-full p-6',
                'bg-slate-300/30 shadow-lg shadow-amber-100/20 text-slate-100',
                'hover:shadow-xl hover:-translate-1',
                'transition-all duration-300 ease-out'
            )}
        >
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex gap-2 z-10 ">
                <button
                    onClick={e => {
                        e.stopPropagation();
                        onEdit(note);
                    }}
                    className="p-2 bg-amber-400/30 backdrop-blur rounded-full shadow-sm text-slate-100 hover:text-amber-400 hover:bg-indigo-50 transition-colors animate-duration-300"
                    title="Edit"
                >
                    <FaPencilAlt size={20} />
                </button>
                <button
                    onClick={handlerToggleArchive}
                    className="p-2 bg-amber-400/30 backdrop-blur rounded-full shadow-sm text-slate-100 hover:text-amber-400 hover:bg-indigo-50 transition-colors animate-duration-300"
                    title={note.archived ? 'unarchived' : 'archived'}
                >
                    <FaArchive size={20} />
                </button>
                <button
                    onClick={e => {
                        e.stopPropagation();
                        onDelete(note.id);
                    }}
                    className="p-2 bg-amber-400/30 backdrop-blur rounded-full shadow-sm text-slate-100 hover:text-red-600 hover:bg-red-50 transition-colors"
                    title="delete"
                >
                    <FaTrash size={20} />
                </button>
            </div>

            <div className="flex-1">
                <h3 className="text-xl font-bold text-slate-200 mb-2 leading-tight">
                    {note.title}
                </h3>
                <p className="text-slate-300 text-base whitespace-pre-line line-clamp-4">
                    {note.content}
                </p>
            </div>

            <div className="mt-5 pt-2 flex flex-col  justify-between">
                <div className="flex flex-wrap  gap-1.5">
                    {note.categories?.length > 0 ?(
                            note.categories?.map(cat => (
                                <span
                                    key={cat.id}
                                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-base font-semibold bg-amber-400/30 text-slate-100 uppercase tracking-wide"
                                >
                                    <FaTags size={16} />
                                    {cat.name}
                                </span>
                            ))
                        ): (
                        <span className="text-xs text-zinc-600 italic">No tags</span>
                    )}
                </div>
                <span className="text-[10px] text-slate-400 font-medium mt-2 shrink-0">
                    {new Date(note.updatedAt).toLocaleDateString()}
                </span>
            </div>
        </article>
    );
};
