import React from 'react';
import GlassCard from './GlassCard';

interface HowToPlayModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
}

const CloseIcon = () => (
     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
)

const HowToPlayModal: React.FC<HowToPlayModalProps> = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={onClose}
        >
            <GlassCard 
                className="w-full max-w-lg text-left relative"
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the card
            >
                <button 
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors"
                    aria-label="Close help"
                >
                    <CloseIcon />
                </button>
                <h2 className="text-2xl font-bold text-primary mb-4">{title}</h2>
                <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
                    {children}
                </div>
            </GlassCard>
        </div>
    );
};

export default HowToPlayModal;
