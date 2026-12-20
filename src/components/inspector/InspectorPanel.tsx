import React from 'react';
import { TEMPLATE_REGISTRY } from '../../config/templates';
import { EditorTab, MixtapeConfig, ReadmeTemplateId } from '../../types/studio';
import { ActivityTab } from './ActivityTab';
import { GenresTab } from './GenresTab';
import { GitHubSyncForm } from './GitHubSyncForm';
import { PresetsTab } from './PresetsTab';
import { ProfileTab } from './ProfileTab';
import { StyleTab } from './StyleTab';
import { TemplateSelector } from './TemplateSelector';
import { TracksTab } from './TracksTab';

interface InspectorPanelProps {
  config: MixtapeConfig;
  activeTab: EditorTab;
  onChangeTab: (tab: EditorTab) => void;
  favoriteIds: ReadmeTemplateId[];
  onToggleFavorite: (id: ReadmeTemplateId) => void;
  onOpenGallery: () => void;
  onChange: (updater: (prev: MixtapeConfig) => MixtapeConfig) => void;
  onCommitChange: (updater: (prev: MixtapeConfig) => MixtapeConfig) => void;
  onSyncGitHub: (username: string) => Promise<void>;
  syncing: boolean;
  syncError: string | null;
  syncSuccess: string | null;
  syncWarning: string | null;
  onHideActivityCards: () => void;
  onResetDefault: () => void;
}

export const InspectorPanel: React.FC<InspectorPanelProps> = ({
  config,
  activeTab,
  onChangeTab,
  favoriteIds,
  onToggleFavorite,
  onOpenGallery,
  onChange,
  onCommitChange,
  onSyncGitHub,
  syncing,
  syncError,
  syncSuccess,
  syncWarning,
  onHideActivityCards,
  onResetDefault,
}) => {
  const uiMeta = TEMPLATE_REGISTRY[config.templateId].ui;
  const tabs: { id: EditorTab; label: string }[] = [
    ...uiMeta.tabs,
    { id: 'presets', label: 'Presets' },
  ];
  const effectiveTab: EditorTab = tabs.some((t) => t.id === activeTab)
    ? activeTab
    : tabs[0].id;

  return (
    <aside className="flex flex-col border-b lg:border-b-0 lg:border-r border-[#e2e2dd] bg-[#fafaf8] dark:border-[#2a2a26] dark:bg-[#151513] lg:w-[392px] xl:w-[412px] shrink-0 lg:sticky lg:top-[56px] lg:h-[calc(100vh-56px)] transition-colors">
      <GitHubSyncForm
        initialUsername={config.username}
        syncing={syncing}
        syncError={syncError}
        syncSuccess={syncSuccess}
        syncWarning={syncWarning}
        onSyncGitHub={onSyncGitHub}
        onHideActivityCards={onHideActivityCards}
      />

      <TemplateSelector
        selectedId={config.templateId}
        favoriteIds={favoriteIds}
        onToggleFavorite={onToggleFavorite}
        onSelect={(templateId) => onCommitChange((prev) => ({ ...prev, templateId }))}
        onOpenGallery={onOpenGallery}
      />

      {/* Editor Section Tabs */}
      <div className="px-4 sm:px-5 py-2 border-b border-[#e2e2dd] dark:border-[#2a2a26] shrink-0">
        <div
          role="tablist"
          aria-label="Template editor sections"
          className="grid grid-cols-3 gap-1 rounded-md border border-[#e2e2dd] bg-[#efefeb] p-0.5 dark:border-[#2a2a26] dark:bg-[#1d1d1a]"
        >
          {tabs.map((tab) => {
            const active = effectiveTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => onChangeTab(tab.id)}
                className={`relative flex items-center justify-center rounded-[4px] px-2 py-1.5 text-xs font-medium transition-colors text-center truncate cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 ${
                  active
                    ? 'bg-white text-[#171717] dark:bg-[#2c2c27] dark:text-[#f0f0ec]'
                    : 'text-[#6b6b66] hover:text-[#171717] dark:text-[#8c8c85] dark:hover:text-[#f0f0ec]'
                }`}
              >
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Tab Fields */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-4 space-y-5">
        {effectiveTab === 'profile' && (
          <ProfileTab
            config={config}
            uiMeta={uiMeta}
            onChange={onChange}
            onResetDefault={onResetDefault}
          />
        )}
        {effectiveTab === 'tracks' && (
          <TracksTab config={config} uiMeta={uiMeta} onChange={onChange} />
        )}
        {effectiveTab === 'genres' && (
          <GenresTab config={config} uiMeta={uiMeta} onChange={onChange} />
        )}
        {effectiveTab === 'activity' && (
          <ActivityTab config={config} uiMeta={uiMeta} onChange={onChange} />
        )}
        {effectiveTab === 'style' && (
          <StyleTab
            config={config}
            uiMeta={uiMeta}
            onChange={onChange}
            onResetDefault={onResetDefault}
          />
        )}
        {effectiveTab === 'presets' && (
          <PresetsTab
            config={config}
            onChange={onCommitChange}
            onResetDefault={onResetDefault}
          />
        )}
      </div>
    </aside>
  );
};
