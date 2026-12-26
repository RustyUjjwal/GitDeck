import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  EyeOff,
  GripVertical,
  Pencil,
} from 'lucide-react';
import { PngBackground } from '../../export/png';
import { EditorTab } from '../../types/studio';
import { CardExportMenu } from '../export/CardExportMenu';

export function inferEditorTabForCard(filename: string): EditorTab {
  const lower = filename.toLowerCase();
  if (
    /(tracks|projects|project-\d+|build|missions|arcs|heists|circuits|folders|pressings|quests|dispatches|complications|plates|modules|specimens|reels|passes|stations|moons|cards|constellation|sequence|spine)\.svg$/.test(
      lower
    )
  ) {
    return 'tracks';
  }
  if (
    /(genres|stack|languages|districts|loadout|abilities|skills|compounds|memory|grooves|attributes|index|subsystems|gears|pigments|materials|flora|grading|routes|lines|planets|powers|bus|spectrum|elements)\.svg$/.test(
      lower
    )
  ) {
    return 'genres';
  }
  if (
    /(equalizer|activity|stats|streak|impact|career|wanted|season|disk|spins|chronicle|almanac|telemetry|chronograph|seasons|schedule|bloom|cuts|logbook|timetable|orbit-log|pulse|episodes|momentum|energy|life|metrics)\.svg$/.test(
      lower
    )
  ) {
    return 'activity';
  }
  return 'profile';
}

export interface PreviewCardActions {
  draggedFile: string | null;
  dragOverFile: string | null;
  onDragStartFile: (filename: string) => void;
  onDragOverFile: (filename: string) => void;
  onDropOnFile: (targetFilename: string) => void;
  onDragEnd: () => void;
  onEditCard: (filename: string) => void;
  onMoveCard: (filename: string, delta: -1 | 1) => void;
  onHideCard: (filename: string) => void;
  onDownloadCard: (filename: string) => void;
  onDownloadCardPng: (filename: string, background: PngBackground) => Promise<void> | void;
}

interface InteractivePreviewCardProps {
  filename: string;
  src: string;
  alt: string;
  title: string;
  canMoveUp: boolean;
  canMoveDown: boolean;
  compact?: boolean;
  actions: PreviewCardActions;
}

export const InteractivePreviewCard: React.FC<InteractivePreviewCardProps> = ({
  filename,
  src,
  alt,
  title,
  canMoveUp,
  canMoveDown,
  compact = false,
  actions,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const isDragged = actions.draggedFile === filename;
  const isDragOver = actions.dragOverFile === filename && actions.draggedFile !== filename;

  return (
    <div
      draggable={!menuOpen}
      onDragStart={(e) => {
        if (menuOpen) return;
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', filename);
        actions.onDragStartFile(filename);
      }}
      onDragOver={(e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        actions.onDragOverFile(filename);
      }}
      onDrop={(e) => {
        e.preventDefault();
        actions.onDropOnFile(filename);
      }}
      onDragEnd={actions.onDragEnd}
      className={`group relative rounded-lg transition-opacity ${menuOpen ? 'z-30' : ''} ${
        isDragged ? 'opacity-50' : ''
      } ${isDragOver ? 'ring-2 ring-neutral-500 ring-offset-2 ring-offset-transparent' : ''}`}
    >
      <div
        className={`relative rounded-lg ${
          isDragged || menuOpen ? '' : 'preview-card-lift'
        }`}
      >
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onClick={() => actions.onEditCard(filename)}
          title={`Click to edit ${title} · Drag to reorder`}
          className="w-full h-auto block cursor-pointer"
        />

        {/* Hover & focus-within floating card action toolbar */}
        <div
          className={`transition-opacity duration-150 absolute top-1.5 right-1.5 sm:top-2 sm:right-2 flex items-center gap-0.5 sm:gap-1 rounded-md border border-[#d6d6d0] bg-white dark:border-[#383832] dark:bg-[#171715] px-1 py-0.5 sm:py-1 shadow-sm ${
            menuOpen
              ? 'pointer-events-auto opacity-100 z-30'
              : 'pointer-events-auto lg:pointer-events-none opacity-95 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100 z-10'
          }`}
        >
          <span
            className="hidden sm:inline-flex pointer-events-auto items-center px-1 text-[#8c8c85] cursor-grab active:cursor-grabbing"
            title="Drag card to reorder"
            aria-hidden="true"
          >
            <GripVertical className="h-3.5 w-3.5" />
          </span>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              actions.onMoveCard(filename, -1);
            }}
            disabled={!canMoveUp}
            title="Move card up"
            aria-label={`Move ${title} up`}
            className="pointer-events-auto rounded-[4px] p-1 text-[#52524e] hover:bg-[#efefeb] hover:text-[#171717] dark:text-[#a8a8a0] dark:hover:bg-[#2a2a25] dark:hover:text-[#f0f0ec] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <ChevronUp className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              actions.onMoveCard(filename, 1);
            }}
            disabled={!canMoveDown}
            title="Move card down"
            aria-label={`Move ${title} down`}
            className="pointer-events-auto rounded-[4px] p-1 text-[#52524e] hover:bg-[#efefeb] hover:text-[#171717] dark:text-[#a8a8a0] dark:hover:bg-[#2a2a25] dark:hover:text-[#f0f0ec] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <ChevronDown className="h-3.5 w-3.5" />
          </button>

          <span className="h-3.5 w-px bg-[#e2e2dd] dark:bg-[#2e2e29] mx-0.5" aria-hidden="true" />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              actions.onEditCard(filename);
            }}
            title={`Edit ${title}`}
            aria-label={`Edit ${title}`}
            className="pointer-events-auto inline-flex items-center gap-1 rounded-[4px] px-1.5 py-1 text-[11px] font-medium text-[#171717] hover:bg-[#efefeb] dark:text-[#f0f0ec] dark:hover:bg-[#2a2a25] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Pencil className="h-3 w-3" />
            {!compact && <span>Edit</span>}
          </button>

          <CardExportMenu
            compact
            filename={filename}
            onDownloadSvg={() => actions.onDownloadCard(filename)}
            onDownloadPng={(bg) => actions.onDownloadCardPng(filename, bg)}
            onOpenChange={setMenuOpen}
          />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              actions.onHideCard(filename);
            }}
            title={`Hide ${title}`}
            aria-label={`Hide ${title}`}
            className="pointer-events-auto rounded-[4px] p-1 text-[#52524e] hover:bg-rose-50 hover:text-rose-700 dark:text-[#a8a8a0] dark:hover:bg-rose-950/40 dark:hover:text-rose-300 transition-colors cursor-pointer"
          >
            <EyeOff className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
