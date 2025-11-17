
import React, { useState, useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import useLocalStorage from '../hooks/useLocalStorage';
import { useNavigation } from '../hooks/useNavigation';
import { useGameView } from '../hooks/useGameView';

// Import all pages for routing
import HomePage from '../pages/HomePage';
import AboutPage from '../pages/AboutPage';
import ContactPage from '../pages/ContactPage';
import PrivacyPolicyPage from '../pages/PrivacyPolicyPage';
import TermsPage from '../pages/TermsPage';
import MonetizationPage from '../pages/MonetizationPage';
import ArticlesPage from '../pages/ArticlesPage';
import ArticleDetailPage from '../pages/ArticleDetailPage';
import GamePage from '../pages/GamePage';
import GeneratorPage from '../pages/GeneratorPage';
import { GameType } from '../types';

const RouterView: React.FC = () => {
    const { path } = useNavigation();

    // Static paths
    switch (path) {
        case '/': return <HomePage />;
        case '/about': return <AboutPage />;
        case '/contact': return <ContactPage />;
        case '/privacy': return <PrivacyPolicyPage />;
        case '/terms': return <TermsPage />;
        case '/monetization': return <MonetizationPage />;
        case '/articles': return <ArticlesPage />;
    }
    
    // Dynamic paths
    const gameMatch = path.match(/^\/games\/(.+)$/);
    if (gameMatch) {
        const gameType = gameMatch[1] as GameType;
        return <GamePage gameType={gameType} />;
    }

    const articleMatch = path.match(/^\/articles\/(.+)$/);
    if (articleMatch) {
        const slug = articleMatch[1];
        return <ArticleDetailPage slug={slug} />;
    }

    const generatorMatch = path.match(/^\/generator\/(.+)$/);
    if (generatorMatch) {
        const gameType = generatorMatch[1] as GameType;
        return <GeneratorPage gameType={gameType} />;
    }
    
    // Fallback to home page if no match
    return <HomePage />;
}


const Layout: React.FC = () => {
    const [cookieConsent, setCookieConsent] = useLocalStorage('cookie-consent', false);
    const [showConsent, setShowConsent] = useState(false);
    const { isGameView } = useGameView();

    useEffect(() => {
        if (!cookieConsent) {
            setShowConsent(true);
        }
    }, [cookieConsent]);

    const handleConsent = () => {
        setCookieConsent(true);
        setShowConsent(false);
    };
    
    return (
        <div className="min-h-screen flex flex-col font-sans">
            {!isGameView && <Header />}
            <main className={`flex-grow ${!isGameView ? 'container mx-auto px-4 py-8' : ''}`}>
                <RouterView />
            </main>
            {!isGameView && <Footer />}
            {showConsent && !isGameView && (
                <div className="fixed bottom-0 left-0 right-0 bg-gray-800/80 dark:bg-black/80 backdrop-blur-sm p-4 text-white z-50">
                    <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between">
                        <p className="text-sm mb-4 sm:mb-0">
                            We use cookies and local storage to enhance your experience. By continuing to use our site, you agree to our use of these technologies.
                        </p>
                        <button 
                            onClick={handleConsent} 
                            className="bg-primary hover:bg-primary-dark text-white font-bold py-2 px-4 rounded-lg transition-colors"
                        >
                            Accept
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Layout;