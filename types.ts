// Fix: Define GameType enum here to break circular dependency with constants.ts
export enum GameType {
    WordScramble = 'word-scramble',
    WordSearch = 'word-search',
    MiniCrossword = 'mini-crossword',
    AnagramRace = 'anagram-race',
    WordLadder = 'word-ladder',
    VocabularyQuiz = 'vocabulary-quiz',
}

export interface Game {
    id: GameType;
    title: string;
    description: string;
    path: string;
    keywords: string[];
}

export interface Article {
    slug: string;
    title: string;
    gameId: GameType;
    metaTitle: string;
    metaDescription: string;
    content: string;
    keywords: string[];
}

// Data structures for game logic
export interface WordSearchGrid {
    grid: string[][];
    words: { word: string; placed: boolean }[];
}

export interface CrosswordData {
    grid: (string | null)[][];
    clues: { across: string[]; down: string[] };
}