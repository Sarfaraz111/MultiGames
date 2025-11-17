import React, { useState, useEffect } from 'react';
import { wordLists } from '../../data/words';
import { saveScore, openAffiliateLink } from '../../services/analyticsService';
import HowToPlayModal from '../HowToPlayModal';

const VocabularyQuizGame: React.FC = () => {
    const [questions, setQuestions] = useState([...wordLists.vocabulary].sort(() => 0.5 - Math.random()));
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const [gameState, setGameState] = useState<'playing' | 'ended'>('playing');
    const [showHelp, setShowHelp] = useState(false);

    const currentQuestion = questions[currentQuestionIndex];

    const handleAnswer = (option: string) => {
        if (isAnswered) return;
        
        setSelectedAnswer(option);
        setIsAnswered(true);
        if (option === currentQuestion.word) {
            setScore(score + 1);
        }
    };
    
    const handleNext = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
            setSelectedAnswer(null);
            setIsAnswered(false);
        } else {
            setGameState('ended');
            saveScore('VocabularyQuiz', score, 0);
        }
    };
    
    const handleRestart = () => {
        setQuestions([...wordLists.vocabulary].sort(() => 0.5 - Math.random()));
        setCurrentQuestionIndex(0);
        setScore(0);
        setSelectedAnswer(null);
        setIsAnswered(false);
        setGameState('playing');
    };

    const handleRestartClick = () => {
        openAffiliateLink();
        handleRestart();
    };

    if (gameState === 'ended') {
        return (
            <div className="text-center max-w-md mx-auto">
                <h2 className="text-3xl font-bold text-primary mb-4">Quiz Complete!</h2>
                <p className="text-xl text-gray-800 dark:text-white mb-6">
                    Your final score is: <span className="font-bold text-2xl">{score}</span> out of {questions.length}
                </p>
                <button onClick={handleRestartClick} className="bg-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-primary-dark transition-colors w-full">
                    Play Again
                </button>
            </div>
        );
    }
    
    return (
        <div className="max-w-2xl mx-auto">
            <HowToPlayModal isOpen={showHelp} onClose={() => setShowHelp(false)} title="How to Play Vocabulary Quiz">
                <p>Read the sentence and choose the word from the options below that best fits in the blank space.</p>
                <ul>
                    <li>Select the answer you think is correct.</li>
                    <li>You'll get immediate feedback if your answer was right or wrong.</li>
                    <li>Click "Next Question" to continue.</li>
                </ul>
                <p className="mt-4"><strong>Example:</strong> "A person who travels to space is called an ___." Your answer would be "Astronaut".</p>
            </HowToPlayModal>

            <div className="flex justify-between items-center mb-2">
                <p className="font-bold">Question {currentQuestionIndex + 1} of {questions.length}</p>
                <p className="font-bold text-primary">Score: {score}</p>
            </div>
             <div className="text-right mb-2">
                <button onClick={() => setShowHelp(true)} className="text-sm text-gray-500 hover:text-primary dark:hover:text-primary-dark underline">How to Play</button>
            </div>

            <div className="bg-gray-100 dark:bg-gray-800/50 p-6 rounded-lg text-center">
                <p className="text-xl text-gray-700 dark:text-gray-300">
                    {currentQuestion.sentence.replace('___', '______')}
                </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                {currentQuestion.options.map(option => {
                    const isCorrect = option === currentQuestion.word;
                    const isSelected = selectedAnswer === option;
                    let buttonClass = 'bg-white dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600';
                    if (isAnswered) {
                        if (isCorrect) buttonClass = 'bg-green-500 text-white';
                        else if (isSelected) buttonClass = 'bg-red-500 text-white';
                        else buttonClass = 'bg-white dark:bg-gray-700 opacity-60';
                    }

                    return (
                        <button
                            key={option}
                            onClick={() => handleAnswer(option)}
                            disabled={isAnswered}
                            className={`p-4 rounded-lg font-semibold text-lg transition-all text-gray-800 dark:text-white shadow ${buttonClass}`}
                        >
                            {option}
                        </button>
                    );
                })}
            </div>

            {isAnswered && (
                <div className="text-center mt-6">
                    <button onClick={handleNext} className="bg-primary text-white font-bold py-2 px-8 rounded-lg hover:bg-primary-dark transition-colors">
                        {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
                    </button>
                </div>
            )}
        </div>
    );
};

export default VocabularyQuizGame;