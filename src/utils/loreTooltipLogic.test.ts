import test from 'node:test';
import assert from 'node:assert/strict';
import { LORE_TOOLTIPS_LV1_5 } from '../data/lv1to5LoreTooltips';
import { findLoreTooltipForToken } from './loreTooltipLogic';

test('findLoreTooltipForToken resolves primary terms and plural/quest aliases', () => {
  assert.equal(findLoreTooltipForToken('Deputy Willem')?.id, 'lore-deputy-willem');
  assert.equal(findLoreTooltipForToken('Brother Neals')?.id, 'lore-brother-neals');
  assert.equal(findLoreTooltipForToken('Grape Manifest')?.id, 'lore-brother-neals');
  assert.equal(findLoreTooltipForToken('Timber Wolves')?.id, 'lore-wolves');
  assert.equal(findLoreTooltipForToken('Kobold Laborer')?.id, 'lore-kobolds');
  assert.equal(findLoreTooltipForToken('Defias Thugs')?.id, 'lore-defias');
  assert.equal(findLoreTooltipForToken('Nibbled-On Book')?.id, 'lore-nibbled-book');
  assert.equal(findLoreTooltipForToken("Croaky's Head")?.id, 'lore-croaky');
  assert.equal(findLoreTooltipForToken('Brother Paxton')?.id, 'lore-brother-paxton');
  assert.equal(findLoreTooltipForToken('Mining for Dummies')?.id, 'lore-kelsey-fargo');
  assert.equal(findLoreTooltipForToken('Shinyfinder Narf')?.id, 'lore-shinyfinder-narf');
  assert.equal(findLoreTooltipForToken('Gug Fatcandle')?.id, 'lore-gug-fatcandle');
  assert.equal(findLoreTooltipForToken('Tordrin Sternblade')?.id, 'lore-tordrin-sternblade');
  assert.equal(findLoreTooltipForToken('Brother Danil')?.id, 'lore-abbey-vendors');
  assert.equal(findLoreTooltipForToken('Unknown Nonexistent Term'), null);
});

test('Lv 1-5 Lore Tooltips contain zero post-Lv5 or late-zone spoilers', () => {
  const combined = LORE_TOOLTIPS_LV1_5.map(
    (entry) => `${entry.term} ${entry.eraContext} ${entry.lore} ${entry.chronicleHint}`
  ).join('\n');

  const forbiddenSpoilers = [
    'Benediction',
    'Sanctified Judgement',
    'Hall of Thanes',
    'Ruins of Lordaeron',
    'Deadmines',
    'Holy Strike',
    'Lay on Hands',
    'Redemption',
    'Hammer of Justice',
    'Divine Protection',
    'Blessing of Wisdom',
    'Blessing of Protection',
    'Righteous Fury',
    'Onyxia',
    'Edwin VanCleef',
    'Westfall',
  ];

  for (const term of forbiddenSpoilers) {
    assert.equal(
      combined.includes(term),
      false,
      `Lore tooltip must not spoil post-Lv5 term: ${term}`
    );
  }
});
