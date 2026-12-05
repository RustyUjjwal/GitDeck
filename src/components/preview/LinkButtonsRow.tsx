import React from 'react';

interface LinkButtonsRowProps {
  username: string;
  website: string;
  githubUri: string;
  websiteUri: string;
  className?: string;
}

export const LinkButtonsRow: React.FC<LinkButtonsRowProps> = ({
  username,
  website,
  githubUri,
  websiteUri,
  className = 'flex flex-wrap items-center justify-center gap-2.5',
}) => {
  return (
    <div className={className}>
      <a
        href={`https://github.com/${username || 'username'}`}
        target="_blank"
        rel="noreferrer"
        className="inline-block transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 rounded-md"
      >
        <img
          src={githubUri}
          alt="GitHub"
          referrerPolicy="no-referrer"
          className="h-9 w-auto block"
        />
      </a>
      {website.trim() && (
        <a
          href={website}
          target="_blank"
          rel="noreferrer"
          className="inline-block transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 rounded-md"
        >
          <img
            src={websiteUri}
            alt="Website"
            referrerPolicy="no-referrer"
            className="h-9 w-auto block"
          />
        </a>
      )}
    </div>
  );
};
