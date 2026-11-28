import test from 'node:test';
import assert from 'node:assert/strict';
import { LORE_GLOSSARY_ENTRIES } from '../data/loreGlossaryData';
import { parseGlossarySegments } from './loreGlossaryLogic';

test('parseGlossarySegments matches longest phrases first and respects ASCII word boundaries', () => {
  const text =
    'อัครสังฆราช Alonsus Faol และ Uther the Lightbringer ร่วมก่อตั้ง Knights of the Silver Hand ด้วยแสงแห่ง Light และไม่สับสนกับคำว่า Delight';
  const segments = parseGlossarySegments(text, LORE_GLOSSARY_ENTRIES);

  const matchedTerms = segments
    .filter((s) => s.kind === 'glossary')
    .map((s) => s.content);

  assert.ok(matchedTerms.includes('Alonsus Faol'));
  assert.ok(matchedTerms.includes('Uther the Lightbringer'));
  assert.ok(matchedTerms.includes('Knights of the Silver Hand'));
  assert.ok(matchedTerms.includes('Light'));
  assert.equal(matchedTerms.includes('Delight'), false);
});

test('parseGlossarySegments preserves coordinates and matches Thai-adjacent keywords', () => {
  const text = 'จุดเริ่มต้นที่พิกัด (48.2, 42.9) หน้า Northshire Abbey ของStormwindและOnyxia';
  const segments = parseGlossarySegments(text, LORE_GLOSSARY_ENTRIES);

  assert.ok(segments.some((s) => s.kind === 'coord' && s.content === '(48.2, 42.9)'));
  assert.ok(segments.some((s) => s.kind === 'glossary' && s.content === 'Northshire Abbey'));
  assert.ok(segments.some((s) => s.kind === 'glossary' && s.content === 'Stormwind'));
  assert.ok(segments.some((s) => s.kind === 'glossary' && s.content === 'Onyxia'));
});

test('parseGlossarySegments supports per-block deduplication when enabled', () => {
  const text = 'Sargeras ก่อตั้ง Burning Legion แล้ว Sargeras ก็สังหาร Pantheon';
  const deduped = parseGlossarySegments(text, LORE_GLOSSARY_ENTRIES, { dedupePerBlock: true });
  const sargerasMatches = deduped.filter(
    (s) => s.kind === 'glossary' && s.entry?.id === 'gloss-sargeras'
  );
  assert.equal(sargerasMatches.length, 1);

  const nonDeduped = parseGlossarySegments(text, LORE_GLOSSARY_ENTRIES, { dedupePerBlock: false });
  const allSargerasMatches = nonDeduped.filter(
    (s) => s.kind === 'glossary' && s.entry?.id === 'gloss-sargeras'
  );
  assert.equal(allSargerasMatches.length, 2);
});
