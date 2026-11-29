export interface LevelingRitualRule {
  id: string;
  kind: 'journal' | 'spoken' | 'missable';
  title: string;
  trigger: string;
  detail: string;
}

export interface ForeverDifferenceNote {
  id: string;
  badge: string;
  severity: 'info' | 'warning';
  title: string;
  detail: string;
}

export interface MasterMissableItem {
  id: string;
  category: string;
  title: string;
  detail: string;
  verificationNote?: string;
}

export interface QuickLoopRow {
  level: string;
  summary: string;
}

export interface LevelingStage {
  id: string;
  stageNumber: number;
  tierLabel: string;
  badgeTag: string;
  levelRange: string;
  zone: string;
  title: string;
  objectiveSummary: string;
  questOrder: string[];
  spokenPlacesTrigger: string;
  chronicleJournalTrigger: string;
  missablesWarning: string;
  gamepadAndCombatTip: string;
  futureBenefitTip: string;
  prerequisiteStepIds?: string[];
  unlocksStepIds?: string[];
  dependencyNote?: string;
  isServerQuirk?: boolean;
}

export interface FutureBenefitSummary {
  id: string;
  title: string;
  payoffWindow: string;
  detail: string;
}

export interface Lv1To5Macro {
  id: string;
  unlockLevel: string;
  title: string;
  bindingHint: string;
  macro: string;
  note: string;
}

export const FOREVER_VS_CLASSIC_NOTES: ForeverDifferenceNote[] = [
  {
    id: 'diff-xp-curve',
    badge: 'XP Curve & New Chain',
    severity: 'info',
    title: 'XP เท่า Classic (Lv 1→2 = 400 XP) แต่ออกโซนได้ Lv 5–6 เต็มอิ่ม',
    detail:
      'WoW: Forever (2026 / Patch 1.60.1) ใช้เส้นค่าประสบการณ์เท่า Classic เดิม แต่เพิ่มห่วงโซ่เควสต์ใหม่ของ Brother Paxton (สาย Library Books + Mining for Dummies + บอส Elite Shinyfinder Narf) และ ForeverQuestTint (สี Teal) ทำให้เคลียร์ทั้งโซนแล้วจะได้ Lv 5–6 เต็มก่อนก้าวเข้า Goldshire',
  },
  {
    id: 'diff-milly-bug',
    badge: 'Quest Order Quirk · Nov 2026',
    severity: 'warning',
    title: 'Milly Osworth บังคับต้องจบ Brotherhood of Thieves ก่อน (ต่างจาก Classic!)',
    detail:
      'มีรายงานตั้งแต่เปิดเซิร์ฟเวอร์ พ.ย. 2026 ว่าเควสต์ Milly Osworth จาก Deputy Willem (48.2, 42.9) จะยังไม่ขึ้นจนกว่าจะส่ง Brotherhood of Thieves เสร็จก่อน ทำให้ต้องวิ่งไปไร่องุ่น Northshire Vineyards (53.5, 50.0) เป็น 2 รอบ',
  },
  {
    id: 'diff-narf-elite',
    badge: 'Lv 3 ELITE Boss',
    severity: 'warning',
    title: 'The Big Picture (Lv 3) มีบอส Elite Shinyfinder Narf ก้นถ้ำ',
    detail:
      'บอส Shinyfinder Narf ด้านในสุดของถ้ำ Echo Ridge Mine เป็นมอนสเตอร์ระดับ ELITE ที่ตีแรงมากสำหรับ Lv 3–4 คนเดียว แนะนำพิมพ์หาเพื่อนปาร์ตี้ 2–3 คนใน /1 หรือเตรียม Healing Potion + Holy Light [@player] ให้พร้อมก่อนลงถ้ำ',
  },
  {
    id: 'diff-nibbled-book',
    badge: 'Free Mining & 6-Slot Bag',
    severity: 'info',
    title: 'ห่วงโซ่ Nibbled-On Book → Mining for Dummies & กระเป๋า 6 ช่อง',
    detail:
      'เริ่มต้นจากดรอป Nibbled-On Book จาก Kobold Vermin / Kobold Worker นอกโบสถ์ (กดคลิกขวา/ใช้ในกระเป๋า) หากรีบตีข้ามโดยไม่ Auto Loot จะพลาดทั้งสกิล Mining ฟรี (Mining for Dummies) และสายต่อกระเป๋า 6-slot Book Bag ในระดับถัดไป',
  },
];

export const NORTHSHIRE_MASTER_CHECKLIST: MasterMissableItem[] = [
  {
    id: 'mc-nibbled',
    category: 'Item-Drop Quest',
    title: 'Nibbled-On Book (ดรอปจาก Kobold Vermin / Worker เหนือโบสถ์)',
    detail:
      'เปิด Auto Loot เสมอ เมื่อได้ Nibbled-On Book ให้เปิดกระเป๋ากดคลิกขวา/ใช้งานทันทีเพื่อรับเควสต์ส่ง Brother Paxton (49.6, 40.4)',
  },
  {
    id: 'mc-class',
    category: 'Paladin Class Quest',
    title: 'Consecrated Letter → Brother Sammuel (50.4, 42.0)',
    detail:
      'ได้หลังส่ง Kobold Camp Cleanup กับ Marshal McBride (48.9, 41.6) ให้เดินไปปีกใต้/ขวาของ Abbey ส่งให้ Brother Sammuel (50.4, 42.0)',
  },
  {
    id: 'mc-mining',
    category: 'Free Profession',
    title: 'Mining for Dummies (สาย Brother Paxton / Kelsey Fargo)',
    detail:
      'รางวัลต่อเนื่องช่วง Rascally Rodents → Mining Consultant ใช้กดเรียน Mining ฟรีโดยไม่ต้องรอเข้าเมืองหลวง (ถ้ายังไม่มี 2 อาชีพหลัก)',
  },
  {
    id: 'mc-gug',
    category: 'Rare Mob',
    title: 'Gug Fatcandle (/way 48.0 32.0 หน้าปากถ้ำ Echo Ridge Mine)',
    detail:
      'Rare Spawn เหนือโบสถ์ เปิด RareScanner ไว้ระหว่างทำเควสต์หน้าปากถ้ำเพื่อไม่พลาดของดรอป, AllTheThings และ ForeverChronicle',
  },
  {
    id: 'mc-chests',
    category: 'Treasure Chests',
    title: 'Battered Chests ตามค่าย Kobold, ในถ้ำเหมือง & ค่าย Defias',
    detail:
      'แวะสอดส่องหีบทองแดง/ไม้ตามจุดพักมอน Kobold ด้านเหนือ ในถ้ำ Echo Ridge Mine และค่าย Defias ในไร่องุ่น',
    verificationNote:
      'หมายเหตุ: จุดเกิดหีบใน WoW: Forever อ้างอิงจุดสุ่มของ Classic โปรดสังเกตแสงในเกมจริง',
  },
  {
    id: 'mc-library',
    category: 'Library Books',
    title: 'Friend of the Library & ห้ามลบหนังสือเควสต์เด็ดขาด',
    detail:
      'ห่วงโซ่ Brother Paxton เปิดระบบ Library Books (Friend of the Library) และต่อยอดไป Book Return (รับ 6-slot Book Bag) — อย่าลบหนังสือที่เก็บได้ระหว่างทางเพราะอาจหาซ้ำไม่ได้',
  },
  {
    id: 'mc-breadcrumbs',
    category: 'Exit Breadcrumbs',
    title: '4 เควสต์ส่งต่อก่อนก้าวพ้นประตู Northshire Valley',
    detail:
      'ตรวจให้ครบ: Follow That Kobold! → Shhh! We\'re Hunting Kobolds (Tordrin Sternblade), The Adventurer (นำสู่ Camping 101), Report to Goldshire (Marshal McBride) และ Rest and Relaxation (Falkhaan Isenstrider 45.6, 47.7)',
  },
  {
    id: 'mc-explore-vendors',
    category: 'Explore & Vendors',
    title: 'Exploration Spots 3 จุด + พ่อค้าประจำ Abbey 4 คน',
    detail:
      'เปิดหมอกแผนที่ให้ครบทั้ง Northshire Abbey, Echo Ridge Mine และ Northshire Vineyards พร้อมใช้บริการ Brother Danil (น้ำ/ขนมปัง), Godric Rothgar (เกราะหนัก/ซ่อม), Janos Hammerknuckle (อาวุธ) และ Dermot Johns (ผ้า/หนัง)',
  },
  {
    id: 'mc-unverified-note',
    category: 'Patch 1.60.1 Verification Note',
    title: 'หมายเหตุการตรวจสอบ: เควสต์เสริม Croaky / เควสต์ลับริมทางออก',
    detail:
      'ข้อมูลการค้นคว้าฉบับ Nov 2026 ไม่พบการยืนยันตำแหน่ง Spawn ของ Croaky (Croaky\'s Head) ชัดเจนในรายการเควสต์หลักของ Northshire — ระหว่างเดินเลียบริมน้ำใกล้ประตูทางออกให้เช็กเครื่องหมาย ! บน Questie และตรวจ Tooltip "This Item Begins a Quest" เสมอ',
    verificationNote: 'จุดที่ยังไม่มียืนยัน 100% ในแพตช์ 1.60.1 ให้เช็กในเกมหน้างานจริง',
  },
];

export const QUICK_LOOP_SUMMARY_LV1_5: QuickLoopRow[] = [
  {
    level: 'Lv 1',
    summary:
      'A Threat Within → รับ Eagan Peltskinner + Kobold Camp Cleanup + Wolves Across the Border (เช็กสกิล Lv 1 กับ Brother Sammuel)',
  },
  {
    level: 'Lv 2',
    summary:
      'Loop 1: ตี Kobold Vermin + หมาป่า → เก็บ Nibbled-On Book (กดใช้ในกระเป๋า!) → ส่ง Book Inventory → รับ Rascally Rodents',
  },
  {
    level: 'Lv 3',
    summary:
      'ส่ง Kobold Camp Cleanup → รับ Investigate Echo Ridge + Consecrated Letter → ทำคู่ Rascally Rodents (เช็ก Rare Gug Fatcandle 48.0, 32.0) → เรียน Mining (Mining for Dummies)',
  },
  {
    level: 'Lv 3 (ELITE)',
    summary:
      'หาปาร์ตี้ลุยถ้ำทำ The Big Picture (บอส Shinyfinder Narf) → อัป Lv 4 ฝึก Judgement & Blessing of Might → รับ Follow That Kobold! → Shhh! We\'re Hunting Kobolds',
  },
  {
    level: 'Lv 4',
    summary:
      'ทำ Brotherhood of Thieves (ต้องส่งก่อน!) → รับ Milly Osworth → ทำ Milly\'s Harvest + Bounty on Garrick Padfoot (57.5, 48.5) พร้อมกัน → ส่ง Grape Manifest ที่ Brother Neals (49.5, 41.6)',
  },
  {
    level: 'Lv 5',
    summary:
      'ปิดด้วย Skirmish at Echo Ridge (ในถ้ำ 50, 25.5) → รับ Report to Goldshire + The Adventurer + Rest and Relaxation (ประตู 45.6, 47.7) → ก้าวสู่ Goldshire!',
  },
];

export const LV1_5_MACROS: Lv1To5Macro[] = [
  {
    id: 'lv1-startattack',
    unlockLevel: 'Lv 1',
    title: 'Quick Start Attack [M1]',
    bindingHint: 'วางบน R4 (D-Pad Right)',
    macro: '/startattack',
    note: 'ใช้กดเปิดการฟันทันทีเมื่อหันหน้าเข้าหามอนสเตอร์ด้วย Soft Target ไม่ต้องคลิกเมาส์ ลดอาการตีช้าที่ Ping 150 ms',
  },
  {
    id: 'lv1-seal-attack',
    unlockLevel: 'Lv 1',
    title: 'Seal of Righteousness + Auto Attack',
    bindingHint: 'วางบนปุ่ม ABXY หลัก',
    macro: '#showtooltip Seal of Righteousness\n/startattack\n/cast Seal of Righteousness',
    note: 'เปิด Seal พร้อมเริ่มฟันอัตโนมัติในปุ่มเดียว ประหยัดช่องกดบนจอย',
  },
  {
    id: 'lv1-self-heal',
    unlockLevel: 'Lv 1',
    title: 'Self-Heal Holy Light [@player]',
    bindingHint: 'วางบน LT + A (Self-Heal ฉุกเฉิน)',
    macro: '#showtooltip Holy Light\n/cast [@player] Holy Light',
    note: 'ฮีลตัวเองทันทีโดยไม่ต้องเปลี่ยนเป้าออกจากมอนสเตอร์ที่กำลังสู้อยู่ เหมาะมากตอนสู้บอส Elite Shinyfinder Narf หรือ Garrick Padfoot',
  },
  {
    id: 'lv4-judgement',
    unlockLevel: 'Lv 4',
    title: 'Judgement + Start Attack [M2]',
    bindingHint: 'วางบน L4 (D-Pad Left)',
    macro: '#showtooltip Judgement\n/startattack\n/cast Judgement',
    note: 'ใช้เปิดไฟต์ Lv 4 และใช้ดึง Defias Thugs ระยะ 10 หลาออกมาทีละตัวโดยไม่ต้องวิ่งพรวดเข้ากลางดงมอนสเตอร์',
  },
  {
    id: 'lv4-might',
    unlockLevel: 'Lv 4',
    title: 'Self-Buff Blessing of Might [@player] [M4]',
    bindingHint: 'วางบน LT + D-Pad Up',
    macro: '#showtooltip Blessing of Might\n/cast [@player] Blessing of Might',
    note: 'ต่อบัฟ Attack Power ให้ตัวเองได้ทันทีด้วยมือเดียวไม่ต้องเล็งรูปตัวละคร',
  },
];

export const LEVELING_RITUAL_RULES: LevelingRitualRule[] = [
  {
    id: 'RITUAL-JOURNAL',
    kind: 'journal',
    title: 'อ่าน Chronicle Journal ทุกครั้ง (สำคัญมาก)',
    trigger: 'เมื่อจบแต่ละเควสต์ & เมื่อฆ่า Mob สายพันธุ์ใหม่ตัวแรก',
    detail:
      'ทันทีที่ส่งเควสต์เสร็จ หรือสังหารมอนสเตอร์สายพันธุ์นั้นๆ เป็นตัวแรก (เช่น Wolf ตัวแรก, Kobold ตัวแรก, Defias ตัวแรก, Rare/Elite ตัวแรก) ให้เปิด Chronicle Journal อ่านบันทึกทันที เพื่อซึมซับ Lore และเก็บ ForeverChronicle / AllTheThings ตั้งแต่ Lv 1',
  },
  {
    id: 'RITUAL-SPOKEN',
    kind: 'spoken',
    title: 'หยุดฟัง Spoken Places & DialogueUI ทุกพื้นที่ใหม่',
    trigger: 'เมื่อชื่อพื้นที่ใหม่ขึ้นหน้าจอหรือพบบทสนทนา/หนังสือ',
    detail:
      'ทุกครั้งที่เดินข้ามเข้าพื้นที่ใหม่ เช่น Northshire Abbey, แนวป่าหลังโบสถ์, ปากถ้ำ Echo Ridge Mine หรือไร่องุ่น Northshire Vineyards ให้หยุดเดินสักครู่เพื่อฟัง Spoken Places และอ่านหนังสือ/Gossip ใน DialogueUI ให้ครบ',
  },
  {
    id: 'RITUAL-MISSABLE',
    kind: 'missable',
    title: 'ระวัง Missables & Forever Order ตลอด Lv. 1–5',
    trigger: 'ก่อนขายของ, ก่อนเข้าถ้ำ Elite & ก่อนก้าวพ้นประตูโซน',
    detail:
      "ตรวจ Tooltip 'This Item Begins a Quest' เสมอ เก็บ Nibbled-On Book เพื่อปลดล็อก Mining for Dummies และสาย 6-slot Book Bag, จบ Brotherhood of Thieves ก่อน Milly Osworth, และตรวจ 4 เควสต์ส่งออกนอกโซนก่อนผ่านประตู Northshire Valley",
  },
];

export const LEVELING_STAGES_LV1_5: LevelingStage[] = [
  {
    id: 'stage-1',
    stageNumber: 1,
    tierLabel: 'ช่วงที่ 1 · Lv 1–2',
    badgeTag: '[Classic]',
    levelRange: 'Quest Lv 1 (Req Lv 1)',
    zone: 'Northshire Abbey Courtyard & Hall',
    title: 'Step 1: A Threat Within — รายงานตัวหน้าอาราม & จัดสกิล Lv 1',
    objectiveSummary:
      'Lore: อาณาจักร Stormwind กำลังเผชิญศึกหลายด้านขณะกองทัพหลักติดพันต่างแดน Northshire Valley ที่เคยสงบสุขเริ่มถูก Kobold และโจร Defias รุกราน คุณจึงถูกส่งไปรายงานตัวต่อ Marshal McBride ทันที',
    questOrder: [
      "คุย Deputy Willem (48.2, 42.9) หน้าประตู Northshire Abbey รับ 'A Threat Within' (Lv 1)",
      'เดินเข้าประตูอารามส่งเควสต์ให้ Marshal McBride (48.9, 41.6) แล้วรับเควสต์ต่อ แต่อย่าเพิ่งวิ่งไปตี Kobold ทันที',
      "เดินออกมาหา Deputy Willem (48.2, 42.9) เพื่อรับ 'Eagan Peltskinner' (Lv 2) เก็บไว้ทำเป็น Loop เดียวกับป่าด้านหลัง",
    ],
    spokenPlacesTrigger:
      'กดปุ่ม Interact (X) คุยรับเควสต์เพื่อทดสอบ DialogueUI + Spoken ทันทีที่เกิดหน้าประตู Northshire Abbey และหยุดฟังเสียงบรรยากาศเมื่อก้าวเข้าโถงอาราม',
    chronicleJournalTrigger:
      "เปิด Chronicle Journal อ่านบันทึกเริ่มต้นหลังส่ง 'A Threat Within' กับ Marshal McBride เพื่อซึมซับสถานการณ์ของ Stormwind",
    missablesWarning:
      'แวะห้องปีกใต้/ขวาของ Abbey คุย Brother Sammuel (50.4, 42.0) เช็กสกิล Lv 1 (Devotion Aura, Holy Light, Seal of Righteousness) และลากลงแถบปุ่มจอยเอง (เกม Launch Build ไม่ใส่ให้อัตโนมัติ!)',
    gamepadAndCombatTip:
      'วาง Macro R4 ([M1] /startattack) และ LT + A ([@player] Holy Light) บนแถบจอยให้พร้อม และตรวจว่าตั้ง Soft Target Enemy & Interact = ON แล้ว',
    futureBenefitTip:
      'เปิด Auto Loot = ON ตั้งแต่ก้าวแรก และปิด Quest Blobs ของตัวเกมหากใช้ Questie บน Enhanced Preset เพื่อไม่ให้สัญลักษณ์บนแผนที่ซ้อนกัน',
    prerequisiteStepIds: [],
    unlocksStepIds: ['stage-2', 'stage-8'],
    dependencyNote: 'ก้าวแรก: ไม่มีเควสต์บังคับก่อนหน้า รายงานตัวที่ Deputy Willem (48.2, 42.9) เพื่อเริ่มต้นเส้นทางผจญภัย',
  },
  {
    id: 'stage-2',
    stageNumber: 2,
    tierLabel: 'ช่วงที่ 1 · Lv 1–2',
    badgeTag: '[Classic + Forever-New Drop]',
    levelRange: 'Quest Lv 2 (Req Lv 1)',
    zone: 'Northshire Abbey Backwoods & Wolf Ridge',
    title: 'Step 2: Loop 1 หลังโบสถ์ — Kobold Vermin, หมาป่า & Nibbled-On Book',
    objectiveSummary:
      'Lore: Marshal McBride ส่งคุณขับไล่ Kobold Vermin ที่ยึดค่ายเหนือโบสถ์ ขณะที่พราน Eagan Peltskinner ต้องการลดจำนวนฝูงหมาป่าที่อพยพลงมาเพ่นพ่านใกล้เขตไร่',
    questOrder: [
      "รับ 'Kobold Camp Cleanup' (Lv 2 — ฆ่า 10 Kobold Vermin) จาก Marshal McBride (48.9, 41.6)",
      "เดินอ้อมข้าง Abbey ไปคุย Eagan Peltskinner (48.9, 40.2) ส่งเควสต์นำ แล้วรับ 'Wolves Across the Border' (Lv 2 — เก็บ 8 Tough Wolf Meat จาก Young Wolf / Timber Wolf)",
      'วิ่งขึ้นเหนือ/ตะวันตกเฉียงเหนือของโบสถ์ (49.0, 36.3) ตีหมาป่าและ Kobold Vermin สลับกันทีละตัวจนครบ แล้วแวะส่ง Wolves Across the Border กับ Eagan (48.9, 40.2)',
    ],
    spokenPlacesTrigger:
      'หยุดฟัง Spoken Places ทันทีเมื่อเดินพ้นกำแพงหลัง Northshire Abbey เข้าสู่แนวป่าหมาป่าและค่าย Kobold ด้านเหนือ',
    chronicleJournalTrigger:
      "สำคัญมาก! ทันทีที่ฆ่า Wolf ตัวแรก และ Kobold Vermin ตัวแรก ให้เปิด Chronicle Journal อ่านบันทึกประจำสายพันธุ์ทั้ง 2 ชนิดทันที จากนั้นอ่านอีกรอบหลังส่ง 'Wolves Across the Border'",
    missablesWarning:
      "⚠️ ห้ามพลาดเด็ดขาด ([Forever-New]): ฆ่า Kobold Vermin และ Auto Loot จนกว่าจะได้ไอเทม 'Nibbled-On Book' เข้ากระเป๋า! ได้แล้วเปิดกระเป๋าคลิกขวา/กดใช้เพื่อรับเควสต์ Nibbled-On Book (Lv 2) ทันที — หลังจบ Loop แวะขายขยะ/ซ่อมเกราะที่ Godric Rothgar หน้าประตู Abbey",
    gamepadAndCombatTip:
      'เปิด Seal of Righteousness ก่อนเข้าตีเสมอ แล้วกด R4 ([M1] /startattack) ฟันทีละตัว มอนสเตอร์ Lv 1–2 ยังไม่รุม แต่ให้ระวัง Timber Wolf เดินตัดหลังตอนเลือดน้อย (กด LT + A ฮีลทันที)',
    futureBenefitTip:
      'เก็บ Tough Wolf Meat / Stringy Wolf Meat ส่วนเกินและของสีเทา/แร่ติดกระเป๋าไว้ — เนื้อสัตว์ใช้ฝึก Cooking (+5% XP) ทันทีเมื่อออกจากหุบเขา และเงินจากขยะช่วยจ่ายค่าเรียนสกิล Lv 4 ได้สบาย',
    prerequisiteStepIds: ['stage-1'],
    unlocksStepIds: ['stage-3', 'stage-4'],
    dependencyNote: 'ต้องส่งเควสต์ A Threat Within (Step 1) ให้ Marshal McBride ในโบสถ์ก่อน จึงจะรับเควสต์ Kobold Camp Cleanup ได้',
  },
  {
    id: 'stage-3',
    stageNumber: 3,
    tierLabel: 'ช่วงที่ 1 · Lv 1–2',
    badgeTag: '[Forever-New · Library Chain]',
    levelRange: 'Quest Lv 2 (Req Lv 1)',
    zone: 'Northshire Abbey Library Wing',
    title: 'Step 3: สายห้องสมุด Brother Paxton — Nibbled-On Book & Book Inventory',
    objectiveSummary:
      'Lore: หนังสือที่พวก Kobold แทะไม่ใช่เศษกระดาษธรรมดา แต่เป็นตำราหายากจากหอสมุดของ Northshire Abbey! Brother Paxton และผู้ช่วย Daniel จึงขอให้ช่วยทวงหนังสือคืนก่อนถูกแทะจนหมด',
    questOrder: [
      "นำเควสต์จากไอเทม 'Nibbled-On Book' (Lv 2) ไปส่งให้ Brother Paxton (49.6, 40.4) ในปีกห้องสมุดของ Northshire Abbey",
      "รับ 'Book Inventory' (Lv 2) → เดินคุยกับผู้ช่วย Daniel ข้างๆ ในห้องสมุดเพื่ออ่านบทสนทนา แล้วส่งกลับที่ Brother Paxton (49.6, 40.4)",
      "รับ 'Rascally Rodents' (Lv 2 — ทวง 8 Stolen Books คืนจากพวก Kobold) เก็บไว้ในสมุดเควสต์ เพื่อนำไปทำพร้อม Loop เหมือง Lv 3 ถัดไป",
    ],
    spokenPlacesTrigger:
      'อ่านบทสนทนา Gossip ของ Brother Paxton และผู้ช่วย Daniel ใน DialogueUI รวมถึงตำรา/วัตถุเล่าเรื่องภายในปีกห้องสมุดของอาราม',
    chronicleJournalTrigger:
      "เปิด Chronicle Journal หลังส่ง 'Nibbled-On Book' และ 'Book Inventory' เพื่อปลดล็อกเรื่องราวหอสมุดและระบบ Library Books (Friend of the Library)",
    missablesWarning:
      '⚠️ คำเตือน Library Books: ห้ามลบหรือทิ้งหนังสือใดๆ ที่เก็บได้ระหว่างห่วงโซ่เควสต์ห้องสมุด เพราะบางเล่มอาจหาซ้ำไม่ได้ และห่วงโซ่นี้เชื่อมตรงสู่ระบบ Friend of the Library และ 6-slot Book Bag!',
    gamepadAndCombatTip:
      'รับ Rascally Rodents ค้างไว้ก่อน อย่าเพิ่งวิ่งออกไปคนเดียว รอรับ Investigate Echo Ridge (Lv 3) ใน Step 4 เพื่อทำรวบยอดรอบเดียวหน้าปากถ้ำ ประหยัดเวลาเดินและดัน XP ถึง Lv 3 พอดี',
    futureBenefitTip:
      'ห่วงโซ่ห้องสมุดของ Brother Paxton เป็นเอกสิทธิ์เฉพาะของ WoW: Forever (2026) ที่ปูทางสู่ความสำเร็จ Friend of the Library, Mining ฟรี และกระเป๋า 6-slot Book Bag ที่ประหยัดเงินต้นเกมมาก',
    prerequisiteStepIds: ['stage-2'],
    unlocksStepIds: ['stage-4', 'stage-5'],
    dependencyNote: 'ต้องตี Kobold Vermin ใน Step 2 จนได้ไอเทม Nibbled-On Book (กดคลิกขวาใช้ในกระเป๋า) นำมาส่ง Brother Paxton ที่ห้องสมุด',
  },
  {
    id: 'stage-4',
    stageNumber: 4,
    tierLabel: 'ช่วงที่ 2 · Lv 3',
    badgeTag: '[Classic + Paladin Class]',
    levelRange: 'Quest Lv 3 (Req Lv 1)',
    zone: 'Echo Ridge Foothills (หน้าปากถ้ำ)',
    title: 'Step 4: Investigate Echo Ridge, Consecrated Letter & ล่า Stolen Books',
    objectiveSummary:
      'Lore: หลังกวาดล้างค่ายนอกได้แล้ว Marshal McBride สั่งให้ขึ้นไปสำรวจปากถ้ำ Echo Ridge พร้อมจดหมายเรียกตัว Paladin หน้าใหม่จาก Brother Sammuel เพื่อก้าวสู่วิถีแห่งแสงอย่างเป็นทางการ',
    questOrder: [
      "ส่ง 'Kobold Camp Cleanup' ที่ Marshal McBride (48.9, 41.6) แล้วรับ 'Investigate Echo Ridge' (Lv 3 — ฆ่า 10 Kobold Worker หน้าถ้ำ) และ 'Consecrated Letter' (Class Quest)",
      "เดินไปปีกใต้ของอารามส่ง 'Consecrated Letter' ให้ Brother Sammuel (50.4, 42.0) เพื่อรับบททดสอบและการฝึก Human Paladin",
      "วิ่งขึ้นเหนือสู่ลานหน้าปากถ้ำ Echo Ridge Mine (48.0, 32.0) ฆ่า Kobold Worker 10 ตัว ควบคู่กับเก็บ 8 Stolen Books ของ 'Rascally Rodents' ให้ครบพร้อมกัน",
    ],
    spokenPlacesTrigger:
      'หยุดฟัง Spoken Places ทันทีเมื่อเดินขึ้นลานหน้าปากถ้ำ Echo Ridge Mine และเมื่อแวะส่งจดหมายคลาสในห้องปีกใต้ของ Northshire Abbey',
    chronicleJournalTrigger:
      "สำคัญ! ทันทีที่ฆ่า Kobold Worker ตัวแรก (และ Rare Gug Fatcandle หากเจอ) ให้เปิด Chronicle Journal อ่านทันที รวมถึงหลังส่ง 'Consecrated Letter' และ 'Investigate Echo Ridge'",
    missablesWarning:
      'เปิด RareScanner เฝ้าระวัง Rare Mob "Gug Fatcandle" บริเวณหน้าถ้ำเหนือ Abbey (48.0, 32.0) และคอยสังเกต Battered Chests รอบค่าย/หน้าถ้ำ — อย่าเพิ่งมุดลึกเข้าไปในถ้ำตอนทำ Lv 3 คนเดียว!',
    gamepadAndCombatTip:
      'บริเวณหน้าปากถ้ำ Kobold Worker เกิดใกล้กันมาก ให้ใช้ขอบระยะดึงทีละ 1 ตัวออกมาสู้บนลานโล่งด้านนอก เพื่อความปลอดภัยที่ Ping 150 ms',
    futureBenefitTip:
      'จบ Step นี้แล้วอย่าลืมแวะซ่อมเกราะและซื้อน้ำ/ขนมปังเติมกับ Brother Danil หรือ Godric Rothgar ก่อนเตรียมตัวสู่ห่วงโซ่เหมืองระดับ Elite',
    prerequisiteStepIds: ['stage-2', 'stage-3'],
    unlocksStepIds: ['stage-5'],
    dependencyNote: 'ต้องส่ง Kobold Camp Cleanup (Step 2) ให้ Marshal McBride เพื่อรับ Investigate Echo Ridge + Consecrated Letter และต้องรับ Rascally Rodents (Step 3) จาก Brother Paxton ก่อนขึ้นหน้าปากถ้ำ',
  },
  {
    id: 'stage-5',
    stageNumber: 5,
    tierLabel: 'ช่วงที่ 2 · Lv 3',
    badgeTag: '[Forever-New · Mining & Lv 4 Skills]',
    levelRange: 'Quest Lv 3 → Skill Lv 4',
    zone: 'Northshire Abbey Hall',
    title: 'Step 5: ส่ง Rascally Rodents, เรียน Mining for Dummies & เตรียมสกิล Lv 4',
    objectiveSummary:
      'Lore: เมื่อนำ 8 Stolen Books กลับมาได้ Brother Paxton พบเบาะแสว่าการขนหนังสือเกี่ยวข้องกับเหมืองแร่ จึงส่งคุณไปปรึกษาผู้เชี่ยวชาญการขุดแร่ Kelsey Fargo หน้าปากถ้ำ',
    questOrder: [
      "ส่ง 'Rascally Rodents' กับ Brother Paxton (49.6, 40.4) แล้วรับ 'Mining Consultant' (Lv 3)",
      "ตรวจรับไอเทม 'Mining for Dummies' ในช่วงห่วงโซ่เควสต์นี้ (จาก Brother Paxton / Kelsey Fargo) — กดใช้ในกระเป๋าเพื่อเรียนสกิล Mining ฟรีหากยังไม่มี 2 อาชีพหลัก",
      "ส่ง 'Investigate Echo Ridge' กับ Marshal McBride (48.9, 41.6) (ถ้าอยากยึดตามเลเวลน้อยสุด ให้ลุย The Big Picture Lv 3 ให้จบก่อนค่อยไป Brotherhood of Thieves Lv 4)",
    ],
    spokenPlacesTrigger:
      'ตรวจสอบข้อความใน DialogueUI กับ Brother Paxton และเช็กการเปิดใช้งาน Profession Mining (จะมี Find Minerals ให้กดค้นหาแร่บน Minimap)',
    chronicleJournalTrigger:
      "เปิด Chronicle Journal หลังส่ง 'Rascally Rodents' และ 'Investigate Echo Ridge' เพื่อบันทึกความเชื่อมโยงระหว่างหนังสือที่หายไปกับเหมือง Echo Ridge",
    missablesWarning:
      'เมื่อเลเวลแตะ Lv 4 ให้รีบเดินไปหา Brother Sammuel (50.4, 42.0) เรียน Judgement และ Blessing of Might ทันที แล้วลาก Judgement ใส่ L4 ([M2]) และ Blessing of Might ใส่ LT + D-Pad Up ([M4]) ด้วยมือ',
    gamepadAndCombatTip:
      'ปลดล็อกจังหวะ Lv 4: เปิด Blessing of Might + Devotion Aura + Seal of Righteousness → กด L4 (Judgement เปิดไฟต์ 1 ครั้ง) → ปล่อยตีธรรมดาปิดฉากเพื่อประหยัด Mana',
    futureBenefitTip:
      'การได้สกิล Mining ฟรีจาก Mining for Dummies ตั้งแต่ Lv 3 ทำให้คุณขุด Copper Ore ใน Echo Ridge Mine ส่งไปขายหรือให้ตัว Alt หน้า AH ตุนไว้ทำเงิน/ฝึกอาชีพได้ตั้งแต่อยู่ในโซนเริ่มต้น!',
    prerequisiteStepIds: ['stage-4'],
    unlocksStepIds: ['stage-6'],
    dependencyNote: 'ต้องเก็บหนังสือ Stolen Books 8 เล่ม และสังหาร Kobold Worker 10 ตัวใน Step 4 ให้ครบก่อน จึงจะส่งเควสต์และรับ Mining Consultant + Mining for Dummies',
  },
  {
    id: 'stage-6',
    stageNumber: 6,
    tierLabel: 'ช่วงที่ 2 · Lv 3',
    badgeTag: '[Forever-New · ELITE]',
    levelRange: 'Quest Lv 3 (ELITE)',
    zone: 'Echo Ridge Mine (ด้านในสุดของถ้ำ)',
    title: 'Step 6: Mining Consultant → The Big Picture (บอส Elite Shinyfinder Narf)',
    objectiveSummary:
      'Lore: Kelsey Fargo ผู้ช่วยช่างขุดแร่หน้าเหมืองเห็นพวก Kobold ขนหนังสือเข้าถ้ำพร้อมตะโกนว่า "Picture for Narf!" เชื่อว่าหัวโจก Shinyfinder Narf ซ่อนกองหนังสือทั้งหมดไว้ที่ก้นถ้ำ',
    questOrder: [
      "วิ่งขึ้นหน้าปากถ้ำ Echo Ridge คุยกับ Kelsey Fargo (47.2, 32.2) เพื่อส่ง 'Mining Consultant' และรับ 'The Big Picture' (Lv 3 ELITE)",
      "ลงไปด้านในสุดของถ้ำ Echo Ridge Mine (หาเพื่อนปาร์ตี้ 2–3 คนทาง /1) โค่นบอส Elite 'Shinyfinder Narf' แล้วเก็บ Sack of \"Picture\" Books",
      "นำ Sack of \"Picture\" Books กลับมาส่งที่ Marshal McBride (48.9, 41.6) รับ +100 Stormwind Reputation และ 320 XP",
    ],
    spokenPlacesTrigger:
      'หยุดฟัง Spoken Places ทันทีเมื่อก้าวพ้นปากถ้ำเข้าสู่โถงเหมือง Echo Ridge Mine และสังเกตเสียง/บทพูดของ Kelsey Fargo',
    chronicleJournalTrigger:
      "สำคัญ! ทันทีที่โค่น Shinyfinder Narf (ELITE) สำเร็จ ให้เปิด Chronicle Journal อ่านบันทึกบอสตัวแรก และอ่านซ้ำอีกครั้งหลังส่ง 'The Big Picture' ให้ Marshal McBride",
    missablesWarning:
      '⚠️ อันตรายระดับ ELITE: Shinyfinder Narf ตีแรงมากสำหรับ Lv 3–4 คนเดียว อย่าฝืนเดินเข้ากลางวงมอนสเตอร์; เก็บ Battered Chest ด้านในถ้ำและแร่/ของสีเขียวไว้เตรียมส่ง Alt หน้า AH ด้วย',
    gamepadAndCombatTip:
      'พิมพ์หาเพื่อน: /1 LFG Shinyfinder Narf (The Big Picture) — หากโซโล่ตอน Lv 4–5 ต้องเปิด Blessing of Might + Devotion Aura + Seal of Righteousness, เคลียร์ลูกน้องรอบๆ ก่อน, พก Healing Potion และกด LT + A ([@player] Holy Light) ระหว่างจังหวะสวิงอาวุธ',
    futureBenefitTip:
      '+100 Stormwind Reputation จากเควสต์นี้ช่วยให้ชื่อเสียงกับเมืองหลวงขยับเร็วขึ้นตั้งแต่ Lv 3–4 ลดราคาซื้อของ/ซ่อมเกราะกับพ่อค้า Stormwind ในระยะยาว',
    prerequisiteStepIds: ['stage-5'],
    unlocksStepIds: ['stage-7', 'stage-10'],
    dependencyNote: 'ต้องส่งเควสต์ Mining Consultant กับ Kelsey Fargo (47.2, 32.2) หน้าปากถ้ำใน Step 5 เพื่อปลดล็อกเควสต์ The Big Picture (Lv 3 ELITE)',
  },
  {
    id: 'stage-7',
    stageNumber: 7,
    tierLabel: 'ช่วงที่ 3 · Lv 4',
    badgeTag: '[Forever-New · Tracker Chain]',
    levelRange: 'Quest Lv 4 (Req Lv 1)',
    zone: 'Abbey Rear Stables (คอกม้าหลังโบสถ์)',
    title: 'Step 7: Follow That Kobold! — รายงาน Tordrin Sternblade',
    objectiveSummary:
      'Lore: จากกองหนังสือที่ยึดคืนมาจาก Narf ทำให้ McBride พบเบาะแสว่า Kobold ไม่ได้แค่ขโมยของในหุบเขา แต่กำลังลำเลียงบางอย่างลงใต้ไปทาง Goldshire จึงส่งตัวคุณไปพบพรานแกะรอย Tordrin Sternblade',
    questOrder: [
      "รับ 'Follow That Kobold!' (Lv 4) จาก Marshal McBride (48.9, 41.6)",
      "เดินอ้อมด้านหลัง Northshire Abbey แถวคอกม้า ส่งเควสต์ให้ Tordrin Sternblade",
      "รับ 'Shhh! We're Hunting Kobolds' (Lv 4/5 — มอบไอเทม Kobold Tracking Kit สำหรับแกะรอยเท้า Kobold 6 จุดไปทางถนนสู่ Goldshire) เก็บไว้ก่อน อย่าเพิ่งเดินออกนอกโซน!",
    ],
    spokenPlacesTrigger:
      'แวะอ่านบทสนทนาใน DialogueUI ของ Tordrin Sternblade และสำรวจบรรยากาศบริเวณคอกม้าหลังอาราม',
    chronicleJournalTrigger:
      "เปิด Chronicle Journal หลังส่ง 'Follow That Kobold!' เพื่อเก็บเส้นเรื่องเชื่อมต่อระหว่างภัยในเหมืองกับถนนสู่ Goldshire",
    missablesWarning:
      'ห้ามเพิ่งเดินตามรอยเท้า Kobold ออกนอกประตู Northshire Valley ในตอนนี้! ให้เก็บเควสต์ Shhh! We\'re Hunting Kobolds ไว้ทำใน Step 11 ตอนจะออกจากโซนเท่านั้น',
    gamepadAndCombatTip:
      'ล็อกจุดจอด/เช็กความทนทานของอาวุธกับเกราะที่ Godric Rothgar หลังจบช่วงเหมือง ก่อนข้ามสะพานฝั่งตะวันออกเฉียงใต้เข้าสู่เขตโจร Defias',
    futureBenefitTip:
      'การรับเควสต์เตรียมล่วงหน้าไว้โดยยังไม่วิ่งออกนอกโซนช่วยให้เดินเก็บความสำเร็จ Northshire ครบ 100% แบบไม่เสียเวลาวิ่งไปกลับ',
    prerequisiteStepIds: ['stage-6'],
    unlocksStepIds: ['stage-11'],
    dependencyNote: 'ต้องส่ง Sack of "Picture" Books (The Big Picture) ให้ Marshal McBride ใน Step 6 เพื่อรับเควสต์เชื่อมต่อส่งต่อหา Tordrin Sternblade แถวคอกม้า',
  },
  {
    id: 'stage-8',
    stageNumber: 8,
    tierLabel: 'ช่วงที่ 3 · Lv 4',
    badgeTag: '[Classic · Forever Order]',
    levelRange: 'Quest Lv 4',
    zone: 'Northshire Vineyards (53.5, 50.0)',
    title: 'Step 8: Brotherhood of Thieves — ล่าผ้าโพกสีแดงรอบที่ 1 (กฎเฉพาะ Forever!)',
    objectiveSummary:
      'Lore: ข้ามสะพานทางตะวันออกสู่ Northshire Vineyards กลุ่มโจรในผ้าโพกสีแดงกำลังปล้นไร่องุ่นของชาวบ้าน ผ้าโพกเหล่านี้เป็นหลักฐานถึงเครือข่ายโจรที่เริ่มแผ่อิทธิพลเข้ามาใกล้ Stormwind',
    questOrder: [
      "รับ 'Brotherhood of Thieves' (Lv 4) จาก Deputy Willem (48.2, 42.9) หน้าโบสถ์",
      'เดินข้ามสะพานตะวันออกเข้าสู่ Northshire Vineyards (53.5, 50.0) เพื่อเปิดหมอกแผนที่โซนไร่องุ่น และล่า Defias Thug เก็บ Red Burlap Bandana 12 ผืน',
      "นำ Red Burlap Bandana 12 ผืนกลับมาส่งให้ Deputy Willem (48.2, 42.9) เพื่อปลดล็อกเควสต์ 'Milly Osworth'",
    ],
    spokenPlacesTrigger:
      'หยุดฟัง Spoken Places ทันทีเมื่อเดินข้ามสะพานเข้าเขต Northshire Vineyards เป็นครั้งแรก',
    chronicleJournalTrigger:
      "สำคัญ! ทันทีที่ฆ่า Defias Thug ตัวแรก ให้เปิด Chronicle Journal อ่านปูมหลังกลุ่มโจรผ้าโพกแดงทันที และอ่านอีกครั้งเมื่อส่ง 'Brotherhood of Thieves'",
    missablesWarning:
      '⚠️ กฎเฉพาะ WoW: Forever (Nov 2026): Milly Osworth จะยังไม่ขึ้นให้รับจนกว่าคุณจะส่ง Brotherhood of Thieves เสร็จก่อน! ดังนั้นรอบแรกในไร่องุ่นให้เก็บเฉพาะ Red Burlap Bandana และตรวจหีบ Battered Chest รอบค่ายโจร',
    gamepadAndCombatTip:
      '⚠️ จุดอันตราย: Defias Thugs เกิดเร็วและยืนชิดกัน 2–3 ตัว ห้ามวิ่งพุ่งเข้ากลางดงที่ Ping 150 ms — ให้ยืนนอกระยะแล้วกด L4 (Judgement ระยะ 10 หลา) ดึงตัวริมสุดออกมาสู้ห่างๆ เสมอ',
    futureBenefitTip:
      "ตอนส่ง 'Brotherhood of Thieves' ให้เลือกรับอาวุธ 2H (Militia Warhammer) เพราะใน Forever ไม่มีข้อจำกัด Weapon Skill เฉพาะเผ่าแล้ว จึงใช้ 2H ตีช้าดาเมจหนักรีดพลัง Seal of Righteousness ไปได้อีกหลายเลเวล และเก็บ Linen Cloth ที่ดรอปไว้ฝึก First Aid / ส่ง Alt หน้า AH!",
    prerequisiteStepIds: ['stage-1'],
    unlocksStepIds: ['stage-9'],
    dependencyNote: '⚠️ กฎเฉพาะ WoW: Forever: ต้องส่งเควสต์ Brotherhood of Thieves (ผ้าโพกแดง 12 ผืน) กับ Deputy Willem ให้เสร็จก่อน เควสต์ Milly Osworth (Step 9) จึงจะปรากฏ!',
    isServerQuirk: true,
  },
  {
    id: 'stage-9',
    stageNumber: 9,
    tierLabel: 'ช่วงที่ 3 · Lv 4',
    badgeTag: '[Classic]',
    levelRange: 'Quest Lv 4 → Lv 5',
    zone: 'Northshire Vineyards & Garrick’s Shack (57.5, 48.5)',
    title: 'Step 9: Loop 2 ไร่องุ่น — Milly\'s Harvest, Garrick Padfoot & Grape Manifest',
    objectiveSummary:
      'Lore: คุณนาย Milly Osworth เกรงว่าทั้งโจรและทหารจะทำลายผลผลิตองุ่นของเธอจนหมด ขณะที่หัวหน้าโจรเลือดเย็น Garrick Padfoot ปักหลักอยู่ท้ายไร่องุ่นด้านตะวันออก',
    questOrder: [
      "รับ 'Milly Osworth' (Lv 4) และ 'Bounty on Garrick Padfoot' (Lv 5) จาก Deputy Willem (48.2, 42.9) พร้อมกัน",
      "เดินอ้อมหลังโบสถ์ไปฝั่งตะวันออกเฉียงเหนือคุย Milly Osworth (50.7, 39.3) รับ 'Milly's Harvest' (Lv 4)",
      "เข้า Northshire Vineyards กด X (Soft Target Interact) เก็บ Milly's Harvest Crates 8 ลัง แล้วเดินเลยไปกระท่อมด้านตะวันออกเฉียงใต้ (57.5, 48.5) ปราบ Garrick Padfoot เก็บ Garrick's Head",
      "กลับมาส่ง Milly's Harvest (50.7, 39.3) รับ 'Grape Manifest' (Lv 4) → เดินขึ้นหอระฆัง/ห้องเสบียงใน Abbey ส่ง Brother Neals (49.5, 41.6) และส่งหัว Garrick ที่ Deputy Willem (48.2, 42.9)",
    ],
    spokenPlacesTrigger:
      'ตรวจฟัง Spoken Places บริเวณกระท่อมของ Garrick Padfoot และภายในหอระฆังฝั่ง Brother Neals ของ Northshire Abbey',
    chronicleJournalTrigger:
      "สำคัญ! ทันทีที่ปราบ Garrick Padfoot (Named Boss) สำเร็จ ให้เปิด Chronicle Journal อ่านบันทึกบอส และอ่านอีกครั้งหลังส่ง 'Grape Manifest' กับ 'Bounty on Garrick Padfoot'",
    missablesWarning:
      "ตอนส่ง 'Grape Manifest' กับ Brother Neals (49.5, 41.6) จะได้เลือกระหว่าง Wine-stained Cloak หรือ Latched Belt — แนะนำเลือกชิ้นที่ช่องสวมใส่ของตัวละครยังว่างอยู่เพื่อเพิ่มเกราะทันที",
    gamepadAndCombatTip:
      'ตรงกระท่อม Garrick Padfoot (57.5, 48.5) มักมีลูกสมุนยืนคุ้มกัน ให้ใช้ L4 (Judgement) ล่อลูกสมุนรอบข้างออกมาก่อน 1 ตัว แล้วค่อยเปิด Blessing of Might + Seal of Righteousness ลุยบอส พร้อมเตรียม Potion / LT + A',
    futureBenefitTip:
      'การรวบ Milly\'s Harvest + Bounty on Garrick Padfoot ใน Loop เดียวช่วยประหยัดเวลาเดินข้ามสะพานได้มาก และมีโอกาส 0.5–1% ที่ Defias จะดรอปกระเป๋า 6 ช่องให้ด้วย',
    prerequisiteStepIds: ['stage-8'],
    unlocksStepIds: ['stage-11'],
    dependencyNote: '⚠️ ติดเงื่อนไขสำคัญจาก Step 8: เควสต์ Milly Osworth ถูกล็อกไว้จนกว่าจะส่ง Brotherhood of Thieves สำเร็จ (Nov 2026 Quirk)',
    isServerQuirk: true,
  },
  {
    id: 'stage-10',
    stageNumber: 10,
    tierLabel: 'ช่วงที่ 4 · Lv 5',
    badgeTag: '[Classic]',
    levelRange: 'Quest Lv 5 (Req Lv 1)',
    zone: 'Echo Ridge Mine (50.0, 25.5)',
    title: 'Step 10: Skirmish at Echo Ridge — ปิดฉากถ้ำเหมือง Northshire 100%',
    objectiveSummary:
      'Lore: แม้จะสยบหัวโจก Narf ได้แล้ว แต่ฝูง Kobold Laborer ยังคงขุดเจาะลึกเข้าไปในเหมืองอย่างไม่หยุดยั้ง Marshal McBride จึงสั่งกวาดล้างในถ้ำเพื่อยุติภัยคุกคามใน Northshire Valley อย่างสมบูรณ์',
    questOrder: [
      "รับ 'Skirmish at Echo Ridge' (Lv 5) จาก Marshal McBride (48.9, 41.6)",
      'บุกเข้าไปด้านในถ้ำ Echo Ridge Mine (50.0, 25.5) จัดการ Kobold Laborers ให้ครบ 12 ตัว (ใช้เสาหินในถ้ำบังสายตาหากดึงเกิน 1 ตัว)',
      "กลับมาส่ง 'Skirmish at Echo Ridge' ที่ Marshal McBride (48.9, 41.6) เลือกรับของรางวัล Outfitter Belt / Boots / Gloves แล้วรับ 'Report to Goldshire' (Lv 5) และ 'The Adventurer' (Lv 6 / Req Lv 4 — สาย Camping)",
    ],
    spokenPlacesTrigger:
      'สังเกตบรรยากาศลึกสุดในถ้ำ Echo Ridge Mine และเสียง Spoken / DialogueUI ตอน Marshal McBride มอบหมายภารกิจก้าวออกจากหุบเขา',
    chronicleJournalTrigger:
      "สำคัญ! ทันทีที่สังหาร Kobold Laborer ตัวแรก ให้เปิด Chronicle Journal อ่านบันทึกสายพันธุ์ และอ่านปิดฉากหลังส่ง 'Skirmish at Echo Ridge'",
    missablesWarning:
      'ก่อนออกจากถ้ำ Echo Ridge Mine ให้เดินสำรวจทางแยกให้เปิดแมปครบ, ตรวจหาหีบ Battered Chest, และขุดแร่ Copper Vein ตามผนังถ้ำ (ถ้าเรียน Mining for Dummies มาแล้ว) ให้เรียบร้อย',
    gamepadAndCombatTip:
      'Kobold Laborers เดินลาดตระเวนในถ้ำแคบ ให้ใช้จังหวะ Front-Loading (Judgement เปิดไฟต์ 1 ครั้งแล้วตีธรรมดาปิดฉาก) เพื่อให้ FiveSecondRule นับครบ 5 วินาที Mana ฟื้นเต็มตลอดทางไม่ต้องนั่งดื่มน้ำ',
    futureBenefitTip:
      'เลือกรางวัล Outfitter Belt / Boots / Gloves ชิ้นที่ช่องอุปกรณ์ยังว่าง และเก็บ Copper Ore, หิน, ผ้า Linen Cloth, เนื้อสัตว์ทั้งหมดไว้ส่งให้ตัว Alt หน้า Auction House ทันทีที่ถึงตู้จดหมายนอกหุบเขา',
    prerequisiteStepIds: ['stage-6'],
    unlocksStepIds: ['stage-11'],
    dependencyNote: 'ต้องปราบหัวโจกบอส Narf (Step 6) สำเร็จก่อน Marshal McBride จึงจะมอบหมายภารกิจกวาดล้าง Kobold Laborers ในถ้ำลึกเพื่อปิดฉากถ้ำเหมือง',
  },
  {
    id: 'stage-11',
    stageNumber: 11,
    tierLabel: 'ช่วงที่ 4 · Lv 5',
    badgeTag: '[Classic + Forever Breadcrumbs]',
    levelRange: 'Quest Lv 5 (Exit Gate)',
    zone: 'Northshire Valley Border Gate (45.6, 47.7)',
    title: 'Step 11: ตรวจ Zero Missables 100% & ก้าวพ้นประตู Northshire Valley',
    objectiveSummary:
      'Lore: ภารกิจปกป้องหุบเขา Northshire Valley เสร็จสมบูรณ์ ชื่อของคุณได้รับการจารึกในหอสมุดและกองรักษาการณ์ ถึงเวลาก้าวผ่านซุ้มประตูหินเพื่อนำข่าวสารและรอยเท้า Kobold ออกสู่โลกกว้าง',
    questOrder: [
      'ตรวจ Questie บนแผนที่ Northshire Valley ว่าไม่มีเครื่องหมาย ! หรือ ? เหลืออยู่เลย และเปิดหมอกแผนที่ครบ 3 จุดหลัก (Northshire Abbey, Echo Ridge Mine, Northshire Vineyards)',
      "ตรวจสมุดเควสต์ว่าถือครบ 3 เควสต์ส่งต่อ: (1) 'Report to Goldshire' (Marshal McBride), (2) 'The Adventurer' (นำสู่ Camping 101), (3) 'Shhh! We're Hunting Kobolds' (ใช้ Kobold Tracking Kit ตามรอยเท้า 6 จุดไปทางถนน)",
      "เดินผ่านประตูใหญ่ทางตะวันตกเฉียงใต้ คุยกับ Falkhaan Isenstrider (45.6, 47.7) รับ 'Rest and Relaxation' (Lv 5 — Breadcrumb ฟรีเพื่อไป Bind Hearthstone) แล้วออกเดินทาง!",
    ],
    spokenPlacesTrigger:
      'เตรียมหยุดฟัง Spoken Places ทันทีเมื่อก้าวผ่านซุ้มประตูหินออกจาก Northshire Valley และใช้ Kobold Tracking Kit ตามรอยเท้า 6 จุดอย่างไม่เร่งรีบ',
    chronicleJournalTrigger:
      'เปิด Chronicle Journal ตรวจสอบหน้าสรุปของ Northshire Valley ทั้งหมดว่าปลดล็อกปูมหลังเควสต์หลัก เควสต์ลับ และมอนสเตอร์ครบทุกสายพันธุ์ก่อนเปลี่ยนโซน',
    missablesWarning:
      'เช็กครั้งสุดท้ายก่อนพ้นประตู: (1) สวมใส่อาวุธ/เกราะรางวัลเควสต์ใหม่ครบทุกช่อง (2) ยังไม่ลบหนังสือห้องสมุดใดๆ (3) ขายขยะสีเทา + ซ่อมเกราะ 100% ที่ Godric Rothgar (4) ตรวจริมลำธารทางออกเผื่อมีเควสต์ลับ/ไอเทมเริ่มเควสต์แพตช์ล่าสุด (เช่น Croaky ในข้อมูลเดิม)',
    gamepadAndCombatTip:
      'ต่อบัฟ Blessing of Might (LT + D-Pad Up) และเช็ก Devotion Aura บนแถบ Action Bar ก่อนก้าวออกประตู จากนั้นเมื่อถึงตู้จดหมายแรกให้ส่งของสีเขียว/Copper Ore/Linen Cloth ให้ตัว Alt หน้า Auction House ทันที',
    futureBenefitTip:
      'การเคลียร์ Northshire แบบ 100% จะพาคุณออกประตูด้วย Lv 5–6 เต็มเปี่ยม พร้อมอาวุธ 2H ใหม่, Mining (ถ้าเรียน), เสบียง Tough Wolf Meat สำหรับ Cooking (+5% XP) + Camping 101 (The Adventurer), และสายต่อ Book Return สู่ 6-slot Book Bag ทันที!',
    prerequisiteStepIds: ['stage-7', 'stage-9', 'stage-10'],
    unlocksStepIds: [],
    dependencyNote: 'ประตูสู่โลกกว้าง: ต้องถือเควสต์ส่งต่อครบ 3 สาย (Shhh! We\'re Hunting Kobolds จาก Step 7, เควสต์ไร่องุ่นจาก Step 9, และ Report to Goldshire จาก Step 10) พร้อมรับ Rest and Relaxation ที่หน้าประตู',
  },
];

export const FUTURE_BENEFITS_LV1_5: FutureBenefitSummary[] = [
  {
    id: 'FB-1',
    title: 'อาวุธ 2H ช้า + Front-Loading & FiveSecondRule',
    payoffWindow: 'ใช้ต่อเนื่องตลอด Lv 4 ขึ้นไป',
    detail:
      'เลือกอาวุธ 2H (Militia Warhammer) จาก Brotherhood of Thieves คู่กับจังหวะกด L4 (Judgement) เปิดไฟต์ 1 ครั้งแล้วฟันธรรมดาปิดฉาก ช่วยให้ Mana ฟื้นเต็มอัตโนมัติระหว่างเดิน',
  },
  {
    id: 'FB-2',
    title: 'Free Mining, Tough Wolf Meat & Camping 101',
    payoffWindow: 'เก็บใน Northshire · ปลดล็อกทันทีเมื่อถึงเมืองถัดไป',
    detail:
      'ใช้ Mining for Dummies เรียน Mining ฟรี, เก็บ Tough Wolf Meat / Stringy Wolf Meat ไว้ฝึก Cooking (+5% XP) และรับเควสต์ The Adventurer (Camping 101) ก่อนออกประตูโซน',
  },
  {
    id: 'FB-3',
    title: 'Friend of the Library, 6-slot Book Bag & Bank Alt',
    payoffWindow: 'เก็บก่อนออกจากประตูโซน Lv 5',
    detail:
      'เก็บห่วงโซ่ Nibbled-On Book → Brother Paxton ครบโดยไม่ลบหนังสือเพื่อต่อยอดสู่ 6-slot Book Bag และส่งของสีเขียว / Copper Ore / Linen Cloth ทางตู้จดหมายให้ Alt หน้า Auction House ทันทีหลังพ้นหุบเขา',
  },
];
