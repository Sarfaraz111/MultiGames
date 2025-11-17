import React, { useState, useRef, useEffect, useCallback } from 'react';
import { wordLists } from '../../data/words';
import HowToPlayModal from '../HowToPlayModal';
import { CrosswordData } from '../../types';
import { openAffiliateLink } from '../../services/analyticsService';

const MiniCrosswordGame: React.FC = () => {
    const [puzzle, setPuzzle] = useState<CrosswordData>(wordLists.crossword[0]);
    const [userGrid, setUserGrid] = useState< (string | null)[][]>([]);
    const [isCorrect, setIsCorrect] = useState(false);
    const [showHelp, setShowHelp] = useState(false);
    const inputRefs = useRef<(HTMLInputElement | null)[][]>([]);

    const startNewGame = useCallback(() => {
        const newPuzzle = wordLists.crossword[Math.floor(Math.random() * wordLists.crossword.length)];
        setPuzzle(newPuzzle);
        setUserGrid(newPuzzle.grid.map(row => row.map(cell => cell ? '' : null)));
        inputRefs.current = newPuzzle.grid.map(() => []);
        setIsCorrect(false);
    }, []);
    
    const handleNewGameClick = () => {
        openAffiliateLink();
        startNewGame();
    };

    useEffect(() => {
        startNewGame();
    }, [startNewGame]);


    const checkSolution = useCallback(() => {
        if (!userGrid.length) return false;
        for(let r=0; r<puzzle.grid.length; r++) {
            for (let c=0; c<puzzle.grid[r].length; c++) {
                if(puzzle.grid[r][c] && userGrid[r][c].toUpperCase() !== puzzle.grid[r][c]) {
                    return false;
                }
            }
        }
        return true;
    }, [userGrid, puzzle.grid]);

    useEffect(() => {
        if (checkSolution()) {
            setIsCorrect(true);
        }
    }, [userGrid, checkSolution]);
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, row: number, col: number) => {
        const value = e.target.value.toUpperCase();
        const newGrid = userGrid.map(r => [...r]);
        newGrid[row][col] = value;
        setUserGrid(newGrid);

        // Auto-focus next input
        if (value && col + 1 < puzzle.grid[row].length && puzzle.grid[row][col+1]) {
            inputRefs.current[row][col+1]?.focus();
        } else if (value && row + 1 < puzzle.grid.length && puzzle.grid[row+1][col]) {
             inputRefs.current[row+1][col]?.focus();
        }
    };
    
    if (!puzzle || !userGrid.length) {
        return <div>Loading...</div>;
    }

    return (
        <div className="flex flex-col lg:flex-row gap-8 justify-center items-start">
            <HowToPlayModal isOpen={showHelp} onClose={() => setShowHelp(false)} title="How to Play Mini Crossword">
                <p>Fill in the white squares with letters to form words that match the clues.</p>
                <ul>
                    <li>Click a square to start typing.</li>
                    <li>Words read from left-to-right (Across) and top-to-bottom (Down).</li>
                    <li>The numbers in the clues correspond to the starting squares of the words.</li>
                    <li>Fill in all the words correctly to solve the puzzle!</li>
                </ul>
                <p className="mt-4"><strong>Example:</strong> If the clue for "1 Across" is "A pet that meows", you would enter "CAT" starting in the first square.</p>
            </HowToPlayModal>

            <div>
                 <div className="grid gap-1 bg-gray-300 dark:bg-gray-600 p-1 rounded">
                    {puzzle.grid.map((row, rIdx) => (
                        <div key={rIdx} className="flex gap-1">
                            {row.map((cell, cIdx) => (
                                <div key={cIdx} className="w-10 h-10">
                                {cell ? (
                                    <input
                                        ref={el => inputRefs.current[rIdx][cIdx] = el}
                                        type="text"
                                        maxLength={1}
                                        value={userGrid[rIdx]?.[cIdx] || ''}
                                        onChange={(e) => handleInputChange(e, rIdx, cIdx)}
                                        className={`w-full h-full text-center font-bold text-xl uppercase rounded-sm
                                            ${isCorrect ? 'bg-green-200 dark:bg-green-800' : 'bg-white dark:bg-gray-800'}
                                            focus:outline-none focus:ring-2 focus:ring-primary`}
                                        disabled={isCorrect}
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gray-800 dark:bg-black rounded-sm"></div>
                                )}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
                 {isCorrect && <p className="mt-4 text-center font-bold text-2xl text-green-500">Congratulations! You solved it!</p>}
                 <div className="mt-4 flex justify-center">
                    <button onClick={handleNewGameClick} className="bg-gray-200 dark:bg-gray-600 text-sm font-bold py-2 px-4 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500">New Game</button>
                 </div>
            </div>
            <div className="w-full lg:w-80">
                <div className="flex justify-between items-center mb-4">
                     <h3 className="font-bold text-lg text-primary">Across</h3>
                     <button onClick={() => setShowHelp(true)} className="text-sm text-gray-500 hover:text-primary dark:hover:text-primary-dark underline">How to Play</button>
                </div>
                
                <ul className="list-disc list-inside text-sm space-y-1">
                    {Object.entries(puzzle.clues.across).map(([key, clue]) => <li key={key}><span className="font-bold">{key.split(',')[0]}.</span> {clue}</li>)}
                </ul>
                
                 <div className="mt-4">
                    <h3 className="font-bold text-lg text-primary">Down</h3>
                    <ul className="list-disc list-inside text-sm space-y-1 mt-1">
                        {Object.entries(puzzle.clues.down).map(([key, clue]) => <li key={key}><span className="font-bold">{key.split(',')[0]}.</span> {clue}</li>)}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default MiniCrosswordGame;