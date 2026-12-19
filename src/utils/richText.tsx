import type { ReactNode } from 'react';

function renderInlineBold(text: string, keyPrefix: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={`${keyPrefix}-b-${idx}`} className="font-bold text-[var(--color-foreground)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={`${keyPrefix}-t-${idx}`}>{part}</span>;
  });
}

type Block =
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'p'; lines: string[] };

const BULLET_RE = /^\s*[-*•]\s+(.*)$/;
const NUMBERED_RE = /^\s*\d+\.\s+(.*)$/;

function parseBlocks(text: string): Block[] {
  const rawLines = text.replace(/\r\n/g, '\n').split('\n');
  const blocks: Block[] = [];

  for (const line of rawLines) {
    const bulletMatch = line.match(BULLET_RE);
    if (bulletMatch) {
      const last = blocks[blocks.length - 1];
      if (last && last.type === 'ul') {
        last.items.push(bulletMatch[1]);
      } else {
        blocks.push({ type: 'ul', items: [bulletMatch[1]] });
      }
      continue;
    }

    const numMatch = line.match(NUMBERED_RE);
    if (numMatch) {
      const last = blocks[blocks.length - 1];
      if (last && last.type === 'ol') {
        last.items.push(numMatch[1]);
      } else {
        blocks.push({ type: 'ol', items: [numMatch[1]] });
      }
      continue;
    }

    if (line.trim() === '') {
      const last = blocks[blocks.length - 1];
      if (last && last.type === 'p' && last.lines.length > 0) {
        blocks.push({ type: 'p', lines: [] });
      }
      continue;
    }

    const last = blocks[blocks.length - 1];
    if (last && last.type === 'p') {
      last.lines.push(line);
    } else {
      blocks.push({ type: 'p', lines: [line] });
    }
  }

  return blocks.filter((b) => (b.type === 'p' ? b.lines.length > 0 : b.items.length > 0));
}

export function RichDuaText({ text, className = '' }: { text: string; className?: string }) {
  const blocks = parseBlocks(text);

  if (blocks.length === 0) return null;

  return (
    <div className={`space-y-1.5 text-[13px] font-medium leading-relaxed text-[var(--color-foreground)] ${className}`}>
      {blocks.map((block, bIdx) => {
        if (block.type === 'ul') {
          return (
            <ul key={`ul-${bIdx}`} className="list-disc space-y-1 pl-5">
              {block.items.map((item, iIdx) => (
                <li key={`uli-${bIdx}-${iIdx}`}>{renderInlineBold(item, `ul-${bIdx}-${iIdx}`)}</li>
              ))}
            </ul>
          );
        }

        if (block.type === 'ol') {
          return (
            <ol key={`ol-${bIdx}`} className="list-decimal space-y-1 pl-5">
              {block.items.map((item, iIdx) => (
                <li key={`oli-${bIdx}-${iIdx}`}>{renderInlineBold(item, `ol-${bIdx}-${iIdx}`)}</li>
              ))}
            </ol>
          );
        }

        return (
          <p key={`p-${bIdx}`} className="whitespace-pre-line">
            {block.lines.map((line, lIdx) => (
              <span key={`pl-${bIdx}-${lIdx}`}>
                {lIdx > 0 && <br />}
                {renderInlineBold(line, `p-${bIdx}-${lIdx}`)}
              </span>
            ))}
          </p>
        );
      })}
    </div>
  );
}

export interface TextEditResult {
  value: string;
  selectionStart: number;
  selectionEnd: number;
}

export function applyBoldFormat(
  textarea: HTMLTextAreaElement,
  currentValue: string
): TextEditResult {
  const start = textarea.selectionStart ?? currentValue.length;
  const end = textarea.selectionEnd ?? currentValue.length;
  const selected = currentValue.slice(start, end);

  if (selected.length > 0) {
    const wrapped =
      selected.startsWith('**') && selected.endsWith('**') && selected.length > 4
        ? selected.slice(2, -2)
        : `**${selected}**`;
    const next = currentValue.slice(0, start) + wrapped + currentValue.slice(end);
    return {
      value: next,
      selectionStart: start,
      selectionEnd: start + wrapped.length
    };
  }

  const placeholder = '**bold text**';
  const next = currentValue.slice(0, start) + placeholder + currentValue.slice(end);
  return {
    value: next,
    selectionStart: start + 2,
    selectionEnd: start + placeholder.length - 2
  };
}

function prefixSelectedLines(
  textarea: HTMLTextAreaElement,
  currentValue: string,
  kind: 'bullet' | 'number'
): TextEditResult {
  const start = textarea.selectionStart ?? currentValue.length;
  const end = textarea.selectionEnd ?? currentValue.length;
  const lineStart = currentValue.lastIndexOf('\n', Math.max(0, start - 1)) + 1;
  const lineEndRaw = currentValue.indexOf('\n', end);
  const lineEnd = lineEndRaw === -1 ? currentValue.length : lineEndRaw;

  const segment = currentValue.slice(lineStart, lineEnd);
  const lines = segment.length === 0 ? [''] : segment.split('\n');

  const transformed = lines.map((line, idx) => {
    const stripped = line.replace(/^\s*(?:[-*•]|\d+\.)\s+/, '');
    if (kind === 'bullet') {
      return `- ${stripped}`;
    }
    return `${idx + 1}. ${stripped}`;
  });

  const replacement = transformed.join('\n');
  const next = currentValue.slice(0, lineStart) + replacement + currentValue.slice(lineEnd);
  return {
    value: next,
    selectionStart: lineStart + replacement.length,
    selectionEnd: lineStart + replacement.length
  };
}

export function applyBulletList(
  textarea: HTMLTextAreaElement,
  currentValue: string
): TextEditResult {
  return prefixSelectedLines(textarea, currentValue, 'bullet');
}

export function applyNumberedList(
  textarea: HTMLTextAreaElement,
  currentValue: string
): TextEditResult {
  return prefixSelectedLines(textarea, currentValue, 'number');
}
