
import { Game, GameType } from './types';

export const AFFILIATE_LINK = 'https://www.effectivegatecpm.com/pqcqtg5ef?key=04011f8ad192d9447d763d021eeb2cab';
export const AFFILIATE_LINK_WITH_UTM = `${AFFILIATE_LINK}&utm_source=site&utm_medium=cta&utm_campaign=offer`;

export const AD_BANNER_CODE_728x90 = `
<script type="text/javascript">
	atOptions = {
		'key' : '5de369e7122b0050445519393a9d4635',
		'format' : 'iframe',
		'height' : 90,
		'width' : 728,
		'params' : {}
	};
</script>
<script type="text/javascript" src="//www.highperformanceformat.com/5de369e7122b0050445519393a9d4635/invoke.js"></script>
`;


export const GAMES: Game[] = [
    {
        id: GameType.WordScramble,
        title: 'Word Scramble',
        description: 'Unscramble the letters to find the hidden word. A classic brain teaser!',
        path: '/games/word-scramble',
        keywords: ['word scramble', 'jumbled words', 'unscramble', 'word puzzle', 'brain game']
    },
    {
        id: GameType.WordSearch,
        title: 'Word Search',
        description: 'Find the hidden words in a grid of letters. Words can be forwards, backwards, up, down, and diagonal.',
        path: '/games/word-search',
        keywords: ['word search', 'find words', 'puzzle grid', 'word hunt', 'printable puzzle']
    },
    {
        id: GameType.MiniCrossword,
        title: 'Mini Crossword',
        description: 'Solve compact crossword puzzles with fun clues. Perfect for a quick mental workout.',
        path: '/games/mini-crossword',
        keywords: ['mini crossword', 'crossword puzzle', 'quick crossword', 'word clues', 'daily puzzle']
    },
    {
        id: GameType.AnagramRace,
        title: 'Anagram Race',
        description: 'Find as many anagrams as you can before the timer runs out. Challenge a friend!',
        path: '/games/anagram-race',
        keywords: ['anagrams', 'word race', 'timed puzzle', 'two-player game', 'word challenge']
    },
    {
        id: GameType.WordLadder,
        title: 'Word Ladder',
        description: 'Change one letter at a time to get from the start word to the end word. A puzzle of logical steps.',
        path: '/games/word-ladder',
        keywords: ['word ladder', 'word golf', 'logic puzzle', 'word transformation', 'step puzzle']
    },
    {
        id: GameType.VocabularyQuiz,
        title: 'Vocabulary Quiz',
        description: 'Test your word knowledge with our multiple-choice vocabulary quizzes on various topics.',
        path: '/games/vocabulary-quiz',
        keywords: ['vocabulary quiz', 'word meaning', 'cloze test', 'language quiz', 'educational game']
    }
];

export const getGameById = (id: GameType): Game | undefined => GAMES.find(g => g.id === id);