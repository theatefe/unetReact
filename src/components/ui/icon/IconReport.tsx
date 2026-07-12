import React from 'react';
import { FC } from 'react';

interface IconReportProps {
    className?: string;
    fill?: boolean;
    duotone?: boolean;
}

const IconReport: FC<IconReportProps> = ({ className, fill = false, duotone = true }) => {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill={fill ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            {/* axis */}
            <line x1="4" y1="20" x2="20" y2="20" />

            {/* bars */}
            <rect x="6" y="12" width="2.5" height="8" />
            <rect x="11" y="9" width="2.5" height="11" />
            <rect x="16" y="6" width="2.5" height="14" />
        </svg>
    );
};

export default IconReport;
