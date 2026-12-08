import React from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';

const FOOTER_LINKS: ReadonlyArray<{ label: string; href: string }> = [
  { label: 'GitDeck Repo', href: 'https://github.com/RustyUjjwal/GitDeck' },
  { label: 'GitHub.com', href: 'https://github.com' },
  {
    label: 'GitHub Docs',
    href: 'https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/customizing-your-profile/managing-your-profile-readme',
  },
];

export const StudioFooter: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/90 bg-white dark:border-slate-800/80 dark:bg-[#080b10] transition-colors">
      <div className="mx-auto max-w-4xl px-4 py-4 sm:py-5 text-center flex flex-col items-center">
        <p className="inline-flex flex-wrap items-center justify-center gap-1.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
          <ShieldCheck
            className="h-3.5 w-3.5 shrink-0 text-slate-500 dark:text-slate-400"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span>
            GitDeck &copy; {year}. All SVGs generated locally &amp; synced server-side safely.
          </span>
        </p>

        <p className="mt-1 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-slate-500 dark:text-slate-500">
          <span>UNOFFICIAL GITHUB PROFILE README STUDIO</span>
          <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
            &bull;
          </span>
          <span>POWERED BY GITHUB REST &amp; GRAPHQL</span>
        </p>

        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 font-mono text-[11px]">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
            >
              <span>{link.label}</span>
              <ExternalLink className="h-2.5 w-2.5 opacity-80" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
