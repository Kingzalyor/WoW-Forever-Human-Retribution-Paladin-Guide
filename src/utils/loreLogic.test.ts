import test from 'node:test';
import assert from 'node:assert/strict';
import { LORE_ERAS } from '../data/loreData';
import { filterLoreEras } from './loreLogic';

test('filterLoreEras searches across all 7 official eras accurately', () => {
  const all = filterLoreEras(LORE_ERAS, '');
  assert.equal(all.length, 7);

  const searchBlackEmpire = filterLoreEras(LORE_ERAS, 'Black Empire');
  assert.equal(searchBlackEmpire.length, 1);
  assert.equal(searchBlackEmpire[0].id, 'era_2');

  const searchArthas = filterLoreEras(LORE_ERAS, 'Arthas');
  assert.equal(searchArthas.length, 1);
  assert.equal(searchArthas[0].id, 'era_6');

  const searchOnyxia = filterLoreEras(LORE_ERAS, 'Onyxia');
  assert.equal(searchOnyxia.length, 1);
  assert.equal(searchOnyxia[0].id, 'era_7');

  const empty = filterLoreEras(LORE_ERAS, 'NONEXISTENT_ERA_TERM');
  assert.equal(empty.length, 0);
});
