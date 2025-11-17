import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { wordLists } from '../../data/words';
import { saveScore, openAffiliateLink } from '../../services/analyticsService';
import GameEndModal from '../GameEndModal';
import HowToPlayModal from '../HowToPlayModal';

const AnagramRaceGame: React.FC = () => {
    const [gameState, setGameState] = useState<'settings' | 'playing' | 'ended'>('settings');
    const [timeLeft, setTimeLeft] = useState(60);
    const [baseWord, setBaseWord] = useState('');
    const [foundWords, setFoundWords] = useState<string[]>([]);
    const [currentGuess, setCurrentGuess] = useState('');
    const [score, setScore] = useState(0);
    const [feedback, setFeedback] = useState('');
    const [showHelp, setShowHelp] = useState(false);

    // Settings
    const [timerDuration, setTimerDuration] = useState(60);

    const possibleAnagrams = useMemo(() => {
        return wordLists.anagrams[baseWord as keyof typeof wordLists.anagrams] || [];
    }, [baseWord]);

    const handleStart = () => {
        openAffiliateLink();
        const baseWords = Object.keys(wordLists.anagrams);
        const newBaseWord = baseWords[Math.floor(Math.random() * baseWords.length)];
        setBaseWord(newBaseWord);
        setFoundWords([]);
        setScore(0);
        setCurrentGuess('');
        setTimeLeft(timerDuration);
        setGameState('playing');
    };

    useEffect(() => {
        if (gameState === 'playing' && timeLeft > 0) {
            const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
            return () => clearTimeout(timer);
        } else if (timeLeft === 0 && gameState === 'playing') {
            setGameState('ended');
            saveScore('AnagramRace', score, timerDuration);
        }
    }, [timeLeft, gameState, score, timerDuration]);
    
    const showFeedback = (message: string, duration = 1500) => {
        setFeedback(message);
        setTimeout(() => setFeedback(''), duration);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const guess = currentGuess.toUpperCase();
        if (guess.length < 3) {
            showFeedback('Word must be at least 3 letters long.');
            return;
        }
        if (foundWords.includes(guess)) {
            showFeedback('Already found!');
            setCurrentGuess('');
            return;
        }
        if (possibleAnagrams.map(w => w.toUpperCase()).includes(guess)) {
            setFoundWords([...foundWords, guess]);
            setScore(score + guess.length * 10);
            showFeedback(`+${guess.length * 10} Points!`);
        } else {
            showFeedback('Not a valid anagram.');
        }
        setCurrentGuess('');
    };

    if (gameState === 'settings') {
        return (
             <div className="text-center max-w-md mx-auto">
                <HowToPlayModal isOpen={showHelp} onClose={() => setShowHelp(false)} title="How to Play Anagram Race">
                    <p>The goal is to find as many real words (anagrams) as you can using only the letters from the given base word.</p>
                    <ul>
                        <li>You have a limited time for each round.</li>
                        <li>Type a word and press Enter or click Submit.</li>
                        <li>Longer words are worth more points!</li>
                    </ul>
                    <p className="mt-4"><strong>Example:</strong> If the base word is "POST", you could find "STOP", "POTS", and "SPOT".</p>
                </HowToPlayModal>

                <h3 className="text-xl font-bold mb-4">Game Settings</h3>
                <div className="space-y-4 text-left">
                     <div>
                        <label htmlFor="timer" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Round Duration (seconds)</label>
                        <select id="timer" value={timerDuration} onChange={e => setTimerDuration(parseInt(e.target.value))} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:bg-gray-600 dark:border-gray-500 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md">
                            <option value="45">45</option>
                            <option value="60">60</option>
                            <option value="90">90</option>
                        </select>
                    </div>
                </div>
                 <button onClick={() => setShowHelp(true)} className="mt-4 text-sm text-gray-500 hover:text-primary dark:hover:text-primary-dark underline">How to Play?</button>
                <button onClick={handleStart} className="mt-2 bg-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-primary-dark transition-colors w-full">Start Race</button>
            </div>
        );
    }
    
    return (
        <div>
            <GameEndModal 
                isOpen={gameState === 'ended'}
                score={score}
                time={timerDuration}
                onPlayAgain={() => setGameState('settings')}
                onGeneratePDF={() => alert('PDF generation for this game is not available yet.')}
            />

            <div className="flex flex-col md:flex-row gap-8 justify-center">
                <div className="w-full md:w-2/3 text-center">
                    <div className="flex justify-between items-center mb-4 px-4">
                        <p className="text-lg font-semibold">Score: <span className="text-primary">{score}</span></p>
                        <p className="text-lg font-semibold">Time: <span className="text-red-500">{timeLeft}</span>s</p>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">Find anagrams for:</p>
                    <p className="text-5xl font-bold tracking-widest my-4 font-mono">{baseWord}</p>

                    <form onSubmit={handleSubmit}>
                        <input
                            type="text"
                            value={currentGuess}
                            onChange={e => setCurrentGuess(e.target.value)}
                            className="text-center w-full max-w-xs px-4 py-2 text-xl border-2 border-gray-300 dark:bg-gray-700 dark:border-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                            disabled={gameState !== 'playing'}
                            autoFocus
                        />
                         <button type="submit" className="mt-4 bg-primary text-white font-bold py-2 px-6 rounded-lg hover:bg-primary-dark transition-colors" disabled={gameState !== 'playing'}>
                            Submit
                        </button>
                    </form>
                     {feedback && <p className="mt-4 text-lg font-semibold h-8">{feedback}</p>}
                </div>

                <div className="w-full md:w-1/3 bg-gray-200 dark:bg-gray-800/50 p-4 rounded-lg">
                    <h3 className="font-bold text-lg mb-2">Found Words ({foundWords.length}/{possibleAnagrams.length})</h3>
                    <ul className="columns-2 space-y-1 h-48 overflow-y-auto">
                        {foundWords.map(word => <li key={word} className="font-semibold">{word}</li>)}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default AnagramRaceGame;