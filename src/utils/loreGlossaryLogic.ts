import type { LoreGlossaryEntry } from '../data/loreGlossaryData';

export interface GlossaryTextSegment {
  kind: 'text' | 'coord' | 'glossary';
  content: string;
  entry?: LoreGlossaryEntry;
}

interface TermPattern {
  keywordLower: string;
  entry: LoreGlossaryEntry;
}

const ASCII_WORD_CHAR_RE = /[A-Za-z0-9']/;
const COORD_TOKEN_RE = /(\(\d{1,2}(?:\.\d+)?,\s*\d{1,2}(?:\.\d+)?\))/g;

function isValidBoundary(text: string, start: number, end: number): boolean {
  const prevChar = start > 0 ? text[start - 1] : '';
  const nextChar = end < text.length ? text[end] : '';

  if (prevChar && ASCII_WORD_CHAR_RE.test(prevChar)) {
    return false;
  }
  if (nextChar && ASCII_WORD_CHAR_RE.test(nextChar)) {
    return false;
  }
  return true;
}

export function buildSortedGlossaryPatterns(entries: LoreGlossaryEntry[]): TermPattern[] {
  const patterns: TermPattern[] = [];

  for (const entry of entries) {
    patterns.push({
      keywordLower: entry.term.toLowerCase(),
      entry,
    });
    if (entry.aliases) {
      for (const alias of entry.aliases) {
        patterns.push({
          keywordLower: alias.toLowerCase(),
          entry,
        });
      }
    }
  }

  patterns.sort((a, b) => b.keywordLower.length - a.keywordLower.length);
  return patterns;
}

function tokenizePlainTextWithGlossary(
  text: string,
  patterns: TermPattern[],
  seenEntryIds: Set<string>,
  dedupePerBlock: boolean
): GlossaryTextSegment[] {
  if (!text) return [];

  const lowerText = text.toLowerCase();
  const matches: { start: number; end: number; entry: LoreGlossaryEntry; content: string }[] = [];

  for (const pat of patterns) {
    const kw = pat.keywordLower;
    if (kw.length < 3) continue;
    if (dedupePerBlock && seenEntryIds.has(pat.entry.id)) continue;

    let searchFrom = 0;
    while (searchFrom < lowerText.length) {
      const idx = lowerText.indexOf(kw, searchFrom);
      if (idx === -1) break;

      const end = idx + kw.length;
      const overlaps = matches.some((m) => !(end <= m.start || idx >= m.end));
      if (!overlaps && isValidBoundary(text, idx, end)) {
        matches.push({
          start: idx,
          end,
          entry: pat.entry,
          content: text.slice(idx, end),
        });
        if (dedupePerBlock) {
          seenEntryIds.add(pat.entry.id);
          break;
        }
      }
      searchFrom = idx + 1;
    }
  }

  matches.sort((a, b) => a.start - b.start);

  if (matches.length === 0) {
    return [{ kind: 'text', content: text }];
  }

  const segments: GlossaryTextSegment[] = [];
  let cursor = 0;

  for (const m of matches) {
    if (m.start > cursor) {
      segments.push({ kind: 'text', content: text.slice(cursor, m.start) });
    }
    segments.push({
      kind: 'glossary',
      content: m.content,
      entry: m.entry,
    });
    cursor = m.end;
  }

  if (cursor < text.length) {
    segments.push({ kind: 'text', content: text.slice(cursor) });
  }

  return segments;
}

export function parseGlossarySegments(
  text: string,
  entries: LoreGlossaryEntry[],
  options: { dedupePerBlock?: boolean } = {}
): GlossaryTextSegment[] {
  if (!text) return [{ kind: 'text', content: '' }];

  const dedupePerBlock = options.dedupePerBlock ?? true;
  const patterns = buildSortedGlossaryPatterns(entries);
  const seenEntryIds = new Set<string>();

  const parts = text.split(COORD_TOKEN_RE);
  const segments: GlossaryTextSegment[] = [];

  for (const part of parts) {
    if (!part) continue;
    if (/^\(\d{1,2}(?:\.\d+)?,\s*\d{1,2}(?:\.\d+)?\)$/.test(part)) {
      segments.push({ kind: 'coord', content: part });
    } else {
      segments.push(
        ...tokenizePlainTextWithGlossary(part, patterns, seenEntryIds, dedupePerBlock)
      );
    }
  }

  return segments;
}
