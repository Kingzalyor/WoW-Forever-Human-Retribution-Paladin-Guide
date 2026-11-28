import type {
  AddonRecommendation,
  ControllerLayer,
  ControllerLayerSlot,
  InstalledAddonAuditEntry,
  PaladinMacroLv20,
  PaladinSoloKeybind,
  PaladinSoloKeybindCategory,
} from '../data/setupGuideData';

export type AddonAuditFilter = 'all' | 'action_needed' | 'keep' | 'disabled';
export type MacroTierFilter = 'all' | 'lv1_5' | 'lv6_12' | 'lv14_20';
export type SoloKeybindFilter = 'all' | PaladinSoloKeybindCategory;

export function filterInstalledAddonAudit(
  entries: InstalledAddonAuditEntry[],
  filter: AddonAuditFilter,
  searchQuery: string
): InstalledAddonAuditEntry[] {
  const q = searchQuery.trim().toLowerCase();

  return entries.filter((entry) => {
    if (filter === 'action_needed') {
      if (entry.recommendation !== 'disable' && entry.recommendation !== 'tune') {
        return false;
      }
    } else if (filter === 'keep') {
      if (entry.recommendation !== 'keep_primary' && entry.recommendation !== 'safe') {
        return false;
      }
    } else if (filter === 'disabled') {
      if (entry.recommendation !== 'disable' && entry.recommendation !== 'keep_disabled') {
        return false;
      }
    }

    if (!q) return true;

    return (
      entry.groupName.toLowerCase().includes(q) ||
      entry.modules.some((m) => m.toLowerCase().includes(q)) ||
      entry.conflictSummary.toLowerCase().includes(q) ||
      entry.exactSettings.some((s) => s.toLowerCase().includes(q))
    );
  });
}

export function countAddonsByStatus(entries: InstalledAddonAuditEntry[]): {
  totalGroups: number;
  totalModules: number;
  actionNeeded: number;
  disableRecommended: number;
} {
  let totalModules = 0;
  let actionNeeded = 0;
  let disableRecommended = 0;

  for (const e of entries) {
    totalModules += e.modules.length;
    if (e.recommendation === 'disable' || e.recommendation === 'tune') {
      actionNeeded += 1;
    }
    if (e.recommendation === 'disable') {
      disableRecommended += 1;
    }
  }

  return {
    totalGroups: entries.length,
    totalModules,
    actionNeeded,
    disableRecommended,
  };
}

export function filterControllerSlots(
  slots: ControllerLayerSlot[],
  layer: ControllerLayer | 'all'
): ControllerLayerSlot[] {
  if (layer === 'all') return slots;
  return slots.filter((slot) => slot.layer === layer);
}

export function filterPaladinMacros(
  macros: PaladinMacroLv20[],
  tier: MacroTierFilter,
  searchQuery: string
): PaladinMacroLv20[] {
  const q = searchQuery.trim().toLowerCase();
  return macros.filter((m) => {
    if (tier !== 'all' && m.levelTier !== tier) return false;
    if (!q) return true;
    return (
      m.title.toLowerCase().includes(q) ||
      m.unlockLevel.toLowerCase().includes(q) ||
      m.slotSuggestion.toLowerCase().includes(q) ||
      m.code.toLowerCase().includes(q) ||
      m.explanation.toLowerCase().includes(q)
    );
  });
}

export function filterSoloKeybinds(
  keybinds: PaladinSoloKeybind[],
  category: SoloKeybindFilter,
  searchQuery: string
): PaladinSoloKeybind[] {
  const q = searchQuery.trim().toLowerCase();
  return keybinds.filter((kb) => {
    if (category !== 'all' && kb.category !== category) return false;
    if (!q) return true;
    return (
      kb.spellName.toLowerCase().includes(q) ||
      kb.unlockLevel.toLowerCase().includes(q) ||
      kb.gamepadBind.toLowerCase().includes(q) ||
      kb.actionBarSlot.toLowerCase().includes(q) ||
      kb.soloRotationNote.toLowerCase().includes(q) ||
      kb.manaTip.toLowerCase().includes(q)
    );
  });
}

export function getRecommendationBadgeMeta(rec: AddonRecommendation): {
  label: string;
  tone: 'emerald' | 'amber' | 'rose' | 'slate';
} {
  switch (rec) {
    case 'keep_primary':
      return { label: 'Primary (Questie Core)', tone: 'emerald' };
    case 'tune':
      return { label: 'Keep · Config Required', tone: 'amber' };
    case 'disable':
      return { label: 'Disable (Conflict / Unused)', tone: 'rose' };
    case 'keep_disabled':
      return { label: 'Keep Disabled', tone: 'slate' };
    case 'safe':
      return { label: 'Safe · No Overlap', tone: 'emerald' };
  }
}
