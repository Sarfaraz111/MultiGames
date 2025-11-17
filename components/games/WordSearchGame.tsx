import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { wordLists } from '../../data/words';
import { generateWordSearchGrid } from '../../services/gameLogic';
import { WordSearchGrid } from '../../types';
import GameEndModal from '../GameEndModal';
import { generatePdfForGame } from '../../services/pdfService';
import { GameType } from '../../types';
import { saveScore, openAffiliateLink } from '../../services/analyticsService';

type Selection = { row: number, col: number };
type FoundWordInfo = { word: string; start: Selection; end: Selection };

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-green-500"><path d="M20 6 9 17l-5-5"/></svg>
);


const WordSearchGame: React.FC = () => {
    const [gridData, setGridData] = useState<WordSearchGrid | null>(null);
    const [foundWordsInfo, setFoundWordsInfo] = useState<FoundWordInfo[]>([]);
    const [selectionStart, setSelectionStart] = useState<Selection | null>(null);
    const [selectionEnd, setSelectionEnd] = useState<Selection | null>(null);
    const [mouseIsDown, setMouseIsDown] = useState(false);
    const [gameState, setGameState] = useState<'settings' | 'playing' | 'ended'>('settings');
    const [timeLeft, setTimeLeft] = useState(300);
    
    // Settings
    const [gridSize, setGridSize] = useState(12);
    const [wordCategory, setWordCategory] = useState<keyof typeof wordLists>('animals');
    const [timerDuration, setTimerDuration] = useState(300);
    const [gameMode, setGameMode] = useState<'random' | 'custom'>('random');
    const [customWords, setCustomWords] = useState('WORDWIZ\nPUZZLE\nSEARCH\nOFFLINE\nGENERATE');
    
    const wordsToFind = useMemo(() => gridData?.words.filter(w => w.placed).map(w => w.word) || [], [gridData]);
    const foundWords = useMemo(() => foundWordsInfo.map(info => info.word), [foundWordsInfo]);

    useEffect(() => {
        if (gameState === 'playing' && timeLeft > 0) {
            const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
            return () => clearTimeout(timer);
        } else if (timeLeft === 0 && gameState === 'playing') {
            setGameState('ended');
             saveScore('WordSearch', foundWords.length, timerDuration - timeLeft);
        }
    }, [timeLeft, gameState, foundWords.length, timerDuration]);

    const handleStart = () => {
        openAffiliateLink();
        let words: string[];
        if (gameMode === 'custom') {
            words = customWords.split('\n').map(w => w.trim().toUpperCase()).filter(w => w.length > 2 && w.length <= gridSize);
             if (words.length < 3) {
                alert('Please provide at least 3 valid custom words that fit the grid.');
                return;
            }
        } else {
            const numWords = Math.floor(gridSize * 1.2);
            words = [...wordLists[wordCategory]].filter(w => w.length <= gridSize).sort(() => 0.5 - Math.random()).slice(0, numWords);
        }

        setGridData(generateWordSearchGrid(words, gridSize, gridSize));
        setFoundWordsInfo([]);
        setGameState('playing');
        setTimeLeft(timerDuration);
    };

    const isCellInSelection = (row: number, col: number, start: Selection | null, end: Selection | null) => {
        if (!start || !end) return false;
        
        const isStraightLine = start.row === end.row || start.col === end.col || Math.abs(start.row - end.row) === Math.abs(start.col - end.col);
        if (!isStraightLine) return false;

        const rowDiff = end.row - start.row;
        const colDiff = end.col - start.col;
        const steps = Math.max(Math.abs(rowDiff), Math.abs(colDiff));
        const rowStep = steps === 0 ? 0 : rowDiff / steps;
        const colStep = steps === 0 ? 0 : colDiff / steps;

        for (let i = 0; i <= steps; i++) {
             if (Math.round(start.row + i * rowStep) === row && Math.round(start.col + i * colStep) === col) {
                return true;
            }
        }
        return false;
    };

    const isCellFound = (row: number, col: number) => {
        return foundWordsInfo.some(info => isCellInSelection(row, col, info.start, info.end));
    };
    
    const checkSelection = () => {
        if (!selectionStart || !selectionEnd || !gridData) return;

        let selectedString = '';
        const rowDiff = selectionEnd.row - selectionStart.row;
        const colDiff = selectionEnd.col - selectionStart.col;
        const steps = Math.max(Math.abs(rowDiff), Math.abs(colDiff));
        const rowStep = steps === 0 ? 0 : rowDiff / steps;
        const colStep = steps === 0 ? 0 : colDiff / steps;

        for (let i = 0; i <= steps; i++) {
            const r = Math.round(selectionStart.row + i * rowStep);
            const c = Math.round(selectionStart.col + i * colStep);
            selectedString += gridData.grid[r][c];
        }
        const reversedString = selectedString.split('').reverse().join('');

        const wordFound = wordsToFind.find(w => w === selectedString || w === reversedString);
        if (wordFound && !foundWords.includes(wordFound)) {
            setFoundWordsInfo([...foundWordsInfo, { word: wordFound, start: selectionStart, end: selectionEnd }]);
            if (foundWords.length + 1 === wordsToFind.length) {
                setGameState('ended');
                saveScore('WordSearch', wordsToFind.length, timerDuration - timeLeft);
            }
        }
    };

    const handleMouseUp = () => {
        if (!mouseIsDown) return;
        setMouseIsDown(false);
        checkSelection();
        setSelectionStart(null);
        setSelectionEnd(null);
    };

    const handlePDFGeneration = () => {
        if (!gridData) return;
        generatePdfForGame(GameType.WordSearch, "Word Search", { gridData, words: wordsToFind, gridSize });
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
                                <option value="animals">Animals</option>
                                <option value="fruits">Fruits</option>
                                <option value="countries">Countries</option>
                                <option value="general">General</option>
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
                        <label htmlFor="gridSize" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Grid Size ({gridSize}x{gridSize})</label>
                        <input id="gridSize" type="range" min="8" max="16" value={gridSize} onChange={e => setGridSize(parseInt(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"/>
                    </div>
                    <div>
                        <label htmlFor="timer" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Timer (seconds)</label>
                        <input id="timer" type="number" value={timerDuration} onChange={e => setTimerDuration(Math.max(30, parseInt(e.target.value)))} min="30" step="30" className="mt-1 block w-full pl-3 pr-3 py-2 text-base border-gray-300 dark:bg-gray-600 dark:border-gray-500 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md" />
                    </div>
                </div>
                <button onClick={handleStart} className="mt-6 bg-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-primary-dark transition-colors w-full">Start Game</button>
            </div>
        );
    }

    if (!gridData) return <p>Loading...</p>;

    return (
        <div className="flex flex-col lg:flex-row gap-8 items-start justify-center">
            <GameEndModal 
                isOpen={gameState === 'ended'}
                score={foundWords.length}
                time={timerDuration - timeLeft}
                onPlayAgain={() => setGameState('settings')}
                onGeneratePDF={handlePDFGeneration}
            />
            <div className="w-full max-w-lg mx-auto" onMouseLeave={handleMouseUp}>
                <div 
                    className="grid aspect-square gap-0 bg-gray-300 dark:bg-gray-600 p-1 rounded-lg select-none"
                    style={{ gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))` }}
                    onMouseUp={handleMouseUp}
                >
                    {gridData.grid.map((row, rIdx) => (
                        row.map((cell, cIdx) => {
                            const fontSize = Math.max(10, 32 - gridSize);
                            const isSelected = isCellInSelection(rIdx, cIdx, selectionStart, selectionEnd);
                            const isFound = isCellFound(rIdx, cIdx);
                            const cellClass = isFound 
                                ? 'bg-green-300 dark:bg-green-700 text-gray-800' 
                                : isSelected 
                                ? 'bg-primary/70 text-white' 
                                : 'bg-gray-100 dark:bg-gray-800';

                            return (
                                <div
                                    key={`${rIdx}-${cIdx}`}
                                    className={`flex items-center justify-center font-mono font-bold transition-colors duration-150 cursor-pointer ${cellClass}`}
                                    style={{ fontSize: `${fontSize}px` }}
                                    onMouseDown={() => { setMouseIsDown(true); setSelectionStart({row: rIdx, col: cIdx}); setSelectionEnd({row: rIdx, col: cIdx}); }}
                                    onMouseEnter={() => { if(mouseIsDown) setSelectionEnd({row: rIdx, col: cIdx}); }}
                                >
                                    {cell}
                                </div>
                            );
                        })
                    ))}
                </div>
            </div>
            <div className="w-full lg:w-64">
                 <p className="text-lg font-semibold text-center mb-4">Time: <span className="text-red-500">{timeLeft}</span>s</p>
                <h3 className="text-xl font-bold mb-2">Find These Words:</h3>
                <ul className="space-y-1 columns-2">
                    {wordsToFind.map(word => (
                        <li key={word} className={`text-lg transition-all flex items-center gap-2 ${foundWords.includes(word) ? 'line-through text-gray-500' : 'font-semibold'}`}>
                            {foundWords.includes(word) && <CheckIcon />}
                            {word}
                        </li>
                    ))}
                </ul>
                 {gameState === 'ended' && <p className="mt-4 font-bold text-primary">You found {foundWords.length} out of {wordsToFind.length} words!</p>}
            </div>
        </div>
    );
};

export default WordSearchGame;