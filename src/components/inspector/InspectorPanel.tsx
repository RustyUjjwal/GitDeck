import React, { useState } from 'react';
import { TEMPLATE_REGISTRY } from '../../config/templates';
import { EditorTab, MixtapeConfig } from '../../types/studio';
import { ActivityTab } from './ActivityTab';
import { GenresTab } from './GenresTab';
import { GitHubSyncForm } from './GitHubSyncForm';
import { ProfileTab } from './ProfileTab';
import { StyleTab } from './StyleTab';
import { TemplateSelector } from './TemplateSelector';
import { TracksTab } from './TracksTab';

interface InspectorPanelProps {
  config: MixtapeConfig;
  onChange: (updater: (prev: MixtapeConfig) => MixtapeConfig) => void;
  onSyncGitHub: (username: string) => Promise<void>;
  syncing: boolean;
  syncError: string | null;
  syncSuccess: string | null;
  onResetDefault: () => void;
}

export const InspectorPanel: React.FC<InspectorPanelProps> = ({
  config,
  onChange,
  onSyncGitHub,
  syncing,
  syncError,
  syncSuccess,
  onResetDefault,
}) => {
  const [activeTab, setActiveTab] = useState<EditorTab>('profile');

  const uiMeta = TEMPLATE_REGISTRY[config.templateId].ui;
  const tabs = uiMeta.tabs;
  const effectiveTab: EditorTab = tabs.some((t) => t.id === activeTab)
    ? activeTab
    : tabs[0].id;

  return (
    <aside className="flex flex-col border-b lg:border-b-0 lg:border-r border-slate-800/90 bg-[#0d1117] lg:w-[400px] xl:w-[420px] shrink-0 lg:h-[calc(100vh-57px)]">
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
      />

      {/* Editor Section Tabs */}
      <div className="px-4 pt-3 pb-2 border-b border-slate-800/80">
        <div
          role="tablist"
          aria-label="Template editor sections"
          className={`grid gap-1 rounded-lg bg-[#141923] p-1 ${
            tabs.length === 5 ? 'grid-cols-5' : 'grid-cols-4'
          }`}
        >
          {tabs.map((tab) => {
            const active = effectiveTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-md py-1.5 px-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-slate-800 text-slate-100 shadow-xs'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Tab Fields */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5">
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
      </div>
    </aside>
  );
};
