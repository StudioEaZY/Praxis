import React, { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { Check, Copy } from 'lucide-react';
import { praxisVars } from '@praxis/themes/tokens.stylex';

const styles = stylex.create({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    fontSize: '13.5px',
    lineHeight: 1.65,
    color: praxisVars.textPrimary,
  },
  h1: {
    margin: '6px 0 2px',
    fontSize: '22px',
    fontWeight: 700,
    letterSpacing: '-0.02em',
    color: praxisVars.textPrimary,
  },
  h2: {
    margin: '14px 0 4px',
    fontSize: '17px',
    fontWeight: 700,
    letterSpacing: '-0.015em',
    color: praxisVars.textPrimary,
    paddingBottom: '6px',
    borderBottomWidth: '1px',
    borderBottomStyle: 'solid',
    borderBottomColor: praxisVars.borderSubtle,
  },
  h3: {
    margin: '10px 0 2px',
    fontSize: '14.5px',
    fontWeight: 600,
    color: praxisVars.textPrimary,
  },
  h4: {
    margin: '8px 0 2px',
    fontSize: '13.5px',
    fontWeight: 600,
    color: praxisVars.textSecondary,
  },
  p: {
    margin: 0,
    color: praxisVars.textSecondary,
  },
  blockquote: {
    margin: 0,
    padding: '10px 14px',
    borderLeftWidth: '3px',
    borderLeftStyle: 'solid',
    borderLeftColor: praxisVars.accentPrimary,
    backgroundColor: praxisVars.surfaceInset,
    borderRadius: '0 8px 8px 0',
    color: praxisVars.textSecondary,
    fontSize: '13px',
  },
  codeWrap: {
    position: 'relative',
    borderRadius: praxisVars.radiusControl,
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    overflow: 'hidden',
  },
  codeHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingInline: '12px',
    paddingBlock: '5px',
    borderBottomWidth: '1px',
    borderBottomStyle: 'solid',
    borderBottomColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceElevated,
    fontSize: '10.5px',
    fontFamily: praxisVars.fontMono,
    color: praxisVars.textMuted,
  },
  copyBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    fontSize: '10.5px',
    fontFamily: praxisVars.fontMono,
    cursor: 'pointer',
    padding: '2px 5px',
    borderRadius: '4px',
    ':hover': {
      color: praxisVars.textPrimary,
      backgroundColor: praxisVars.surfaceInset,
    },
  },
  pre: {
    margin: 0,
    padding: '12px 14px',
    overflowX: 'auto',
    fontFamily: praxisVars.fontMono,
    fontSize: '12px',
    lineHeight: 1.55,
    color: praxisVars.textPrimary,
  },
  inlineCode: {
    fontFamily: praxisVars.fontMono,
    fontSize: '12px',
    paddingInline: '5px',
    paddingBlock: '1px',
    borderRadius: '4px',
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    color: praxisVars.textPrimary,
  },
  ul: {
    margin: 0,
    paddingLeft: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    color: praxisVars.textSecondary,
  },
  tableWrap: {
    overflowX: 'auto',
    borderRadius: praxisVars.radiusControl,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '12.5px',
  },
  th: {
    textAlign: 'left',
    padding: '8px 10px',
    backgroundColor: praxisVars.surfaceInset,
    borderBottomWidth: '1px',
    borderBottomStyle: 'solid',
    borderBottomColor: praxisVars.borderStrong,
    color: praxisVars.textPrimary,
    fontWeight: 600,
  },
  td: {
    padding: '7px 10px',
    borderBottomWidth: '1px',
    borderBottomStyle: 'solid',
    borderBottomColor: praxisVars.borderSubtle,
    color: praxisVars.textSecondary,
  },
  hr: {
    borderWidth: 0,
    height: '1px',
    backgroundColor: praxisVars.borderSubtle,
    marginBlock: '4px',
  },
});

function renderInline(text: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const tokenRegex = /(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code key={key++} {...stylex.props(styles.inlineCode)}>
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong key={key++} style={{ color: 'var(--praxis-text-primary)', fontWeight: 600 }}>
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith('[')) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const isHttp = /^https?:\/\//i.test(linkMatch[2]);
        nodes.push(
          <a
            key={key++}
            href={linkMatch[2]}
            target={isHttp ? '_blank' : undefined}
            rel={isHttp ? 'noreferrer' : undefined}
            style={{ color: 'var(--praxis-accent-primary)', textDecoration: 'underline' }}
          >
            {linkMatch[1]}
          </a>,
        );
      } else {
        nodes.push(token);
      }
    }
    lastIndex = match.index + token.length;
  }
  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

function CodeBlock({ lang, code }: { lang: string; code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div {...stylex.props(styles.codeWrap)}>
      <div {...stylex.props(styles.codeHeader)}>
        <span>{lang || 'code'}</span>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 1200);
          }}
          {...stylex.props(styles.copyBtn)}
        >
          {copied ? <Check size={11} /> : <Copy size={11} />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre {...stylex.props(styles.pre)}>{code}</pre>
    </div>
  );
}

/**
 * Lightweight StyleX Markdown renderer for upstream Astryx docs & CLI guides.
 */
export function MarkdownView({ markdown }: { markdown: string }) {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i++;
      continue;
    }

    // Fenced code block
    if (line.trim().startsWith('```')) {
      const lang = line.trim().slice(3).trim();
      const buf: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        buf.push(lines[i]);
        i++;
      }
      i++; // closing fence
      blocks.push(<CodeBlock key={key++} lang={lang} code={buf.join('\n')} />);
      continue;
    }

    // Headings
    const hMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      const content = renderInline(hMatch[2]);
      if (level === 1) blocks.push(<h1 key={key++} {...stylex.props(styles.h1)}>{content}</h1>);
      else if (level === 2) blocks.push(<h2 key={key++} {...stylex.props(styles.h2)}>{content}</h2>);
      else if (level === 3) blocks.push(<h3 key={key++} {...stylex.props(styles.h3)}>{content}</h3>);
      else blocks.push(<h4 key={key++} {...stylex.props(styles.h4)}>{content}</h4>);
      i++;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,})$/.test(line.trim())) {
      blocks.push(<hr key={key++} {...stylex.props(styles.hr)} />);
      i++;
      continue;
    }

    // Blockquote
    if (line.trim().startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push(
        <blockquote key={key++} {...stylex.props(styles.blockquote)}>
          {renderInline(quoteLines.join(' '))}
        </blockquote>,
      );
      continue;
    }

    // Markdown table
    if (line.trim().startsWith('|') && i + 1 < lines.length && lines[i + 1].includes('---')) {
      const headerCells = line
        .split('|')
        .slice(1, -1)
        .map((c) => c.trim());
      i += 2; // skip header & separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(
          lines[i]
            .split('|')
            .slice(1, -1)
            .map((c) => c.trim()),
        );
        i++;
      }
      blocks.push(
        <div key={key++} {...stylex.props(styles.tableWrap)}>
          <table {...stylex.props(styles.table)}>
            <thead>
              <tr>
                {headerCells.map((hc, ci) => (
                  <th key={ci} {...stylex.props(styles.th)}>
                    {renderInline(hc)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td key={ci} {...stylex.props(styles.td)}>
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    // Lists
    if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
      const ordered = /^\s*\d+\./.test(line);
      const items: string[] = [];
      while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*([-*]|\d+\.)\s+/, ''));
        i++;
      }
      const Tag = ordered ? 'ol' : 'ul';
      blocks.push(
        <Tag key={key++} {...stylex.props(styles.ul)}>
          {items.map((it, idx) => (
            <li key={idx}>{renderInline(it)}</li>
          ))}
        </Tag>,
      );
      continue;
    }

    // Paragraph
    const para: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('>') &&
      !lines[i].trim().startsWith('|') &&
      !/^\s*([-*]|\d+\.)\s+/.test(lines[i])
    ) {
      para.push(lines[i].trim());
      i++;
    }
    blocks.push(
      <p key={key++} {...stylex.props(styles.p)}>
        {renderInline(para.join(' '))}
      </p>,
    );
  }

  return <div {...stylex.props(styles.root)}>{blocks}</div>;
}
