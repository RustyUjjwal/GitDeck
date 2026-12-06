import React, { useId } from 'react';

interface GitDeckLogoProps {
  className?: string;
  animated?: boolean;
  tight?: boolean;
  title?: string;
}

export const GitDeckLogo: React.FC<GitDeckLogoProps> = ({
  className = 'h-8 w-8',
  animated = true,
  tight = false,
  title = 'GitDeck logo',
}) => {
  const uid = useId().replace(/:/g, '');
  const gradientId = `gitdeck-logo-gradient-${uid}`;
  const gradientUrl = `url(#${gradientId})`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={tight ? '116 64 280 384' : '0 0 512 512'}
      className={className}
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="0"
          y1="84"
          x2="0"
          y2="428"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#00D9FF">
            {animated && (
              <animate
                attributeName="stop-color"
                values="#00D9FF; #4DF0FF; #00B4FF; #00D9FF"
                dur="4s"
                repeatCount="indefinite"
              />
            )}
          </stop>
          <stop offset="50%" stopColor="#2962FF">
            {animated && (
              <animate
                attributeName="stop-color"
                values="#2962FF; #00B0FF; #5B2EFF; #2962FF"
                dur="4s"
                repeatCount="indefinite"
              />
            )}
          </stop>
          <stop offset="100%" stopColor="#7B1EE0">
            {animated && (
              <animate
                attributeName="stop-color"
                values="#7B1EE0; #5C2CE0; #A33BFF; #7B1EE0"
                dur="4s"
                repeatCount="indefinite"
              />
            )}
          </stop>
        </linearGradient>
      </defs>

      <path
        className={animated ? 'gitdeck-logo-doc-top' : undefined}
        fill={gradientUrl}
        fillRule="evenodd"
        d="M 128 232 L 128 84 L 312 84 L 384 156 L 384 232 L 366 214 L 366 174 L 294 174 L 294 102 L 146 102 L 146 214 Z M 312 110 L 358 156 L 312 156 Z"
      />
      <path
        className={animated ? 'gitdeck-logo-shield-bottom' : undefined}
        fill={gradientUrl}
        d="M 128 280 L 146 298 L 146 347 L 256 408 L 366 347 L 366 298 L 384 280 L 384 358 L 256 428 L 128 358 Z"
      />
      <g
        fill="none"
        stroke={gradientUrl}
        strokeWidth="18"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      >
        <polyline
          className={animated ? 'gitdeck-logo-bracket-left' : undefined}
          points="188,211 143,256 188,301"
        />
        <polyline
          className={animated ? 'gitdeck-logo-bracket-right' : undefined}
          points="324,211 369,256 324,301"
        />
      </g>
      <g className={animated ? 'gitdeck-logo-hashtag' : undefined} fill={gradientUrl}>
        <rect x="212" y="227" width="94" height="18" />
        <rect x="206" y="267" width="94" height="18" />
        <polygon points="236,204 254,204 235,308 217,308" />
        <polygon points="277,204 295,204 276,308 258,308" />
      </g>
    </svg>
  );
};
