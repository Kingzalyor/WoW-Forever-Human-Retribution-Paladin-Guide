import test from 'node:test';
import assert from 'node:assert/strict';
import { LORE_ERAS } from '../data/loreData';
import { filterLoreEras } from './loreLogic';

test('filterLoreEras searches across all 7 official eras accurately', () => {
  const all = filterLoreEras(LORE_ERAS, '');
  assert.equal(all.length, 7);

  const searchBlackEmpire = filterLoreEras(LORE_ERAS, 'Black Empire');
  assert.equal(searchBlackEmpire.length, 2);
  assert.deepEqual(
    searchBlackEmpire.map((e) => e.id),
    ['era_1', 'era_2']
  );

  const searchCulling = filterLoreEras(LORE_ERAS, 'Culling');
  assert.equal(searchCulling.length, 1);
  assert.equal(searchCulling[0].id, 'era_6');

  const searchArthas = filterLoreEras(LORE_ERAS, 'Arthas');
  assert.equal(searchArthas.length, 2);
  assert.deepEqual(
    searchArthas.map((e) => e.id),
    ['era_5', 'era_6']
  );

  const searchOnyxia = filterLoreEras(LORE_ERAS, 'Onyxia');
  assert.equal(searchOnyxia.length, 1);
  assert.equal(searchOnyxia[0].id, 'era_7');

  const searchThoradin = filterLoreEras(LORE_ERAS, 'Thoradin');
  assert.equal(searchThoradin.length, 1);
  assert.equal(searchThoradin[0].id, 'era_4');

  const searchTuralyon = filterLoreEras(LORE_ERAS, 'Turalyon');
  assert.equal(searchTuralyon.length, 1);
  assert.equal(searchTuralyon[0].id, 'era_5');

  const searchTableCell = filterLoreEras(LORE_ERAS, 'Wolfsbane');
  assert.equal(searchTableCell.length, 1);
  assert.equal(searchTableCell[0].id, 'era_1');

  const searchTaeshalach = filterLoreEras(LORE_ERAS, 'Taeshalach');
  assert.equal(searchTaeshalach.length, 1);
  assert.equal(searchTaeshalach[0].id, 'era_1');

  const era1 = LORE_ERAS.find((e) => e.id === 'era_1');
  assert.ok(era1);
  assert.equal(era1.sections?.length, 4);
  assert.equal(era1.paladinSections?.length, 2);
  assert.equal(era1.sections?.[1].table?.rows.length, 3);
  assert.equal(era1.sections?.[2].table?.rows.length, 7);
  assert.equal(era1.paladinSections?.[1].table?.rows.length, 6);

  const era2 = LORE_ERAS.find((e) => e.id === 'era_2');
  assert.ok(era2);
  assert.equal(era2.sections?.length, 5);
  assert.equal(era2.paladinSections?.length, 2);

  const searchGalakrond = filterLoreEras(LORE_ERAS, 'Galakrond');
  assert.equal(searchGalakrond.length, 1);
  assert.equal(searchGalakrond[0].id, 'era_2');

  const searchForgeOfWills = filterLoreEras(LORE_ERAS, 'Forge of Wills');
  assert.equal(searchForgeOfWills.length, 1);
  assert.equal(searchForgeOfWills[0].id, 'era_2');

  const empty = filterLoreEras(LORE_ERAS, 'NONEXISTENT_ERA_TERM');
  assert.equal(empty.length, 0);
});
