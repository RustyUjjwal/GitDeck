import { useEffect, useRef, useState } from 'react';

export type TransitionPhase = 'enter' | 'exit';

/**
 * Keeps a conditionally rendered overlay or popover mounted long enough for
 * its exit animation to complete before unmounting from the DOM.
 */
export function useAnimatedPresence(isOpen: boolean, exitMs = 140) {
  const [rendered, setRendered] = useState(isOpen);
  const [phase, setPhase] = useState<TransitionPhase>(isOpen ? 'enter' : 'exit');

  useEffect(() => {
    if (isOpen) {
      setRendered(true);
      setPhase('enter');
      return;
    }
    setPhase('exit');
    const timer = window.setTimeout(() => {
      setRendered(false);
    }, exitMs);
    return () => window.clearTimeout(timer);
  }, [exitMs, isOpen]);

  return { rendered, phase };
}

/**
 * Runs a crisp exit-then-enter transition whenever `value` changes, tracking
 * directional order (forward/backward) for sliding tabs and view modes.
 */
export function useViewTransition<T extends string>(
  value: T,
  order: readonly T[],
  exitMs = 110
) {
  const [displayValue, setDisplayValue] = useState<T>(value);
  const [phase, setPhase] = useState<TransitionPhase>('enter');
  const [direction, setDirection] = useState<1 | -1>(1);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (value === displayValue) {
      setPhase('enter');
      return;
    }

    const fromIdx = order.indexOf(displayValue);
    const toIdx = order.indexOf(value);
    const nextDir: 1 | -1 =
      fromIdx !== -1 && toIdx !== -1 ? (toIdx >= fromIdx ? 1 : -1) : 1;

    setDirection(nextDir);
    setPhase('exit');

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(() => {
      setDisplayValue(value);
      setPhase('enter');
      timerRef.current = null;
    }, exitMs);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [displayValue, exitMs, order, value]);

  return { displayValue, phase, direction };
}
