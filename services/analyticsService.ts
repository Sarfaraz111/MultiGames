import { AFFILIATE_LINK_WITH_UTM } from '../constants';


export const trackAffiliateClick = () => {
    try {
        const clicks = parseInt(localStorage.getItem('affiliate_clicks') || '0', 10);
        localStorage.setItem('affiliate_clicks', (clicks + 1).toString());
    } catch (e) {
        console.error("Failed to track affiliate click:", e);
    }
};

export const trackPageView = (path: string) => {
    try {
        const pageViews = JSON.parse(localStorage.getItem('page_views') || '[]');
        pageViews.push({ path, timestamp: new Date().toISOString() });
        localStorage.setItem('page_views', JSON.stringify(pageViews.slice(-100))); // Keep last 100 views
    } catch (e) {
        console.error("Failed to track page view:", e);
    }
};

export const saveScore = (game: string, score: number, time: number) => {
    try {
        const scores = JSON.parse(localStorage.getItem('game_scores') || '[]');
        scores.push({ game, score, time, timestamp: new Date().toISOString() });
        localStorage.setItem('game_scores', JSON.stringify(scores.slice(-50))); // Keep last 50 scores
    } catch (e) {
        console.error("Failed to save score:", e);
    }
};

export const getHighScores = (game: string) => {
    try {
        const scores = JSON.parse(localStorage.getItem('game_scores') || '[]') as {game: string, score: number}[];
        return scores.filter(s => s.game === game).sort((a,b) => b.score - a.score).slice(0, 5);
    } catch (e) {
        console.error("Failed to get high scores:", e);
        return [];
    }
}

export const exportAnalyticsToCSV = () => {
    try {
        const clicks = localStorage.getItem('affiliate_clicks') || '0';
        const pageViews = JSON.parse(localStorage.getItem('page_views') || '[]');
        const scores = JSON.parse(localStorage.getItem('game_scores') || '[]');

        let csvContent = "data:text/csv;charset=utf-8,";
        csvContent += "Category,Value,Timestamp\n";
        csvContent += `Affiliate Clicks,${clicks}\n`;
        
        pageViews.forEach((pv: {path: string, timestamp: string}) => {
            csvContent += `Page View,${pv.path.replace(/,/g, '')},${pv.timestamp}\n`;
        });
        
        scores.forEach((s: {game: string, score: number, time: number, timestamp: string}) => {
            csvContent += `Game Score,${s.game} - Score: ${s.score} - Time: ${s.time}s,${s.timestamp}\n`;
        });

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "wordwiz_analytics.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    } catch (e) {
        console.error("Failed to export analytics:", e);
    }
};

export const openAffiliateLink = () => {
    trackAffiliateClick();
    window.open(AFFILIATE_LINK_WITH_UTM, '_blank', 'noopener,noreferrer');
};