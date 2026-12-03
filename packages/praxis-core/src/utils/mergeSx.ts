import type React from 'react';

export function mergeSx(
  sx: { className?: string; style?: React.CSSProperties },
  extraClass?: string,
  extraStyle?: React.CSSProperties,
): { className?: string; style?: React.CSSProperties } {
  const className = [sx.className, extraClass].filter(Boolean).join(' ') || undefined;
  const style = extraStyle ? { ...sx.style, ...extraStyle } : sx.style;
  return { className, style };
}
