
import React, { useState } from 'react';
import { useTheme } from '../hooks/useTheme';
import { useNavigation } from '../hooks/useNavigation';
import { AFFILIATE_LINK_WITH_UTM } from '../constants';
import { trackAffiliateClick } from '../services/analyticsService';
import AnimatedGradientButton from './AnimatedGradientButton';
import { GAMES } from '../constants';

const SunIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
);

const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-moon"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
);

const MenuIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-menu"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
);

const Header: React.FC = () => {
    const { theme, toggleTheme } = useTheme();
    const { path: currentPath, navigate } = useNavigation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isGamesOpen, setIsGamesOpen] = useState(false);
    const [isGeneratorOpen, setIsGeneratorOpen] = useState(false);

    const handleNavigate = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
        e.preventDefault();
        navigate(path);
        setIsMenuOpen(false);
        setIsGamesOpen(false);
        setIsGeneratorOpen(false);
    };

    const navLinkClass = "text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors px-3 py-2 rounded-md text-sm font-medium";
    const activeNavLinkClass = "text-primary dark:text-primary font-bold";
    const getNavLinkClasses = (path: string) => `${navLinkClass} ${currentPath.startsWith(path) && path !== '/' || currentPath === path ? activeNavLinkClass : ''}`;

    const navLinks = (
        <>
            <a href="#" className={getNavLinkClasses('/')} onClick={(e) => handleNavigate(e, '/')}>Home</a>
            <div className="relative">
                <button onMouseEnter={() => setIsGamesOpen(true)} onMouseLeave={() => setIsGamesOpen(false)} className={`${getNavLinkClasses('/games')} flex items-center`}>
                    Games
                    <svg className={`w-4 h-4 ml-1 transition-transform ${isGamesOpen ? 'transform rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </button>
                {isGamesOpen && (
                    <div onMouseEnter={() => setIsGamesOpen(true)} onMouseLeave={() => setIsGamesOpen(false)} className="absolute z-10 mt-2 w-48 rounded-md shadow-lg bg-white dark:bg-dark-card ring-1 ring-black ring-opacity-5">
                        <div className="py-1">
                            {GAMES.map(game => (
                                <a key={game.id} href="#" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600" onClick={(e) => handleNavigate(e, game.path)}>
                                    {game.title}
                                </a>
                            ))}
                        </div>
                    </div>
                )}
            </div>
             <div className="relative">
                <button onMouseEnter={() => setIsGeneratorOpen(true)} onMouseLeave={() => setIsGeneratorOpen(false)} className={`${getNavLinkClasses('/generator')} flex items-center`}>
                    Generator
                    <svg className={`w-4 h-4 ml-1 transition-transform ${isGeneratorOpen ? 'transform rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </button>
                {isGeneratorOpen && (
                    <div onMouseEnter={() => setIsGeneratorOpen(true)} onMouseLeave={() => setIsGeneratorOpen(false)} className="absolute z-10 mt-2 w-48 rounded-md shadow-lg bg-white dark:bg-dark-card ring-1 ring-black ring-opacity-5">
                        <div className="py-1">
                            {GAMES.map(game => (
                                <a key={game.id} href="#" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600" onClick={(e) => handleNavigate(e, `/generator/${game.id}`)}>
                                    {game.title}
                                </a>
                            ))}
                        </div>
                    </div>
                )}
            </div>
            <a href="#" className={getNavLinkClasses('/articles')} onClick={(e) => handleNavigate(e, '/articles')}>Articles</a>
            <a href="#" className={getNavLinkClasses('/about')} onClick={(e) => handleNavigate(e, '/about')}>About</a>
            <a href="#" className={getNavLinkClasses('/contact')} onClick={(e) => handleNavigate(e, '/contact')}>Contact</a>
        </>
    );

    return (
        <header className="bg-white/70 dark:bg-dark-bg/70 backdrop-blur-lg sticky top-0 z-40 shadow-sm">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <a href="#" onClick={(e) => handleNavigate(e, '/')} className="text-2xl font-bold text-primary">WordWiz</a>
                    </div>
                    <div className="hidden md:flex items-center space-x-4">
                        {navLinks}
                    </div>
                    <div className="flex items-center">
                         <div className="hidden md:block ml-4">
                            <AnimatedGradientButton href={AFFILIATE_LINK_WITH_UTM} onClick={trackAffiliateClick}>
                                Special Offer!
                            </AnimatedGradientButton>
                        </div>
                        <button onClick={toggleTheme} className="ml-4 p-2 rounded-full text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
                        </button>
                        <div className="md:hidden ml-2">
                            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 rounded-md text-gray-700 dark:text-gray-300">
                                <MenuIcon/>
                            </button>
                        </div>
                    </div>
                </div>
                {isMenuOpen && (
                    <div className="md:hidden pb-4 flex flex-col items-center space-y-2">
                        {navLinks}
                        <AnimatedGradientButton href={AFFILIATE_LINK_WITH_UTM} onClick={trackAffiliateClick}>
                            Special Offer!
                        </AnimatedGradientButton>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;