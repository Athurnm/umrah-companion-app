import type {
  BulkParseResult,
  BulkParseTarget,
  PackingCategory,
  ParsedDuaTitipanDraft,
  ParsedPackingDraft,
  ParsedTitipanDraft
} from '../types';

const PERSONAL_PREFIX_RE =
  /^(?:doa\s+pribadi|catatan\s+pribadi|doaku|untuk\s+diri\s+sendiri|my\s+du'?a|personal\s+du'?a|personal\s+note|personal|myself|self|me|saya|pribadi)\s*[:\-–—]?\s*(.*)$/i;

const DUA_PREFIX_RE = /^(?:titip\s+do'?a|do'?a\s+dari|do'?a|prayer(?:\s+request)?)\s*[:\-–—]?\s*(.+)$/i;
const OLEH_PREFIX_RE = /^(?:oleh[\s-]*oleh|titipan|souvenir|beli)\s*[:\-–—]?\s*(.+)$/i;
const PACKING_PREFIX_RE = /^(?:packing|bawa|pack|checklist|masukkan\s+koper)\s*[:\-–—]?\s*(.+)$/i;

const PERSONAL_SENDER_WORDS = new Set([
  'me',
  'myself',
  'self',
  'my dua',
  "my du'a",
  'personal',
  'personal note',
  'saya',
  'pribadi',
  'diri sendiri',
  'catatan pribadi',
  'doa pribadi',
  'doaku'
]);

const QTY_RE =
  /\b(\d+\s*(?:kg|gr|gram|g|ml|l|liter|kotak|box|boxes|pcs|pc|pack|packs|bungkus|botol|set|sets|pasang|buah|biji|kantong|tote|x))\b/i;

const PAREN_QTY_RE = /\((\d+(?:\s*[a-zA-Z]+)?)\)\s*$/;

function isPersonalSender(raw: string, travelerName?: string): boolean {
  const clean = raw.trim().toLowerCase();
  if (!clean) return false;
  if (PERSONAL_SENDER_WORDS.has(clean)) return true;
  if (travelerName && travelerName.trim() && clean === travelerName.trim().toLowerCase()) {
    return true;
  }
  return false;
}

function stripLeadingNoise(text: string): string {
  return text
    .replace(/^assalamu'?alaikum[,\s!.warahmatullahiwabarokatuh]*/i, '')
    .replace(/^(?:tolong\s+beliin|titip\s+ya|jangan\s+lupa\s+bawa|please\s+bring|please\s+buy)\s+/i, '')
    .replace(/[\u2014\u2013]/g, '-')
    .trim();
}

export function inferPackingCategory(label: string): PackingCategory {
  const lower = label.toLowerCase();
  if (/(visa|passport|paspor|icv|nusuk|esim|sim|bank|sar|uang|print|booking|ticket|tiket|groom|potong kuku)/.test(lower)) {
    return 'pre-departure';
  }
  if (/(ihram|batik|seragam|putih|sabuk|belt|mukena|sarung|peci)/.test(lower)) {
    return 'uniforms-ihram';
  }
  if (/(sling|sandal bag|tas sandal|shoe bag|sajadah|tasbih|zamzam|spray|lip balm|tissue|tisu|wet wipe|masker)/.test(lower)) {
    return 'sling-bag';
  }
  if (/(kabin|cabin|carry|charger|adapter|power\s*bank|powerbank|kabel|cable|obat|med|paracetamol|oralit|neck pillow|bantal|100\s*ml|peniti|safety pin)/.test(lower)) {
    return 'cabin-bag';
  }
  if (/(gunting|scissors|clipper|koper|checked|jaket|jacket|hoodie|winter|thermal|sneaker|sepatu|laundry|hanger|tote|kaos kaki)/.test(lower)) {
    return 'checked-bag';
  }
  if (/(sudah beli|already bought|on hand|ready)/.test(lower)) {
    return 'already-bought';
  }
  return 'cabin-bag';
}

function parseOlehLine(line: string): ParsedTitipanDraft | null {
  const cleaned = stripLeadingNoise(line.replace(/^[-*•]\s*/, '').replace(/^\d+\.\s*/, ''));
  if (!cleaned) return null;

  let requester = 'General';
  let body = cleaned;

  const dashMatch = cleaned.match(/^([^-:]{1,40}?)\s*[-:]\s*(.+)$/);
  if (dashMatch && !/^\d+\s*(?:kg|pcs|box|kotak)/i.test(dashMatch[1])) {
    requester = dashMatch[1].trim();
    body = dashMatch[2].trim();
  }

  let qty = '1';
  const parenQty = body.match(PAREN_QTY_RE);
  if (parenQty) {
    qty = parenQty[1].trim();
    body = body.slice(0, parenQty.index).trim();
  } else {
    const qtyMatch = body.match(QTY_RE);
    if (qtyMatch) {
      qty = qtyMatch[1].trim();
      body = (body.slice(0, qtyMatch.index) + ' ' + body.slice((qtyMatch.index ?? 0) + qtyMatch[0].length))
        .replace(/\s+/g, ' ')
        .trim();
    }
  }

  const item = body.replace(/^[,.\-\s]+|[,.\-\s]+$/g, '').trim();
  if (!item) return null;
  return { requester, item, qty };
}

function parsePackingLine(line: string): ParsedPackingDraft | null {
  const cleaned = stripLeadingNoise(line.replace(/^[-*•]\s*/, '').replace(/^\d+\.\s*/, ''));
  if (!cleaned) return null;
  const colonMatch = cleaned.match(/^([^:]{2,30}):\s*(.+)$/);
  const content = colonMatch ? colonMatch[2].trim() : cleaned;
  const noteMatch = content.match(/\(([^)]+)\)\s*$/);
  const label = (noteMatch ? content.slice(0, noteMatch.index) : content).trim();
  const note = noteMatch ? noteMatch[1].trim() : undefined;
  if (!label) return null;
  return {
    category: inferPackingCategory(content),
    label,
    ...(note ? { note } : {})
  };
}

function parseDuaBlock(block: string, travelerName?: string): ParsedDuaTitipanDraft | null {
  const lines = block
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length === 0) return null;

  const first = lines[0];
  let requester = "Personal Du'a";
  let isSelf = false;
  let contentLines: string[] = [];

  const personalMatch = first.match(PERSONAL_PREFIX_RE);
  const duaHeaderMatch = first.match(DUA_PREFIX_RE);

  if (personalMatch) {
    isSelf = true;
    requester = "My Du'a";
    if (personalMatch[1]?.trim()) {
      contentLines.push(personalMatch[1].trim());
    }
    contentLines.push(...lines.slice(1));
  } else if (duaHeaderMatch) {
    const rest = duaHeaderMatch[1].trim();
    const senderSplit = rest.match(/^([^:\-]{1,40})\s*[:\-]\s*(.*)$/);
    if (senderSplit) {
      requester = senderSplit[1].trim();
      isSelf = isPersonalSender(requester, travelerName);
      if (senderSplit[2].trim()) {
        contentLines.push(senderSplit[2].trim());
      }
    } else if (lines.length > 1) {
      requester = rest;
      isSelf = isPersonalSender(requester, travelerName);
    } else {
      requester = "My Du'a";
      isSelf = true;
      contentLines.push(rest);
    }
    contentLines.push(...lines.slice(1));
  } else {
    const genericSender = first.match(/^([A-Za-z0-9\s'.]{1,40}):\s*(.*)$/);
    if (genericSender) {
      requester = genericSender[1].trim();
      isSelf = isPersonalSender(requester, travelerName);
      if (genericSender[2].trim()) {
        contentLines.push(genericSender[2].trim());
      }
      contentLines.push(...lines.slice(1));
    } else {
      requester = "My Du'a";
      isSelf = true;
      contentLines = lines;
    }
  }

  // Normalize numbered inline items like "1. Foo 2. Bar" -> separate lines
  const expanded: string[] = [];
  for (const line of contentLines) {
    const normalized = line.replace(/\s+(?=\d+\.\s+)/g, '\n');
    for (const part of normalized.split('\n')) {
      const trimmed = part.trim();
      if (trimmed) expanded.push(trimmed);
    }
  }

  const duaText = expanded.join('\n').trim();
  if (!duaText) return null;
  return { requester, duaText, isSelf };
}

function classifySingleLine(line: string): 'dua-titipan' | 'oleh-oleh' | 'packing' {
  if (PERSONAL_PREFIX_RE.test(line) || /^(?:titip\s+do'?a|do'?a\b|prayer\b)/i.test(line)) {
    return 'dua-titipan';
  }
  if (/^(?:oleh[\s-]*oleh|titipan|souvenir|beli)\b/i.test(line) || QTY_RE.test(line)) {
    return 'oleh-oleh';
  }
  if (
    /^(?:packing|bawa|pack|checklist|masukkan)\b/i.test(line) ||
    /(ihram|batik|kabin|cabin|koper|adapter|charger|powerbank|peniti|sandal|gunting|obat|masker|tisu|sajadah)/i.test(
      line
    )
  ) {
    return 'packing';
  }
  return 'dua-titipan';
}

/**
 * Deterministic offline fallback parser for Indonesian & English notes.
 * Runs 100% locally in the browser with zero network or API dependency.
 */
export function parseNotesOffline(
  rawText: string,
  target: BulkParseTarget,
  travelerName?: string
): BulkParseResult {
  const normalized = rawText.replace(/\r\n/g, '\n').replace(/[\u2014\u2013]/g, '-').trim();
  if (!normalized) {
    return { duaTitipan: [], titipan: [], packing: [] };
  }

  const duaTitipan: ParsedDuaTitipanDraft[] = [];
  const titipan: ParsedTitipanDraft[] = [];
  const packing: ParsedPackingDraft[] = [];

  if (target === 'dua-titipan') {
    const blocks = normalized
      .split(/\n{2,}/)
      .map((b) => b.trim())
      .filter(Boolean);
    for (const block of blocks) {
      const parsed = parseDuaBlock(block, travelerName);
      if (parsed) duaTitipan.push(parsed);
    }
    return { duaTitipan, titipan, packing };
  }

  if (target === 'oleh-oleh') {
    for (const rawLine of normalized.split('\n')) {
      const line = rawLine.trim();
      if (!line) continue;
      const stripped = line.replace(OLEH_PREFIX_RE, '$1').trim();
      const parsed = parseOlehLine(stripped);
      if (parsed) titipan.push(parsed);
    }
    return { duaTitipan, titipan, packing };
  }

  if (target === 'packing') {
    for (const rawLine of normalized.split('\n')) {
      const line = rawLine.trim();
      if (!line) continue;
      const stripped = line.replace(PACKING_PREFIX_RE, '$1').trim();
      const parsed = parsePackingLine(stripped);
      if (parsed) packing.push(parsed);
    }
    return { duaTitipan, titipan, packing };
  }

  // target === 'auto': group consecutive non-empty lines by detected category
  const blocks = normalized
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  for (const block of blocks) {
    const lines = block
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) continue;

    // If a block has mixed explicit line prefixes, process line by line
    const hasMixedPrefixes =
      lines.length > 1 && new Set(lines.map((l) => classifySingleLine(l))).size > 1;

    if (hasMixedPrefixes) {
      for (const line of lines) {
        const kind = classifySingleLine(line);
        if (kind === 'oleh-oleh') {
          const stripped = line.replace(OLEH_PREFIX_RE, '$1').trim();
          const p = parseOlehLine(stripped);
          if (p) titipan.push(p);
        } else if (kind === 'packing') {
          const stripped = line.replace(PACKING_PREFIX_RE, '$1').trim();
          const p = parsePackingLine(stripped);
          if (p) packing.push(p);
        } else {
          const d = parseDuaBlock(line, travelerName);
          if (d) duaTitipan.push(d);
        }
      }
      continue;
    }

    const kind = classifySingleLine(lines[0]);
    if (kind === 'oleh-oleh') {
      for (const line of lines) {
        const stripped = line.replace(OLEH_PREFIX_RE, '$1').trim();
        const p = parseOlehLine(stripped);
        if (p) titipan.push(p);
      }
    } else if (kind === 'packing') {
      for (const line of lines) {
        const stripped = line.replace(PACKING_PREFIX_RE, '$1').trim();
        const p = parsePackingLine(stripped);
        if (p) packing.push(p);
      }
    } else {
      const d = parseDuaBlock(block, travelerName);
      if (d) duaTitipan.push(d);
    }
  }

  return { duaTitipan, titipan, packing };
}
