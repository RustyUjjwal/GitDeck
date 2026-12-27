import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const FOOTER_LINKS: ReadonlyArray<{ label: string; href: string }> = [
  { label: 'Source', href: 'https://github.com/RustyUjjwal/GitDeck' },
  { label: 'GitHub', href: 'https://github.com' },
  {
    label: 'README Docs',
    href: 'https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/customizing-your-profile/managing-your-profile-readme',
  },
];

export const StudioFooter: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#e2e2dd] bg-[#f6f6f4] dark:border-[#2a2a26] dark:bg-[#111110] transition-colors">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs text-[#6b6b66] dark:text-[#8c8c85]">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
          <p className="text-center sm:text-left">
            GitDeck &copy; {year} · SVGs render locally in your browser.
          </p>
          <a
            href="https://github.com/RustyUjjwal/GitDeck/blob/main/LICENSE"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded border border-[#d9d9d3] bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium leading-none text-[#52524e] hover:border-[#b9b9b1] hover:text-[#171717] dark:border-[#2e2e29] dark:bg-[#171715] dark:text-[#a8a8a0] dark:hover:border-[#45453e] dark:hover:text-[#f0f0ec] transition-colors"
          >
            MIT License
          </a>
        </div>

        <nav aria-label="Footer links" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 text-[#52524e] hover:text-[#171717] dark:text-[#a8a8a0] dark:hover:text-[#f0f0ec] underline-offset-4 hover:underline transition-colors"
            >
              <span>{link.label}</span>
              <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
};
