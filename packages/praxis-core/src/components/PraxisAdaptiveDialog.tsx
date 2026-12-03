import React from 'react';
import * as stylex from '@stylexjs/stylex';
import { X } from 'lucide-react';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../behavior/usePraxisBehavior.ts';
import { mergeSx } from '../utils/mergeSx.ts';

const styles = stylex.create({
  backdrop: {
    position: 'fixed',
    inset: 0,
    zIndex: 80,
    backgroundColor: 'rgba(8, 10, 14, 0.62)',
    backdropFilter: 'blur(6px)',
    display: 'flex',
    padding: '16px',
  },
  backdropModal: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  backdropSheet: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    padding: 0,
  },
  surface: {
    width: '100%',
    maxWidth: '460px',
    backgroundColor: praxisVars.surfacePanel,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
    boxShadow: '0 24px 64px rgba(0, 0, 0, 0.48)',
    overflow: 'hidden',
  },
  modalSurface: {
    borderRadius: praxisVars.radiusPanel,
  },
  sheetSurface: {
    maxWidth: '540px',
    borderTopLeftRadius: '24px',
    borderTopRightRadius: '24px',
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    paddingBottom: '12px',
  },
  dragHandle: {
    width: '40px',
    height: '4px',
    borderRadius: '9999px',
    backgroundColor: praxisVars.borderStrong,
    marginInline: 'auto',
    marginTop: '10px',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingInline: '16px',
    paddingBlock: '12px',
    borderBottomWidth: '1px',
    borderBottomStyle: 'solid',
    borderBottomColor: praxisVars.borderSubtle,
  },
  title: {
    fontSize: '14px',
    fontWeight: 600,
    color: praxisVars.textPrimary,
  },
  closeBtn: {
    width: '28px',
    height: '28px',
    borderRadius: '6px',
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    display: 'grid',
    placeItems: 'center',
    cursor: 'pointer',
  },
  body: {
    padding: '16px',
    color: praxisVars.textPrimary,
    fontSize: '13px',
  },
});

export interface PraxisAdaptiveDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  children: React.ReactNode;
}

/**
 * Behavioral Dialog / BottomSheet morpher:
 * Renders a centered floating window on Desktop/wide Web and automatically transforms
 * into a thumb-reachable slide-up BottomSheet on Mobile & compact touch Web.
 */
export function PraxisAdaptiveDialog({
  isOpen,
  onOpenChange,
  title,
  children,
}: PraxisAdaptiveDialogProps) {
  const { dialogPresentation } = usePraxisBehavior();
  if (!isOpen) return null;

  const isSheet = dialogPresentation === 'bottom-sheet';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={() => onOpenChange(false)}
      {...stylex.props(styles.backdrop, isSheet ? styles.backdropSheet : styles.backdropModal)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        {...mergeSx(
          stylex.props(styles.surface, isSheet ? styles.sheetSurface : styles.modalSurface),
          'praxis-noise-subtle',
        )}
      >
        {isSheet && <div {...stylex.props(styles.dragHandle)} />}
        <div {...stylex.props(styles.header)}>
          <span {...stylex.props(styles.title)}>{title}</span>
          <button
            type="button"
            aria-label="Close"
            onClick={() => onOpenChange(false)}
            {...stylex.props(styles.closeBtn)}
          >
            <X size={15} />
          </button>
        </div>
        <div {...stylex.props(styles.body)}>{children}</div>
      </div>
    </div>
  );
}
