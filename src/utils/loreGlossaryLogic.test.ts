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

test('parseGlossarySegments matches updated Era 1 cosmology and WoW: Forever terms', () => {
  const text =
    "The First Ones วางรากฐาน World-Soul ก่อนศึกที่ Nihilam, ต้นไม้โลก Elun'ahir, M'uru, Dimensius the All-Devouring, ดาบ Taeshalach, นักบุญ Mereldar, Danitha Morr ที่ Bandarion Keep, กลไก Twist of Light, Sword Specialization และดันเจี้ยน Shaper's Terrace";
  const segments = parseGlossarySegments(text, LORE_GLOSSARY_ENTRIES);
  const matched = segments.filter((s) => s.kind === 'glossary').map((s) => s.content);

  assert.ok(matched.includes('The First Ones'));
  assert.ok(matched.includes('World-Soul'));
  assert.ok(matched.includes('Nihilam'));
  assert.ok(matched.includes("Elun'ahir"));
  assert.ok(matched.includes("M'uru"));
  assert.ok(matched.includes('Dimensius the All-Devouring'));
  assert.ok(matched.includes('Taeshalach'));
  assert.ok(matched.includes('Mereldar'));
  assert.ok(matched.includes('Danitha Morr'));
  assert.ok(matched.includes('Bandarion Keep'));
  assert.ok(matched.includes('Twist of Light'));
  assert.ok(matched.includes('Sword Specialization'));
  assert.ok(matched.includes("Shaper's Terrace"));
});

test('parseGlossarySegments matches Era 2 Black Empire, Ordering, and Forever terms cleanly', () => {
  const text =
    'Elemental Lords ถูกเนรเทศสู่ Elemental Plane, เผ่า Aqir แตกเป็น Qiraji แห่ง Ahn\'Qiraj และ Nerubians, ส่วน Archaedas พา Discs of Norgannon ไปยัง Uldaman หลังศึก Galakrond และ Blackwing Lair ของ Nefarian';
  const segments = parseGlossarySegments(text, LORE_GLOSSARY_ENTRIES);
  const matched = segments.filter((s) => s.kind === 'glossary').map((s) => s.content);

  assert.ok(matched.includes('Elemental Lords'));
  assert.ok(matched.includes('Elemental Plane'));
  assert.ok(matched.includes('Aqir'));
  assert.ok(matched.includes("Ahn'Qiraj"));
  assert.ok(matched.includes('Nerubians'));
  assert.ok(matched.includes('Archaedas'));
  assert.ok(matched.includes('Discs of Norgannon'));
  assert.ok(matched.includes('Galakrond'));
  assert.ok(matched.includes('Nefarian'));

  const nalakSegments = parseGlossarySegments("Engine of Nalak'sha และพลังมืด Sha", LORE_GLOSSARY_ENTRIES);
  const nalakMatched = nalakSegments.filter((s) => s.kind === 'glossary');
  assert.ok(nalakMatched.some((s) => s.content === "Engine of Nalak'sha"));
  assert.ok(nalakMatched.some((s) => s.content === 'Sha' && s.entry?.id === 'gloss-yshaarj-sha'));
});
