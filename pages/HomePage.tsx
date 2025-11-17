
import React from 'react';
import GlassCard from '../components/GlassCard';
import { GAMES, AFFILIATE_LINK_WITH_UTM } from '../constants';
import AnimatedGradientButton from '../components/AnimatedGradientButton';
import { trackAffiliateClick } from '../services/analyticsService';
import { useNavigation } from '../hooks/useNavigation';
import { useGameView } from '../hooks/useGameView';
import AdBanner from '../components/AdBanner';

const PlayIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>
);

const HomePage: React.FC = () => {
    const { navigate } = useNavigation();
    const { enterGameView } = useGameView();

    const handlePlayGame = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
        e.preventDefault();
        enterGameView();
        navigate(path);
    };

    return (
        <div className="space-y-12">
            <section className="text-center py-16 rounded-2xl bg-gradient-to-r from-teal-500 via-cyan-500 to-emerald-500 bg-300% animate-gradient">
                <div className="bg-white/30 dark:bg-black/30 backdrop-blur-sm py-10 px-4 rounded-xl max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-gray-800 dark:text-white">Welcome to WordWiz</h1>
                    <p className="mt-4 text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
                        Your ultimate destination for engaging word puzzles. Play online or generate printable PDF worksheets for offline fun!
                    </p>
                    <div className="mt-8">
                        <AnimatedGradientButton href={AFFILIATE_LINK_WITH_UTM} onClick={trackAffiliateClick}>
                            Unlock Premium Puzzles Now!
                        </AnimatedGradientButton>
                    </div>
                </div>
            </section>
            
            <AdBanner />

            <section>
                <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-8">Our Games</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {GAMES.map(game => (
                        <GlassCard key={game.id}>
                            <h3 className="text-2xl font-bold text-primary mb-2">{game.title}</h3>
                            <p className="text-gray-700 dark:text-gray-300 mb-4 h-20">{game.description}</p>
                            <div className="flex justify-end">
                                <a 
                                    href="#" 
                                    onClick={(e) => handlePlayGame(e, game.path)}
                                    className="flex items-center gap-2 bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-dark transition-all transform hover:scale-105"
                                >
                                    <PlayIcon /> Play Now
                                </a>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default HomePage;