import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { TEMPLATE_REGISTRY } from '../../config/templates';
import { useViewTransition } from '../../hooks/useAnimatedPresence';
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
  onReplaceFavorites: (ids: ReadmeTemplateId[]) => void;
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

interface PillRect {
  x: number;
  y: number;
  width: number;
  height: number;
  visible: boolean;
}

export const InspectorPanel: React.FC<InspectorPanelProps> = ({
  config,
  activeTab,
  onChangeTab,
  favoriteIds,
  onToggleFavorite,
  onReplaceFavorites,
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
  const tabs = useMemo<{ id: EditorTab; label: string }[]>(
    () => [...uiMeta.tabs, { id: 'presets', label: 'Presets' }],
    [uiMeta.tabs]
  );
  const tabOrder = useMemo(() => tabs.map((t) => t.id), [tabs]);
  const effectiveTab: EditorTab = tabs.some((t) => t.id === activeTab)
    ? activeTab
    : tabs[0].id;

  const {
    displayValue: renderedTab,
    phase: tabPhase,
    direction: tabDirection,
  } = useViewTransition<EditorTab>(effectiveTab, tabOrder, 95);

  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Partial<Record<EditorTab, HTMLButtonElement | null>>>({});
  const scrollBodyRef = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState<PillRect>({ x: 0, y: 0, width: 0, height: 0, visible: false });

  const measurePill = useCallback(() => {
    const el = tabRefs.current[effectiveTab];
    const container = tabListRef.current;
    if (!el || !container) return;
    setPill({
      x: el.offsetLeft,
      y: el.offsetTop,
      width: el.offsetWidth,
      height: el.offsetHeight,
      visible: true,
    });
  }, [effectiveTab]);

  useLayoutEffect(() => {
    measurePill();
    const container = tabListRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measurePill);
    observer.observe(container);
    window.addEventListener('resize', measurePill);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measurePill);
    };
  }, [measurePill, tabs]);

  useEffect(() => {
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [renderedTab]);

  const panelAnimClass =
    tabPhase === 'exit'
      ? tabDirection >= 0
        ? 'anim-tab-exit-forward'
        : 'anim-tab-exit-backward'
      : tabDirection >= 0
        ? 'anim-tab-enter-forward'
        : 'anim-tab-enter-backward';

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
          ref={tabListRef}
          role="tablist"
          aria-label="Template editor sections"
          className="relative grid grid-cols-3 gap-1 rounded-md border border-[#e2e2dd] bg-[#efefeb] p-0.5 dark:border-[#2a2a26] dark:bg-[#1d1d1a]"
        >
          <span
            aria-hidden="true"
            className="layout-glide pointer-events-none absolute left-0 top-0 rounded-[4px] bg-white dark:bg-[#2c2c27] shadow-2xs"
            style={{
              width: pill.width,
              height: pill.height,
              transform: `translate3d(${pill.x}px, ${pill.y}px, 0)`,
              opacity: pill.visible ? 1 : 0,
            }}
          />
          {tabs.map((tab) => {
            const active = effectiveTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(node) => {
                  tabRefs.current[tab.id] = node;
                }}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => onChangeTab(tab.id)}
                className={`relative z-10 flex items-center justify-center rounded-[4px] px-2 py-1.5 text-xs font-medium transition-colors text-center truncate cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 ${
                  active
                    ? 'text-[#171717] dark:text-[#f0f0ec]'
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
      <div ref={scrollBodyRef} className="flex-1 overflow-y-auto overflow-x-hidden px-4 sm:px-5 py-4">
        <div key={renderedTab} className={`space-y-5 ${panelAnimClass}`}>
          {renderedTab === 'profile' && (
            <ProfileTab
              config={config}
              uiMeta={uiMeta}
              onChange={onChange}
              onResetDefault={onResetDefault}
            />
          )}
          {renderedTab === 'tracks' && (
            <TracksTab config={config} uiMeta={uiMeta} onChange={onChange} />
          )}
          {renderedTab === 'genres' && (
            <GenresTab config={config} uiMeta={uiMeta} onChange={onChange} />
          )}
          {renderedTab === 'activity' && (
            <ActivityTab config={config} uiMeta={uiMeta} onChange={onChange} />
          )}
          {renderedTab === 'style' && (
            <StyleTab
              config={config}
              uiMeta={uiMeta}
              onChange={onChange}
              onResetDefault={onResetDefault}
            />
          )}
          {renderedTab === 'presets' && (
            <PresetsTab
              config={config}
              favoriteIds={favoriteIds}
              onReplaceFavorites={onReplaceFavorites}
              onChange={onCommitChange}
              onResetDefault={onResetDefault}
            />
          )}
        </div>
      </div>
    </aside>
  );
};
