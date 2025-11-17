
import React from 'react';
import GlassCard from '../components/GlassCard';
import { ARTICLES } from '../data/articles';
import { useNavigation } from '../hooks/useNavigation';

const ArticlesPage: React.FC = () => {
    const { navigate } = useNavigation();

    const handleNavigate = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
        e.preventDefault();
        navigate(path);
    };

    return (
        <div className="space-y-8">
            <h1 className="text-4xl font-bold text-center text-gray-800 dark:text-white">Articles & Strategy Guides</h1>
            <p className="text-lg text-center text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                Dive deeper into the world of word puzzles with our collection of articles. Learn new strategies, discover the history of your favorite games, and get tips to improve your skills.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {ARTICLES.map(article => (
                    <a href="#" 
                       key={article.slug}
                       onClick={(e) => handleNavigate(e, `/articles/${article.slug}`)}
                    >
                        <GlassCard className="h-full flex flex-col">
                            <h2 className="text-2xl font-bold text-primary mb-2 flex-grow">{article.title}</h2>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Related Game: {article.gameId.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}</p>
                            <div className="mt-4 text-right">
                                <span className="font-semibold text-primary dark:text-teal-400 hover:underline">Read More &rarr;</span>
                            </div>
                        </GlassCard>
                    </a>
                ))}
            </div>
        </div>
    );
};

export default ArticlesPage;
