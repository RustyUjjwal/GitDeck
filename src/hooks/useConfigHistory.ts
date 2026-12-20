import { useCallback, useRef, useState } from 'react';
import { MixtapeConfig } from '../types/studio';

const MAX_HISTORY_ENTRIES = 40;
const COALESCE_WINDOW_MS = 500;

interface HistoryState {
  past: MixtapeConfig[];
  present: MixtapeConfig;
  future: MixtapeConfig[];
}

export interface UpdateConfigOptions {
  /** Skip coalescing window and force a distinct undo checkpoint. */
  immediate?: boolean;
  /** Replace present config without adding an undo entry (e.g. initial load). */
  silent?: boolean;
}

export function useConfigHistory(getInitialState: () => MixtapeConfig) {
  const [history, setHistory] = useState<HistoryState>(() => ({
    past: [],
    present: getInitialState(),
    future: [],
  }));
  const lastUpdateRef = useRef<{ time: number; coalesced: boolean }>({
    time: 0,
    coalesced: false,
  });

  const setConfig = useCallback(
    (
      updater: MixtapeConfig | ((prev: MixtapeConfig) => MixtapeConfig),
      options?: UpdateConfigOptions
    ) => {
      const now = Date.now();
      setHistory((prev) => {
        const next = typeof updater === 'function' ? updater(prev.present) : updater;
        if (next === prev.present) return prev;

        if (options?.silent) {
          lastUpdateRef.current = { time: 0, coalesced: false };
          return { ...prev, present: next };
        }

        const shouldCoalesce =
          !options?.immediate &&
          lastUpdateRef.current.time > 0 &&
          now - lastUpdateRef.current.time < COALESCE_WINDOW_MS &&
          prev.past.length > 0;

        lastUpdateRef.current = { time: now, coalesced: shouldCoalesce };

        if (shouldCoalesce) {
          return {
            past: prev.past,
            present: next,
            future: [],
          };
        }

        const nextPast =
          prev.past.length >= MAX_HISTORY_ENTRIES
            ? [...prev.past.slice(prev.past.length - MAX_HISTORY_ENTRIES + 1), prev.present]
            : [...prev.past, prev.present];

        return {
          past: nextPast,
          present: next,
          future: [],
        };
      });
    },
    []
  );

  const commitConfig = useCallback(
    (updater: MixtapeConfig | ((prev: MixtapeConfig) => MixtapeConfig)) => {
      setConfig(updater, { immediate: true });
    },
    [setConfig]
  );

  const undo = useCallback(() => {
    lastUpdateRef.current = { time: 0, coalesced: false };
    setHistory((prev) => {
      if (prev.past.length === 0) return prev;
      const previous = prev.past[prev.past.length - 1];
      return {
        past: prev.past.slice(0, -1),
        present: previous,
        future: [prev.present, ...prev.future].slice(0, MAX_HISTORY_ENTRIES),
      };
    });
  }, []);

  const redo = useCallback(() => {
    lastUpdateRef.current = { time: 0, coalesced: false };
    setHistory((prev) => {
      if (prev.future.length === 0) return prev;
      const next = prev.future[0];
      return {
        past: [...prev.past, prev.present].slice(-MAX_HISTORY_ENTRIES),
        present: next,
        future: prev.future.slice(1),
      };
    });
  }, []);

  const clearHistory = useCallback(() => {
    lastUpdateRef.current = { time: 0, coalesced: false };
    setHistory((prev) => ({
      past: [],
      present: prev.present,
      future: [],
    }));
  }, []);

  return {
    config: history.present,
    setConfig,
    commitConfig,
    undo,
    redo,
    clearHistory,
    canUndo: history.past.length > 0,
    canRedo: history.future.length > 0,
    undoCount: history.past.length,
    redoCount: history.future.length,
  };
}
