
import React, { createContext, useState, useContext, ReactNode } from 'react';

interface GameViewContextType {
    isGameView: boolean;
    enterGameView: () => void;
    exitGameView: () => void;
}

const GameViewContext = createContext<GameViewContextType | undefined>(undefined);

export const GameViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [isGameView, setIsGameView] = useState(false);

    const enterGameView = () => setIsGameView(true);
    const exitGameView = () => setIsGameView(false);
    
    return (
        <GameViewContext.Provider value={{ isGameView, enterGameView, exitGameView }}>
            {children}
        </GameViewContext.Provider>
    );
};

export const useGameView = () => {
    const context = useContext(GameViewContext);
    if (!context) {
        throw new Error('useGameView must be used within a GameViewProvider');
    }
    return context;
};
