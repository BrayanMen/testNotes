import { useState } from 'react';
import { CategorySidebar } from './feat/categories/components/CategorySidebar';
import { useNotes } from './feat/notes/hooks/useNotes';
import NoteNavbar from './feat/notes/components/NoteNavbar';
import { NotesLayout } from './feat/notes/components/NoteLayout';
import { FaPlusCircle } from 'react-icons/fa';
import { NoteForm } from './feat/notes/components/NoteForm';
import { Modal } from './components/ui/modal';
import type { Note } from './interfaces/notes.interface';

function App() {
    const [showArchive, setShowArchive] = useState(false);
    const [showModal, setShowModal] = useState(false);

    const [noteToEdit, setNoteToEdit] = useState<Note | null>(null);

    const [selectedCategoryId, setSelectedCategoryId] = useState<string | undefined>(undefined);

    const { data: notes = [], isLoading } = useNotes({
        archived: showArchive,
        categoryIds: selectedCategoryId ? [selectedCategoryId] : undefined,
    });

    const handleCreate = () => {
        setNoteToEdit(null);
        setShowModal(true);
    };

    const handleEdit = (note: Note) => {
        setNoteToEdit(note);
        setShowModal(true);
    };
    return (
        <div className="min-h-screen bg-black text-white">
            <main className="max-w-7xl mx-auto px-4 flex ">
                <CategorySidebar
                    selectedCategoryId={selectedCategoryId}
                    onSelectCategory={setSelectedCategoryId}
                />

                <div className="flex-1 animate-blurred-fade-in">
                    <NoteNavbar showArchive={showArchive} setShowArchive={setShowArchive} />
                    <NotesLayout notes={notes} isLoading={isLoading} onEditNote={handleEdit} />
                    <button
                        onClick={handleCreate}
                        className="fixed top-8 right-8 md:absolute md:top-10 md:right-0 p-4 bg-amber-500 text-black rounded-full shadow-lg shadow-amber-500/20 hover:bg-amber-400 hover:scale-110 hover:rotate-360 transition-all duration-300 z-40"
                        title="New Note"
                    >
                        <FaPlusCircle size={24} strokeWidth={3} />
                    </button>
                </div>
            </main>
            <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="New Note">
                <NoteForm
                    noteEdit={noteToEdit}
                    onClose={() => setShowModal(false)}
                    key={noteToEdit ? noteToEdit.id : 'new-note'}
                />
            </Modal>
        </div>
    );
}

export default App;
