
import React from 'react';

interface AnimatedGradientButtonProps {
    children: React.ReactNode;
    href: string;
    onClick?: () => void;
    className?: string;
}

const AnimatedGradientButton: React.FC<AnimatedGradientButtonProps> = ({ children, href, onClick, className = '' }) => {
    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        if (onClick) {
            onClick();
        }
        // The link will be followed by the browser's default behavior
    };

    return (
        <a
            href={href}
            onClick={handleClick}
            target="_blank"
            rel="noopener noreferrer"
            className={`
                inline-block px-6 py-3 font-semibold text-white rounded-lg shadow-lg
                bg-gradient-to-r from-teal-500 via-cyan-500 to-emerald-500 
                bg-300% animate-gradient
                hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300
                animate-pulse2
                ${className}
            `}
        >
            {children}
        </a>
    );
};

export default AnimatedGradientButton;
