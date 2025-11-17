
import React from 'react';
import { GameType } from '../types';
import { getGameById } from '../constants';
import AnimatedGradientButton from '../components/AnimatedGradientButton';
import { AFFILIATE_LINK_WITH_UTM } from '../constants';
import { trackAffiliateClick } from '../services/analyticsService';
import { useGameView } from '../hooks/useGameView';
import { useNavigation } from '../hooks/useNavigation';
import AdBanner from '../components/AdBanner';

// Import all the new interactive game components
import WordScrambleGame from '../components/games/WordScrambleGame';
import WordSearchGame from '../components/games/WordSearchGame';
import MiniCrosswordGame from '../components/games/MiniCrosswordGame';
import AnagramRaceGame from '../components/games/AnagramRaceGame';
import WordLadderGame from '../components/games/WordLadderGame';
import VocabularyQuizGame from '../components/games/VocabularyQuizGame';

interface GamePageProps {
    gameType: GameType;
}

const BackIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-left"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
);

const GameComponent: React.FC<{ gameType: GameType }> = ({ gameType }) => {
    switch (gameType) {
        case GameType.WordScramble:
            return <WordScrambleGame />;
        case GameType.WordSearch:
            return <WordSearchGame />;
        case GameType.MiniCrossword:
            return <MiniCrosswordGame />;
        case GameType.AnagramRace:
            return <AnagramRaceGame />;
        case GameType.WordLadder:
            return <WordLadderGame />;
        case GameType.VocabularyQuiz:
            return <VocabularyQuizGame />;
        default:
            return <p>Game component not found.</p>;
    }
}


const GamePage: React.FC<GamePageProps> = ({ gameType }) => {
    const game = getGameById(gameType);
    const { exitGameView } = useGameView();
    const { navigate } = useNavigation();

    const handleBack = () => {
        exitGameView();
        navigate('/');
    };

    if (!game) {
        return <div className="text-center text-red-500">Game not found!</div>;
    }

    return (
        <div className="fixed inset-0 bg-gray-100 dark:bg-dark-bg z-50 overflow-y-auto">
            <div className="min-h-screen flex flex-col items-center justify-center p-4">
                <div className="w-full max-w-7xl mx-auto">
                    <div className="flex justify-between items-center mb-4">
                        <button onClick={handleBack} className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary font-semibold transition-colors">
                            <BackIcon />
                            Back to Home
                        </button>
                    </div>

                    <div className="bg-white/50 dark:bg-dark-card/50 backdrop-blur-lg rounded-2xl shadow-lg border border-white/20 dark:border-gray-600/30 p-6">
                        <h1 className="text-4xl font-extrabold text-primary mb-2 text-center">{game.title}</h1>
                        <p className="text-lg text-gray-700 dark:text-gray-300 text-center mb-6">{game.description}</p>
                        <AdBanner />
                        <div className="bg-gray-100/50 dark:bg-gray-800/50 p-6 rounded-xl">
                             <GameComponent gameType={gameType} />
                        </div>
                         <div className="mt-6 text-center">
                            <AnimatedGradientButton href={AFFILIATE_LINK_WITH_UTM} onClick={trackAffiliateClick} className="w-full sm:w-auto text-center">
                                 Unlock More Puzzles!
                             </AnimatedGradientButton>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GamePage;