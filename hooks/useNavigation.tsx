
import React, { createContext, useState, useContext, ReactNode } from 'react';

interface NavigationContextType {
    path: string;
    navigate: (newPath: string) => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export const NavigationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [path, setPath] = useState('/');

    const navigate = (newPath: string) => {
        // Ensure path starts with a slash
        const formattedPath = newPath.startsWith('/') ? newPath : `/${newPath}`;
        setPath(formattedPath);
        window.scrollTo(0, 0);
    };

    return (
        <NavigationContext.Provider value={{ path, navigate }}>
            {children}
        </NavigationContext.Provider>
    );
};

export const useNavigation = () => {
    const context = useContext(NavigationContext);
    if (!context) {
        throw new Error('useNavigation must be used within a NavigationProvider');
    }
    return context;
};
