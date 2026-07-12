import React, { FC } from 'react';

interface IconAIProps {
    className?: string;
    fill?: string;
}

const IconAI: FC<IconAIProps> = ({ className, fill = 'none' }) => {
    return (
        <svg
            width="20"
            height="20"
            viewBox="0 0 23 23"
            fill={fill}
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <path
                d="M12 2L13.8 8.2L20 10L13.8 11.8L12 18L10.2 11.8L4 10L10.2 8.2L12 2Z"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinejoin="round"
            />
            <path
                d="M18.5 3L19.1 4.9L21 5.5L19.1 6.1L18.5 8L17.9 6.1L16 5.5L17.9 4.9L18.5 3Z"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinejoin="round"
            />
            <path
                d="M5.5 15L6.1 16.9L8 17.5L6.1 18.1L5.5 20L4.9 18.1L3 17.5L4.9 16.9L5.5 15Z"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinejoin="round"
            />
        </svg>
    );
};

export default IconAI;