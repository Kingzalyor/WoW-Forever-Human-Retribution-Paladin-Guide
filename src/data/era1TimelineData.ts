export type Era1CosmicTone =
  | 'light_void'
  | 'cosmic_order'
  | 'pantheon'
  | 'legion'
  | 'nihilam'
  | 'azeroth'
  | 'paladin';

export interface Era1TimelineEvent {
  id: string;
  order: number;
  phaseCode: string;
  eraTag: string;
  title: string;
  subtitle: string;
  cosmicForce: string;
  tone: Era1CosmicTone;
  quickSummary: string;
  keyEntities: string[];
  paladinLink: string;
  targetSectionId: string;
}

export const ERA1_TIMELINE_EVENTS: Era1TimelineEvent[] = [
  {
    id: 'cosmos-clash',
    order: 1,
    phaseCode: '01',
    eraTag: 'Before Millennia',
    title: 'Light, Void & Realms',
    subtitle: 'Great Dark Beyond, Twisting Nether & Naaru',
    cosmicForce: 'Light · Void',
    tone: 'light_void',
    quickSummary:
      'ก่อนกาลเวลา มีเพียงทะเลแห่ง Light จนเมื่อขยายตัวจนเกิดช่องว่างจึงก่อเกิด Void การปะทะกันสร้าง Great Dark Beyond (Time ของ Order) และ Twisting Nether (Astral Plane ของ Demons เช่น ดาว Argus ที่เคลื่อนเข้าสู่ Nether) พร้อม Shards of Light ที่จุดประกาย Elements (สมดุลด้วย Spirit) และเผ่า Naaru',
    keyEntities: ['Light', 'Void', 'Great Dark Beyond', 'Twisting Nether', 'Naaru', 'Spirit'],
    paladinLink:
      'Naaru ที่เกิดจาก Shards of Light ถือครอง "Holy Light of Creation" ซึ่งเป็นต้นธารพลังของ Paladin',
    targetSectionId: 'era1-sec-1',
  },
  {
    id: 'first-ones',
    order: 2,
    phaseCode: '02',
    eraTag: 'Perspective & Calendar',
    title: 'BDP/ADP & First Ones',
    subtitle: 'มุมมอง Chronicle vs Shadowlands',
    cosmicForce: 'Cosmic Frame',
    tone: 'cosmic_order',
    quickSummary:
      'ระบบ BDP/ADP นับการเปิด Dark Portal เป็น Year 0 (แทน King\'s Calendar) โดยยุค "Mythos" เกิดก่อน 16,000 BDP ทั้งนี้ Chronicle เล่าเรื่องจากมุมมองฝั่ง Order (เช่น Odyn ห้ามเชื่อเรื่องอื่น) เทียบกับตำนาน First Ones แห่ง Zereth Mortis ใน Shadowlands และบันทึกของขวัญแก่ Titans ใน Uldaman',
    keyEntities: ['BDP', 'First Ones', 'Zereth Mortis', 'Odyn', 'Uldaman'],
    paladinLink:
      'การเข้าใจมุมมอง 6 Cosmic Forces ช่วยอธิบายว่าทำไม Light ตอบรับความเชื่อมั่นทั้งในผู้ทรงธรรมและกลุ่มสุดโต่ง',
    targetSectionId: 'era1-sec-0',
  },
  {
    id: 'pantheon-rise',
    order: 3,
    phaseCode: '03',
    eraTag: 'Ordering Era',
    title: 'The Pantheon & Elun\'ahir',
    subtitle: "Aman'Thul & สภาเทพ 7 พระองค์",
    cosmicForce: 'Order · Life',
    tone: 'pantheon',
    quickSummary:
      'Aman\'Thul ตื่นจาก World-Soul เป็นองค์แรกและรวบรวม Eonar, Norgannon, Golganneth, Khaz\'goroth, Sargeras และ Aggramar ก่อตั้งสภา Pantheon ออกทำ Terraforming จัดระเบียบโลก ทว่าเกิดรอยร้าวเมื่อ Aman\'Thul ถอนต้นไม้โลก Elun\'ahir ที่ Eonar ปลูกจากกิ่ง G\'Hanir ของ Elune',
    keyEntities: ["Aman'Thul", 'Eonar', 'Norgannon', "Khaz'goroth", 'Golganneth', "Elun'ahir"],
    paladinLink:
      'Aggramar หลอม Titansteel สร้าง Keepers และมอบความกล้าหาญแก่ Keeper Tyr ต้นแบบของอัศวิน',
    targetSectionId: 'era1-sec-2',
  },
  {
    id: 'sargeras-fall',
    order: 4,
    phaseCode: '04',
    eraTag: 'The Betrayal',
    title: 'Void Lords & Sargeras',
    subtitle: 'Dimensius, Mardum & Burning Legion',
    cosmicForce: 'Void · Disorder',
    tone: 'legion',
    quickSummary:
      'Void Lords เสื่อมสลายเร็วในโลกกายภาพ (เช่น Dimensius the All-Devouring ที่กัดกิน K\'aresh ก่อนถูก T\'uure ขับไล่) จึงส่ง Old Gods เจาะ World-Soul เพื่อสร้าง Dark Titan ทำให้ Sargeras ฟันโลกที่แปดเปื้อนและพังคุก Mardum ก่อตั้ง Burning Legion',
    keyEntities: ['Void Lords', 'Dimensius the All-Devouring', 'Old Gods', 'Sargeras', 'Mardum', 'Burning Legion'],
    paladinLink:
      'จุดกำเนิดของ Burning Legion และพลัง Fel ที่ทำให้ Clerics ต้องพัฒนาสู่นักรบ Paladin',
    targetSectionId: 'era1-sec-3',
  },
  {
    id: 'nihilam-1217',
    order: 5,
    phaseCode: '05',
    eraTag: 'Doom World',
    title: 'Battle of Nihilam',
    subtitle: 'ความพินาศของสภา Pantheon',
    cosmicForce: 'Titan Crisis',
    tone: 'nihilam',
    quickSummary:
      'ณ ดาว Nihilam ("Doom World") สภา Pantheon เข้าเจรจากับ Sargeras อย่างสันติโดยไร้อาวุธ แต่ถูกลอบสังหารเริ่มจาก Aggramar ก่อนร่างทั้งหมดแตกดับ โดย Norgannon ร่ายเวทส่งดวงจิตของ Pantheon ข้ามอวกาศเข้าสู่ร่าง Keepers บน Azeroth (เช่น Aman\'Thul ใน Ra-den)',
    keyEntities: ['Nihilam', 'Aggramar', 'Sargeras', 'Norgannon', 'Ra-den', 'Taeshalach'],
    paladinLink:
      'ปิดฉากยุคบรรพกาลของสภา Pantheon และฝากชะตากรรมของ Azeroth ไว้ในมือ Keepers และ Mortals',
    targetSectionId: 'era1-sec-3',
  },
  {
    id: 'azeroth-worldcore',
    order: 6,
    phaseCode: '06',
    eraTag: 'Azeroth Crisis',
    title: 'Black Empire & Keepers',
    subtitle: 'Titan-forged ปราบความมืดบน Azeroth',
    cosmicForce: 'Azeroth · Titan-forged',
    tone: 'azeroth',
    quickSummary:
      'World-Soul เพศหญิงของ Azeroth ดูดซับ Spirit จน 4 Elemental Lords คลุ้มคลั่งและถูก 4 Old Gods กดขี่ตั้ง Black Empire ทาง Aggramar และ Eonar จึงผลักดันให้สร้าง Titan-forged และ Keepers ลงไปกักขังธาตุใน Elemental Plane, ผนึก Old Gods, เกิด Well of Eternity และแต่งตั้ง 5 Dragon Aspects',
    keyEntities: ['Black Empire', 'Elemental Lords', 'Titan-forged', 'Well of Eternity', 'Dragon Aspects'],
    paladinLink:
      'เหล่า Keepers ที่สภาสร้างขึ้นกลายเป็นผู้วางรากฐานเผ่าพันธุ์และปกป้อง Azeroth จากมรดกของ Old Gods',
    targetSectionId: 'era1-sec-3',
  },
  {
    id: 'paladin-roots',
    order: 7,
    phaseCode: '07',
    eraTag: 'WoW: Forever (2026)',
    title: 'Light, Forsaken & Human',
    subtitle: 'Class Rework & Paladin Roots',
    cosmicForce: 'Holy Light',
    tone: 'paladin',
    quickSummary:
      'จาก Naaru สู่ Mereldar (Arathi) และ Uther มาจนถึง WoW: Forever (4 พ.ย. 2026) ที่เพิ่ม Forsaken Paladin (Danitha Morr ณ Bandarion Keep) เคียงข้าง Cathedral of Light และ Rework คลาสครั้งใหญ่ (Holy Strike, Twist of Light, Seal of Fury, Charger สอน Journeyman Riding ฟรี)',
    keyEntities: ['Mereldar', 'Uther the Lightbringer', 'Danitha Morr', 'Bandarion Keep', 'Holy Strike'],
    paladinLink:
      'Human Paladin คือผู้สืบทอดสายตรงแห่ง Stormwind ที่ต้องพิสูจน์ศรัทธาและปรับใช้ Talents โฉมใหม่',
    targetSectionId: 'era1-paladin-section',
  },
];
