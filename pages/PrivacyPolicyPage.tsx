
import React from 'react';
import GlassCard from '../components/GlassCard';
import { exportAnalyticsToCSV } from '../services/analyticsService';

const PrivacyPolicyPage: React.FC = () => {
    return (
        <GlassCard>
            <div className="prose dark:prose-invert max-w-none">
                <h1>Privacy Policy</h1>
                <p>Last updated: {new Date().toLocaleDateString()}</p>
                
                <p>Your privacy is important to us. It is WordWiz's policy to respect your privacy regarding any information we may collect from you across our website.</p>

                <h2>1. Information We Collect</h2>
                <p>This website is designed to function entirely on your local device (client-side). We do not have a server, a database, or any way to collect and store your personal data remotely.</p>
                <p>All data related to your activity on this site is stored exclusively in your browser's <strong>Local Storage</strong>. This includes:</p>
                <ul>
                    <li>Your theme preference (light/dark mode).</li>
                    <li>Your acceptance of our cookie policy.</li>
                    <li>High scores and game history for puzzles you play.</li>
                    <li>A simple, anonymous count of clicks on our affiliate links.</li>
                    <li>An anonymous list of pages you have visited on this site.</li>
                </ul>
                <p>This data remains on your computer and is not transmitted to us or any third party.</p>

                <h2>2. How We Use Information</h2>
                <p>The information stored in your Local Storage is used solely to enhance your user experience. For example, remembering your theme preference means you don't have to set it on every visit. Game scores allow you to track your own progress.</p>
                
                <h2>3. Cookies</h2>
                <p>We use a simple local storage flag to remember if you have accepted our cookie consent banner. We do not use third-party tracking cookies. The ads displayed on our site are from third-party networks and may use cookies; please refer to their respective privacy policies for more information.</p>

                <h2>4. Your Data, Your Control</h2>
                <p>You have full control over the data stored in your browser. You can clear your browser's Local Storage at any time to remove all data associated with this site. You can also view the simple, anonymous analytics data we store locally and export it for your own records.</p>
                <button onClick={exportAnalyticsToCSV} className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-dark transition-colors my-4">
                    Export My Local Analytics Data (CSV)
                </button>

                <h2>5. Affiliate Links & Advertising</h2>
                <p>This site contains affiliate links and displays advertisements. Clicking on these may take you to external sites. We are not responsible for the privacy practices of other sites and encourage you to read their privacy policies.</p>
            </div>
        </GlassCard>
    );
};

export default PrivacyPolicyPage;
