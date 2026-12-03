import { useCallback, useEffect, useRef, useState } from 'react';
import type React from 'react';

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
 * Enacts Praxis's universal reset gesture across continuous controls:
 * - Double-click (mouse)
 * - Alt+Click (desktop precision shortcut)
 * - Double-tap within 300ms (touch / mobile / touch-enabled desktops)
 */
export function useDoubleClickReset<T>(
  defaultValue: T,
  onReset: (val: T) => void,
  disabled = false,
): DoubleClickResetResult {
  const [justReset, setJustReset] = useState(false);
  const lastTapRef = useRef<number>(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const triggerReset = useCallback(() => {
    if (disabled) return;
    onReset(defaultValue);
    setJustReset(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setJustReset(false), 850);
  }, [defaultValue, disabled, onReset]);

  const onDoubleClick = useCallback(
    (e: React.SyntheticEvent) => {
      e.stopPropagation();
      triggerReset();
    },
    [triggerReset],
  );

  const onClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.altKey) {
        e.preventDefault();
        e.stopPropagation();
        triggerReset();
      }
    },
    [triggerReset],
  );

  const onTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      const now = Date.now();
      if (now - lastTapRef.current < 300 && e.changedTouches.length === 1) {
        triggerReset();
        lastTapRef.current = 0;
      } else {
        lastTapRef.current = now;
      }
    },
    [triggerReset],
  );

  return {
    justReset,
    triggerReset,
    resetHandlers: { onDoubleClick, onClick, onTouchEnd },
  };
}
