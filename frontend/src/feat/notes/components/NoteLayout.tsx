import { useAutoAnimate } from '@formkit/auto-animate/react';
import { NoteCard } from './NoteCard';
import { useNotesCRUD } from '../hooks/useNotes'; // Tu hook de lógica
import type { Note } from '../../../interfaces/notes.interface';

interface NotesGridProps {
    notes: Note[];
    isLoading: boolean;
    onEditNote: (note: Note) => void;
}

export const NotesLayout = ({ notes, isLoading, onEditNote }: NotesGridProps) => {
    const [parent] = useAutoAnimate({
        duration: 300,
        easing: 'ease-in-out',
    });

    const { deleteNote, archiveNote, unarchiveNote } = useNotesCRUD();

    if (isLoading) {
        return (
            <div className="flex flex-wrap px-10">
                {[1, 2, 3, 4, 5].map(i => (
                    <div key={i} className="h-48 bg-slate-100 rounded-2xl animate-pulse" />
                ))}
            </div>
        );
    }

    if (notes.length === 0) {
        return (
            <div className="text-center py-20 animate-fade-in">
                <h3 className="text-slate-300 text-xl font-medium animate-fade-in-down animate-delay-200">
                    No hay notas aquí
                </h3>
                <p className="text-slate-400 text-base mt-2 animate-fade-in-up animate-duration-300 animate-delay-400">
                    Crea una nueva o ajusta los filtros.
                </p>
            </div>
        );
    }

    return (
        <div ref={parent} className="flex flex-wrap gap-4 px-10">
            {notes.map(note => (
                <NoteCard
                    key={note.id}
                    note={note}
                    onDelete={() => deleteNote.mutate(note.id)}
                    onArchive={() => archiveNote.mutate(note.id)}
                    onUnarchive={() => unarchiveNote.mutate(note.id)}
                    onEdit={onEditNote}
                />
            ))}
        </div>
    );
};
