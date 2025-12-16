import { FaArchive, FaFolderOpen } from 'react-icons/fa';
import clsx from 'clsx';

interface NoteNavbarProps {
    showArchive?: boolean;
    setShowArchive: (show: boolean) => void;
}

const NoteNavbar = ({ showArchive, setShowArchive }: NoteNavbarProps) => {
    return (
        <div className="flex-1 animate-fade-in-down py-8 px-5">
            <div className="flex items-center gap-4  pb-1">
                <button
                    onClick={() => setShowArchive(false)}
                    className={clsx(
                        'flex items-center gap-2 py-3 px-2 text-lg rounded-t-xl font-medium transition-colors relative',
                        !showArchive
                            ? 'bg-slate-300/30 text-amber-400'
                            : 'text-amber-400/50 hover:bg-slate-300/30'
                    )}
                >
                    <FaFolderOpen size={25} />
                    Mis Notas
                    {!showArchive && (
                        <span className="absolute bottom-0 left-0 w-full h-1 bg-amber-400 rounded-b-full" />
                    )}
                </button>

                <button
                    onClick={() => setShowArchive(true)}
                    className={clsx(
                        'flex items-center gap-2 py-3 px-2 text-lg rounded-t-xl font-medium transition-colors relative',
                        !showArchive
                            ? 'text-amber-400/50 hover:bg-slate-300/30'
                            : 'bg-slate-300/30 text-amber-400'
                    )}
                >
                    <FaArchive size={25} />
                    Archivadas
                    {showArchive && (
                        <span className="absolute bottom-0 left-0 w-full h-1 bg-amber-400 rounded-b-full" />
                    )}
                </button>
            </div>
        </div>
    );
};

export default NoteNavbar;
