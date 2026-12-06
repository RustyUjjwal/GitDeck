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
    <aside className="flex flex-col border-b lg:border-b-0 lg:border-r border-slate-800/80 bg-[#0c1017] lg:w-[396px] xl:w-[416px] shrink-0 lg:h-[calc(100vh-57px)]">
      <GitHubSyncForm
        initialUsername={config.username}
        syncing={syncing}
        syncError={syncError}
        syncSuccess={syncSuccess}
        onSyncGitHub={onSyncGitHub}
      />

      <TemplateSelector
        selectedId={config.templateId}
        onSelect={(templateId) => onChange((prev) => ({ ...prev, templateId }))}
        onOpenGallery={onOpenGallery}
      />

      {/* Editor Section Tabs */}
      <div className="px-5 border-b border-slate-800/80 shrink-0">
        <div
          role="tablist"
          aria-label="Template editor sections"
          className="flex items-center gap-4 overflow-x-auto no-scrollbar"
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
                className={`relative py-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-slate-100'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-sky-400"
                  />
                )}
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
