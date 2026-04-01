import React from 'react';
import './ShinyText.css';

interface ShinyTextProps {
    text: string;
    disabled?: boolean;
    speed?: number;
    className?: string;
    color?: string;
    shineColor?: string;
    spread?: number;
    delay?: number;
}

const ShinyText: React.FC<ShinyTextProps> = ({
    text,
    disabled = false,
    speed = 4,
    className = '',
    color = '#999999',
    shineColor = '#ffffff',
    spread = 120,
    delay = 0
}) => {
    if (disabled) {
        return <span className={`inline-block ${className}`} style={{ color }}>{text}</span>;
    }

    const gradientStyle: React.CSSProperties = {
        backgroundImage: `linear-gradient(${spread}deg, transparent 0%, transparent 40%, ${shineColor} 50%, transparent 60%, transparent 100%)`,
        backgroundColor: color, // Foundation color that shows when gradient isn't sweeping over
        backgroundRepeat: 'no-repeat',
        backgroundSize: '200% auto',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        animation: `shine-sweep ${speed}s linear infinite`,
        animationDelay: `${delay}s`,
    };

    return (
        <span
            className={`inline-block ${className}`}
            style={gradientStyle}
        >
            {text}
        </span>
    );
};

export default ShinyText;
