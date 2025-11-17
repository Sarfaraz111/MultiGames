
import React from 'react';
import { AFFILIATE_LINK_WITH_UTM } from '../constants';
import { trackAffiliateClick } from '../services/analyticsService';
import { useNavigation } from '../hooks/useNavigation';
import AdBanner from './AdBanner';

const Footer: React.FC = () => {
    const { navigate } = useNavigation();

    const handleNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const email = (e.currentTarget.elements.namedItem('email') as HTMLInputElement).value;
        localStorage.setItem('newsletter_signup', email);
        alert('Thank you for subscribing!');
        e.currentTarget.reset();
    };
    
    const handleNavigate = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
        e.preventDefault();
        navigate(path);
    };

    return (
        <footer className="bg-white dark:bg-dark-bg border-t border-gray-200 dark:border-gray-700">
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="font-bold text-lg text-gray-800 dark:text-white mb-2">WordWiz</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Your one-stop destination for fun and challenging word games and puzzles.</p>
                        <div className="mt-4">
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                <span className="font-semibold">Disclosure:</span> This site contains affiliate links that may earn a commission.
                                <a href={AFFILIATE_LINK_WITH_UTM} onClick={trackAffiliateClick} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline ml-1">View our special offer!</a>
                            </p>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-3">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" onClick={(e) => handleNavigate(e, '/')} className="text-gray-600 dark:text-gray-400 hover:text-primary">Home</a></li>
                            <li><a href="#" onClick={(e) => handleNavigate(e, '/articles')} className="text-gray-600 dark:text-gray-400 hover:text-primary">Articles</a></li>
                            <li><a href="#" onClick={(e) => handleNavigate(e, '/generator/word-search')} className="text-gray-600 dark:text-gray-400 hover:text-primary">PDF Generator</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-3">Legal</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" onClick={(e) => handleNavigate(e, '/about')} className="text-gray-600 dark:text-gray-400 hover:text-primary">About Us</a></li>
                            <li><a href="#" onClick={(e) => handleNavigate(e, '/contact')} className="text-gray-600 dark:text-gray-400 hover:text-primary">Contact</a></li>
                            <li><a href="#" onClick={(e) => handleNavigate(e, '/privacy')} className="text-gray-600 dark:text-gray-400 hover:text-primary">Privacy Policy</a></li>
                            <li><a href="#" onClick={(e) => handleNavigate(e, '/terms')} className="text-gray-600 dark:text-gray-400 hover:text-primary">Terms & Conditions</a></li>
                            <li><a href="#" onClick={(e) => handleNavigate(e, '/monetization')} className="text-gray-600 dark:text-gray-400 hover:text-primary">Monetization</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-3">Newsletter</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Get new puzzles and updates in your inbox.</p>
                        <form onSubmit={handleNewsletterSubmit}>
                            <input type="email" name="email" placeholder="your.email@example.com" className="w-full px-3 py-2 text-sm rounded-md border border-gray-300 dark:bg-gray-600 dark:border-gray-500 focus:outline-none focus:ring-2 focus:ring-primary" required />
                            <button type="submit" className="w-full mt-2 bg-primary text-white py-2 px-4 rounded-md text-sm font-semibold hover:bg-primary-dark transition-colors">Subscribe</button>
                        </form>
                    </div>
                </div>
                 <div className="mt-8 border-t border-gray-200 dark:border-gray-700 pt-6 text-center text-sm text-gray-500 dark:text-gray-400">
                    <AdBanner />
                    <p>&copy; {new Date().getFullYear()} WordWiz. All rights reserved.</p>
                    <p className="mt-2">This Is developed By <span className="font-bold text-primary">Sir. Faraz Ali Tunio</span> (Software Developer)</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;