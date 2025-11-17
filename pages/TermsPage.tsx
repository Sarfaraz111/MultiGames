
import React from 'react';
import GlassCard from '../components/GlassCard';

const TermsPage: React.FC = () => {
    return (
        <GlassCard>
            <div className="prose dark:prose-invert max-w-none">
                <h1>Terms and Conditions</h1>
                <p>Last updated: {new Date().toLocaleDateString()}</p>

                <h2>1. Acceptance of Terms</h2>
                <p>By accessing and using WordWiz ("the Site"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by these terms, please do not use this site.</p>

                <h2>2. Site Content and Intellectual Property</h2>
                <p>All content provided on the Site, including the design, text, graphics, and the selection and arrangement thereof, is the property of WordWiz or its content suppliers and is protected by intellectual property laws. The puzzles are generated algorithmically and are intended for personal, non-commercial use.</p>

                <h2>3. User-Generated Content</h2>
                <p>The Site allows you to generate puzzles using your own lists of words ("User Content"). You are solely responsible for your User Content. You affirm, represent, and warrant that you own or have the necessary licenses, rights, consents, and permissions to use and authorize the Site to use your User Content. By providing User Content, you grant the Site a non-exclusive, royalty-free license to use that content solely for the purpose of generating a puzzle for you. We do not store, share, or claim any ownership over your User Content. The Site is not responsible for any User Content that may infringe on third-party copyrights.</p>

                <h2>4. Disclaimer of Warranties</h2>
                <p>The Site is provided on an "as is" and "as available" basis. WordWiz makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>
                
                <h2>5. Limitation of Liability</h2>
                <p>In no event shall WordWiz or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on the Site, even if WordWiz or a WordWiz authorized representative has been notified orally or in writing of the possibility of such damage.</p>

                <h2>6. Changes to Terms</h2>
                <p>We reserve the right to modify these terms at any time. We will do so by posting and drawing attention to the updated terms on the Site. Your decision to continue to visit and make use of the Site after such changes have been made constitutes your formal acceptance of the new Terms and Conditions.</p>
            </div>
        </GlassCard>
    );
};

export default TermsPage;
