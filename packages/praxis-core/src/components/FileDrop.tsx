import React, { useEffect, useRef, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { FileUp, Image as ImageIcon, X } from 'lucide-react';
import { praxisVars } from '@praxis/themes/tokens.stylex';

export interface FileDropValue {
  name: string;
  sizeLabel: string;
  previewUrl?: string;
}

const styles = stylex.create({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    width: '100%',
  },
  dropzone: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    minHeight: '112px',
    padding: '14px',
    borderRadius: praxisVars.radiusPanel,
    borderWidth: '1px',
    borderStyle: 'dashed',
    borderColor: praxisVars.borderStrong,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textSecondary,
    cursor: 'pointer',
    textAlign: 'center',
    transitionProperty: 'border-color, background-color',
    transitionDuration: '120ms',
    ':hover': {
      borderColor: praxisVars.accentPrimary,
      backgroundColor: praxisVars.surfaceElevated,
    },
  },
  dropzoneActive: {
    borderColor: praxisVars.accentPrimary,
    backgroundColor: praxisVars.accentSoft,
  },
  fileCard: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '10px',
    padding: '8px 10px',
    borderRadius: praxisVars.radiusControl,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
  },
  thumb: {
    width: '40px',
    height: '40px',
    borderRadius: praxisVars.radiusInner,
    objectFit: 'cover',
    backgroundColor: praxisVars.surfacePanel,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    display: 'grid',
    placeItems: 'center',
    flexShrink: 0,
    overflow: 'hidden',
  },
  clearBtn: {
    width: '24px',
    height: '24px',
    borderRadius: praxisVars.radiusInner,
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textMuted,
    display: 'grid',
    placeItems: 'center',
    cursor: 'pointer',
    ':hover': {
      backgroundColor: praxisVars.surfaceElevated,
      color: praxisVars.textPrimary,
    },
  },
  presets: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '6px',
    fontSize: '11px',
    color: praxisVars.textMuted,
  },
  presetBtn: {
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    borderRadius: praxisVars.radiusInner,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textSecondary,
    fontSize: '11px',
    padding: '3px 7px',
    cursor: 'pointer',
    ':hover': {
      borderColor: praxisVars.borderStrong,
      color: praxisVars.textPrimary,
    },
  },
});

export interface FileDropProps {
  accept?: string;
  value?: FileDropValue | null;
  onChange?: (next: FileDropValue | null) => void;
}

/**
 * (NEW) Praxis FileDrop (modeled on Toolcraft FileDropControl & ImagePicker):
 * Accessible drag-and-drop asset/texture loader with image thumbnail preview & instant sample presets.
 */
export function FileDrop({
  accept = 'image/*,.obj,.glb',
  value,
  onChange,
}: FileDropProps) {
  const [internal, setInternal] = useState<FileDropValue | null>(null);
  const [draggingOver, setDraggingOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const objectUrlRef = useRef<string | null>(null);

  const current = value !== undefined ? value : internal;

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    };
  }, []);

  const setFile = (next: FileDropValue | null) => {
    if (value === undefined) setInternal(next);
    onChange?.(next);
  };

  const handleFiles = (files: FileList | null) => {
    const file = files?.[0];
    if (!file) return;
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
    let previewUrl: string | undefined;
    if (file.type.startsWith('image/')) {
      previewUrl = URL.createObjectURL(file);
      objectUrlRef.current = previewUrl;
    }
    const kb = Math.max(1, Math.round(file.size / 1024));
    setFile({ name: file.name, sizeLabel: `${kb} KB`, previewUrl });
  };

  return (
    <div {...stylex.props(styles.root)}>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        style={{ display: 'none' }}
        onChange={(e) => handleFiles(e.target.files)}
      />

      {current ? (
        <div {...stylex.props(styles.fileCard)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
            <div {...stylex.props(styles.thumb)}>
              {current.previewUrl ? (
                <img src={current.previewUrl} alt={current.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <ImageIcon size={16} color="var(--praxis-text-muted)" />
              )}
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--praxis-text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {current.name}
              </div>
              <div style={{ fontSize: 11, fontFamily: 'var(--praxis-font-mono)', color: 'var(--praxis-text-muted)' }}>
                {current.sizeLabel}
              </div>
            </div>
          </div>

          <button
            type="button"
            aria-label="Remove uploaded file"
            onClick={() => setFile(null)}
            {...stylex.props(styles.clearBtn)}
          >
            <X size={14} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDraggingOver(true);
          }}
          onDragLeave={() => setDraggingOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDraggingOver(false);
            handleFiles(e.dataTransfer.files);
          }}
          {...stylex.props(styles.dropzone, draggingOver && styles.dropzoneActive)}
        >
          <FileUp size={18} />
          <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--praxis-text-primary)' }}>
            Drop texture or asset here
          </span>
          <span style={{ fontSize: 11, color: 'var(--praxis-text-muted)' }}>
            Click to browse ({accept})
          </span>
        </button>
      )}

      <div {...stylex.props(styles.presets)}>
        <span>Quick load:</span>
        <div style={{ display: 'flex', gap: 4 }}>
          <button
            type="button"
            onClick={() => setFile({ name: 'praxis-icon-texture.png', sizeLabel: '142 KB', previewUrl: '/praxis-icon.png' })}
            {...stylex.props(styles.presetBtn)}
          >
            Praxis Chrome
          </button>
          <button
            type="button"
            onClick={() => setFile({ name: 'brushed-titanium.hdr', sizeLabel: '2.4 MB' })}
            {...stylex.props(styles.presetBtn)}
          >
            HDRI Map
          </button>
        </div>
      </div>
    </div>
  );
}
