import React, { useState } from 'react';
import GlassCard from '../components/GlassCard';
import { GAMES } from '../constants';
import { GameType } from '../types';
import { generatePdfForGame } from '../services/pdfService';
import { generateWordSearchGrid, scrambleWord } from '../services/gameLogic';
import { AFFILIATE_LINK_WITH_UTM } from '../constants';
import { useGameView } from '../hooks/useGameView';
import { useNavigation } from '../hooks/useNavigation';
import { openAffiliateLink } from '../services/analyticsService';

interface GeneratorPageProps {
    gameType: GameType;
}

const BackIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-left"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
);


const GeneratorPage: React.FC<GeneratorPageProps> = ({ gameType }) => {
    const game = GAMES.find(g => g.id === gameType);
    const { exitGameView } = useGameView();
    const { navigate } = useNavigation();

    // Common settings
    const [wordList, setWordList] = useState('BRAIN\nPUZZLE\nGAME\nWORD\nWIZ\nGENERATE\nDOWNLOAD\nOFFLINE\nFUN');
    const [numPuzzles, setNumPuzzles] = useState(1);
    const [isGenerating, setIsGenerating] = useState(false);
    
    // Game-specific settings
    const [gridSize, setGridSize] = useState(12);

    const handleBack = () => {
        exitGameView();
        navigate('/');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        openAffiliateLink();
        setIsGenerating(true);

        const words = wordList.split('\n').map(w => w.trim().toUpperCase()).filter(w => w);
        if (words.length < 5) {
            alert('Please provide at least 5 words for a good puzzle.');
            setIsGenerating(false);
            return;
        }

        const gameTitle = game?.title || 'Word Puzzle';
        
        let puzzleData: any;
        
        try {
             switch(gameType) {
                case GameType.WordSearch:
                    puzzleData = {
                        gridData: generateWordSearchGrid(words, gridSize, gridSize),
                        words: words,
                        gridSize: gridSize,
                    };
                    break;
                case GameType.WordScramble:
                    puzzleData = {
                        words: words.map(word => ({ original: word, scrambled: scrambleWord(word) }))
                    };
                    break;
                default:
                     alert(`PDF generation for ${gameTitle} is not implemented yet.`);
                     setIsGenerating(false);
                     return;
            }
            
            await generatePdfForGame(gameType, gameTitle, puzzleData, numPuzzles);
        } catch (error) {
            console.error("Failed to generate PDF:", error);
            alert("Sorry, there was an error generating the PDF.");
        } finally {
            setIsGenerating(false);
        }
    };

    if (!game) {
        return <div className="p-4 text-center text-red-500">Generator for this game not found.</div>
    }

    const renderSettings = () => {
        switch(gameType) {
            case GameType.WordSearch:
                return (
                    <div>
                        <label htmlFor="gridSize" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Grid Size (e.g., 12 for 12x12)</label>
                        <input 
                            type="number" 
                            id="gridSize" 
                            value={gridSize}
                            onChange={(e) => setGridSize(Math.max(8, Math.min(20, parseInt(e.target.value, 10))))}
                            min="8" max="20" 
                            className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 dark:bg-gray-600 dark:border-gray-500 rounded-md" 
                        />
                    </div>
                );
            // Add other game-specific settings here
            default:
                return null;
        }
    }

    return (
        <div className="fixed inset-0 bg-gray-100 dark:bg-dark-bg z-50 overflow-y-auto">
             <div className="min-h-screen flex flex-col items-center justify-center p-4">
                <div className="w-full max-w-4xl mx-auto">
                    <div className="flex justify-between items-center mb-4">
                        <button onClick={handleBack} className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary font-semibold transition-colors">
                            <BackIcon />
                            Back to Home
                        </button>
                    </div>
                     <GlassCard>
                        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2 text-center">{game.title} PDF Generator</h1>
                        <p className="text-gray-600 dark:text-gray-400 mb-6 text-center">
                            Create and download custom printable worksheets for {game.title}.
                        </p>

                        <form className="space-y-6" onSubmit={handleSubmit}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-6">
                                     <div>
                                        <label htmlFor="wordList" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Custom Word List (one word per line)</label>
                                        <textarea 
                                            id="wordList"
                                            rows={10}
                                            value={wordList}
                                            onChange={(e) => setWordList(e.target.value)}
                                            className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 dark:bg-gray-600 dark:border-gray-500 rounded-md font-mono"
                                            placeholder="Enter up to 35 words..."
                                        ></textarea>
                                    </div>
                                </div>
                                 <div className="space-y-6">
                                    {renderSettings()}
                                    <div>
                                        <label htmlFor="numPuzzles" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Number of Worksheets (pages in PDF)</label>
                                        <input 
                                            type="number" 
                                            id="numPuzzles" 
                                            value={numPuzzles}
                                            onChange={(e) => setNumPuzzles(Math.max(1, Math.min(10, parseInt(e.target.value, 10))))}
                                            min="1" max="10"
                                            className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 dark:bg-gray-600 dark:border-gray-500 rounded-md" 
                                        />
                                    </div>
                                </div>
                            </div>
                            <button 
                                type="submit" 
                                disabled={isGenerating}
                                className="w-full bg-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-primary-dark transition-colors disabled:bg-gray-400"
                            >
                                {isGenerating ? 'Generating...' : 'Generate & Download PDF'}
                            </button>
                             <p className="text-xs text-center text-gray-500 dark:text-gray-400">A special offer may open in a new tab before your download starts.</p>
                        </form>
                    </GlassCard>
                </div>
            </div>
        </div>
    );
};

// Fix: Add default export
export default GeneratorPage;
