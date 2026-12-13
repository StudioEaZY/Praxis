import { useEffect, useRef, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { praxisVars } from '@praxis/themes/tokens.stylex';

const exitExpand = stylex.keyframes({
  '0%': {
    transform: 'translateY(-50%) scaleY(1)',
    opacity: 1,
  },
  '55%': {
    transform: 'translateY(-50%) scaleY(2.1)',
    opacity: 0.9,
  },
  '100%': {
    transform: 'translateY(-50%) scaleY(2.25)',
    opacity: 0,
  },
});

const enterShrink = stylex.keyframes({
  '0%': {
    transform: 'translateY(-50%) scaleY(2.15)',
    opacity: 0,
  },
  '28%': {
    transform: 'translateY(-50%) scaleY(2.05)',
    opacity: 1,
  },
  '100%': {
    transform: 'translateY(-50%) scaleY(1)',
    opacity: 1,
  },
});

const styles = stylex.create({
  pillBase: {
    position: 'absolute',
    left: '1px',
    top: '50%',
    width: '3px',
    height: '34%',
    minHeight: '12px',
    maxHeight: '16px',
    borderRadius: '9999px',
    backgroundColor: praxisVars.accentPrimary,
    pointerEvents: 'none',
    transformOrigin: 'center center',
    transform: 'translateY(-50%) scaleY(1)',
  },
  pillEntering: {
    animationName: enterShrink,
    animationDuration: '340ms',
    animationTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
    animationFillMode: 'forwards',
  },
  pillExiting: {
    animationName: exitExpand,
    animationDuration: '240ms',
    animationTimingFunction: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
    animationFillMode: 'forwards',
  },
});

export interface FluentSelectionIndicatorProps {
  active: boolean;
}

type IndicatorPhase = 'idle' | 'entering' | 'exiting';

/**
 * Windows 11 / Fluent 2 vertical left-edge selection pill (~3px wide × ~34% height)
 * with connected exit-expand & enter-shrink animation on selection change.
 */
export function FluentSelectionIndicator({ active }: FluentSelectionIndicatorProps) {
  const [mounted, setMounted] = useState(active);
  const [phase, setPhase] = useState<IndicatorPhase>('idle');
  const prevActiveRef = useRef(active);

  useEffect(() => {
    const prev = prevActiveRef.current;
    prevActiveRef.current = active;

    if (active === prev) return;

    if (active) {
      setMounted(true);
      setPhase('entering');
      const timer = window.setTimeout(() => {
        setPhase('idle');
      }, 360);
      return () => window.clearTimeout(timer);
    }

    setMounted(true);
    setPhase('exiting');
    const timer = window.setTimeout(() => {
      setMounted(false);
      setPhase('idle');
    }, 250);
    return () => window.clearTimeout(timer);
  }, [active]);

  if (!mounted) return null;

  return (
    <span
      aria-hidden="true"
      {...stylex.props(
        styles.pillBase,
        phase === 'entering' && styles.pillEntering,
        phase === 'exiting' && styles.pillExiting,
      )}
    />
  );
}
