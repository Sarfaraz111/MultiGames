
export const wordLists = {
    animals: ['LION', 'TIGER', 'BEAR', 'ZEBRA', 'MONKEY', 'GIRAFFE', 'ELEPHANT', 'HIPPO', 'SNAKE', 'EAGLE', 'WOLF', 'FOX', 'DEER', 'GOAT'],
    fruits: ['APPLE', 'BANANA', 'CHERRY', 'GRAPE', 'LEMON', 'MANGO', 'ORANGE', 'PEACH', 'PEAR', 'STRAWBERRY', 'KIWI', 'PLUM'],
    countries: ['CANADA', 'BRAZIL', 'CHINA', 'EGYPT', 'FRANCE', 'INDIA', 'JAPAN', 'MEXICO', 'RUSSIA', 'SPAIN', 'ITALY', 'GREECE'],
    science: ['ATOM', 'ENERGY', 'FORCE', 'GRAVITY', 'LIGHT', 'MATTER', 'PLANET', 'SPACE', 'THEORY', 'VOLUME', 'CELL', 'GENE'],
    general: ['HOUSE', 'TABLE', 'CHAIR', 'WATER', 'EARTH', 'FRIEND', 'SCHOOL', 'HAPPY', 'MUSIC', 'COLOR', 'SMILE', 'DREAM'],
    plants: ['FLOWER', 'TREE', 'LEAF', 'GRASS', 'BUSH', 'ROSE', 'DAISY', 'VINE', 'FERN', 'MOSS', 'CACTUS', 'ROOT'],
    birds: ['ROBIN', 'SPARROW', 'EAGLE', 'HAWK', 'OWL', 'PIGEON', 'CROW', 'FINCH', 'DOVE', 'SWAN', 'DUCK', 'GOOSE'],
    anagrams: {
        'LISTEN': ['SILENT', 'TINSEL', 'INLETS', 'ENLIST'],
        'EARTH': ['HEART', 'HARTE'],
        'POST': ['STOP', 'POTS', 'TOPS', 'OPTS', 'SPOT'],
        'CARE': ['RACE', 'ACRE'],
        'CINEMA': ['ICEMAN', 'ANEMIC'],
        'TEA': ['EAT', 'ATE'],
        'REACT': ['TRACE', 'CATER', 'CARTE'],
        'STAR': ['RATS', 'ARTS', 'TARS'],
    },
    wordLadder: [
        { start: 'COLD', end: 'WARM' },
        { start: 'HEAD', end: 'TAIL' },
        { start: 'PIG', end: 'STY' },
        { start: 'CAT', end: 'DOG' },
        { start: 'WORK', end: 'PLAY' },
    ],
    vocabulary: [
        { sentence: "The artist's work was known for its ___ and vibrant colors.", word: "VIVACITY", options: ["VIVACITY", "STAGNATION", "DULLNESS", "CALM"] },
        { sentence: "He showed great ___ in the face of danger.", word: "FORTITUDE", options: ["FEAR", 'APATHY', "FORTITUDE", "WEAKNESS"] },
        { sentence: "The politician's speech was ___ and full of empty promises.", word: "BOMBASTIC", options: ["HUMBLE", "QUIET", "BOMBASTIC", "CONCISE"] },
        { sentence: "She had a ___ for remembering names and faces.", word: "KNACK", options: ["DIFFICULTY", "KNACK", "STRUGGLE", "INABILITY"] },
        { sentence: "The evidence was ___ and led to a conviction.", word: "INCONTROVERTIBLE", options: ["INCONTROVERTIBLE", "DUBIOUS", "WEAK", "REFUTABLE"] }
    ],
    crossword: [
      {
       grid: [
            ['C', 'A', 'T', null],
            ['A', null, 'A', null],
            ['R', 'E', 'B', 'I'],
            ['E', null, null, 'T'],
        ],
        clues: {
            across: {
                '1,0': "A common household pet.",
                '2,0': "To look after someone.",
            },
            down: {
                '0,0': "A vehicle.",
                '0,2': "A key on a keyboard.",
                '2,3': "A small amount.",
            }
        },
        solution: { 'CAT': true, 'CARE': true, 'CAR': true, 'TAB': true, 'BIT': true }
      },
      {
        grid: [
            ['S', 'U', 'N', null],
            [null, 'N', null, 'O'],
            ['P', 'E', 'N', 'W'],
            [null, 'A', null, 'L'],
        ],
        clues: {
            across: {
                '0,0': 'The star at the center of our solar system.',
                '2,0': 'A writing instrument.',
            },
            down: {
                '0,2': 'The opposite of old.',
                '1,3': 'A wise bird.',
                '0,0': 'A garden tool.'
            }
        },
        solution: { 'SUN': true, 'PEN': true, 'NEW': true, 'OWL': true, 'SPADE': true, 'UP': true, 'NA': true, 'NO': true } // Some short ones are auto-filled by letters
      }
    ]
};

export function getRandomWord(category: 'animals' | 'fruits' | 'countries' | 'science' | 'general' | 'plants' | 'birds') {
    const list = wordLists[category];
    return list[Math.floor(Math.random() * list.length)];
}

// A larger dictionary for anagrams and word ladders
export const DICTIONARY = new Set(['ATE', 'CAR', 'CARE', 'CAT', 'DOG', 'EAT', 'RABBIT', 'RACE', 'TAB', 'TEA', 'BIT', 'COLD', 'CORD', 'CARD', 'WARD', 'WARM', 'HEAD', 'HEAL', 'TEAL', 'TELL', 'TALL', 'TAIL', 'PIG', 'PIT', 'PAT', 'PET', 'SET', 'SAT', 'SAY', 'STY', 'WORK', 'PORK', 'PERK', 'PEAK', 'PLAY', 'DOT', 'SUN', 'PEN', 'NEW', 'OWL', 'UP', 'NO']);