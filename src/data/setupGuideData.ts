export type AddonRecommendation =
  | 'keep_primary'
  | 'tune'
  | 'disable'
  | 'keep_disabled'
  | 'safe';

export type AddonAuditCategory =
  | 'map_quest'
  | 'lore_audio'
  | 'ui_bags'
  | 'combat_dbm'
  | 'system';

export interface InstalledAddonAuditEntry {
  id: string;
  groupName: string;
  modules: string[];
  currentState: 'enabled' | 'disabled';
  recommendation: AddonRecommendation;
  category: AddonAuditCategory;
  conflictSummary: string;
  exactSettings: string[];
}

export interface RecommendedAddonDownload {
  id: string;
  name: string;
  curseforgeFilter: string;
  priority: 'Highly Recommended' | 'Combat Core (Paladin)' | 'Map Enhancement' | 'Lv 20+ Twist';
  purpose: string;
  synergyWithSetup: string;
  antiOverlapNote: string;
}

export type ControllerLayer = 'base' | 'lt' | 'rt' | 'ltrt';

export interface ControllerLayerSlot {
  id: string;
  layer: ControllerLayer;
  layerLabel: string;
  input: string;
  unlockLevel: string;
  assignment: string;
  rationale: string;
}

export interface PaladinMacroLv20 {
  id: string;
  title: string;
  unlockLevel: string;
  levelTier: 'lv1_5' | 'lv6_12' | 'lv14_20';
  slotSuggestion: string;
  code: string;
  explanation: string;
}

export type PaladinSoloKeybindCategory = 'core_dps' | 'sustain_defense' | 'buff_utility';

export interface PaladinSoloKeybind {
  id: string;
  spellName: string;
  unlockLevel: string;
  category: PaladinSoloKeybindCategory;
  gamepadBind: string;
  actionBarSlot: string;
  soloRotationNote: string;
  manaTip: string;
}

export const RECOMMENDED_ADDONS_DOWNLOAD: RecommendedAddonDownload[] = [
  {
    id: 'rec-padforge',
    name: 'PadForge',
    curseforgeFilter: 'CurseForge → Game Version: Forever',
    priority: 'Highly Recommended',
    purpose:
      'Addon คู่ใจสำหรับผู้เล่นจอยบน WoW: Forever ทำงานต่อยอดบน Blizzard Native Gamepad UI เพิ่ม Radial Wheel สำหรับบัฟ/เสบียง, ปลดล็อกปุ่ม A/B/X/Y ให้ใช้สกิลได้อิสระเมื่อไม่ได้เล็ง Interact, รองรับ L3/R3/Paddle และปุ่มตอบ Context Popup',
    synergyWithSetup:
      'แก้ข้อจำกัดปุ่ม ABXY Lock ของ Gamepad UI บน GameSir Nova 2 Lite ได้ดีที่สุดโดยไม่ต้องลง ConsolePort ทับระบบ Native',
    antiOverlapNote:
      'เปิดใช้ร่วมกับ Blizzard Gamepad UI ได้ทันที แต่ให้คง Narcissus_GamePad ไว้ที่ Disabled เพื่อไม่ให้แย่งปุ่มจอยในหน้าต่างเมนู',
  },
  {
    id: 'rec-foreverswing',
    name: 'ForeverSwing',
    curseforgeFilter: 'CurseForge → Game Version: Forever',
    priority: 'Combat Core (Paladin)',
    purpose:
      'หลอด Weapon Swing Timer ที่สร้างมาเพื่อ WoW: Forever โดยเฉพาะ (ดีไซน์กลมกลืนกับ UI หลักของเกม) แสดงแถบจังหวะฟัน Main Hand พร้อมตัวติดตาม Seal ของ Paladin ในตัว',
    synergyWithSetup:
      'ช่วยคุมจังหวะอาวุธ 2H ช้า (เช่น Militia Warhammer → Crescent Axe / Verigan’s Fist ช่วง Lv 20) ไม่ให้ร่ายเวท/Judgement ตัดรอบฟันขาว และดูเวลา Seal หมดได้จากกลางจอไม่ต้องก้มมองมุมขวาบน',
    antiOverlapNote:
      'ทำงานคู่กับ FiveSecondRule ได้ดีมาก (วางแถบ Swing Timer เหนือหลอด FiveSecondRule) และไม่ชนกับ Built-in Swing Timer (ปิดของตัวเกมหลักได้ถ้าไม่อยากให้ซ้อนกัน)',
  },
  {
    id: 'rec-leatrix-maps',
    name: 'Leatrix Maps (Forever Edition)',
    curseforgeFilter: 'CurseForge → Game Version: Forever',
    priority: 'Map Enhancement',
    purpose:
      'เปิดหมอกแผนที่โลก (Reveal Fog of War แบบดูง่าย), แสดงพิกัด, แสดงแผนที่ดันเจี้ยนในตัว (เช่น Hall of Thanes / Deadmines), ย่อขนาดหน้าต่างแผนที่ให้เดินไปดูแผนที่ไปด้วยจอยได้',
    synergyWithSetup:
      'คู่หูแท้ของ Leatrix_Plus ที่คุณติดตั้งอยู่แล้ว ช่วยให้เห็นตำแหน่งพิกัดและเส้นทางเข้าถ้ำ/ดันเจี้ยนชัดเจนขึ้นโดยไม่ไปยุ่งกับระบบหมุดเควสต์',
    antiOverlapNote:
      'ไม่ทับซ้อนกับ Questie เพราะ Leatrix Maps จัดการพื้นแผนที่/พิกัด/หมอก ส่วน Questie จัดการหมุดเควสต์และ Tooltip มอนสเตอร์ 100%',
  },
  {
    id: 'rec-isealtwist',
    name: 'SealWatch / iSealTwist',
    curseforgeFilter: 'CurseForge → Game Version: Forever',
    priority: 'Lv 20+ Twist',
    purpose:
      'Addon สายเจาะลึก Paladin สำหรับช่วงเลเวล 20+ หลังได้ Seal of Command ช่วยเตือนจังหวะสลับ Seal (Seal-Twisting) ก่อนดาบฟันโดนเป้าหมาย',
    synergyWithSetup:
      'เลือกโหลดเพิ่มเมื่อถึง Lv 20 หากต้องการรีดดาเมจ Retribution Paladin ในดันเจี้ยนหรือปราบ Rare/Elite (ถ้าเน้นชิลใช้แค่ ForeverSwing ก็เพียงพอ)',
    antiOverlapNote:
      'หากลง iSealTwist ให้ปิดแถบ Swing ซ้ำใน ForeverSwing หรือเลือกเปิดใช้งานเพียงตัวใดตัวหนึ่ง',
  },
];

export const INSTALLED_ADDON_AUDIT: InstalledAddonAuditEntry[] = [
  {
    id: 'audit-questie-core',
    groupName: 'Questie + ForeverQuestTint (Primary Map, Minimap & Tooltips)',
    modules: ['Questie', 'QuestieDB', 'QuestieTrace', 'ForeverQuestTint'],
    currentState: 'enabled',
    recommendation: 'keep_primary',
    category: 'map_quest',
    conflictSummary:
      'แกนหลักของ Map, Minimap และ Quest Tooltips — ForeverQuestTint จะย้อมสีเควสต์ใหม่ของ WoW: Forever เป็นสีฟ้าอมเขียว (∞) บน Questie, Quest Log และ DialogueUI โดยอัตโนมัติ',
    exactSettings: [
      'ใน /questie → Tracker: เลือกใช้ Blizzard Tracker (ทำงานร่วมกับ Blizzard_ObjectiveTracker โดยไม่ซ้อนกรอบ)',
      'ใน /questie → Map & Minimap: ปิดหัวข้อ Gathering / Herbs / Ores / Chests (ยกหน้าที่จุดเก็บแร่/สมุนไพรให้ GatherLite เพื่อไม่ให้หมุดบังไอคอน ! / ?)',
      'ใน /questie → Tooltip: เปิด Objective Progress ใน Tooltip มอนสเตอร์และไอเทมเป็นหลัก',
    ],
  },
  {
    id: 'audit-questcompletist',
    groupName: 'QuestCompletist',
    modules: ['QuestCompletist'],
    currentState: 'enabled',
    recommendation: 'disable',
    category: 'map_quest',
    conflictSummary:
      'ทับซ้อน 100% กับ Questie + AllTheThings + BtWQuests — พยายามปักหมุดเครื่องหมาย ! บน World Map และ Minimap ทับพิกัดเดียวกับ Questie และข้อมูลเควสต์ใหม่ของ Forever มักไม่ตรงเท่า QuestieDB',
    exactSettings: [
      'แนะนำให้ติ๊ก Disable ออกจากหน้า AddOns ก่อนเข้าเกม เพื่อคืนความสะอาดให้ Map/Minimap และลดอาการหน่วงเวลาเปิดแผนที่',
      'หากยังอยากเก็บไว้เช็กเควสต์เก่า ให้เข้าไปปิด World Map Pins และ Minimap Pins ทั้งหมดในหน้าต่าง QuestCompletist',
    ],
  },
  {
    id: 'audit-btwquests',
    groupName: 'BtWQuests + BtWQuestsClassic',
    modules: ['BtWQuests', 'BtWQuestsClassic'],
    currentState: 'enabled',
    recommendation: 'tune',
    category: 'map_quest',
    conflictSummary:
      'มีประโยชน์มากสำหรับดูผังสายเควสต์ต่อเนื่อง (Chain Flowchart) แต่หมุดบนแผนที่จะปักซ้ำกับ Questie และไม่รองรับจุดเกิดเควสต์ Custom ของ Forever ทั้งหมด',
    exactSettings: [
      'เข้า Settings ของ BtWQuests → ปิดการแสดงไอคอน/หมุดบน World Map และ Minimap ทั้งหมด',
      'ใช้งานผ่านคำสั่ง /btwquests เฉพาะเวลาต้องการไล่เช็กว่าเควสต์ Classic สายไหนขาดช่วงก่อนถึงจุดหมาย',
    ],
  },
  {
    id: 'audit-allthethings',
    groupName: 'AllTheThings (ATT)',
    modules: ['AllTheThings'],
    currentState: 'enabled',
    recommendation: 'tune',
    category: 'map_quest',
    conflictSummary:
      'ตัวดูด FPS และตัวแย่งพื้นที่ Map/Tooltip อันดับ 1 — ค่าเริ่มต้นของ ATT จะแปะหมุดเต็มแผนที่และยัดข้อความยาวหลายสิบบรรทัดลงใน Tooltip ทับข้อมูล Questie',
    exactSettings: [
      'พิมพ์ /att → Tab Map / Minimap: ปิดหมุด World Map Pins และ Minimap Pins ทั้งหมด (ให้ Questie คุมแผนที่เพียงตัวเดียว)',
      'ใน /att → Tooltips: ปิด Nested Sources / Detailed Drops ออก เหลือเฉพาะบรรทัดสถานะ [Collected / Missing] สั้นๆ ใต้ข้อมูลเควสต์ของ Questie',
      'ตั้งโหมด Tracking เป็น Account/Character ตามสาย Completionist และเปิดโหมด Debug/Performance Throttle หากเปิดแผนที่แล้วกระตุก',
    ],
  },
  {
    id: 'audit-gatherlite',
    groupName: 'GatherLite',
    modules: ['GatherLite'],
    currentState: 'enabled',
    recommendation: 'tune',
    category: 'map_quest',
    conflictSummary:
      'ทับซ้อนเฉพาะส่วน Node แร่/สมุนไพร/กล่องสมบัติถ้าเปิดพร้อม Questie Resource Pins',
    exactSettings: [
      'ให้ GatherLite ดูแลหมุดแร่ Mining (Copper Vein ช่วง Lv 1–20), สมุนไพร และ Treasure บน Minimap/World Map เพียงตัวเดียว',
      'ปรับขนาดไอคอนใน GatherLite ให้เล็กลง (~10–12px) และลดความทึบแสงลงเพื่อให้ไอคอน ! / ? ของ Questie เด่นกว่าเสมอ',
    ],
  },
  {
    id: 'audit-rarescanner-tomtom',
    groupName: 'RareScanner + TomTom',
    modules: ['RareScanner', 'TomTom'],
    currentState: 'enabled',
    recommendation: 'tune',
    category: 'map_quest',
    conflictSummary:
      'TomTom ใช้รับ Waypoint จาก Questie/RareScanner ได้ราบรื่น ส่วน RareScanner อาจแปะหมุด Treasure/Event ซ้ำกับ GatherLite',
    exactSettings: [
      'ใน RareScanner: เปิดแจ้งเตือน Rare NPCs (เช่น Gug Fatcandle, Croaky ใน Northshire หรือ Fedfennel ใน Elwynn) แต่ปิดการปักหมุด Containers/Treasures บนแผนที่ที่ซ้ำกับ GatherLite',
      'ใน TomTom: เปิดใช้งาน Arrows เฉพาะตอนวิ่งตาม Waypoint หรือตั้งขนาดลูกศรให้อยู่มุมบนไม่บังเป้า Soft Target ของจอย',
    ],
  },
  {
    id: 'audit-spoken-dialogue',
    groupName: 'Spoken Full Suite + DialogueUI',
    modules: [
      'DialogueUI',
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
    ],
    currentState: 'enabled',
    recommendation: 'tune',
    category: 'lore_audio',
    conflictSummary:
      'ทำงานประสานกันยอดเยี่ยมและเป็นหัวใจของสาย Lore-Immersive! ข้อควรระวังเดียวคือห้ามเปิดระบบ Auto-Accept/Turn-in เควสต์ใน Leatrix_Plus เพราะจะกดข้ามเสียง Spoken และหน้าต่าง DialogueUI ทันที',
    exactSettings: [
      'DialogueUI: เปิด Gamepad/Keybind Mode ให้ปุ่ม X (Interact) รับ/ส่งเควสต์และเลื่อนบทสนทนาได้ลื่นไหล (ForeverQuestTint ย้อมหัวข้อเควสต์ใหม่ให้ใน DialogueUI อัตโนมัติ)',
      'Spoken: เปิด Audio Ducking ให้เสียงเพลงและเอฟเฟกต์เกมเบาลงอัตโนมัติระหว่างมีเสียงพากย์ Places / Quests / Readables',
      'คง Audio Packs ทั้งหมดไว้ตามเดิม (รวมถึง SpokenQuestsAudioAlliance และ Shared) เพราะเป็นไฟล์เสียงเฉพาะส่วนของ Alliance & Forever',
    ],
  },
  {
    id: 'audit-foreverchronicle',
    groupName: 'ForeverChronicle Suite',
    modules: [
      'ForeverChronicle',
      'ForeverChronicle_Adventures',
      'ForeverChronicle_Kalimdor',
      'ForeverChronicle_EasternKingdoms',
    ],
    currentState: 'enabled',
    recommendation: 'safe',
    category: 'lore_audio',
    conflictSummary:
      'ไม่มีความขัดแย้ง — เป็นระบบสมุดบันทึกการผจญภัยเฉพาะของ WoW: Forever บันทึกเควสต์และมอนสเตอร์ตัวแรกครบถ้วน',
    exactSettings: [
      'เปิดใช้งานต่อเนื่องทั้ง 4 โมดูลนี้ และเปิดอ่านบันทึกหลังส่งเควสต์/ฆ่า Mob สายพันธุ์ใหม่ตัวแรก',
    ],
  },
  {
    id: 'audit-foreverchronicle-eses',
    groupName: 'ForeverChronicle_esES (Spanish Pack)',
    modules: ['ForeverChronicle_esES'],
    currentState: 'enabled',
    recommendation: 'disable',
    category: 'lore_audio',
    conflictSummary:
      'โมดูลภาษาสเปน (esES) ที่ไม่จำเป็นต้องโหลดใช้งาน ใช้พื้นที่หน่วยความจำโดยเปล่าประโยชน์และเสี่ยงแสดงข้อความปนภาษา',
    exactSettings: [
      'ติ๊ก Disable ForeverChronicle_esES ในหน้าต่าง AddOns ออกได้เลย',
    ],
  },
  {
    id: 'audit-autobiographer',
    groupName: 'AutoBiographer',
    modules: ['AutoBiographer'],
    currentState: 'enabled',
    recommendation: 'tune',
    category: 'lore_audio',
    conflictSummary:
      'ซ้ำซ้อนบางส่วนกับ ForeverChronicle ในแง่การบันทึกเลเวล/บอสและการถ่ายภาพหน้าจออัตโนมัติ (อาจกระตุก 2 จังหวะพร้อมกันเวลาอัปเลเวลหรือฆ่าบอส)',
    exactSettings: [
      'เข้าตั้งค่า AutoBiographer → ปิด Take Screenshot on Level Up / Boss Kill (ให้ ForeverChronicle หรือการกดถ่ายเองคุมแทน) และปิด Popup Banner กลางจอ',
      'เก็บไว้ดูเฉพาะสถิติ Kill Count, Gold Earned และ Death Log ที่ละเอียดกว่า Chronicle',
    ],
  },
  {
    id: 'audit-leatrix-plus',
    groupName: 'Leatrix_Plus',
    modules: ['Leatrix_Plus'],
    currentState: 'enabled',
    recommendation: 'tune',
    category: 'ui_bags',
    conflictSummary:
      'มีฟีเจอร์ที่ชนกับ DialogueUI/Spoken (Auto Quest), LootTriage (Faster Auto Loot), และ Console CVars (Camera/Combat) หากเปิดมั่ว',
    exactSettings: [
      'ใน /ltp → Automation: ปิด Automate Quests เด็ดขาด (เพื่อให้ฟัง Spoken และอ่าน DialogueUI ครบ 100%)',
      'ใน /ltp → Automation: เปิด Sell Junk Automatically + Repair Automatically (สะดวกมากเมื่อเล่นด้วยจอยไม่ต้องคลิกขายขยะทีละชิ้น)',
      'ใน /ltp → Interface/System: ปิด Faster Auto Loot หากพบว่า LootTriage อ่านหน้าต่าง Loot ไม่ทัน และตั้ง Max Camera Zoom สอดคล้องกับ /console cameraDistanceMaxZoomFactor 2.6',
    ],
  },
  {
    id: 'audit-loottriage-oneforall-fishing',
    groupName: 'LootTriage + OneForAll + ForeverFishing',
    modules: ['LootTriage', 'OneForAll', 'ForeverFishing'],
    currentState: 'enabled',
    recommendation: 'safe',
    category: 'ui_bags',
    conflictSummary:
      'ไม่ทับซ้อนกันและช่วยผู้เล่นจอยอย่างมาก: LootTriage ชี้ขยะราคาถูกสุดเวลาช่องเต็ม, OneForAll (/ofa) รวมคู่มือดันเจี้ยน/อาชีพ, ForeverFishing ตกปลาปุ่มเดียวบนจอย',
    exactSettings: [
      'LootTriage: คงการป้องกัน Quest Items และ Trade Goods ไว้ตามค่าเริ่มต้น (ป้องกันเผลอลบของเควสต์/แร่/เนื้อหมาป่า)',
      'OneForAll: เรียกดูด้วย /ofa เมื่อต้องการเช็กตารางดรอปใน Hall of Thanes (Lv 13) หรือ Deadmines (Lv 17+)',
      'ForeverFishing: ผูกปุ่ม Casting ไว้บนแถบ RT + R4 เพื่อสลับมาตกปลาทำ Cooking +5% XP ได้สบาย',
    ],
  },
  {
    id: 'audit-auctionator',
    groupName: 'Auctionator',
    modules: ['Auctionator'],
    currentState: 'enabled',
    recommendation: 'tune',
    category: 'ui_bags',
    conflictSummary:
      'สำคัญมากสำหรับ Bank Alt หน้า Auction House และเช็กราคาแร่/ผ้า แต่ค่าเริ่มต้นจะเพิ่มบรรทัดราคา Vendor/AH/Disenchant ลงใน Tooltip ของทุกไอเทม ซึ่งอาจทำให้ Tooltip ยาวเกินไปเมื่อซ้อนกับ Questie และ AllTheThings',
    exactSettings: [
      'ใน Auctionator → Tooltips: ปิดบรรทัดที่ไม่จำเป็น (เช่น Show Vendor Price ซ้ำหาก Leatrix_Plus แสดงอยู่แล้ว และปิด Show Enchant Materials เฉพาะตอนไม่ได้ใช้บนตัวหลัก) เหลือเฉพาะราคา Auction Price สั้นๆ 1 บรรทัด',
      'ใช้ Auctionator สแกนตลาดและตั้งขายของบน Bank Alt ที่หน้า AH เมือง Stormwind เป็นหลัก ส่วนตัวหลัก Paladin เปิดไว้เฉพาะดูราคาแร่/ของเขียวเวลาส่งจดหมาย',
    ],
  },
  {
    id: 'audit-narcissus-photo',
    groupName: 'Narcissus Suite + CleanPhotoModeForever',
    modules: [
      'Narcissus',
      'Narcissus_Achievements',
      'Narcissus_BagFilter',
      'Narcissus_Barbershop',
      'Narcissus_Database_Item',
      'Narcissus_Database_NPC',
      'Narcissus_GamePad',
      'CleanPhotoModeForever',
    ],
    currentState: 'enabled',
    recommendation: 'keep_disabled',
    category: 'ui_bags',
    conflictSummary:
      'คุณปิด Narcissus_GamePad ไว้ถูกต้องแล้ว! หากเปิดอาจชนกับ Blizzard Native Gamepad UI / PadForge ส่วน CleanPhotoModeForever ไม่ชนกับ Narcissus แต่แนะนำให้เลือกปุ่ม Shortcut คนละปุ่ม',
    exactSettings: [
      'คง Narcissus_GamePad = Disabled ไว้ตามเดิม (ห้ามเปิดขณะใช้ Gamepad UI)',
      'ใน Narcissus: ปิด Item/NPC Tooltip เสริมหากยาวเกินไปจนดัน Tooltip ของ Questie + ATT ตกขอบจอ',
      'ใช้ CleanPhotoModeForever สำหรับซ่อน HUD ถ่ายรูปทิวทัศน์เร็วๆ และใช้ Narcissus สำหรับส่องเกราะ/Transmog ตัวละคร',
    ],
  },
  {
    id: 'audit-betterblizzplates',
    groupName: 'BetterBlizzPlates + FiveSecondRule',
    modules: ['BetterBlizzPlates', 'FiveSecondRule'],
    currentState: 'enabled',
    recommendation: 'tune',
    category: 'combat_dbm',
    conflictSummary:
      'เข้าคู่กับจอยได้ดีมาก! BetterBlizzPlates ทำให้ Soft Target มองเห็นหลอดเลือด/หลอดร่ายเวทของศัตรูชัด แต่ต้องตั้งขนาดไม่ให้บังชื่อเควสต์หรือไอคอน Questie บนจอย',
    exactSettings: [
      'BetterBlizzPlates: เปิด Castbar บน Enemy Nameplate ใหญ่ชัดเจน (ช่วยดูจังหวะกด Hammer of Justice Lv 8 ขัดสกิลศัตรู), เปิด Quest Indicator และปรับ Alpha ของมอนที่ไม่ได้เล็งให้จางลงเล็กน้อยเพื่อให้ Soft Target เด่นที่สุด',
      'FiveSecondRule: ลากหลอดจับเวลา 5 วินาทีมาวางใต้/ข้าง Personal Resource Display กลางจอ เพื่อดูจังหวะ Mana Regen หลังกด Judgement',
    ],
  },
  {
    id: 'audit-dbm-gtfo',
    groupName: 'DBM Suite + GTFO',
    modules: [
      'DBM-Core',
      'DBM-GUI',
      'DBM-StatusBarTimers',
      'DBM-SoundEventsPack',
      'DBM-VPVEM',
      'DBM-Party-Forever',
      'DBM-Party-Vanilla',
      'DBM-Raids-Vanilla',
      'DBM-Azeroth',
      'GTFO',
    ],
    currentState: 'enabled',
    recommendation: 'tune',
    category: 'combat_dbm',
    conflictSummary:
      'ชุดแจ้งเตือนบอสและพื้นอันตรายครบชุด (รวม DBM-Party-Forever สำหรับดันเจี้ยนใหม่อย่าง Hall of Thanes) แต่เสียงเตือน DBM + VPVEM + GTFO อาจดังซ้อนกันเวลาเหยียบกับดัก',
    exactSettings: [
      'ใน GTFO (/gtfo): ลดระดับเสียงลงเหลือ 30–50% และตั้งให้ไม่เตือนซ้ำเมื่อเสียงเตือนหลักของ DBM กำลังทำงานใน Fight บอส',
      'ใน DBM (/dbm): ย้ายแถบ Bar Timer ไปมุมซ้าย/ขวาบน ไม่ให้บังกลางจอที่จอยใช้เล็ง Soft Target และตรวจเปิด DBM-Party-Forever เสมอ',
      'โมดูล DBM-Raids-Vanilla / DBM-Azeroth โหลดเฉพาะเมื่อเข้าพื้นที่ ไม่กิน RAM ช่วง Lv 1–20',
    ],
  },
  {
    id: 'audit-error-and-blizz',
    groupName: 'Error Handlers & Blizzard Core Frames',
    modules: [
      '!BugGrabber',
      'BugSack',
      'Blizzard_ObjectiveTracker',
      'Blizzard_CompactRaidFrames',
      '!Swatter',
      '!ImprovedErrorFrame',
    ],
    currentState: 'enabled',
    recommendation: 'keep_disabled',
    category: 'system',
    conflictSummary:
      'การเปิด !BugGrabber + BugSack และปิด !Swatter + !ImprovedErrorFrame นั้นถูกต้องสมบูรณ์แบบแล้ว (ห้ามเปิด Error Handler หลายตัวพร้อมกันเด็ดขาด)',
    exactSettings: [
      'คง !Swatter และ !ImprovedErrorFrame = Disabled ไว้ตลอดไป',
      'ใน BugSack: ตั้งค่า Mute Sound เพื่อไม่ให้เสียง "Fatality" ดังแทรกเสียงพากย์ Spoken ระหว่างเดินทาง',
      'คง Blizzard_ObjectiveTracker และ Blizzard_CompactRaidFrames = Enabled เพื่อให้ Questie Tracker และปาร์ตี้ดันเจี้ยน Lv 13–20 ทำงานได้ปกติ',
    ],
  },
];

export const CONTROLLER_LAYOUT_LV1_20: ControllerLayerSlot[] = [
  // Base / No Modifier + Hardware Back Paddles (L4=D-Pad Left, R4=D-Pad Right)
  {
    id: 'pad-l4-dpad-left',
    layer: 'base',
    layerLabel: 'No Modifier · Back Paddle',
    input: 'L4 → D-Pad Left',
    unlockLevel: 'Lv 1+',
    assignment: 'Target Nearest Enemy (สลับเป้าศัตรู / Soft Target Lock)',
    rationale:
      'GameSir Nova 2 Lite บังคับแมป L4 เป็นปุ่มจอยเท่านั้น การตั้งเป็น D-Pad Left ทำให้เปลี่ยนเป้ามอนสเตอร์กลางดงได้ทันทีโดยไม่ต้องปล่อยนิ้วโป้งซ้ายจากอนาล็อกเดิน',
  },
  {
    id: 'pad-r4-dpad-right',
    layer: 'base',
    layerLabel: 'No Modifier · Back Paddle',
    input: 'R4 → D-Pad Right',
    unlockLevel: 'Lv 1+',
    assignment: 'Macro [M1]: /startattack (เปิดการฟันทันที)',
    rationale:
      'นิ้วกลางขวาที่ R4 กดเปิด Swing / ยืนยันเป้าได้ตลอดเวลาโดยนิ้วโป้งขวายังคุมกล้องบน Right Stick ได้อิสระ แก้ปัญหาลืมตีขาวหลังเปลี่ยนเป้าหรือร่ายเวท',
  },
  {
    id: 'pad-face-a',
    layer: 'base',
    layerLabel: 'No Modifier · ABXY Locked',
    input: 'A (Locked)',
    unlockLevel: 'Lv 1+',
    assignment: 'Jump (กระโดด)',
    rationale:
      'Blizzard Native Gamepad UI ล็อก A เป็นกระโดด (หากต้องการตั้งสกิลเพิ่มเติมเมื่ออยู่บนพื้น/อากาศโดยไม่ติดล็อก แนะนำโหลด Addon PadForge)',
  },
  {
    id: 'pad-face-x',
    layer: 'base',
    layerLabel: 'No Modifier · ABXY Locked',
    input: 'X (Locked)',
    unlockLevel: 'Lv 1+',
    assignment: 'Interact with Target / Soft Target (คุย NPC / เก็บของ / ขุดแร่)',
    rationale:
      'ใช้งานร่วมกับ DialogueUI + Spoken + SoftTargetInteract 1 ได้สมบูรณ์ กด X ปุ่มเดียวเพื่อคุย, รับ/ส่งเควสต์, เก็บหีบ และขุด Copper Ore',
  },
  {
    id: 'pad-face-b',
    layer: 'base',
    layerLabel: 'No Modifier · Primary Skill',
    input: 'B',
    unlockLevel: 'Lv 1–20',
    assignment: 'Lv 6+: Macro [M5] Holy Strike + /startattack (Lv 1–5 ใช้เป็นช่อง Seal ชั่วคราว)',
    rationale:
      'ใน WoW: Forever สกิล Holy Strike (Lv 6) คือท่าโจมตีหลักที่กดบ่อยที่สุด วางไว้ที่ปุ่ม B เพื่อให้กดสลับกับฟัน 2H ได้คล่องมือที่สุด',
  },
  {
    id: 'pad-face-y',
    layer: 'base',
    layerLabel: 'No Modifier · Primary Skill',
    input: 'Y',
    unlockLevel: 'Lv 1–20',
    assignment: 'Macro [M3a] Auto-Attack / Seal Toggle (หรือ [M4a] Seal → Judgement Sequence)',
    rationale:
      'ใน WoW: Forever สกิล Judgement ไม่ลบ Seal ออกจากตัว! จึงวาง [M3a] (Seal of Righteousness Lv 1–19 → [M3b] Seal of Command Lv 20) หรือใช้ [M4a] กดปุ่มเดียวเปิด Seal แล้วตามด้วย Judgement ได้เลย',
  },
  {
    id: 'pad-dpad-up',
    layer: 'base',
    layerLabel: 'No Modifier · D-Pad',
    input: 'D-Pad Up',
    unlockLevel: 'Lv 4+',
    assignment: 'Macro [M2]: /dismount + Judgement + /startattack',
    rationale:
      'ใช้ยิง Judgement ระยะ 10 หลาเพื่อดึงมอนสเตอร์แยกออกมาทีละตัว (Pull) หรือกด Off-GCD จังหวะ Seal จะหมดโดยไม่ชนกับปุ่ม B/Y',
  },
  {
    id: 'pad-dpad-down',
    layer: 'base',
    layerLabel: 'No Modifier · D-Pad',
    input: 'D-Pad Down',
    unlockLevel: 'Lv 8+',
    assignment: 'Hammer of Justice (Stun / ขัดร่ายเวท 6 วินาที)',
    rationale:
      'เมื่อเห็น Castbar บน BetterBlizzPlates กด D-Pad Down สตั๊นศัตรูทันที ใช้หยุดมอนสายเวทของ Defias หรือแอบฮีลตัวเองกลางไฟต์',
  },
  {
    id: 'pad-sticks-l3r3',
    layer: 'base',
    layerLabel: 'No Modifier · Stick Clicks',
    input: 'L3 / R3 (กดก้านอนาล็อก)',
    unlockLevel: 'Lv 1+',
    assignment: 'L3 = Auto-Run · R3 = Toggle World Map (Questie) / Mount (Lv 40+)',
    rationale:
      'ลดการต้องจับเมาส์/คีย์บอร์ดระหว่างวิ่งข้ามโซนใน Elwynn/Westfall และเปิดแผนที่ Questie ดูพิกัดด้วยมือเดียว (Mount ปลดล็อกที่ Lv 40)',
  },

  // LT Layer: Combat Burst, AoE, Self-Heal & Panic Buttons
  {
    id: 'pad-lt-a',
    layer: 'lt',
    layerLabel: 'LT + Button (Combat & Saves)',
    input: 'LT + A',
    unlockLevel: 'Lv 1+',
    assignment: 'Macro [M7]: Holy Light [@player] (ฮีลตัวเองไม่หลุดเป้า)',
    rationale:
      'ฮีลตัวเองทันทีแม้ Soft Target ยังล็อกมอนสเตอร์อยู่ ปลอดภัยสุดตอนสู้ Elite หรือโดนมอนรุม 2 ตัว',
  },
  {
    id: 'pad-lt-b',
    layer: 'lt',
    layerLabel: 'LT + Button (Combat & Saves)',
    input: 'LT + B',
    unlockLevel: 'Lv 20 (Lv 1–19 ใส่ Health Potion / Freedom Lv 18)',
    assignment: 'Macro [M6]: Consecration + /startattack (วางพื้น AoE Lv 20)',
    rationale:
      'ท่า AoE พื้นฐานใหม่ของ Paladin ที่ Lv 20 (ช่วง Lv 1–19 วาง Health Potion, Bandage หรือ Blessing of Freedom Lv 18 ไว้ในช่องนี้ชั่วคราว)',
  },
  {
    id: 'pad-lt-x',
    layer: 'lt',
    layerLabel: 'LT + Button (Combat & Saves)',
    input: 'LT + X',
    unlockLevel: 'Lv 8+',
    assignment: 'Macro [M9]: Purify [@player] (ล้างพิษ/โรคทันที)',
    rationale:
      'มอนสเตอร์ใน Elwynn/Westfall/Duskwood มีพิษลดค่าพลังและโรคบ่อยมาก กด LT+X ล้างใส่ตัวเองได้ทันทีไม่เสียจังหวะ',
  },
  {
    id: 'pad-lt-y',
    layer: 'lt',
    layerLabel: 'LT + Button (Combat & Saves)',
    input: 'LT + Y',
    unlockLevel: 'Lv 6+',
    assignment: 'Macro [M8]: /stopcasting + Divine Protection (โล่อมตะฉุกเฉิน)',
    rationale:
      'ตัดหลอดร่าย Holy Light ที่กำลังค้างอยู่แล้วเปิดอมตะทันที ช่วยรอดชีวิตเวลาพลาดดึงฝูง Murloc หรือ Defias ในถ้ำ',
  },
  {
    id: 'pad-lt-l4',
    layer: 'lt',
    layerLabel: 'LT + Back Paddle',
    input: 'LT + L4 (D-Pad Left)',
    unlockLevel: 'Lv 10+',
    assignment: 'Macro [M10]: /stopcasting + Blessing of Protection [@player]',
    rationale:
      'กันความเสียหายกายภาพ 100% (ใช้กดฮีลตัวเองหรือช่วยเพื่อนสายฮีลใน Hall of Thanes Lv 13+)',
  },
  {
    id: 'pad-lt-r4',
    layer: 'lt',
    layerLabel: 'LT + Back Paddle',
    input: 'LT + R4 (D-Pad Right)',
    unlockLevel: 'Lv 10+',
    assignment: 'Macro [M10]: /stopcasting + Lay on Hands [@player]',
    rationale:
      'CD นาน 20 นาที จึงแยกมาไว้หลัง LT+R4 เพื่อไม่ให้เผลอกดโดนโดยไม่ตั้งใจเวลาตีมอนสเตอร์ปกติ',
  },
  {
    id: 'pad-lt-dpad-ud',
    layer: 'lt',
    layerLabel: 'LT + D-Pad Up / Down',
    input: 'LT + D-Pad Up / Down',
    unlockLevel: 'Lv 6–20',
    assignment: 'Up = Seal of the Crusader (Judgement เปิดดีบัฟ) · Down = Exorcism (Lv 20 Undead/Demon)',
    rationale:
      'สำหรับบอส/Elite เลือดเยอะ: เปิด LT+D-Pad Up เพื่อ Judge Crusader เพิ่ม Holy Damage จากนั้นสลับกลับ Seal หลักด้วย Y',
  },

  // RT Layer: 1-Hour Buffs, Auras, Professions & Recovery
  {
    id: 'pad-rt-dpad-up',
    layer: 'rt',
    layerLabel: 'RT + D-Pad (Buffs & Auras)',
    input: 'RT + D-Pad Up / Down',
    unlockLevel: 'Lv 1–16',
    assignment: 'Up = Blessing of Might [@player] (Lv 4) · Down = Blessing of Wisdom [@player] (Lv 14)',
    rationale:
      'ต่อบัฟ 1 ชั่วโมงให้ตัวเองใน 1 ปุ่ม (Wisdom ใช้ตอนลงดันเจี้ยน/ฮีล หรือช่วงฟาร์มที่ต้องการฟื้น Mana ต่อเนื่อง)',
  },
  {
    id: 'pad-rt-face',
    layer: 'rt',
    layerLabel: 'RT + ABXY (Sustain & Travel)',
    input: 'RT + A / B / X / Y',
    unlockLevel: 'Lv 1–20',
    assignment: 'A = Devotion / Retribution Aura · B = Cooking Food (+5% XP) · X = Water (Drink) · Y = Basic Campfire',
    rationale:
      'รวมการสลับ Aura, กินอาหารบัฟ +5% XP, นั่งดื่มน้ำระหว่างพัก และจุด Basic Campfire ไว้บน RT ฝั่งขวาทั้งหมด',
  },
  {
    id: 'pad-rt-paddles',
    layer: 'rt',
    layerLabel: 'RT + Back Paddles (Professions / Tank)',
    input: 'RT + L4 / R4',
    unlockLevel: 'Lv 10–16+',
    assignment: 'RT + L4 = Seal of Fury (Lv 10) + Righteous Fury (Lv 16 Tank) · RT + R4 = ForeverFishing / Find Minerals',
    rationale:
      'สลับโหมดเป็น Tank ในดันเจี้ยน Hall of Thanes (Lv 13+) / Deadmines ได้ไว และกดตกปลา ForeverFishing จากจอยได้เลย',
  },

  // LT + RT Dual Trigger: Safe Utility Bar
  {
    id: 'pad-ltrt-safe',
    layer: 'ltrt',
    layerLabel: 'LT + RT (Dual Trigger Safe Bar)',
    input: 'LT + RT + A / B / X / Y',
    unlockLevel: 'Lv 1–12+',
    assignment: 'A = Redemption (Lv 12 ชุบชีวิต) · B = Hearthstone · X = Open Bags · Y = Chronicle / OneForAll (/ofa)',
    rationale:
      'ปุ่มที่ห้ามกดพลาดกลางไฟต์ (เช่น Hearthstone กลับโรงเตี๊ยมหรือ Redemption นอกคอมแบต) ย้ายมาไว้ที่ LT+RT เพื่อความปลอดภัย 100%',
  },
];

export const PALADIN_MACROS_LV1_20: PaladinMacroLv20[] = [
  {
    id: 'm1-startattack',
    title: '[M1] Pure Start Attack (เปิดฟันอัตโนมัติ)',
    unlockLevel: 'Lv 1+',
    levelTier: 'lv1_5',
    slotSuggestion: 'R4 (D-Pad Right)',
    code: '/startattack',
    explanation:
      'สั่งเปิด Auto-Attack ใส่เป้าหมาย Soft Target ทันทีโดยไม่ยกเลิกการฟันหากกดรัว และไม่ติดปัญหาเปลี่ยนเป้าแล้วตัวละครยืนนิ่ง',
  },
  {
    id: 'm2-judgement',
    title: '[M2] Judgement + Dismount + Start Attack',
    unlockLevel: 'Lv 4+',
    levelTier: 'lv1_5',
    slotSuggestion: 'D-Pad Up',
    code: '#showtooltip Judgement\n/dismount\n/startattack\n/cast Judgement',
    explanation:
      'ยิง Judgement (Off-GCD) พร้อมเปิด Swing ทันที (มี /dismount เผื่อไว้สำหรับ Lv 40+) เหมาะสำหรับ Pull มอนสเตอร์ระยะ 10 หลาออกมาสู้ทีละตัวโดยไม่ลบ Seal ออกจากตัว',
  },
  {
    id: 'm3-seal-righteousness',
    title: '[M3a] Auto-Attack / Seal of Righteousness Toggle',
    unlockLevel: 'Lv 1–19',
    levelTier: 'lv1_5',
    slotSuggestion: 'ปุ่ม Y / ช่องหลัก (1–19)',
    code: '#showtooltip Seal of Righteousness\n/dismount\n/cast Seal of Righteousness\n/startattack',
    explanation:
      'เปิด/ต่อเวลา Seal of Righteousness พร้อมสลับเข้าสู่โหมด Auto-Attack ทันทีในปุ่มเดียว (กดซ้ำไม่ยกเลิกการฟัน) ทำงานร่วมกับอาวุธ 2H ช้าและ ForeverSwing ได้แม่นยำ',
  },
  {
    id: 'm4-seal-judgement-sequence',
    title: '[M4a] Seal / Judgement Sequence (Forever 30s Seal)',
    unlockLevel: 'Lv 4–19',
    levelTier: 'lv1_5',
    slotSuggestion: 'ปุ่ม Y (หรือ B ช่วง Lv 4–5)',
    code: '#showtooltip\n/startattack\n/castsequence reset=30/combat Seal of Righteousness, Judgement, Judgement, Judgement',
    explanation:
      'เพราะใน WoW: Forever ท่า Judgement ไม่ลบ Seal: กดครั้งที่ 1 เพื่อเปิด Seal of Righteousness (อยู่ได้ 30 วิ) + เข้าฟัน, จากนั้นกดครั้งที่ 2–4 เพื่อยิง Judgement ซ้ำได้ทันทีโดยไม่เสีย Mana ร่าย Seal ใหม่ และจะรีเซ็ตเมื่อออกจากคอมแบต',
  },
  {
    id: 'm4-judge-reseal-combo',
    title: '[M4b] Elite/Boss Opener: Crusader Judge → Main Seal',
    unlockLevel: 'Lv 6–20',
    levelTier: 'lv1_5',
    slotSuggestion: 'ช่องเสริม / ปุ่ม B หรือ D-Pad',
    code: '#showtooltip\n/startattack\n/castsequence reset=12/combat Seal of the Crusader, Judgement, Seal of Righteousness',
    explanation:
      'สำหรับสู้ Elite/Boss เลือดเยอะ: กด 1 เปิด Seal of the Crusader → กด 2 ยิง Judgement แปะดีบัฟเพิ่ม Holy Damage → กด 3 สลับกลับมาถือ Seal of Righteousness (เมื่อถึง Lv 20 ให้เปลี่ยนตัวสุดท้ายเป็น Seal of Command)',
  },
  {
    id: 'm7-holylight-self',
    title: '[M7] Self-Heal Holy Light [@player]',
    unlockLevel: 'Lv 1+',
    levelTier: 'lv1_5',
    slotSuggestion: 'LT + A',
    code: '#showtooltip Holy Light\n/cast [@player] Holy Light',
    explanation:
      'ร่าย Holy Light ใส่ตัวเองเสมอแม้ยังล็อกเป้าหมายศัตรูอยู่บน Soft Target ไม่ต้องกดยกเลิกเป้าให้เสียเวลา',
  },
  {
    id: 'm5-holystrike',
    title: '[M5] Holy Strike + Dismount + Start Attack',
    unlockLevel: 'Lv 6+',
    levelTier: 'lv6_12',
    slotSuggestion: 'ปุ่ม B (หลัก)',
    code: '#showtooltip Holy Strike\n/dismount\n/startattack\n/cast Holy Strike',
    explanation:
      'ท่าโจมตี Melee หลักของ Paladin ใน WoW: Forever ตั้งแต่ Lv 6 เป็นต้นไป กดทุกครั้งที่คูลดาวน์พร้อมโดยคง Auto-Attack ไว้ตลอดเวลา',
  },
  {
    id: 'm8-bubble-stopcast',
    title: '[M8] Emergency Stopcast + Divine Protection',
    unlockLevel: 'Lv 6+',
    levelTier: 'lv6_12',
    slotSuggestion: 'LT + Y (ฉุกเฉิน)',
    code: '#showtooltip Divine Protection\n/stopcasting\n/cast Divine Protection',
    explanation:
      'ตัดการร่ายเวทที่ค้างอยู่ (เช่น Holy Light ที่ร่ายไม่ทัน) แล้วกางโล่อมตะทันที 100% เมื่อพลาดดึงมอนสเตอร์เกิน 2 ตัว',
  },
  {
    id: 'm9-purify-self',
    title: '[M9] Self-Cleanse Purify [@player]',
    unlockLevel: 'Lv 8+',
    levelTier: 'lv6_12',
    slotSuggestion: 'LT + X',
    code: '#showtooltip Purify\n/cast [@player] Purify',
    explanation:
      'ล้าง Poison และ Disease ออกจากตัวเองทันทีโดยไม่หลุดเป้าศัตรู (หากลงดันเจี้ยนและต้องการช่วยเพื่อน ให้เปลี่ยน [@player] เป็น [@mouseover,help,nodead][@player])',
  },
  {
    id: 'm10-emergency-loh-bop',
    title: '[M10] Lay on Hands & Blessing of Protection [@player]',
    unlockLevel: 'Lv 10+',
    levelTier: 'lv6_12',
    slotSuggestion: 'LT + R4 / LT + L4',
    code: '#showtooltip Lay on Hands\n/stopcasting\n/cast [@player] Lay on Hands',
    explanation:
      'Macro กู้ชีวิตเต็มหลอดทันที (แนะนำทำอีก Macro แยกสำหรับ Blessing of Protection โดยเปลี่ยนชื่อสกิลเป็น /cast [@player] Blessing of Protection วางที่ LT+L4)',
  },
  {
    id: 'm11-blessings-self',
    title: '[M11] Self-Buff Might / Wisdom [@player]',
    unlockLevel: 'Lv 4 / Lv 14',
    levelTier: 'lv14_20',
    slotSuggestion: 'RT + D-Pad Up / Down',
    code: '#showtooltip Blessing of Might\n/cast [@player] Blessing of Might',
    explanation:
      'ต่อบัฟ 1 ชั่วโมงให้ตัวเองโดยไม่หลุด Soft Target — สร้างอีกอันสำหรับ Blessing of Wisdom ตอน Lv 14 (/cast [@player] Blessing of Wisdom) ไว้ใช้ช่วงฟาร์มต่อเนื่องหรือลงดันเจี้ยน',
  },
  {
    id: 'm3b-seal-command',
    title: '[M3b] Seal of Command + Dismount + Start Attack',
    unlockLevel: 'Lv 20 (Talent)',
    levelTier: 'lv14_20',
    slotSuggestion: 'ปุ่ม Y / แทนที่ M3a',
    code: '#showtooltip Seal of Command\n/dismount\n/cast Seal of Command\n/startattack',
    explanation:
      'เมื่อถึง Lv 20 และอัป Talent สาย Retribution จนได้ Seal of Command ให้เปลี่ยนมาใช้ Seal นี้คู่กับอาวุธ 2H ช้า (เช่น Verigan’s Fist) เพื่อเบิร์ส Holy Damage รุนแรง',
  },
  {
    id: 'm6-consecration',
    title: '[M6] Consecration + Start Attack (AoE Lv 20)',
    unlockLevel: 'Lv 20',
    levelTier: 'lv14_20',
    slotSuggestion: 'LT + B',
    code: '#showtooltip Consecration\n/cast Consecration\n/startattack',
    explanation:
      'วางพื้นไฟศักดิ์สิทธิ์ AoE รอบตัวพร้อมสั่งตีอัตโนมัติ ใช้เก็บมอนสเตอร์เป็นกลุ่มหรือดึง Aggro ช่วงลง Deadmines / Ruins of Lordaeron',
  },
  {
    id: 'm12-flash-of-light',
    title: '[M12] Flash of Light [@player] (Fast Heal Lv 20)',
    unlockLevel: 'Lv 20',
    levelTier: 'lv14_20',
    slotSuggestion: 'LT + D-Pad Left / Action Bar',
    code: '#showtooltip Flash of Light\n/cast [@player] Flash of Light',
    explanation:
      'ฮีลไว 1.5 วินาทีประหยัด Mana สำหรับเติมเลือดหลังจบไฟต์โดยไม่ต้องนั่งพักนาน (ปลดล็อกที่ Lv 20)',
  },
];

export const PALADIN_SOLO_KEYBINDS_LV1_20: PaladinSoloKeybind[] = [
  {
    id: 'kb-seal-righteousness',
    spellName: 'Seal of Righteousness (Auto-Attack Toggle)',
    unlockLevel: 'Lv 1–19',
    category: 'core_dps',
    gamepadBind: 'Y (หรือ B ช่วง Lv 1–5)',
    actionBarSlot: 'Main Bar Slot 2',
    soloRotationNote:
      'กดเปิดบัฟอาวุธก่อนเข้าปะทะทุกครั้งด้วย Macro [M3a] เพื่อเริ่ม Auto-Attack ทันที คู่กับอาวุธ 2H ช้าให้โบนัส Holy Damage เต็มเม็ดเต็มหน่วย',
    manaTip: 'เปิดไว้ตลอด 30 วินาทีต่อ 1 ครั้ง และใช้แค่ Rank ล่าสุดเมื่อต้องการฆ่ามอนสเตอร์ไว',
  },
  {
    id: 'kb-judgement',
    spellName: 'Judgement (Off-GCD Pull & Burst)',
    unlockLevel: 'Lv 4+',
    category: 'core_dps',
    gamepadBind: 'D-Pad Up (หรือ Y คู่ Macro M4a/M4b)',
    actionBarSlot: 'Main Bar Slot 3',
    soloRotationNote:
      'ใช้ยิงระยะ 10 หลาเพื่อดึงมอนสเตอร์แยกออกมาทีละตัว (Front-Loading) พร้อมทำดาเมจทันทีโดยไม่รีเซ็ตวงฟันอาวุธ 2H',
    manaTip: 'ยิง Judgement เปิดไฟต์ 1 ครั้งแล้วปล่อยฟันธรรมดาปิดฉาก เพื่อให้หลอด FiveSecondRule ฟื้น Mana เต็มก่อนจบตัว',
  },
  {
    id: 'kb-holy-strike',
    spellName: 'Holy Strike (Primary Melee Filler)',
    unlockLevel: 'Lv 6+',
    category: 'core_dps',
    gamepadBind: 'B (แทนที่ช่อง Seal ชั่วคราวหลัง Lv 6)',
    actionBarSlot: 'Main Bar Slot 1',
    soloRotationNote:
      'สกิลโจมตีประชิดหลักของ WoW: Forever กดสลับกับจังหวะฟัน 2H บน ForeverSwing เมื่อมอนสเตอร์เลือดเหลือ >40% เพื่อเร่งปิดเกม',
    manaTip: 'หากมอนสเตอร์ใกล้ตาย (<20% HP) ให้เก็บ Mana งดกด Holy Strike แล้วฟันขาวปิดฉากแทน',
  },
  {
    id: 'kb-startattack-target',
    spellName: 'Target Nearest Enemy & /startattack',
    unlockLevel: 'Lv 1+',
    category: 'core_dps',
    gamepadBind: 'L4 (D-Pad Left) = Target · R4 (D-Pad Right) = /startattack',
    actionBarSlot: 'Main Bar Slot 4 (R4 Macro)',
    soloRotationNote:
      'นิ้วกลางซ้ายสลับเป้าด้วย L4 และนิ้วกลางขวาเปิดฟันทันทีด้วย R4 โดยไม่ต้องปล่อยนิ้วโป้งจากแกนอนาล็อกซ้าย/ขวา',
    manaTip: 'ใช้ Mana 0 หน่วย ช่วยยืนยัน Soft Target และไม่ให้พลาดรอบ Swing แม้เพิ่งเปลี่ยนเป้า',
  },
  {
    id: 'kb-holy-light',
    spellName: 'Holy Light [@player] (Solo Self-Heal)',
    unlockLevel: 'Lv 1+',
    category: 'sustain_defense',
    gamepadBind: 'LT + A',
    actionBarSlot: 'LT Bar Slot 1',
    soloRotationNote:
      'ร่ายฮีลตัวเองทันทีโดยไม่หลุดเป้าศัตรู แนะนำให้กดหลังปราบมอนสเตอร์จบตัวหรือหลังสตั๊นด้วย Hammer of Justice',
    manaTip: 'ฮีลทีเดียวให้เกือบเต็มหลอดแล้วเดินต่อเพื่อให้ FiveSecondRule นับใหม่ระหว่างวิ่งเข้าหามอนตัวถัดไป',
  },
  {
    id: 'kb-divine-protection',
    spellName: 'Divine Protection (/stopcasting Bubble)',
    unlockLevel: 'Lv 6+',
    category: 'sustain_defense',
    gamepadBind: 'LT + Y',
    actionBarSlot: 'LT Bar Slot 4',
    soloRotationNote:
      'ปุ่มเอาตัวรอดอันดับ 1 เมื่อพลาดดึงมอนเกิน 2 ตัว กดตัดการร่ายเวทที่ค้างอยู่แล้วเปิดอมตะ 6–8 วินาทีเพื่อกด Holy Light ต่อได้ปลอดภัย',
    manaTip: 'Cooldown 5 นาที ใช้คู่ Macro [M8] เพื่อให้กดติดทันทีแม้กำลังร่ายเวทอื่นอยู่',
  },
  {
    id: 'kb-hammer-justice',
    spellName: 'Hammer of Justice (Stun / Interrupt)',
    unlockLevel: 'Lv 8+',
    category: 'sustain_defense',
    gamepadBind: 'D-Pad Down',
    actionBarSlot: 'Main Bar Slot 5',
    soloRotationNote:
      'สตั๊น 3–6 วินาที ใช้ขัดร่ายเวท Defias Pillager/Geomancer (ดู Castbar บน BetterBlizzPlates) หรือหยุดมอนตีเพื่อแอบฮีลตัวเอง',
    manaTip: 'ช่วยลดความเสียหายที่ได้รับ ทำให้แทบไม่ต้องเสีย Mana กด Holy Light บ่อยระหว่างเก็บเลเวล',
  },
  {
    id: 'kb-purify-loh',
    spellName: 'Purify [@player] & Lay on Hands (Lv 10)',
    unlockLevel: 'Lv 8–10+',
    category: 'sustain_defense',
    gamepadBind: 'LT + X (Purify) · LT + R4 (Lay on Hands) · LT + L4 (BoP)',
    actionBarSlot: 'LT Bar Slots 3 / 5 / 6',
    soloRotationNote:
      'ล้างพิษแมงมุมใน Elwynn/Westfall ทันทีด้วย LT+X และเก็บ Lay on Hands ไว้ที่ LT+R4 เพื่อกันเผลอกดโดน',
    manaTip: 'Purify ใช้ Mana น้อยมาก ช่วยประหยัด HP ระยะยาวจากพิษ/โรคที่ลดเลือดต่อเนื่อง',
  },
  {
    id: 'kb-seal-command-consecration',
    spellName: 'Seal of Command & Consecration (Lv 20 Power Spike)',
    unlockLevel: 'Lv 20',
    category: 'core_dps',
    gamepadBind: 'Y (Seal of Command) · LT + B (Consecration AoE)',
    actionBarSlot: 'Main Bar Slot 2 / LT Bar Slot 2',
    soloRotationNote:
      'เมื่อถึง Lv 20 ให้อัป Seal of Command มาแทน Seal of Righteousness บนปุ่ม Y คู่อาวุธ 2H ช้า (เช่น Verigan’s Fist) และใช้ LT+B วางพื้น AoE เวลาลงดันเจี้ยนหรือปราบฝูงมอน',
    manaTip: 'Consecration กิน Mana สูง ควรใช้เฉพาะเมื่อมีมอน 2–3 ตัวขึ้นไปหรือตอนเป็น Tank ในดันเจี้ยน',
  },
  {
    id: 'kb-blessings-auras',
    spellName: 'Blessing of Might / Wisdom / Kings [@player] & Auras',
    unlockLevel: 'Lv 1–20',
    category: 'buff_utility',
    gamepadBind: 'RT + D-Pad Up (Might) / Down (Wisdom / Kings Lv 20) · RT + A (Aura)',
    actionBarSlot: 'RT Bar Slots',
    soloRotationNote:
      'ต่อบัฟ 1 ชั่วโมงด้วยมือเดียวบน RT+D-Pad (Solo ใช้ Blessing of Might + Retribution Aura Lv 14; หาก Mana หมดบ่อยสลับเป็น Blessing of Wisdom Lv 14 และใช้ Blessing of Kings ที่ปลดล็อกเป็นสกิลพื้นฐาน Lv 20 ในดันเจี้ยน)',
    manaTip: 'บัฟอยู่ได้นาน 1 ชม. ใน WoW: Forever จึงแทบไม่กระทบ Mana ระหว่างการเดินเควสต์',
  },
];

