import React from 'react';
import {
  ChevronDown,
  ChevronUp,
  Download,
  EyeOff,
  GripVertical,
  Pencil,
} from 'lucide-react';
import { EditorTab } from '../../types/studio';

export function inferEditorTabForCard(filename: string): EditorTab {
  const lower = filename.toLowerCase();
  if (
    /(tracks|projects|missions|arcs|heists|circuits|folders|pressings|quests|dispatches|complications|plates|modules|specimens|reels|passes|stations|moons|cards|constellation|sequence|spine)\.svg$/.test(
      lower
    )
  ) {
    return 'tracks';
  }
  if (
    /(genres|loadout|abilities|skills|compounds|memory|grooves|attributes|index|subsystems|gears|pigments|materials|flora|grading|routes|lines|planets|powers|bus|spectrum|elements)\.svg$/.test(
      lower
    )
  ) {
    return 'genres';
  }
  if (
    /(equalizer|activity|stats|career|wanted|season|disk|spins|chronicle|almanac|telemetry|chronograph|seasons|schedule|bloom|cuts|logbook|timetable|orbit-log|pulse|episodes|momentum|energy)\.svg$/.test(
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
}

interface InteractivePreviewCardProps {
  filename: string;
  src: string;
  alt: string;
  title: string;
  canMoveUp: boolean;
  canMoveDown: boolean;
  actions: PreviewCardActions;
}

export const InteractivePreviewCard: React.FC<InteractivePreviewCardProps> = ({
  filename,
  src,
  alt,
  title,
  canMoveUp,
  canMoveDown,
  actions,
}) => {
  const isDragged = actions.draggedFile === filename;
  const isDragOver = actions.dragOverFile === filename && actions.draggedFile !== filename;

  return (
    <div
      draggable
      onDragStart={(e) => {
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
      className={`group relative rounded-lg transition-opacity ${
        isDragged ? 'opacity-50' : ''
      } ${isDragOver ? 'ring-2 ring-sky-400 ring-offset-2 ring-offset-transparent' : ''}`}
    >
      <div
        className={`relative rounded-lg will-change-transform ${
          isDragged ? '' : 'preview-card-lift'
        }`}
      >
        <div
          className={`relative rounded-lg will-change-transform ${
            isDragged ? '' : 'preview-card-bob'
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

          {/* Hover & focus-within floating card action toolbar (compactly accessible on mobile) */}
          <div className="pointer-events-auto lg:pointer-events-none opacity-95 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100 transition-opacity duration-200 absolute top-1.5 right-1.5 sm:top-2 sm:right-2 z-10 flex items-center gap-0.5 sm:gap-1 rounded-lg border border-slate-200/95 bg-white/95 dark:border-slate-700/90 dark:bg-[#0d1117]/95 px-1 sm:px-1.5 py-0.5 sm:py-1 shadow-lg backdrop-blur-xs">
            <span
              className="hidden sm:inline-flex pointer-events-auto items-center px-1 text-slate-400 cursor-grab active:cursor-grabbing"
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
              className="pointer-events-auto rounded p-1 text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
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
              className="pointer-events-auto rounded p-1 text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              <ChevronDown className="h-3.5 w-3.5" />
            </button>

            <span className="h-3.5 w-px bg-slate-200 dark:bg-slate-700/80 mx-0.5" aria-hidden="true" />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                actions.onEditCard(filename);
              }}
              title={`Edit ${title}`}
              aria-label={`Edit ${title}`}
              className="pointer-events-auto inline-flex items-center gap-1 rounded px-1.5 py-1 text-[11px] font-medium text-sky-600 hover:bg-sky-50 hover:text-sky-700 dark:text-sky-300 dark:hover:bg-slate-800 dark:hover:text-sky-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Pencil className="h-3 w-3" />
              Edit
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                actions.onDownloadCard(filename);
              }}
              title={`Download ${filename}`}
              aria-label={`Download ${filename}`}
              className="pointer-events-auto rounded p-1 text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white transition-colors cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                actions.onHideCard(filename);
              }}
              title={`Hide ${title}`}
              aria-label={`Hide ${title}`}
              className="pointer-events-auto rounded p-1 text-slate-600 hover:bg-rose-50 hover:text-rose-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-rose-300 transition-colors cursor-pointer"
            >
              <EyeOff className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
