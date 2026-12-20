import React, { useRef } from 'react';
import { Upload, X } from 'lucide-react';
import { MixtapeConfig, TemplateUiMeta } from '../../types/studio';
import { StudioSwitch } from '../ui/StudioSwitch';
import { ResetConfirmButton } from './ResetConfirmButton';
import { INPUT_CLASS, LABEL_CLASS } from './styles';

interface ProfileTabProps {
  config: MixtapeConfig;
  uiMeta: TemplateUiMeta;
  onChange: (updater: (prev: MixtapeConfig) => MixtapeConfig) => void;
  onResetDefault: () => void;
}

export const ProfileTab: React.FC<ProfileTabProps> = ({
  config,
  uiMeta,
  onChange,
  onResetDefault,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || file.size > 1.5 * 1024 * 1024) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const result = reader.result;
        onChange((prev) => ({ ...prev, avatarDataUri: result }));
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className={LABEL_CLASS} htmlFor="field-name">
            Display Name
          </label>
          <input
            id="field-name"
            type="text"
            value={config.displayName}
            onChange={(e) => onChange((prev) => ({ ...prev, displayName: e.target.value }))}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label className={LABEL_CLASS} htmlFor="field-username">
            GitHub Handle
          </label>
          <input
            id="field-username"
            type="text"
            value={config.username}
            onChange={(e) => onChange((prev) => ({ ...prev, username: e.target.value }))}
            className={`${INPUT_CLASS} font-mono`}
          />
        </div>
      </div>

      <div>
        <label className={LABEL_CLASS} htmlFor="field-bio">
          {uiMeta.bioLabel}
        </label>
        <textarea
          id="field-bio"
          rows={2}
          value={config.bio}
          onChange={(e) => onChange((prev) => ({ ...prev, bio: e.target.value }))}
          className={`${INPUT_CLASS} resize-none`}
        />
      </div>

      {uiMeta.showTapeEdition ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={LABEL_CLASS} htmlFor="field-edition">
                Cassette Label Tag
              </label>
              <input
                id="field-edition"
                type="text"
                value={config.tapeEdition}
                onChange={(e) => onChange((prev) => ({ ...prev, tapeEdition: e.target.value }))}
                className={`${INPUT_CLASS} font-mono`}
              />
            </div>
            <div>
              <label className={LABEL_CLASS} htmlFor="field-location">
                Location
              </label>
              <input
                id="field-location"
                type="text"
                value={config.location}
                onChange={(e) => onChange((prev) => ({ ...prev, location: e.target.value }))}
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div>
            <label className={LABEL_CLASS} htmlFor="field-role">
              Role / Status
            </label>
            <input
              id="field-role"
              type="text"
              value={config.role}
              onChange={(e) => onChange((prev) => ({ ...prev, role: e.target.value }))}
              className={INPUT_CLASS}
            />
          </div>
        </>
      ) : (
        uiMeta.showLocationRole && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={LABEL_CLASS} htmlFor="field-location">
                Location
              </label>
              <input
                id="field-location"
                type="text"
                value={config.location}
                onChange={(e) => onChange((prev) => ({ ...prev, location: e.target.value }))}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS} htmlFor="field-role">
                Role / Status
              </label>
              <input
                id="field-role"
                type="text"
                value={config.role}
                onChange={(e) => onChange((prev) => ({ ...prev, role: e.target.value }))}
                className={INPUT_CLASS}
              />
            </div>
          </div>
        )
      )}

      <div className="pt-3 border-t border-[#e2e2dd] dark:border-[#2a2a26] space-y-3">
        <span className="block text-xs font-medium text-[#52524e] dark:text-[#a8a8a0]">
          Social Links
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className={LABEL_CLASS} htmlFor="field-website">
              Website URL
            </label>
            <input
              id="field-website"
              type="url"
              value={config.website}
              placeholder="https://..."
              onChange={(e) => onChange((prev) => ({ ...prev, website: e.target.value }))}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label className={LABEL_CLASS} htmlFor="field-linkedin">
              LinkedIn
            </label>
            <input
              id="field-linkedin"
              type="text"
              value={config.linkedin}
              placeholder="handle or URL"
              onChange={(e) => onChange((prev) => ({ ...prev, linkedin: e.target.value }))}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label className={LABEL_CLASS} htmlFor="field-twitter">
              X / Twitter
            </label>
            <input
              id="field-twitter"
              type="text"
              value={config.twitter}
              placeholder="@handle or URL"
              onChange={(e) => onChange((prev) => ({ ...prev, twitter: e.target.value }))}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label className={LABEL_CLASS} htmlFor="field-email">
              Email
            </label>
            <input
              id="field-email"
              type="email"
              value={config.email}
              placeholder="you@domain.com"
              onChange={(e) => onChange((prev) => ({ ...prev, email: e.target.value }))}
              className={INPUT_CLASS}
            />
          </div>
        </div>
      </div>

      <div className="pt-3 border-t border-[#e2e2dd] dark:border-[#2a2a26]">
        <span className="block text-xs font-medium text-[#52524e] dark:text-[#a8a8a0] mb-2">
          Profile Stats
        </span>
        <div
          className={`grid gap-3 ${
            uiMeta.showYearsActive || config.templateId === 'pixel'
              ? 'grid-cols-2'
              : 'grid-cols-3'
          }`}
        >
          <div>
            <label className={LABEL_CLASS} htmlFor="field-followers">
              Followers
            </label>
            <input
              id="field-followers"
              type="number"
              min={0}
              value={config.followers}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  followers: Math.max(0, parseInt(e.target.value, 10) || 0),
                }))
              }
              className={`${INPUT_CLASS} font-mono tabular-nums`}
            />
          </div>
          <div>
            <label className={LABEL_CLASS} htmlFor="field-repos">
              Repositories
            </label>
            <input
              id="field-repos"
              type="number"
              min={0}
              value={config.repoCount}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  repoCount: Math.max(0, parseInt(e.target.value, 10) || 0),
                }))
              }
              className={`${INPUT_CLASS} font-mono tabular-nums`}
            />
          </div>
          <div>
            <label className={LABEL_CLASS} htmlFor="field-stars">
              Total Stars
            </label>
            <input
              id="field-stars"
              type="number"
              min={0}
              value={config.totalStars}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  totalStars: Math.max(0, parseInt(e.target.value, 10) || 0),
                }))
              }
              className={`${INPUT_CLASS} font-mono tabular-nums`}
            />
          </div>
          {uiMeta.showYearsActive && (
            <div>
              <label className={LABEL_CLASS} htmlFor="field-years">
                Years on GitHub
              </label>
              <input
                id="field-years"
                type="number"
                min={1}
                max={25}
                value={config.yearsActive}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    yearsActive: Math.max(1, parseInt(e.target.value, 10) || 1),
                  }))
                }
                className={`${INPUT_CLASS} font-mono tabular-nums`}
              />
            </div>
          )}
          {config.templateId === 'pixel' && (
            <div>
              <label className={LABEL_CLASS} htmlFor="field-prs">
                Pull Requests
              </label>
              <input
                id="field-prs"
                type="number"
                min={0}
                value={config.pullRequests ?? 0}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    pullRequests: Math.max(0, parseInt(e.target.value, 10) || 0),
                  }))
                }
                className={`${INPUT_CLASS} font-mono tabular-nums`}
              />
            </div>
          )}
        </div>
      </div>

      {config.templateId === 'pixel' && (
        <div className="pt-3 border-t border-[#e2e2dd] dark:border-[#2a2a26]">
          <label className={LABEL_CLASS} htmlFor="field-recent-commits">
            Monitor Commit Feed (one per line)
          </label>
          <textarea
            id="field-recent-commits"
            rows={4}
            value={(config.recentCommits || []).join('\n')}
            onChange={(e) => {
              const lines = e.target.value.split('\n');
              onChange((prev) => ({ ...prev, recentCommits: lines }));
            }}
            placeholder="repo: feat: add new feature"
            className={`${INPUT_CLASS} font-mono text-xs leading-relaxed resize-y`}
          />
          <p className="mt-1.5 text-[11px] text-[#6f6f68] dark:text-[#8d8d86]">
            Continuously scrolls on the pixel TV monitor. Syncing your GitHub profile above loads
            your latest real public commits.
          </p>
        </div>
      )}

      {uiMeta.showAvatar && (
        <div className="pt-3 border-t border-[#e2e2dd] dark:border-[#2a2a26]">
          <span className="block text-xs font-medium text-[#52524e] dark:text-[#a8a8a0] mb-2">
            {uiMeta.avatarLabel}
          </span>
          <div className="flex items-center gap-3">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleAvatarUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#d6d6d0] bg-white px-3 py-2 text-xs font-medium text-[#171717] hover:bg-[#efefeb] dark:border-[#30302b] dark:bg-[#1c1c1a] dark:text-[#f0f0ec] dark:hover:bg-[#262622] transition-colors cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5" />
              Upload Image
            </button>
            {config.avatarDataUri && (
              <button
                type="button"
                onClick={() => onChange((prev) => ({ ...prev, avatarDataUri: '' }))}
                className="inline-flex items-center gap-1 rounded-md px-2.5 py-2 text-xs text-[#6b6b66] hover:text-rose-700 dark:text-[#8c8c85] dark:hover:text-rose-300 transition-colors cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
                Remove
              </button>
            )}
          </div>
          <p className="mt-1.5 text-[11px] text-[#6b6b66] dark:text-[#8c8c85]">{uiMeta.avatarHelp}</p>
        </div>
      )}

      {!uiMeta.tabs.some((tab) => tab.id === 'style') && (
        <div className="pt-3 border-t border-[#e2e2dd] dark:border-[#2a2a26] space-y-3">
          <label className="flex items-center justify-between gap-3 py-1 cursor-pointer">
            <span className="text-xs text-[#40403d] dark:text-[#c9c9c1]">{uiMeta.motionLabel}</span>
            <StudioSwitch
              checked={config.animateReels}
              onChange={(checked) =>
                onChange((prev) => ({ ...prev, animateReels: checked }))
              }
            />
          </label>

          <ResetConfirmButton onConfirm={onResetDefault} />
        </div>
      )}
    </>
  );
};
