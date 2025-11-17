
import React, { useEffect } from 'react';
import { getArticleBySlug } from '../data/articles';
import GlassCard from '../components/GlassCard';
import { getGameById } from '../constants';
import { useNavigation } from '../hooks/useNavigation';

interface ArticleDetailPageProps {
    slug: string;
}

const ArticleDetailPage: React.FC<ArticleDetailPageProps> = ({ slug }) => {
    const article = slug ? getArticleBySlug(slug) : undefined;
    const relatedGame = article ? getGameById(article.gameId) : undefined;
    const { navigate } = useNavigation();

    useEffect(() => {
        if (article) {
            document.title = `${article.metaTitle} | WordWiz`;
            const descriptionMeta = document.querySelector('meta[name="description"]');
            if (descriptionMeta) {
                descriptionMeta.setAttribute('content', article.metaDescription);
            } else {
                const meta = document.createElement('meta');
                meta.name = 'description';
                meta.content = article.metaDescription;
                document.head.appendChild(meta);
            }
        }
        window.scrollTo(0, 0);
    }, [article]);

    const handleNavigate = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
        e.preventDefault();
        navigate(path);
    };

    if (!article) {
        return <div className="text-center">Article not found.</div>;
    }

    return (
        <GlassCard>
            <article className="prose dark:prose-invert max-w-none">
                <h1 className="text-primary">{article.title}</h1>
                <div className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                    Keywords: {article.keywords.join(', ')}
                </div>
                <div dangerouslySetInnerHTML={{ __html: article.content.replace(/\n/g, '<br />') }} />
                
                {relatedGame && (
                    <div className="mt-8 p-4 bg-gray-100 dark:bg-gray-700/50 rounded-lg">
                        <h3 className="font-bold">Ready to play?</h3>
                        <p>Try out your new skills in our <a href="#" onClick={(e) => handleNavigate(e, relatedGame.path)} className="text-primary font-semibold hover:underline">{relatedGame.title}</a> game!</p>
                    </div>
                )}
            </article>
        </GlassCard>
    );
};

export default ArticleDetailPage;
