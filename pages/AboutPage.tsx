
import React from 'react';
import GlassCard from '../components/GlassCard';

const AboutPage: React.FC = () => {
    return (
        <GlassCard>
            <div className="prose dark:prose-invert max-w-none">
                <h1>About WordWiz</h1>
                <p>
                    WordWiz was born from a passion for word puzzles and a desire to make them accessible to everyone, everywhere. We believe that games are not just a form of entertainment, but a powerful tool for learning and cognitive enhancement. Our mission is to provide high-quality, engaging, and customizable word games that can be enjoyed both online and offline.
                </p>
                <p>
                    Our platform is built entirely on client-side technology, meaning all game logic and PDF generation happens right in your browser. This ensures your privacy, provides a fast and seamless experience, and means you can enjoy our puzzles without needing an internet connection after the initial page load.
                </p>
                <h2>Our Features</h2>
                <ul>
                    <li><strong>6 Unique Games:</strong> From the classic Word Search to the logical challenge of Word Ladder, there's a puzzle for every taste.</li>
                    <li><strong>PDF Generator:</strong> Create beautiful, printable worksheets for classrooms, family gatherings, or personal enjoyment.</li>
                    <li><strong>Light & Dark Modes:</strong> Play comfortably at any time of day with our beautiful, modern interface.</li>
                    <li><strong>Client-Side Logic:</strong> No servers, no accounts, no data collection. Just pure, uninterrupted fun.</li>
                </ul>
                <p>
                    We are constantly working to improve our games and add new features. We hope you have as much fun playing as we did building this platform.
                </p>
            </div>
        </GlassCard>
    );
};

export default AboutPage;
