
import React from 'react';
import GlassCard from '../components/GlassCard';

const ContactPage: React.FC = () => {
    return (
        <GlassCard>
            <div className="prose dark:prose-invert max-w-none">
                <h1>Contact Us</h1>
                <p>
                    We'd love to hear from you! Whether you have a question, a suggestion for a new game, or just want to say hello, feel free to reach out.
                </p>
                <p>
                    For general inquiries, please email us at: <a href="mailto:contact@wordwizpuzzles.com">contact@wordwizpuzzles.com</a>.
                </p>
                <p>
                    Please note that while we read every email, we may not be able to respond to all of them individually.
                </p>

                <form className="mt-8 space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium">Your Name</label>
                        <input type="text" id="name" className="mt-1 block w-full rounded-md border-gray-300 dark:bg-gray-600 shadow-sm" />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium">Your Email</label>
                        <input type="email" id="email" className="mt-1 block w-full rounded-md border-gray-300 dark:bg-gray-600 shadow-sm" />
                    </div>
                    <div>
                        <label htmlFor="message" className="block text-sm font-medium">Message</label>
                        <textarea id="message" rows={5} className="mt-1 block w-full rounded-md border-gray-300 dark:bg-gray-600 shadow-sm"></textarea>
                    </div>
                    <button type="button" onClick={() => alert('This is a demo form. Please use the email address above.')} className="bg-primary text-white font-bold py-2 px-6 rounded-lg hover:bg-primary-dark transition-colors">
                        Send Message
                    </button>
                </form>
            </div>
        </GlassCard>
    );
};

export default ContactPage;
