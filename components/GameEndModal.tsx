import React from 'react';
import GlassCard from './GlassCard';
import { openAffiliateLink } from '../services/analyticsService';

interface GameEndModalProps {
    score: number;
    time: number;
    onPlayAgain: () => void;
    onGeneratePDF: () => void;
    isOpen: boolean;
}

const GameEndModal: React.FC<GameEndModalProps> = ({ score, time, onPlayAgain, onGeneratePDF, isOpen }) => {
    if (!isOpen) return null;

    const handlePlayAgainClick = () => {
        openAffiliateLink();
        onPlayAgain();
    };

    const handlePDFClick = () => {
        openAffiliateLink();
        onGeneratePDF();
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <GlassCard className="w-full max-w-md text-center">
                <h2 className="text-3xl font-bold text-primary mb-4">Game Over!</h2>
                <div className="text-lg text-gray-800 dark:text-white space-y-2 mb-6">
                    <p>Your Score: <span className="font-bold text-2xl">{score}</span></p>
                    <p>Time: <span className="font-bold">{time} seconds</span></p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                        onClick={handlePlayAgainClick}
                        className="w-full bg-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-primary-dark transition-colors"
                    >
                        Play Again
                    </button>
                    <button
                        onClick={handlePDFClick}
                        className="w-full bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
                    >
                        Download PDF
                    </button>
                </div>
            </GlassCard>
        </div>
    );
};

export default GameEndModal;