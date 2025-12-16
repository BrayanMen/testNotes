import { useEffect } from 'react';
import { IoClose } from 'react-icons/io5';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
}

export const Modal = ({ isOpen, onClose, title, children }: ModalProps) => {
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
                onClick={onClose}
            />
            <div className="relative bg-zinc-900/70 border border-zinc-800 w-full max-w-lg shadow-lg shadow-amber-400/20 overflow-hidden animate-zoom-in animate-duration-300">
                <div className="flex items-center justify-between p-5 bg-zinc-900/70">
                    <h2 className="text-xl font-bold text-zinc-100">{title}</h2>
                    <button
                        onClick={onClose}
                        className="p-1 text-white hover:bg-red-800/30 hover:text-red-600 rounded-full transition-colors"
                    >
                        <IoClose size={30} />
                    </button>
                </div>

                <div className="p-6">{children}</div>
            </div>
        </div>
    );
};
