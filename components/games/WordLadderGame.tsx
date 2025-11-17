import React, { useState } from 'react';
import { wordLists, DICTIONARY } from '../../data/words';
import { isValidLadderStep } from '../../services/gameLogic';
import HowToPlayModal from '../HowToPlayModal';
import { openAffiliateLink } from '../../services/analyticsService';

const WordLadderGame: React.FC = () => {
    const [puzzle, setPuzzle] = useState(wordLists.wordLadder[0]);
    const [ladder, setLadder] = useState([puzzle.start]);
    const [currentGuess, setCurrentGuess] = useState('');
    const [feedback, setFeedback] = useState('');
    const [isComplete, setIsComplete] = useState(false);
    const [showHelp, setShowHelp] = useState(false);

    const handleNewGame = () => {
        openAffiliateLink();
        const newPuzzle = wordLists.wordLadder[Math.floor(Math.random() * wordLists.wordLadder.length)];
        setPuzzle(newPuzzle);
        setLadder([newPuzzle.start]);
        setCurrentGuess('');
        setFeedback('');
        setIsComplete(false);
    };

    const showFeedback = (message: string) => {
        setFeedback(message);
        setTimeout(() => setFeedback(''), 2000);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isComplete) return;

        const lastWord = ladder[ladder.length - 1];
        if (isValidLadderStep(lastWord, currentGuess, DICTIONARY)) {
            const newLadder = [...ladder, currentGuess.toUpperCase()];
            setLadder(newLadder);
            if (currentGuess.toUpperCase() === puzzle.end) {
                setIsComplete(true);
                showFeedback(`Congratulations! You solved it in ${newLadder.length -1} steps.`);
            } else {
                showFeedback('');
            }
        } else {
            showFeedback('Invalid step. Change one letter to make a real word.');
        }
        setCurrentGuess('');
    };

    const currentWord = ladder[ladder.length - 1];

    return (
        <div className="text-center max-w-md mx-auto">
             <HowToPlayModal isOpen={showHelp} onClose={() => setShowHelp(false)} title="How to Play Word Ladder">
                <p>The goal is to get from the <strong>start word</strong> to the <strong>end word</strong> by changing only one letter at a time.</p>
                <p>Each step in the ladder must be a valid English word.</p>
                <div className="mt-4 p-3 bg-gray-200 dark:bg-gray-700 rounded-lg">
                    <p className="font-mono"><strong>Example:</strong> COLD &rarr; CORD &rarr; CARD &rarr; WARD &rarr; WARM</p>
                </div>
            </HowToPlayModal>
            
            <div className="flex justify-between items-center mb-4">
                 <h2 className="text-2xl font-bold">
                    <span className="text-gray-500 dark:text-gray-400">{puzzle.start}</span>
                    <span className="mx-2">&rarr;</span>
                    <span className="text-primary">{puzzle.end}</span>
                </h2>
                <button onClick={() => setShowHelp(true)} className="text-sm text-gray-500 hover:text-primary dark:hover:text-primary-dark underline">How to Play</button>
            </div>
            
            <div className="bg-gray-100 dark:bg-gray-800/50 p-4 rounded-lg min-h-[200px] mb-4">
                {ladder.map((word, index) => (
                    <p key={index} className="text-2xl font-mono tracking-widest font-bold">{word}</p>
                ))}
            </div>
            
            <form onSubmit={handleSubmit}>
                <input 
                    type="text"
                    value={currentGuess}
                    onChange={e => setCurrentGuess(e.target.value)}
                    className="text-center w-full max-w-xs px-4 py-2 text-xl border-2 border-gray-300 dark:bg-gray-700 dark:border-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    disabled={isComplete}
                    maxLength={currentWord.length}
                    placeholder={isComplete ? "Solved!" : `Next ${currentWord.length}-letter word`}
                    autoFocus
                />
                <button type="submit" className="mt-4 bg-primary text-white font-bold py-2 px-6 rounded-lg hover:bg-primary-dark transition-colors" disabled={isComplete}>
                    Add Step
                </button>
            </form>

            {feedback && <p className={`mt-4 text-lg font-semibold ${isComplete ? 'text-green-500' : 'text-red-500'}`}>{feedback}</p>}

            <button onClick={handleNewGame} className="mt-6 bg-gray-200 dark:bg-gray-600 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors">
                New Puzzle
            </button>
        </div>
    );
};

// Fix: Add default export
export default WordLadderGame;
