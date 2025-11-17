
import React from 'react';

interface GlassCardProps {
    children: React.ReactNode;
    className?: string;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = '' }) => {
    return (
        <div 
            className={`
                bg-white/50 dark:bg-dark-card/50 
                backdrop-blur-lg 
                rounded-2xl 
                shadow-lg 
                border border-white/20 dark:border-gray-600/30
                p-6
                transition-all duration-300
                hover:shadow-xl
                ${className}
            `}
        >
            {children}
        </div>
    );
};

export default GlassCard;
