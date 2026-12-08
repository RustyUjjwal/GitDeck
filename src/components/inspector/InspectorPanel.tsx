import React from 'react';
import { TEMPLATE_REGISTRY } from '../../config/templates';
import { EditorTab, MixtapeConfig } from '../../types/studio';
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
  onOpenGallery: () => void;
  onChange: (updater: (prev: MixtapeConfig) => MixtapeConfig) => void;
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
  onOpenGallery,
  onChange,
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
    <aside className="flex flex-col border-b lg:border-b-0 lg:border-r border-slate-200/90 bg-white dark:border-slate-800/80 dark:bg-[#0c1017] lg:w-[396px] xl:w-[416px] shrink-0 lg:sticky lg:top-[57px] lg:h-[calc(100vh-57px)] transition-colors">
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
        onSelect={(templateId) => onChange((prev) => ({ ...prev, templateId }))}
        onOpenGallery={onOpenGallery}
      />

      {/* Editor Section Tabs */}
      <div className="px-4 sm:px-5 py-3 border-b border-slate-200/80 dark:border-slate-800/80 shrink-0">
        <div
          role="tablist"
          aria-label="Template editor sections"
          className="grid grid-cols-3 gap-1.5 rounded-lg border border-slate-200 bg-slate-100/90 p-1 dark:border-slate-800/90 dark:bg-[#090d14]"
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
                className={`relative flex items-center justify-center rounded-md px-2 py-2 text-xs font-medium transition-colors text-center truncate cursor-pointer ${
                  active
                    ? 'bg-white text-slate-900 shadow-2xs ring-1 ring-sky-500/35 dark:bg-slate-800 dark:text-slate-50 dark:ring-sky-400/40'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/60 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800/45'
                }`}
              >
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Tab Fields */}
      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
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
            onChange={onChange}
            onResetDefault={onResetDefault}
          />
        )}
      </div>
    </aside>
  );
};
