import React, { useState, useEffect, useCallback } from 'react';
import { wordLists } from '../../data/words';
import { scrambleWord } from '../../services/gameLogic';
import { saveScore, openAffiliateLink } from '../../services/analyticsService';
import GameEndModal from '../GameEndModal';
import { generatePdfForGame } from '../../services/pdfService';
import { GameType } from '../../types';

const WordScrambleGame: React.FC = () => {
    const [word, setWord] = useState('');
    const [scrambledWord, setScrambledWord] = useState('');
    const [guess, setGuess] = useState('');
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(60);
    const [gameState, setGameState] = useState<'settings' | 'playing' | 'ended'>('settings');
    const [feedback, setFeedback] = useState('');
    const [wordPool, setWordPool] = useState<string[]>([]);
    
    // Settings
    const [timerDuration, setTimerDuration] = useState(60);
    const [wordCategory, setWordCategory] = useState<keyof typeof wordLists>('general');
    const [gameMode, setGameMode] = useState<'random' | 'custom'>('random');
    const [customWords, setCustomWords] = useState('REACT\nJAVASCRIPT\nCOMPONENT\nSTATE');

    const loadNewWord = useCallback(() => {
        if (wordPool.length === 0) {
            setGameState('ended');
            saveScore('WordScramble', score, timerDuration - timeLeft);
            return;
        }
        const [nextWord, ...remaining] = wordPool;
        setWord(nextWord);
        setScrambledWord(scrambleWord(nextWord));
        setWordPool(remaining);
        setGuess('');
    }, [wordPool, score, timerDuration, timeLeft]);
    
    useEffect(() => {
        if (gameState === 'playing' && timeLeft > 0) {
            const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
            return () => clearTimeout(timer);
        } else if (timeLeft === 0 && gameState === 'playing') {
            setGameState('ended');
            saveScore('WordScramble', score, timerDuration);
        }
    }, [timeLeft, gameState, score, timerDuration]);

    const handleStart = () => {
        openAffiliateLink();
        let initialPool: string[] = [];
        if (gameMode === 'custom') {
            initialPool = customWords.split('\n').map(w => w.trim().toUpperCase()).filter(w => w.length > 2);
            if (initialPool.length === 0) {
                alert('Please provide at least one valid custom word (3+ letters).');
                return;
            }
        } else {
            initialPool = [...wordLists[wordCategory]];
        }
        
        setWordPool(initialPool.sort(() => 0.5 - Math.random()));
        setScore(0);
        setTimeLeft(timerDuration);
        setGameState('playing');
        // loadNewWord will be called by useEffect after state update
    };
    
    // Call loadNewWord when game starts and wordPool is set
    useEffect(() => {
        if (gameState === 'playing' && word === '') {
            loadNewWord();
        }
    }, [gameState, word, loadNewWord]);

    const handleGuess = (e: React.FormEvent) => {
        e.preventDefault();
        if (guess.toUpperCase() === word) {
            setScore(score + 10);
            setFeedback('Correct! +10');
            loadNewWord();
        } else {
            setScore(score > 0 ? score - 2 : 0);
            setFeedback('Try again!');
        }
        setTimeout(() => setFeedback(''), 1000);
    };

    const handlePDFGeneration = () => {
        const puzzleData = {
            words: [{ original: word, scrambled: scrambledWord }]
        };
        generatePdfForGame(GameType.WordScramble, "Word Scramble", puzzleData);
    };

    if (gameState === 'settings') {
        return (
            <div className="text-center max-w-md mx-auto">
                <h3 className="text-xl font-bold mb-4">Game Settings</h3>
                <div className="space-y-4 text-left">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Game Mode</label>
                        <div className="mt-1 flex rounded-md shadow-sm">
                            <button onClick={() => setGameMode('random')} className={`w-full px-4 py-2 border text-sm font-medium rounded-l-md transition-colors ${gameMode === 'random' ? 'bg-primary text-white border-primary' : 'bg-white dark:bg-gray-600 border-gray-300 dark:border-gray-500'}`}>Random Words</button>
                            <button onClick={() => setGameMode('custom')} className={`w-full px-4 py-2 border-t border-b border-r text-sm font-medium rounded-r-md transition-colors ${gameMode === 'custom' ? 'bg-primary text-white border-primary' : 'bg-white dark:bg-gray-600 border-gray-300 dark:border-gray-500'}`}>Custom Words</button>
                        </div>
                    </div>

                    {gameMode === 'random' ? (
                        <div>
                            <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Word Category</label>
                            <select id="category" value={wordCategory} onChange={e => setWordCategory(e.target.value as any)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:bg-gray-600 dark:border-gray-500 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md">
                                <option value="general">General</option>
                                <option value="animals">Animals</option>
                                <option value="fruits">Fruits</option>
                                <option value="countries">Countries</option>
                                <option value="plants">Plants</option>
                                <option value="birds">Birds</option>
                            </select>
                        </div>
                    ) : (
                         <div>
                            <label htmlFor="customWords" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Your Words (one per line)</label>
                            <textarea id="customWords" value={customWords} onChange={(e) => setCustomWords(e.target.value)} rows={4} className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 dark:bg-gray-600 dark:border-gray-500 rounded-md font-mono" />
                        </div>
                    )}
                     <div>
                        <label htmlFor="timer" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Timer (seconds)</label>
                        <input id="timer" type="number" value={timerDuration} onChange={e => setTimerDuration(Math.max(10, parseInt(e.target.value)))} min="10" className="mt-1 block w-full pl-3 pr-3 py-2 text-base border-gray-300 dark:bg-gray-600 dark:border-gray-500 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md" />
                    </div>
                </div>
                <button onClick={handleStart} className="mt-6 bg-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-primary-dark transition-colors w-full">Start Game</button>
            </div>
        );
    }

    return (
        <div className="text-center">
            <GameEndModal 
                isOpen={gameState === 'ended'}
                score={score}
                time={timerDuration - (gameState === 'ended' ? timeLeft : 0)}
                onPlayAgain={() => setGameState('settings')}
                onGeneratePDF={handlePDFGeneration}
            />
            <div className="flex justify-between items-center mb-6 px-4">
                <p className="text-lg font-semibold">Score: <span className="text-primary">{score}</span></p>
                <p className="text-lg font-semibold">Time: <span className="text-red-500">{timeLeft}</span>s</p>
            </div>
            
            <p className="text-4xl font-bold tracking-widest my-8 font-mono">{scrambledWord}</p>

            <form onSubmit={handleGuess}>
                <input 
                    type="text"
                    value={guess}
                    onChange={(e) => setGuess(e.target.value)}
                    className="text-center w-full max-w-xs px-4 py-2 text-xl border-2 border-gray-300 dark:bg-gray-700 dark:border-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    disabled={gameState !== 'playing'}
                    autoFocus
                />
                <button type="submit" className="mt-4 bg-primary text-white font-bold py-2 px-6 rounded-lg hover:bg-primary-dark transition-colors" disabled={gameState !== 'playing'}>
                    Submit
                </button>
            </form>
            {feedback && <p className="mt-4 text-lg font-semibold">{feedback}</p>}
        </div>
    );
};

export default WordScrambleGame;