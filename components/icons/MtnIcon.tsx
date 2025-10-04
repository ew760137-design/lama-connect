
import React from 'react';

export const MtnIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 200 200"
    width="100"
    height="100"
    {...props}
  >
    <defs>
      <clipPath id="clip-a">
        <path d="M0 0h200v200H0z" />
      </clipPath>
    </defs>
    <g clipPath="url(#clip-a)">
      <path fill="#ffcb05" d="M0 0h200v200H0z" />
      <path
        fill="#004987"
        d="M33 60.1c-2.3 0-4.1 1.8-4.1 4.1v71.6c0 2.3 1.8 4.1 4.1 4.1h21.1l22.7-39.4v35.3c0 2.3 1.8 4.1 4.1 4.1h17.9c2.3 0 4.1-1.8 4.1-4.1V64.2c0-2.3-1.8-4.1-4.1-4.1H80.9L58.2 104V64.2c0-2.3-1.8-4.1-4.1-4.1H33zm134 0c-2.3 0-4.1 1.8-4.1 4.1v35.3L140.2 60c-1-1.7-2.8-2.8-4.9-2.8h-18c-2.3 0-4.1 1.8-4.1 4.1v71.6c0 2.3 1.8 4.1 4.1 4.1h21.1c2.3 0 4.1-1.8 4.1-4.1V99.9l22.7 39.9c1 1.7 2.8 2.8 4.9 2.8h18c2.3 0 4.1-1.8 4.1-4.1V64.2c0-2.3-1.8-4.1-4.1-4.1h-17.9z"
      />
      <ellipse
        cx="100"
        cy="100"
        rx="29.9"
        ry="61.5"
        fill="none"
        stroke="#004987"
        strokeWidth="8.2"
      />
    </g>
  </svg>
);
