
import { WordSearchGrid } from '../types';

/**
 * Shuffles a word.
 * @param word The word to scramble.
 * @returns The scrambled word.
 */
export const scrambleWord = (word: string): string => {
    const a = word.split("");
    const n = a.length;

    for(let i = n - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    const scrambled = a.join("");
    // Ensure it's not the same word, especially for short words
    if (word.length > 1 && scrambled === word) {
        return scrambleWord(word);
    }
    return scrambled;
};

/**
 * Generates a word search grid.
 * @param words The list of words to place in the grid.
 * @param width The width of the grid.
 * @param height The height of the grid.
 * @returns A WordSearchGrid object.
 */
export const generateWordSearchGrid = (words: string[], width: number, height: number): WordSearchGrid => {
    const grid: string[][] = Array(height).fill(null).map(() => Array(width).fill(''));
    const placedWords: any[] = [];

    const directions = [
        { x: 1, y: 0 },   // Horizontal
        { x: 0, y: 1 },   // Vertical
        { x: 1, y: 1 },   // Diagonal down-right
        { x: -1, y: 0 },  // Horizontal-reverse
        // { x: 0, y: -1 },  // Vertical-reverse - often makes it too hard
        // { x: -1, y: -1 }, // Diagonal up-left
        { x: 1, y: -1 },  // Diagonal up-right
        // { x: -1, y: 1 },  // Diagonal down-left
    ];

    words.sort((a, b) => b.length - a.length); // Place longest words first

    for (const word of words) {
        let placed = false;
        let attempts = 0;
        while (!placed && attempts < 100) {
            const dir = directions[Math.floor(Math.random() * directions.length)];
            const row = Math.floor(Math.random() * height);
            const col = Math.floor(Math.random() * width);
            
            if (canPlaceWord(word, grid, row, col, dir)) {
                placeWord(word, grid, row, col, dir);
                placed = true;
                placedWords.push({ word, placed, row, col, dir });
            }
            attempts++;
        }
        if (!placed) {
            placedWords.push({ word, placed });
        }
    }

    // Fill empty cells with random letters
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for (let r = 0; r < height; r++) {
        for (let c = 0; c < width; c++) {
            if (grid[r][c] === '') {
                grid[r][c] = alphabet[Math.floor(Math.random() * alphabet.length)];
            }
        }
    }

    return { grid, words: placedWords };
};

const canPlaceWord = (word: string, grid: string[][], row: number, col: number, dir: {x: number, y: number}) => {
    const height = grid.length;
    const width = grid[0].length;
    for (let i = 0; i < word.length; i++) {
        const newRow = row + i * dir.y;
        const newCol = col + i * dir.x;

        if (newRow < 0 || newRow >= height || newCol < 0 || newCol >= width) {
            return false; // Out of bounds
        }
        if (grid[newRow][newCol] !== '' && grid[newRow][newCol] !== word[i]) {
            return false; // Collision
        }
    }
    return true;
};

const placeWord = (word: string, grid: string[][], row: number, col: number, dir: {x: number, y: number}) => {
    for (let i = 0; i < word.length; i++) {
        const newRow = row + i * dir.y;
        const newCol = col + i * dir.x;
        grid[newRow][newCol] = word[i];
    }
};

/**
 * Checks if a word is a valid next step in a word ladder.
 * @param current The current word.
 * @param next The proposed next word.
 * @param wordlist A set of valid words.
 * @returns True if it's a valid step.
 */
export const isValidLadderStep = (current: string, next: string, wordlist: Set<string>): boolean => {
    if (current.length !== next.length) return false;
    if (!wordlist.has(next.toUpperCase())) return false;

    let diff = 0;
    for (let i = 0; i < current.length; i++) {
        if (current[i].toUpperCase() !== next[i].toUpperCase()) {
            diff++;
        }
    }
    return diff === 1;
};
