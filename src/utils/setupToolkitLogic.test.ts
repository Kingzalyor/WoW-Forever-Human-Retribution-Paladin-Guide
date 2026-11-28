import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONTROLLER_LAYOUT_LV1_20,
  INSTALLED_ADDON_AUDIT,
  PALADIN_MACROS_LV1_20,
  PALADIN_SOLO_KEYBINDS_LV1_20,
  RECOMMENDED_ADDONS_DOWNLOAD,
} from '../data/setupGuideData';
import {
  countAddonsByStatus,
  filterControllerSlots,
  filterInstalledAddonAudit,
  filterPaladinMacros,
  filterSoloKeybinds,
} from './setupToolkitLogic';

const USER_INSTALLED_ADDON_NAMES = [
  'DBM-Core',
  'DBM-GUI',
  'DBM-StatusBarTimers',
  'DBM-SoundEventsPack',
  'DBM-VPVEM',
  'DBM-Party-Forever',
  'DBM-Party-Vanilla',
  'DBM-Raids-Vanilla',
  'DBM-Azeroth',
  'AllTheThings',
  'Auctionator',
  'AutoBiographer',
  'BetterBlizzPlates',
  'BtWQuests',
  'BtWQuestsClassic',
  '!BugGrabber',
  'BugSack',
  'ForeverChronicle',
  'ForeverChronicle_Adventures',
  'ForeverChronicle_esES',
  'ForeverChronicle_Kalimdor',
  'ForeverChronicle_EasternKingdoms',
  'CleanPhotoModeForever',
  'DialogueUI',
  'FiveSecondRule',
  'ForeverFishing',
  'ForeverQuestTint',
  'GatherLite',
  'GTFO',
  'Leatrix_Plus',
  'LootTriage',
  'Narcissus',
  'Narcissus_Achievements',
  'Narcissus_BagFilter',
  'Narcissus_Barbershop',
  'Narcissus_Database_Item',
  'Narcissus_Database_NPC',
  'Narcissus_GamePad',
  'OneForAll',
  'QuestCompletist',
  'Questie',
  'QuestieDB',
  'QuestieTrace',
  'RareScanner',
  'Spoken',
  'SpokenBossesAudio',
  'SpokenQuestsAudioGossip',
  'SpokenPlacesAudio',
  'SpokenQuestsAudioAlliance',
  'SpokenQuestsAudioShared',
  'SpokenReadablesAudio',
  'Spoken_Bosses',
  'SpokenContributions',
  'Spoken_Places',
  'Spoken_Quests',
  'SpokenQuestsAudio',
  'Spoken_Readables',
  'SpokenAll',
  'TomTom',
  'Blizzard_ObjectiveTracker',
  'Blizzard_CompactRaidFrames',
  '!Swatter',
  '!ImprovedErrorFrame',
];

test('INSTALLED_ADDON_AUDIT covers every addon from the user list without missing entries', () => {
  const auditedSet = new Set(INSTALLED_ADDON_AUDIT.flatMap((e) => e.modules));
  for (const addonName of USER_INSTALLED_ADDON_NAMES) {
    assert.equal(
      auditedSet.has(addonName),
      true,
      `Missing addon in audit: ${addonName}`
    );
  }
});

test('INSTALLED_ADDON_AUDIT flags QuestCompletist & ForeverChronicle_esES to disable and keeps Questie primary', () => {
  const qc = INSTALLED_ADDON_AUDIT.find((e) => e.modules.includes('QuestCompletist'));
  assert.equal(qc?.recommendation, 'disable');

  const esES = INSTALLED_ADDON_AUDIT.find((e) =>
    e.modules.includes('ForeverChronicle_esES')
  );
  assert.equal(esES?.recommendation, 'disable');

  const questie = INSTALLED_ADDON_AUDIT.find((e) => e.modules.includes('Questie'));
  assert.equal(questie?.recommendation, 'keep_primary');

  const counts = countAddonsByStatus(INSTALLED_ADDON_AUDIT);
  assert.ok(counts.totalModules >= 63);
  assert.ok(counts.actionNeeded >= 5);
  assert.equal(counts.disableRecommended, 2);
});

test('filterInstalledAddonAudit filters by status and module search query', () => {
  const actionItems = filterInstalledAddonAudit(INSTALLED_ADDON_AUDIT, 'action_needed', '');
  assert.ok(actionItems.some((e) => e.modules.includes('AllTheThings')));
  assert.ok(actionItems.some((e) => e.modules.includes('QuestCompletist')));

  const byModule = filterInstalledAddonAudit(INSTALLED_ADDON_AUDIT, 'all', 'Narcissus_GamePad');
  assert.equal(byModule.length, 1);
  assert.equal(byModule[0].recommendation, 'keep_disabled');
});

test('RECOMMENDED_ADDONS_DOWNLOAD, CONTROLLER_LAYOUT_LV1_20, and PALADIN_MACROS_LV1_20 cover Lv 1-20', () => {
  assert.ok(RECOMMENDED_ADDONS_DOWNLOAD.some((a) => a.name === 'PadForge'));
  assert.ok(RECOMMENDED_ADDONS_DOWNLOAD.some((a) => a.name === 'ForeverSwing'));

  const baseSlots = filterControllerSlots(CONTROLLER_LAYOUT_LV1_20, 'base');
  assert.ok(baseSlots.some((s) => s.input.includes('L4')));
  assert.ok(baseSlots.some((s) => s.input.includes('R4')));

  const lv1_5 = filterPaladinMacros(PALADIN_MACROS_LV1_20, 'lv1_5', '');
  assert.ok(lv1_5.some((m) => m.code.includes('/castsequence') && m.code.includes('Judgement')));
  assert.ok(lv1_5.some((m) => m.title.includes('Auto-Attack / Seal of Righteousness')));

  const lv14_20 = filterPaladinMacros(PALADIN_MACROS_LV1_20, 'lv14_20', '');
  assert.ok(lv14_20.some((m) => m.code.includes('Seal of Command')));
  assert.ok(lv14_20.some((m) => m.code.includes('Consecration')));
  assert.ok(lv14_20.some((m) => m.code.includes('Flash of Light')));
});

test('PALADIN_SOLO_KEYBINDS_LV1_20 and filterSoloKeybinds cover Seal, Judgement, and Holy Light', () => {
  const all = filterSoloKeybinds(PALADIN_SOLO_KEYBINDS_LV1_20, 'all', '');
  assert.ok(all.some((k) => k.spellName.includes('Seal of Righteousness')));
  assert.ok(all.some((k) => k.spellName.includes('Judgement')));
  assert.ok(all.some((k) => k.spellName.includes('Holy Light')));

  const sustainOnly = filterSoloKeybinds(PALADIN_SOLO_KEYBINDS_LV1_20, 'sustain_defense', 'Holy Light');
  assert.ok(sustainOnly.length >= 1);
  assert.ok(sustainOnly.every((k) => k.category === 'sustain_defense'));
  const holyLightEntry = sustainOnly.find((k) => k.id === 'kb-holy-light');
  assert.ok(holyLightEntry?.gamepadBind.includes('LT + A'));
});
