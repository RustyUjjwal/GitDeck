import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Terminal } from 'lucide-react';
import { TEMPLATE_REGISTRY } from '../../config/templates';
import { MixtapeConfig } from '../../types/studio';
import { copyTextToClipboard } from '../../utils/clipboard';

interface GitHubPublishPanelProps {
  config: MixtapeConfig;
  onDownloadZip: () => void;
}

export const GitHubPublishPanel: React.FC<GitHubPublishPanelProps> = ({
  config,
  onDownloadZip,
}) => {
  const [mode, setMode] = useState<'git' | 'gh'>('gh');
  const [copiedCmd, setCopiedCmd] = useState(false);

  const rawUser = (config.username || '').trim();
  const safeUser = /^[a-zA-Z0-9-]+$/.test(rawUser) ? rawUser : 'your-username';
  const safeZipUser = rawUser.replace(/[^a-zA-Z0-9-]/g, '') || 'profile';
  const branchRaw = (config.workflow?.branch || 'main').trim() || 'main';
  const branch = /^[a-zA-Z0-9._/-]+$/.test(branchRaw) ? branchRaw : 'main';
  const folder = TEMPLATE_REGISTRY[config.templateId].folder;
  const commitMsg = (
    config.workflow?.commitMessage || 'chore(readme): update GitDeck profile README'
  ).replace(/[\\"`$]/g, '\\$&');
  const zipName = `${safeZipUser}-${folder}-readme.zip`;

  const ghCommand = [
    `# Create ${safeUser}/${safeUser} if it does not exist yet`,
    `gh repo create ${safeUser}/${safeUser} --public --clone || gh repo clone ${safeUser}/${safeUser}`,
    `cd ${safeUser}`,
    `unzip -o ~/Downloads/${zipName} -d .`,
    `git checkout -B ${branch}`,
    `git add -A`,
    `git commit -m "${commitMsg}"`,
    `git push -u origin ${branch}`,
  ].join('\n');

  const gitCommand = [
    `git clone https://github.com/${safeUser}/${safeUser}.git`,
    `cd ${safeUser}`,
    `unzip -o ~/Downloads/${zipName} -d .`,
    `git checkout -B ${branch}`,
    `git add README.md ${folder}/ studio-config.json .github/ scripts/ 2>/dev/null || git add -A`,
    `git commit -m "${commitMsg}"`,
    `git push -u origin ${branch}`,
  ].join('\n');

  const activeCommand = mode === 'gh' ? ghCommand : gitCommand;

  const handleCopyCommand = async () => {
    const ok = await copyTextToClipboard(activeCommand);
    if (ok) {
      setCopiedCmd(true);
      window.setTimeout(() => setCopiedCmd(false), 2000);
    }
  };

  const isRealUser = safeUser !== 'your-username';
  const newRepoUrl = isRealUser
    ? `https://github.com/new?name=${encodeURIComponent(safeUser)}&visibility=public&description=${encodeURIComponent('My GitHub Profile README')}`
    : 'https://github.com/new';
  const uploadUrl = isRealUser
    ? `https://github.com/${encodeURIComponent(safeUser)}/${encodeURIComponent(safeUser)}/upload/${encodeURIComponent(branch)}`
    : 'https://github.com';
  const actionsSettingsUrl = isRealUser
    ? `https://github.com/${encodeURIComponent(safeUser)}/${encodeURIComponent(safeUser)}/settings/actions`
    : 'https://github.com';
  const profileUrl = isRealUser
    ? `https://github.com/${encodeURIComponent(safeUser)}`
    : 'https://github.com';

  return (
    <div className="rounded-xl border border-[#e2e2dd] bg-white dark:border-[#2a2a26] dark:bg-[#171715] p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold tracking-[-0.015em] text-[#171717] dark:text-[#f0f0ec]">
            Direct Publish to GitHub
          </h2>
          <p className="mt-1 text-sm text-[#6b6b66] dark:text-[#8c8c85]">
            Jump straight to your{' '}
            <code className="text-[#171717] bg-[#efefeb] dark:text-[#f0f0ec] dark:bg-[#242420] px-1.5 py-0.5 rounded-[4px] text-xs">
              {safeUser}/{safeUser}
            </code>{' '}
            repo or push your downloaded ZIP with one terminal paste. No tokens stored in GitDeck.
          </p>
        </div>

        <button
          type="button"
          onClick={onDownloadZip}
          className="inline-flex items-center justify-center rounded-md border border-[#d6d6d0] bg-white px-3 py-1.5 text-xs font-medium text-[#171717] hover:bg-[#efefeb] dark:border-[#383832] dark:bg-[#1f1f1c] dark:text-[#f0f0ec] dark:hover:bg-[#2a2a25] transition-colors shrink-0 cursor-pointer"
        >
          Download ZIP first
        </button>
      </div>

      {/* Quick Direct GitHub Deep Links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-4 border-t border-[#e2e2dd] dark:border-[#2a2a26]">
        {[
          { label: 'Create profile repo', href: newRepoUrl, detail: `${safeUser}/${safeUser}` },
          { label: 'Upload files in browser', href: uploadUrl, detail: `branch: ${branch}` },
          { label: 'Actions permissions', href: actionsSettingsUrl, detail: 'Enable auto-update' },
          { label: 'Open live profile', href: profileUrl, detail: `@${safeUser}` },
        ].map((item) => (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="group flex items-start justify-between gap-2 rounded-md border border-[#e2e2dd] bg-[#fafaf8] px-3 py-2.5 hover:border-[#b9b9b1] hover:bg-[#f6f6f4] dark:border-[#2a2a26] dark:bg-[#1a1a17] dark:hover:border-[#474740] dark:hover:bg-[#22221f] transition-colors"
          >
            <div className="min-w-0">
              <div className="text-xs font-medium text-[#171717] dark:text-[#f0f0ec] truncate">
                {item.label}
              </div>
              <div className="mt-0.5 font-mono text-[10px] text-[#6b6b66] dark:text-[#8c8c85] truncate">
                {item.detail}
              </div>
            </div>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#8c8c85] group-hover:text-[#171717] dark:group-hover:text-[#f0f0ec] shrink-0 mt-0.5" />
          </a>
        ))}
      </div>

      {/* Copyable CLI Publish Script */}
      <div className="rounded-lg border border-[#e2e2dd] bg-[#fafaf8] dark:border-[#2a2a26] dark:bg-[#111110] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-b border-[#e2e2dd] dark:border-[#2a2a26]">
          <div className="flex items-center gap-2">
            <Terminal className="h-3.5 w-3.5 text-[#6b6b66] dark:text-[#8c8c85]" />
            <div className="flex items-center gap-0.5 rounded-[5px] border border-[#e2e2dd] bg-[#efefeb] p-0.5 dark:border-[#2a2a26] dark:bg-[#1a1a17]">
              {(
                [
                  { id: 'gh', label: 'GitHub CLI (gh)' },
                  { id: 'git', label: 'Standard git' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setMode(opt.id)}
                  className={`px-2 py-0.5 rounded-[3px] text-[11px] font-medium transition-colors cursor-pointer ${
                    mode === opt.id
                      ? 'bg-white text-[#171717] dark:bg-[#2c2c27] dark:text-[#f0f0ec]'
                      : 'text-[#6b6b66] hover:text-[#171717] dark:text-[#8c8c85] dark:hover:text-[#f0f0ec]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyCommand}
            className="inline-flex items-center gap-1.5 rounded border border-[#d6d6d0] bg-white px-2.5 py-1 text-[11px] font-medium text-[#171717] hover:bg-[#efefeb] dark:border-[#34342e] dark:bg-[#1c1c1a] dark:text-[#f0f0ec] dark:hover:bg-[#262622] transition-colors cursor-pointer"
          >
            {copiedCmd ? (
              <>
                <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                Copy commands
              </>
            )}
          </button>
        </div>

        <pre className="p-3.5 overflow-x-auto font-mono text-[11px] leading-6 text-[#262624] dark:text-[#e6e6e0]">
          <code>{activeCommand}</code>
        </pre>
      </div>
    </div>
  );
};
