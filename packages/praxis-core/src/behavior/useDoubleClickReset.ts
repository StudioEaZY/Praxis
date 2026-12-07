import { useCallback, useEffect, useRef, useState } from 'react';
import type React from 'react';
import { usePraxisContext } from './PraxisProvider.tsx';

export interface DoubleClickResetResult {
  justReset: boolean;
  triggerReset: () => void;
  resetHandlers: {
    onDoubleClick: (e: React.SyntheticEvent) => void;
    onClick: (e: React.MouseEvent) => void;
    onTouchEnd: (e: React.TouchEvent) => void;
  };
}

/**
 * Enacts Praxis's configurable reset gesture across continuous controls:
 * - Honors `resetGesture` from the active PraxisBehaviorTraits ('both' | 'double-click' | 'alt-click' | 'double-tap' | 'none')
 */
export function useDoubleClickReset<T>(
  defaultValue: T,
  onReset: (val: T) => void,
  disabled = false,
): DoubleClickResetResult {
  const { resetGesture } = usePraxisContext();
  const [justReset, setJustReset] = useState(false);
  const lastTapRef = useRef<number>(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const triggerReset = useCallback(() => {
    if (disabled || resetGesture === 'none') return;
    onReset(defaultValue);
    setJustReset(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setJustReset(false), 850);
  }, [defaultValue, disabled, onReset, resetGesture]);

  const onDoubleClick = useCallback(
    (e: React.SyntheticEvent) => {
      if (resetGesture !== 'both' && resetGesture !== 'double-click') return;
      e.stopPropagation();
      triggerReset();
    },
    [resetGesture, triggerReset],
  );

  const onClick = useCallback(
    (e: React.MouseEvent) => {
      if (resetGesture !== 'both' && resetGesture !== 'alt-click') return;
      if (e.altKey) {
        e.preventDefault();
        e.stopPropagation();
        triggerReset();
      }
    },
    [resetGesture, triggerReset],
  );

  const onTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (resetGesture !== 'both' && resetGesture !== 'double-tap') return;
      const now = Date.now();
      if (now - lastTapRef.current < 300 && e.changedTouches.length === 1) {
        triggerReset();
        lastTapRef.current = 0;
      } else {
        lastTapRef.current = now;
      }
    },
    [resetGesture, triggerReset],
  );

  return {
    justReset,
    triggerReset,
    resetHandlers: { onDoubleClick, onClick, onTouchEnd },
  };
}
