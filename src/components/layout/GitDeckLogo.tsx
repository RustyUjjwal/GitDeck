import React from 'react';

interface GitDeckLogoProps {
  className?: string;
  animated?: boolean;
  tight?: boolean;
  title?: string;
}

export const GitDeckLogo: React.FC<GitDeckLogoProps> = ({
  className = 'h-8 w-8',
  animated = false,
  tight = false,
  title = 'GitDeck logo',
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={tight ? '116 64 280 384' : '0 0 512 512'}
      className={`${className} ${animated ? 'gitdeck-logo-mark' : ''}`}
      role="img"
      aria-label={title}
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M 128 232 L 128 84 L 312 84 L 384 156 L 384 232 L 366 214 L 366 174 L 294 174 L 294 102 L 146 102 L 146 214 Z M 312 110 L 358 156 L 312 156 Z"
      />
      <path
        fill="currentColor"
        d="M 128 280 L 146 298 L 146 347 L 256 408 L 366 347 L 366 298 L 384 280 L 384 358 L 256 428 L 128 358 Z"
      />
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="18"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      >
        <polyline points="188,211 143,256 188,301" />
        <polyline points="324,211 369,256 324,301" />
      </g>
      <g fill="currentColor">
        <rect x="212" y="227" width="94" height="18" />
        <rect x="206" y="267" width="94" height="18" />
        <polygon points="236,204 254,204 235,308 217,308" />
        <polygon points="277,204 295,204 276,308 258,308" />
      </g>
    </svg>
  );
};
