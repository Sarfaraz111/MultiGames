
import React from 'react';
import GlassCard from '../components/GlassCard';
import { AFFILIATE_LINK_WITH_UTM } from '../constants';
import { trackAffiliateClick } from '../services/analyticsService';
import AnimatedGradientButton from '../components/AnimatedGradientButton';

const MonetizationPage: React.FC = () => {
    return (
        <GlassCard>
            <div className="prose dark:prose-invert max-w-none">
                <h1>Monetization & Advertising Disclosure</h1>
                <p>
                    We believe in transparency, and we want to be upfront about how this website is funded. Our goal is to provide a high-quality, free-to-use resource for word puzzle enthusiasts. To cover the costs associated with development, maintenance, and hosting, we use two primary methods of monetization: affiliate marketing and display advertising.
                </p>

                <h2>1. Affiliate Links</h2>
                <p>
                    Some of the links on this site are "affiliate links." This means if you click on the link and purchase an item or sign up for a service, we may receive an affiliate commission at no extra cost to you.
                </p>
                <p>
                    We only recommend products and services that we believe will add value to our users. Our most prominent offer is a special promotion that you will see on buttons throughout the site. Your support through these links helps us keep the lights on and continue developing new puzzles and features.
                </p>
                <div className="my-6 flex justify-center">
                    <AnimatedGradientButton href={AFFILIATE_LINK_WITH_UTM} onClick={trackAffiliateClick}>
                        Check Out Our Special Offer
                    </AnimatedGradientButton>
                </div>

                <h2>2. Display Advertising</h2>
                <p>
                    We also partner with third-party ad networks to display advertisements on various parts of our website, such as in the header, sidebar, and footer. These are clearly marked as "Ad Slots."
                </p>
                <p>
                    The revenue generated from these ads helps cover our operational costs. While we strive to ensure the ads are relevant and non-intrusive, we do not have direct control over the specific ads that are shown, as they are often targeted based on general, non-personal browsing data by the ad networks themselves.
                </p>
                <p>
                    Your support, whether through using our affiliate links or simply by visiting our ad-supported site, is greatly appreciated and allows us to keep WordWiz free for everyone.
                </p>
            </div>
        </GlassCard>
    );
};

export default MonetizationPage;
