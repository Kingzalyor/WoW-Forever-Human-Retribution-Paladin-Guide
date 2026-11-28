export type LoreGlossaryCategory =
  | 'cosmology'
  | 'titan_oldgod'
  | 'faction_kingdom'
  | 'character'
  | 'artifact_place'
  | 'war_event';

export interface LoreGlossaryEntry {
  id: string;
  term: string;
  aliases?: string[];
  category: LoreGlossaryCategory;
  eraLabel: string;
  description: string;
  completionistNote: string;
}

export const LORE_GLOSSARY_CATEGORY_LABELS: Record<LoreGlossaryCategory, string> = {
  cosmology: 'Cosmic Force',
  titan_oldgod: 'Titans & Old Gods',
  faction_kingdom: 'Kingdom & Faction',
  character: 'Historical Figure',
  artifact_place: 'Landmark & Relic',
  war_event: 'Major Era & War',
};

export const LORE_GLOSSARY_ENTRIES: LoreGlossaryEntry[] = [
  // Era 1: Mythos & Creation
  {
    id: 'gloss-light',
    term: 'Light',
    aliases: ['Holy Light'],
    category: 'cosmology',
    eraLabel: 'Era 1 · Mythos & Creation',
    description:
      'ขั้วพลังแห่งความหวัง ความเมตตา และการเยียวยาที่มีอยู่ก่อนการกำเนิดจักรวาล แสงศักดิ์สิทธิ์ตอบสนองต่อความศรัทธาอันแน่วแน่ของผู้ใช้มากกว่าสูตรเวทมนตร์',
    completionistNote:
      'แก่นพลังของคลาส Paladin — ยิ่งศรัทธามั่นคง พลังของ Holy Light, Judgement และ Seal ยิ่งทรงอานุภาพ',
  },
  {
    id: 'gloss-void',
    term: 'Void',
    aliases: ['Void Lords'],
    category: 'cosmology',
    eraLabel: 'Era 1 · Mythos & Creation',
    description:
      'ขั้วพลังแห่งความมืดมิดและความหิวกระหายอันไร้ก้นบึ้ง เหล่า Void Lords พยายามส่งสิ่งมีชีวิตปรสิต Old Gods เข้าแปดเปื้อน World-Soul เพื่อสร้าง Dark Titan',
    completionistNote:
      'ต้นตอความวิกลจริตของ Sargeras และภัยคุกคามระดับจักรวาลที่ซ่อนอยู่ใต้ผืนแผ่นดิน Azeroth',
  },
  {
    id: 'gloss-great-dark-beyond',
    term: 'Great Dark Beyond',
    aliases: ['The Great Dark Beyond'],
    category: 'cosmology',
    eraLabel: 'Era 1 · Mythos & Creation',
    description:
      'จักรวาลทางกายภาพอันกว้างใหญ่ไพศาลที่ถือกำเนิดจากการปะทะกันระหว่าง Light และ Void เป็นที่ตั้งของดวงดาวนับล้านรวมถึง Azeroth และ Draenor',
    completionistNote:
      'ห้วงอวกาศที่สภา Pantheon ออกเดินทางจัดระเบียบและค้นหา World-Soul',
  },
  {
    id: 'gloss-twisting-nether',
    term: 'Twisting Nether',
    category: 'cosmology',
    eraLabel: 'Era 1 · Mythos & Creation',
    description:
      'มิติแห่งเวทมนตร์และพลังงานอันปั่นป่วนที่ทับซ้อนอยู่ระหว่างขอบเขตของ Light และ Void เป็นแหล่งกบดานและจุดกำเนิดของเหล่าปีศาจ Demon',
    completionistNote:
      'ปีศาจที่ถูกสังหารในโลกกายภาพจะกลับไปฟื้นคืนร่างใน Twisting Nether เว้นแต่จะถูกฆ่าภายในมิตินี้เอง',
  },
  {
    id: 'gloss-pantheon',
    term: 'The Pantheon',
    aliases: [
      'Pantheon',
      'Titans',
      'Titan',
      "Aman'Thul",
      'Eonar',
      'Norgannon',
      "Khaz'goroth",
      'Golganneth',
    ],
    category: 'titan_oldgod',
    eraLabel: 'Era 1 · Mythos & Creation',
    description:
      'สภาแห่งเหล่าเทพ Titan ฝ่าย Order ผู้ตื่นขึ้นจากแกนกลางของดวงดาว นำโดย Aman\'Thul ร่วมด้วย Eonar, Norgannon, Khaz\'goroth, Golganneth, Aggramar และอดีตนักรบ Sargeras ก่อนที่ Physical Form ของสภาจะถูก Sargeras ทำลายใกล้ดาว Nihilam แต่ Norgannon รักษาดวงวิญญาณไว้ได้',
    completionistNote:
      'มรดกของเหล่า Titan ยังหลงเหลือในศูนย์วิจัย Shaper\'s Terrace, Uldaman และเรื่องเล่าใน Lorewalking: Titans (12.1.7)',
  },
  {
    id: 'gloss-aggramar',
    term: 'Aggramar',
    category: 'titan_oldgod',
    eraLabel: 'Era 1 · Mythos & Creation',
    description:
      'ศิษย์เอกและผู้ช่วยรบของ Sargeras แห่ง Pantheon ผู้เป็นคนแรกที่ได้ยินเสียงฝันของ Azeroth ท่ามกลางการปกครองของ Old Gods และเข้าปะทะกับ Sargeras หลังพบซากโลกที่ Burning Legion ทำลาย',
    completionistNote:
      'ผู้ประทานพลังแห่งความกล้าหาญให้แก่ Keeper Tyr — ต้นแบบคุณธรรมของอัศวิน Silver Hand',
  },
  {
    id: 'gloss-world-soul',
    term: 'World-Soul',
    aliases: ['Worldsoul', 'Worldsouls', 'World-Souls'],
    category: 'cosmology',
    eraLabel: 'Era 1 · Mythos & Creation',
    description:
      'จิตวิญญาณอันยิ่งใหญ่ที่หลับใหลภายในแกนกลางของดาวเคราะห์บางดวง เมื่อเติบโตเต็มที่จะตื่นขึ้นเป็น Titan ("โลกที่มีชีวิต") โดย Azeroth มี World-Soul เพศหญิงที่ทรงพลังที่สุดในจักรวาล',
    completionistNote:
      'เป้าหมายสูงสุดของ Void Lords คือส่ง Old Gods เข้ากัดกิน World-Soul ที่ยังหลับอยู่เพื่อสร้าง Dark Titan',
  },
  {
    id: 'gloss-bdp-adp',
    term: 'Before Millennia',
    aliases: ['BDP', 'ADP', "King's Calendar", 'Zandalari', 'Ancient Kalimdor'],
    category: 'war_event',
    eraLabel: 'Era 1 · Chronicle Timeline',
    description:
      'ระบบศักราช BDP (Before Dark Portal) และ ADP (After Dark Portal) ที่ยึดการเปิด Dark Portal เป็น Year 0 แทน King\'s Calendar โดยยุค Mythos เกิดขึ้นในห้วง Before Millennia ก่อนหมุดหมาย Zandalari (~16,000 BDP) และ Night Elves (~15,000 BDP)',
    completionistNote:
      'กรอบเวลาอ้างอิงหลักของ World of Warcraft: Chronicle สำหรับเรียงลำดับทั้ง 7 ยุค',
  },
  {
    id: 'gloss-first-ones',
    term: 'The First Ones',
    aliases: ['First Ones', 'Zereth Mortis', 'Grimoire of the Shadowlands and Beyond'],
    category: 'cosmology',
    eraLabel: 'Era 1 · Perspective & Cosmology',
    description:
      'กลุ่มผู้สร้างลึกลับจากข้อมูล Shadowlands และ Grimoire of the Shadowlands and Beyond ที่สร้าง Zereth Mortis และวางระบบนิเวศ Cosmic Forces ทั้ง 6 ขั้ว ซึ่งยังถกเถียงกับ Chronicle Vol. 4 และบันทึกใน Uldaman ว่ามีฐานะเหนือกว่าหรือแยกจาก Titans อย่างไร',
    completionistNote:
      'ย้ำเตือนว่าบันทึก Chronicle เล่มแรกๆ สะท้อนมุมมองของพลัง Order (Titans) เป็นหลัก',
  },
  {
    id: 'gloss-spirit-elements',
    term: 'Shards of Light',
    aliases: ['Spirit', 'Elements'],
    category: 'cosmology',
    eraLabel: 'Era 1 · Creation of Matter',
    description:
      'สะเก็ดแสงที่กระเด็นไปทั่ว Great Dark Beyond หลังการปะทะของ Light และ Void เพื่อจุดประกายธาตุพื้นฐาน (Elements) บนดาวเกิดใหม่ โดยมี Spirit เป็นธาตุที่ห้าคุมสมดุล (ขาด Spirit ธาตุจะดุร้าย, มากเกินไปธาตุจะสงบนิ่ง)',
    completionistNote:
      'World-Soul ของ Azeroth ดูดซับ Spirit ไปมหาศาลจนวิญญาณธาตุบนโลกคลุ้มคลั่งและก่อสงครามกันเอง',
  },
  {
    id: 'gloss-naaru',
    term: 'Naaru',
    category: 'cosmology',
    eraLabel: 'Era 1 · Mythos & Creation',
    description:
      'สิ่งมีชีวิตระดับพลังงานที่มีสติปัญญาแห่ง Holy Light ก่อตัวขึ้นจากกลุ่มเมฆ Shards of Light บริสุทธิ์และถือครอง "Holy Light of Creation" คอยชี้นำความหวังใน Great Dark Beyond',
    completionistNote:
      'ต้นธารพลัง Holy Light ที่มอบให้แก่มนุษย์ตั้งแต่ยุค Mereldar จนถึง Human Paladin',
  },
  {
    id: 'gloss-muru',
    term: "M'uru",
    aliases: ['Saraka the Lighteater', "Saa'ra", "Xe'ra", 'Void God', 'Darkened State'],
    category: 'cosmology',
    eraLabel: 'Era 1 · Light & Void Duality',
    description:
      'ตัวอย่างทวิลักษณ์ของ Naaru เนื่องจาก Light และ Void เป็นสองด้านของแกนพลังเดียวกัน หาก Naaru ถูกสูบแสงจะตกสู่ภาวะ Darkened State / Void God แต่สามารถชำระล้างคืนได้ (เช่น Saraka, Saa\'ra และ M\'uru ที่เชื่อมกับ Sunwell) ส่วน Xe\'ra สะท้อนการใช้ Light แบบสุดโต่ง',
    completionistNote:
      'อธิบายว่าทำไม Light ตอบรับความเชื่อมั่นอันไร้ข้อกังขา ทั้งในผู้เมตตาและผู้คลั่งศาสนา',
  },
  {
    id: 'gloss-elunahir',
    term: "Elun'ahir",
    aliases: ["G'Hanir", 'Elune'],
    category: 'artifact_place',
    eraLabel: 'Era 1 · Pantheon Tension',
    description:
      'World Tree ที่ Eonar นำกิ่งของ G\'Hanir (ของขวัญจาก Elune) มาปลูกบน Azeroth เพื่อเยียวยาโลกด้วยพลัง Life ก่อนที่ Aman\'Thul จะตำหนิว่าเป็นความโกลาหลและถอนรากทิ้ง แม้รากลึกใต้ดินจะยังคงอยู่',
    completionistNote:
      'หลักฐานสำคัญถึงรอยร้าวทางอุดมการณ์ภายในสภา Pantheon ระหว่างฝ่าย Order กับ Life',
  },
  {
    id: 'gloss-dimensius',
    term: 'Dimensius the All-Devouring',
    aliases: ["K'aresh", 'Ethereal', "T'uure"],
    category: 'titan_oldgod',
    eraLabel: 'Era 1 · Void Lords Limit',
    description:
      'อวตารของ Void Lords ที่แสดงให้เห็นข้อจำกัดในโลกกายภาพ: ต้องใช้เวลาหลายปีกัดกินดาว K\'aresh ของชาว Ethereal เพื่อคงตัวตน ก่อนถูกขับไล่ด้วยการสละชีวิตของ Naaru นาม T\'uure',
    completionistNote:
      'เหตุผลที่ Void Lords หันมาใช้วิธีส่ง Old Gods ไปแปดเปื้อน World-Soul ที่ยังหลับใหลแทน',
  },
  {
    id: 'gloss-sargeras',
    term: 'Sargeras',
    category: 'character',
    eraLabel: 'Era 1 · Mythos & Creation',
    description:
      'อดีต Defender แห่ง Pantheon ที่สิ้นหวังหลังพบ World-Soul ถูก Old Gods กลืนกิน จึงตัดสินใจฟันทำลายดาวดวงนั้นและพังคุก Mardum ก่อตั้ง Burning Legion ก่อนสังหารสภา Pantheon ณ Nihilam และถูกจำจองที่ Seat of the Pantheon ในยุคหลัง',
    completionistNote:
      'ผู้บงการเบื้องหลัง Burning Crusade และเป็นต้นเหตุให้ Clerics ต้องก้าวสู่เส้นทาง Paladin',
  },
  {
    id: 'gloss-mardum-nathrezim',
    term: 'Mardum',
    aliases: ['Nathrezim', 'Annihilan', "Man'ari Eredar"],
    category: 'cosmology',
    eraLabel: 'Era 1 · Mythos & Creation',
    description:
      'โลกคุกที่ Sargeras สร้างขึ้นเพื่อกักขัง Demons จาก Twisting Nether ก่อนพังทลายลงเพื่อปลดปล่อยกองทัพ Burning Legion โดยมีเผ่าปีศาจสำคัญอย่าง Nathrezim, Annihilan และ Man\'ari Eredar เป็นกำลังหลัก',
    completionistNote:
      'เมื่อคุก Mardum แตก สงคราม Burning Crusade จึงปะทุขึ้นทั่ว Great Dark Beyond',
  },
  {
    id: 'gloss-nihilam',
    term: 'Nihilam',
    aliases: ['Doom World'],
    category: 'war_event',
    eraLabel: 'Era 1 · Fall of the Pantheon',
    description:
      'ดาวเคราะห์ Nihilam ("Doom World" จากรากละติน nihil) ที่สภา Pantheon เข้าเจรจากับ Sargeras อย่างสันติโดยไร้อาวุธ ทว่า Sargeras ลอบสังหาร Aggramar เป็นคนแรกแล้วทำลายร่างทั้งสภา ก่อนที่ Norgannon จะร่ายเวทส่งวิญญาณ Pantheon มายัง Keepers บน Azeroth',
    completionistNote:
      'จุดสิ้นสุดของยุคบรรพกาลก่อนส่งต่อชะตากรรมของ Azeroth ให้แก่ Keepers และ Mortals',
  },
  {
    id: 'gloss-argus-antorus',
    term: 'Argus',
    aliases: [
      'Tome of Blighted Implements',
      'Antorus',
      'Seat of the Pantheon',
      'Taeshalach',
      'Ra-den',
      'Lei Shen',
      'Wrathion',
      'Coven of Shivarra',
      'Pillars of Creation',
      'Titansteel',
      'Evergrowth',
    ],
    category: 'artifact_place',
    eraLabel: 'Era 1 · Titan Lore & Relics',
    description:
      'มรดกและวัตถุพยานยุค Pantheon: ดาว Argus ที่เคลื่อนเข้าสู่ Twisting Nether ตามบันทึก Tome of Blighted Implements, ดาบ Taeshalach ของ Aggramar, โลหะ Titansteel, Pillars of Creation และชะตากรรมดวงวิญญาณ Pantheon จาก Nihilam สู่ Ra-den (และ Lei Shen / Wrathion) จนคืนสู่ Seat of the Pantheon หลังศึก Antorus',
    completionistNote:
      'เชื่อมโยงประวัติศาสตร์ยุคปฐมกาลเข้ากับประวัติศาสตร์ Azeroth และ Draenor อย่างต่อเนื่อง',
  },
  {
    id: 'gloss-burning-legion',
    term: 'Burning Legion',
    aliases: ['Burning Crusade'],
    category: 'faction_kingdom',
    eraLabel: 'Era 1 · Mythos & Creation',
    description:
      'กองทัพปีศาจไร้ที่สิ้นสุดที่ Sargeras ก่อตั้งขึ้นหลังพังคุก Mardum เพื่อเปิดศึก Burning Crusade กวาดล้างสรรพชีวิตใน Great Dark Beyond ไม่ให้ตกเป็นเหยื่อของ Void Lords',
    completionistNote:
      'ศัตรูที่ผลักดันให้เกิดทั้ง War of the Ancients, Orcish Horde และกองทัพ The Scourge',
  },
  {
    id: 'gloss-curse-of-flesh',
    term: 'Curse of Flesh',
    category: 'titan_oldgod',
    eraLabel: 'Era 1–2 · Human Origins',
    description:
      'คำสาปของเหล่า Old Gods ที่เปลี่ยนหุ่นศิลาโลหะ Titan-forged (เช่น Vrykul และ Earthen) ให้กลายเป็นสิ่งมีชีวิตเลือดเนื้อ (Mortals) แม้จะอ่อนแอลงทางกายภาพแต่กลับมอบความกล้าหาญ คุณธรรม และ Free Will แก่เผ่า Human',
    completionistNote:
      'รากเหง้าสายเลือดของ Human Paladin ที่หลอมรวมทั้งระเบียบแห่ง Pantheon และเจตจำนงแห่งชีวิตเลือดเนื้อ',
  },
  {
    id: 'gloss-tyrs-guard',
    term: "Tyr's Guard",
    aliases: ['Zakajz', "Kith'ix"],
    category: 'faction_kingdom',
    eraLabel: 'Era 1–2 · Legacy of Tyr',
    description:
      'ภาคีผู้พิทักษ์ที่เหล่า Vrykul ก่อตั้งขึ้นเพื่อเฝ้าสุสานของ Keeper Tyr หลัง Tyr สละชีวิตระเบิดพลังสังหารอสุรกาย C\'Thraxxi นาม Zakajz (และขับไล่ Kith\'ix) ในป่า Tirisfal',
    completionistNote:
      'ค้อน The Silver Hand และความเสียสละของ Tyr สืบต่อมาจนกลายเป็นชื่อภาคี Knights of the Silver Hand',
  },
  {
    id: 'gloss-mereldar',
    term: 'Mereldar',
    aliases: ['Arathi'],
    category: 'character',
    eraLabel: 'Era 1 → Arathor · Holy Light',
    description:
      'บุคคลแรกๆ ในประวัติศาสตร์มนุษย์ที่มีบันทึกว่าได้รับพลังแห่ง Light และกลายเป็นศูนย์กลางของกลุ่ม Arathi ที่สืบเชื้อสายจากจักรวรรดิ Arathor โบราณ (2,800–1,200 BDP) ก่อนก่อเกิดวิถีแห่ง Paladin',
    completionistNote:
      'จุดเชื่อมตรงระหว่างพลัง Holy Light of Creation ของ Naaru ใน Era 1 กับศรัทธาของมนุษย์',
  },
  {
    id: 'gloss-cathedral-of-light',
    term: 'Cathedral of Light',
    category: 'artifact_place',
    eraLabel: 'WoW: Forever (2026) · Stormwind',
    description:
      'มหาวิหารศูนย์กลางแห่งศรัทธา Holy Light ในเมืองหลวง Stormwind ที่สืบทอดจารีตดั้งเดิมของมนุษย์และ Uther the Lightbringer รวมถึงเป็นจุดรับเควสต์ The Tome of Nobility ที่ Lv 40',
    completionistNote:
      'ฐานหลักของ Human Paladin ฝ่าย Alliance ท่ามกลางยุคที่ Forsaken Paladin ถือกำเนิดขึ้นใน Horde',
  },
  {
    id: 'gloss-danitha-morr',
    term: 'Danitha Morr',
    aliases: ['Forsaken Paladin', 'Undead Paladin'],
    category: 'character',
    eraLabel: 'WoW: Forever (2026) · Tirisfal Glades',
    description:
      'ผู้นำของเหล่า Forsaken (Undead) Paladin แห่งฝ่าย Horde หลังเหตุการณ์ Warcraft III: Reforged: Forsaken Kingdom ผู้มอบเควสต์ A Lesson in Divinity (Lv 12) แม้การใช้ Light จะสร้างความเจ็บปวดแสนสาหัสให้ร่าง Undead แต่ศรัทธาอันแน่วแน่ทำให้ Light ยังคงตอบรับ',
    completionistNote:
      'คู่เทียบเชิงอุดมการณ์กับ Human Paladin ที่สะท้อนธรรมชาติของ Light ว่าตอบสนองต่อความมุ่งมั่นและคำสัตย์',
  },
  {
    id: 'gloss-bandarion-keep',
    term: 'Bandarion Keep',
    category: 'artifact_place',
    eraLabel: 'WoW: Forever (2026) · Tirisfal Glades',
    description:
      'ฐานบัญชาการของเหล่า Forsaken Paladin ในเขต Tirisfal Glades และเป็นจุดเริ่มต้นสายเควสต์คลาสของ Paladin ฝ่าย Horde รวมถึงสิทธิ์เรียน Journeyman Riding ฟรีจากเควสต์ Charger Lv 60',
    completionistNote:
      'ตั้งอยู่ใกล้กับดันเจี้ยนใหม่อย่าง Ruins of Lordaeron ใน Eastern Kingdoms',
  },
  {
    id: 'gloss-scarlet-crusade',
    term: 'Scarlet Crusade',
    aliases: ['Scarlet factions'],
    category: 'faction_kingdom',
    eraLabel: 'WoW: Forever (2026) · Zealot Faction',
    description:
      'กลุ่มอัศวินและนักบวชแห่งแสงที่บิดเบี้ยวกลายเป็นความคลั่งไคล้รุนแรงหลังการล่มสลายของ Lordaeron เป็นตัวอย่างว่า Light สามารถถูกอัญเชิญโดยผู้คลั่งศาสนาเพื่อเป้าหมายที่สุดโต่งได้เช่นเดียวกัน',
    completionistNote:
      'บททดสอบทางศีลธรรมของ Human Paladin ในการแยกแยะความศรัทธาที่แท้จริงออกจากความคลั่งไคล้',
  },
  {
    id: 'gloss-forever-paladin-quests',
    term: 'The Tome of Nobility',
    aliases: [
      'The Tome of Divinity',
      'Forging the Mightstone',
      'Journeyman Riding',
      'Summon Warhorse',
      'A Lesson in Divinity',
      'Wolfsbane',
    ],
    category: 'artifact_place',
    eraLabel: 'WoW: Forever (2026) · Class Quests',
    description:
      'สายเควสต์สำคัญของ Paladin ใน WoW: Forever: Lv 12 Redemption (The Tome of Divinity / A Lesson in Divinity), Lv 20 อาวุธคลาส (ฝั่ง Horde จบด้วยดาบ Wolfsbane), Lv 40 The Tome of Nobility (Summon Warhorse ฟรี), Lv 50 Forging the Mightstone (สงวนสิทธิ์เฉพาะ Alliance) และ Lv 60 Charger ที่อัปเดต 25 พ.ย. 2026 ให้สอน Journeyman Riding ฟรี (ประหยัด 1,000g)',
    completionistNote:
      'Alliance Paladin มีความพิเศษตรงเควสต์ Sunken Temple (Lv 50) ส่วน Horde มีสายอาวุธ Wolfsbane เฉพาะตัว',
  },
  {
    id: 'gloss-forever-era1-dungeons',
    term: "Shaper's Terrace",
    aliases: ['City of Dalaran'],
    category: 'artifact_place',
    eraLabel: 'WoW: Forever (2026) · Dungeons',
    description:
      'ส่วนหนึ่งของ 9 ดันเจี้ยนใหม่ใน WoW: Forever (ร่วมกับ Ruins of Lordaeron และ City of Dalaran) โดย Shaper\'s Terrace ใน Un\'Goro Crater เป็นศูนย์วิจัยโบราณของ Titans ระดับ Lv 58–60',
    completionistNote:
      'จุดหมายปลายเกมของ Human Paladin ที่เชื่อมตำนานยุค Ordering ของ Titans เข้ากับ WoW: Forever',
  },
  {
    id: 'gloss-forever-paladin-kit',
    term: 'Holy Strike',
    aliases: [
      'Twist of Light',
      'Unsealed Wrath',
      'Seal of Fury',
      "Templar's Bulwark",
      'Shieldsworn',
      'Holy Conduit',
      'Infusion of Light',
      "Light's Vigil",
      'Sacred Arbiter',
      'Champion of the Light',
      'Shockadin',
    ],
    category: 'character',
    eraLabel: 'WoW: Forever (2026) · Class Rework',
    description:
      'หัวใจของ Paladin Rework (20 Talents ใหม่ + 23 ปรับปรุง): Holy Strike (Lv 6), Judgement ไม่ลบ Seal เปิดทางให้ Twist of Light และ Unsealed Wrath, สาย Prot (Seal of Fury Taunt 10 หลา + Templar\'s Bulwark + Shieldsworn), สาย Holy (Light\'s Vigil คืนมานา 75%) และสาย Ret (Sacred Arbiter + Champion of the Light สำหรับ Shockadin)',
    completionistNote:
      'แก้ความเฉื่อยชาของ Classic โดยยังคงเอกลักษณ์เดิมคือไม่มี Interrupt มาตรฐานและไม่มี Slow',
  },
  {
    id: 'gloss-forever-racials',
    term: 'Sword Specialization',
    aliases: ['The Human Spirit', 'Will to Survive', 'Cannibalize', 'Touch of the Grave'],
    category: 'character',
    eraLabel: 'WoW: Forever (2026) · Racial Comparison',
    description:
      'การเทียบความสามารถเผ่าพันธุ์ใน WoW: Forever: Mobalytics มองว่า Human เด่นรอบด้านจาก Sword Specialization, The Human Spirit และ Will to Survive ขณะที่ Mythic-Store เตือนว่าระบบเผ่าถูกจูนใหม่เหลือ 2 Active + 2 Passive และ Forsaken ได้เปรียบการเก็บเลเวลมากจาก Cannibalize ที่ฟื้น Mana ได้ระหว่างสู้',
    completionistNote:
      'ช่วยให้เลือกวางแผนการเล่น Human Paladin ได้สอดคล้องกับสาย Talent และสไตล์การเก็บเลเวล',
  },

  // Era 2: The Black Empire & Ordering
  {
    id: 'gloss-old-gods',
    term: 'Old Gods',
    aliases: ["C'Thun", 'Yogg-Saron', "N'Zoth"],
    category: 'titan_oldgod',
    eraLabel: 'Era 2 · Black Empire & Ordering',
    description:
      'สิ่งมีชีวิตปรสิตแห่งความมืด (Y\'Shaarj, C\'Thun, Yogg-Saron และ N\'Zoth) ที่ Void Lords ส่งลงมากัดกิน Worldsoul ของ Azeroth ก่อตั้ง Black Empire และแผ่คำสาป Curse of Flesh',
    completionistNote:
      'แม้จะถูกผนึกไว้ใต้พิภพ (Ulduar, Ahn\'Qiraj ฯลฯ) แต่เสียงกระซิบของ Old Gods ยังคงปลุกความโกลาหลในยุค Year 25 ADP',
  },
  {
    id: 'gloss-yshaarj-sha',
    term: "Y'Shaarj",
    aliases: ['Sha'],
    category: 'titan_oldgod',
    eraLabel: 'Era 2 · Black Empire & Ordering',
    description:
      'Old God ที่ทรงพลังที่สุดซึ่งเคยปกครองใจกลางทวีป ก่อนถูก Aman\'Thul กระชากออกจากผิวโลกจนเกิดบาดแผล Well of Eternity และทิ้งลมหายใจสุดท้ายเป็นพลังมืด Sha ไว้ในดินแดนทางใต้',
    completionistNote:
      'ความตายของ Y\'Shaarj ทำให้สภา Pantheon รู้ว่าต้องกักขัง Old Gods ที่เหลือแทนการสังหารโดยตรง',
  },
  {
    id: 'gloss-xalatath',
    term: "Xal'atath",
    category: 'titan_oldgod',
    eraLabel: 'Era 2 · Black Empire Mythos',
    description:
      'ตัวตนและเงาความมืดโบราณจากยุค Black Empire ที่มีตำนานเชื่อมโยงกับความขัดแย้งภายในระหว่างเหล่า Old Gods ด้วยกันเอง ก่อนกลับมาเคลื่อนไหวในยุค Modern Warcraft',
    completionistNote:
      'สะท้อนว่ายุคมืดบรรพกาลไม่ได้เป็นเอกภาพ แต่เต็มไปด้วยการชิงอำนาจของขั้วพลัง Void',
  },
  {
    id: 'gloss-black-empire',
    term: 'Black Empire',
    category: 'faction_kingdom',
    eraLabel: 'Era 2 · Black Empire & Ordering',
    description:
      'จักรวรรดิบรรพกาลอันมืดมิดที่เหล่า Old Gods ก่อตั้งขึ้นหลังกดขี่ Elemental Lords ทั้ง 4 มาเป็นทาส มีมหานครอย่าง Ny\'alotha ก่อนถูกกองทัพ Titan-forged โค่นล้มลง',
    completionistNote:
      'ร่องรอยของ Black Empire ยังหลงเหลือในซากอารยธรรมแมลงโบราณ Qiraji, Nerubians และ Mantid',
  },
  {
    id: 'gloss-elemental-lords',
    term: 'Elemental Lords',
    aliases: ["Al'Akir", 'Therazane', 'Neptulon'],
    category: 'titan_oldgod',
    eraLabel: 'Era 2 · Black Empire & Ordering',
    description:
      'จ้าวแห่งธาตุทั้ง 4 ที่เคยทำสงครามช่วงชิง Azeroth ก่อนพ่ายแพ้และถูก Old Gods บังคับเป็นทาส ได้แก่ Ragnaros (ไฟ), Al\'Akir (ลม), Therazane (ดิน) และ Neptulon (น้ำ)',
    completionistNote:
      'หลังถูก Keepers โค่นล้ม เหล่า Elemental Lords ถูกเนรเทศไปกักขังในมิติ Elemental Plane ทั้ง 4 อาณาจักร',
  },
  {
    id: 'gloss-elemental-plane',
    term: 'Elemental Plane',
    aliases: ['Firelands', 'Skywall', 'Deepholm', 'Abyssal Maw'],
    category: 'artifact_place',
    eraLabel: 'Era 2 · The Ordering',
    description:
      'มิติจำลองที่ Highkeeper Ra และ Helya ร่วมกันสร้างขึ้นเพื่อขังวิญญาณธาตุและ Elemental Lords แยกเป็น 4 อาณาจักร: Firelands (ไฟ), Skywall (ลม), Deepholm (ดิน) และ Abyssal Maw (น้ำ)',
    completionistNote:
      'Firelands คือคุกเดิมของ Ragnaros ก่อนที่พวก Dark Iron Dwarves จะอัญเชิญเขากลับมายัง Blackrock Mountain',
  },
  {
    id: 'gloss-aqir',
    term: 'Aqir',
    category: 'faction_kingdom',
    eraLabel: 'Era 2 · Black Empire',
    description:
      'เผ่าพันธุ์แมลงดึกดำบรรพ์ที่ผุดขึ้นจากพลังของ Old Gods ในยุค Black Empire ก่อนถูกกองทัพ Keepers กวาดล้างจนแตกกระจายออกเป็น Nerubians, Qiraji และ Mantid',
    completionistNote:
      'ลูกหลานของ Aqir อย่าง Qiraji แห่ง Ahn\'Qiraj ยังคงเป็นภัยคุกคามระดับ Lv 60 ใน Classic / WoW: Forever',
  },
  {
    id: 'gloss-nraqi',
    term: "C'Thraxxi",
    aliases: ["N'raqi", 'Faceless Ones', "Ny'alotha"],
    category: 'titan_oldgod',
    eraLabel: 'Era 2 · Black Empire',
    description:
      'ขุนพลอสุรกาย C\'Thraxxi (เช่น Zakajz และ Kith\'ix) และเหล่า N\'raqi (Faceless Ones) ที่ถือกำเนิดจากเนื้อหนังแห่งความโกลาหลเพื่อบัญชาการทัพในมหานคร Ny\'alotha ของ Black Empire',
    completionistNote:
      'Keeper Tyr สละชีวิตสังหาร Zakajz ใน Tirisfal ส่วน Kith\'ix หนีลงใต้ไปปลุกอาณาจักร Qiraji',
  },
  {
    id: 'gloss-ahnqiraj',
    term: "Ahn'Qiraj",
    aliases: ['Qiraji'],
    category: 'artifact_place',
    eraLabel: 'Era 2 → Era 7 · Silithus',
    description:
      'มหานครใต้ทะเลทราย Silithus ของเผ่าแมลง Qiraji (ลูกหลาน Aqir) ที่กลายพันธุ์ใต้การชักนำของ Kith\'ix และรับใช้ Old God C\'Thun มาตั้งแต่ยุคหลังล่มสลายของ Black Empire',
    completionistNote:
      'หนึ่งในสมรภูมิ Raid Endgame Lv 60 ที่ยิ่งใหญ่ที่สุดของ Human Paladin ใน Classic / WoW: Forever',
  },
  {
    id: 'gloss-nerubians-mantid',
    term: 'Nerubians',
    aliases: ['Azjol-Nerub', 'Mantid'],
    category: 'faction_kingdom',
    eraLabel: 'Era 2 · Aqir Descendants',
    description:
      'สายพันธุ์ลูกหลานของ Aqir ที่แยกย้ายไปคนละทิศหลัง Black Empire ล่มสลาย: Nerubians สร้างอาณาจักรใต้พิภพ Azjol-Nerub ทางเหนือ ส่วน Mantid ตั้งถิ่นฐานทางตอนใต้ใกล้ซากพลัง Y\'Shaarj',
    completionistNote:
      'แสดงให้เห็นว่าอิทธิพลของ Black Empire กระจายตัวฝังรากลึกไปทั่วทุกมุมโลกของ Azeroth',
  },
  {
    id: 'gloss-titan-forged',
    term: 'Titan-forged',
    aliases: ['Keepers', 'Vrykul', 'Aesir', 'Vanir', 'Earthen', 'Mechagnomes', "Tol'vir", 'Mogu', 'Giants'],
    category: 'titan_oldgod',
    eraLabel: 'Era 2 · Black Empire & Ordering',
    description:
      'กองทัพศิลาและโลหะที่ Khaz\'goroth หล่อหลอมขึ้นเพื่อปราบ Black Empire แบ่งเป็นสาย Aesir และ Vanir ได้แก่ Earthen, Mechagnomes, Vrykul, Tol\'vir, Mogu และ Giants ภายใต้การนำของ 9 Keepers',
    completionistNote:
      'คำสาป Curse of Flesh เปลี่ยน Titan-forged อย่าง Vrykul, Earthen และ Mechagnomes ให้กลายเป็น Humans, Dwarves และ Gnomes',
  },
  {
    id: 'gloss-highkeeper-ra',
    term: 'Highkeeper Ra',
    aliases: ['Freya', 'Mimiron', 'Thorim', 'Hodir'],
    category: 'titan_oldgod',
    eraLabel: 'Era 2 · The Keepers',
    description:
      'Highkeeper Ra (ผู้ได้รับพลังจาก Aman\'Thul และผู้สร้าง Elemental Plane) พร้อมเหล่า Keepers แห่ง Pantheon ได้แก่ Freya (ผู้สร้าง Emerald Dream และ Un\'Goro Crater), Mimiron, Thorim และ Hodir ผู้นำทัพจัดระเบียบ Azeroth',
    completionistNote:
      'มรดกของ Freya ยังปรากฏใน Un\'Goro Crater รวมถึงดันเจี้ยน Shaper\'s Terrace ของ WoW: Forever',
  },
  {
    id: 'gloss-odyn',
    term: 'Odyn',
    aliases: ['Helya', 'Halls of Valor', "Val'kyr"],
    category: 'titan_oldgod',
    eraLabel: 'Era 2 · Keepers Schism',
    description:
      'Keeper ผู้บัญชาการกองทัพที่คัดค้านการมอบพลัง Pantheon ให้ Dragon Aspects จนแยกตัวแล้วยก Halls of Valor ลอยขึ้นฟ้า พร้อมบังคับเปลี่ยนแม่มด Helya เป็น Val\'kyr ตนแรก',
    completionistNote:
      'รอยร้าวระหว่าง Odyn กับ Keepers คนอื่นทำให้สภาผู้พิทักษ์อ่อนแอลงเมื่อ Loken เริ่มทรยศ',
  },
  {
    id: 'gloss-loken',
    term: 'Loken',
    aliases: ['Keeper Loken', 'Sif', 'Tribunal of Ages'],
    category: 'titan_oldgod',
    eraLabel: 'Era 2 · Betrayal at Ulduar',
    description:
      'Keeper ผู้รับพลังจาก Norgannon ที่ถูก Yogg-Saron ปั่นหัวหลังโศกนาฏกรรมของ Sif จนทรยศสังหารและกักขังสหาย Keepers คนอื่น แล้วยึด Ulduar พร้อมสร้าง Tribunal of Ages เพื่อบิดเบือนประวัติศาสตร์',
    completionistNote:
      'การทรยศของ Loken เป็นชนวนให้ Keeper Tyr และ Archaedas ชิง Discs of Norgannon หนีลงใต้',
  },
  {
    id: 'gloss-keeper-tyr',
    term: 'Keeper Tyr',
    aliases: ['Tyr', "Tyr's Fall", 'Tirisfal'],
    category: 'titan_oldgod',
    eraLabel: 'Era 2 · Black Empire & Ordering',
    description:
      'Keeper ผู้เปี่ยมคุณธรรมซึ่งสละแขนขวาในศึก Galakrond แล้วหลอมแขนเงินแทนที่ ก่อนสละชีวิตในศึกสังหาร Zakajz เพื่อช่วยเผ่าพันธุ์อพยพ จนดินแดนนั้นได้ชื่อว่า Tirisfal ("Tyr\'s Fall")',
    completionistNote:
      'สัญลักษณ์ Silver Hand (ค้อน/หัตถ์เงิน) และภาคี Tyr\'s Guard ล้วนสืบสานอุดมการณ์จากความเสียสละของ Keeper Tyr',
  },
  {
    id: 'gloss-archaedas',
    term: 'Archaedas',
    aliases: ['Ironaya'],
    category: 'titan_oldgod',
    eraLabel: 'Era 2 · Flight South',
    description:
      'Keeper แห่งผืนดิน (ผู้รับพลังจาก Khaz\'goroth) และผู้ช่วยหญิง Ironaya ที่ร่วมมือกับ Keeper Tyr ชิง Discs of Norgannon หนีการไล่ล่าของ Loken ลงสู่ดินแดนทางใต้',
    completionistNote:
      'ทั้งคู่ปิดผนึกตนเองใน Uldaman เพื่อปกป้อง Earthen และความลับของ The Ordering จนถึงยุค Classic / WoW: Forever',
  },
  {
    id: 'gloss-uldaman',
    term: 'Uldaman',
    category: 'artifact_place',
    eraLabel: 'Era 2 → Era 7 · Khaz Modan',
    description:
      'ศูนย์ปฏิบัติการใต้พิภพของ Titans ในเขต Badlands แห่ง Khaz Modan ซึ่งเป็นสถานที่หลับใหลของ Earthen ก่อนตื่นขึ้นเป็น Dwarves และเป็นปราการสุดท้ายที่ Archaedas ปิดผนึกตนเองไว้',
    completionistNote:
      'ดันเจี้ยนสำคัญของฝ่าย Alliance ที่ Human Paladin จะได้เผชิญหน้า Archaedas และค้นพบรากเหง้าสายเลือดตนเอง',
  },
  {
    id: 'gloss-discs-of-norgannon',
    term: 'Discs of Norgannon',
    category: 'artifact_place',
    eraLabel: 'Era 2 · True History of Azeroth',
    description:
      'แผ่นจารึกข้อมูลของ Titan Norgannon ที่บันทึกประวัติศาสตร์ที่แท้จริงของ The Ordering และการทรยศของ Loken ซึ่ง Keeper Tyr, Archaedas และ Ironaya ชิงลงมาซ่อนไว้ใน Uldaman',
    completionistNote:
      'เควสต์สาย Discs of Norgannon ใน Uldaman คือจุดเปิดเผยกำเนิดของ Humans และ Dwarves ให้ผู้เล่นได้รับรู้',
  },
  {
    id: 'gloss-ulduar',
    term: 'Ulduar',
    aliases: ['Forge of Wills'],
    category: 'artifact_place',
    eraLabel: 'Era 2 · The Ordering',
    description:
      'มหานครปราการของ Titans ใน Northrend ที่ใช้กักขัง Yogg-Saron และเป็นที่ตั้งของ Forge of Wills สำหรับหล่อหลอม Titan-forged รุ่นใหม่ ก่อนถูก Curse of Flesh แพร่เชื้อเข้าไป',
    completionistNote:
      'หัวใจของสงครามกลางเมืองระหว่าง Keepers และจุดเริ่มต้นการกลายพันธุ์เป็นสิ่งมีชีวิตเลือดเนื้อ',
  },
  {
    id: 'gloss-forges-ordering',
    term: 'Forge of Origination',
    aliases: ["Engine of Nalak'sha", 'Uldum', 'Dragon Isles'],
    category: 'artifact_place',
    eraLabel: 'Era 2 · Titan Facilities',
    description:
      'โครงสร้างและระบบพิทักษ์โลกยุค The Ordering ทั้ง Forge of Origination ใน Uldum (อาวุธรื้อสร้างโลกหากแปดเปื้อน), Engine of Nalak\'sha และศูนย์วิจัย Dragon Isles',
    completionistNote:
      'ตอกย้ำว่าทุกทวีปของ Azeroth ล้วนถูกวางรากฐานกลไกของ Titans ไว้ตั้งแต่ยุค Era 2',
  },
  {
    id: 'gloss-emerald-dream',
    term: 'Emerald Dream',
    category: 'artifact_place',
    eraLabel: 'Era 2 · Keeper Freya',
    description:
      'มิติดึกดำบรรพ์อันเขียวขจีที่ Keeper Freya ปรับแต่งขึ้นเป็นแบบพิมพ์เขียวแห่งธรรมชาติของ Azeroth และเชื่อมโยงกับความฝันของ Dragon Aspect Ysera',
    completionistNote:
      'แหล่งพลังงานชีวิตที่คอยหล่อเลี้ยงผืนป่าและเหล่า Druids บน Kalimdor ในยุคถัดมา',
  },
  {
    id: 'gloss-galakrond',
    term: 'Galakrond',
    aliases: ['Proto-Drakes', 'Proto-Drake'],
    category: 'titan_oldgod',
    eraLabel: 'Era 2 · Rise of the Aspects',
    description:
      'Proto-Drake มหึมาใน Northrend ที่กลายพันธุ์และไล่กลืนกินเผ่าพันธุ์เดียวกัน จน Keeper Tyr ต้องร่วมมือกับ Proto-Drakes ทั้ง 5 (Alexstrasza, Ysera, Nozdormu, Malygos และ Neltharion) โค่นมันลงได้',
    completionistNote:
      'ชัยชนะเหนือ Galakrond เป็นเหตุให้ Keepers มอบพลัง Pantheon ยกระดับทั้ง 5 เป็น Dragon Aspects',
  },
  {
    id: 'gloss-well-of-eternity',
    term: 'Well of Eternity',
    category: 'artifact_place',
    eraLabel: 'Era 2 · Black Empire & Ordering',
    description:
      'ทะเลสาบพลังงาน Arcane บริสุทธิ์ที่ถือกำเนิดหลัง Aman\'Thul กระชาก Y\'Shaarj ออกจากผิวโลก เป็นแหล่งกำเนิดวิวัฒนาการของ Night Elves และจุดปะทุของ The Great Sundering',
    completionistNote:
      'หลังการระเบิดของบ่อแรก Illidan แอบตักน้ำมาสร้างบ่อใหม่บนยอดเขา Mount Hyjal จนเกิด Nordrassil',
  },
  {
    id: 'gloss-dragon-aspects',
    term: 'Dragon Aspects',
    aliases: ['Alexstrasza', 'Ysera', 'Nozdormu', 'Malygos', 'Neltharion', 'Deathwing'],
    category: 'titan_oldgod',
    eraLabel: 'Era 2 · Black Empire & Ordering',
    description:
      'Dragon Aspects ทั้ง 5 ฝูงที่ได้รับพลังจาก Pantheon ผ่าน Keepers หลังศึก Galakrond เพื่อพิทักษ์ชีวิต ความฝัน กาลเวลา เวทมนตร์ และผืนดิน ทว่า Neltharion ถูก Old Gods ครอบงำจนกลายเป็น Deathwing',
    completionistNote:
      'สายเลือด Black Dragonflight ของ Deathwing คือศัตรูตัวฉกาจของ Stormwind ในปี 25 ADP',
  },
  {
    id: 'gloss-black-dragonflight',
    term: 'Black Dragonflight',
    aliases: ['Blackwing Lair'],
    category: 'faction_kingdom',
    eraLabel: 'Era 2 → Era 7 · Blackrock Spire',
    description:
      'ฝูงมังกรดำผู้พิทักษ์ผืนดินที่เสื่อมทรามตามบิดา Neltharion (Deathwing) จนแผ่อิทธิพลครอบงำราชสำนัก Stormwind และยึดครองป้อม Blackwing Lair บนยอด Blackrock Spire',
    completionistNote:
      'ศัตรูหลักตลอดสายเควสต์การเมืองของ Stormwind และระดับ Raid ใน Classic / WoW: Forever',
  },
  {
    id: 'gloss-nefarian',
    term: 'Nefarian',
    category: 'character',
    eraLabel: 'Era 2 → Era 7 · Blackwing Lair',
    description:
      'บุตรชายของ Deathwing (Neltharion) และผู้นำสูงสุดของ Black Dragonflight ณ Blackwing Lair ผู้ทำการทดลองสร้าง Chromatic Dragons เพื่อท้าทายอาณาจักร Mortals',
    completionistNote:
      'หนึ่งใน Raid Bosses ระดับปลายเกมของ Classic / WoW: Forever ที่สืบเนื่องตรงจากความเสื่อมทรามของ Neltharion',
  },
  {
    id: 'gloss-ragnaros',
    term: 'Ragnaros',
    aliases: ['Molten Core', 'Blackrock Mountain'],
    category: 'titan_oldgod',
    eraLabel: 'Era 2 · Black Empire & Ordering',
    description:
      'Firelord ขุนพลแห่ง Old Gods ที่ถูก Keeper Tyr และ Odyn ผนึกไว้ใน Firelands ของ Elemental Plane ก่อนถูกพวก Dark Iron Dwarves อัญเชิญกลับมาใต้ Blackrock Mountain (Molten Core)',
    completionistNote:
      'หนึ่งใน Raid Bosses ระดับตำนานของ Classic / WoW: Forever ที่คุกคามภูมิภาค Khaz Modan และ Stormwind',
  },

  // Era 3: Ancient Kalimdor
  {
    id: 'gloss-kalimdor',
    term: 'Kalimdor',
    category: 'artifact_place',
    eraLabel: 'Era 3 · Ancient Kalimdor',
    description:
      'มหาทวีปผืนเดียวในยุคดึกดำบรรพ์ก่อนเกิดแผ่นดินแยก ปัจจุบันหมายถึงทวีปฝั่งตะวันตกอันเป็นที่ตั้งของ Darnassus, Orgrimmar และ Thunder Bluff',
    completionistNote:
      'จุดตั้งต้นอารยธรรมของ Trolls และ Night Elves ก่อนที่ดินแดนจะแตกออกเป็น 4 ทวีปหลัก',
  },
  {
    id: 'gloss-night-elves',
    term: 'Night Elves',
    aliases: ['Kaldorei', 'Highborne'],
    category: 'faction_kingdom',
    eraLabel: 'Era 3 · Ancient Kalimdor',
    description:
      'ชนเผ่า Kaldorei ที่วิวัฒนาการมาจาก Dark Trolls ริมบ่อ Well of Eternity เคยรุ่งเรืองด้วยเวท Arcane ในยุค Queen Azshara ก่อนหันมายึดถือวิถีธรรมชาติและ Druidism',
    completionistNote:
      'พันธมิตรสำคัญของ The Alliance ทางทวีปตะวันตกผู้เสียสละความเป็นอมตะในศึก Mount Hyjal',
  },
  {
    id: 'gloss-azshara',
    term: 'Queen Azshara',
    category: 'character',
    eraLabel: 'Era 3 · Ancient Kalimdor',
    description:
      'ราชินีผู้เลอโฉมและเย่อหยิ่งของอาณาจักร Night Elves ยุคโบราณ ผู้หลงใหลพลังของ Sargeras จนเปิดทางให้ Burning Legion รุกรานโลกใน War of the Ancients',
    completionistNote:
      'หลังนคร Zin-Azshari จมลงใต้ทะเล นางและข้าราชบริพารกลายร่างเป็นเผ่า Naga ใต้สมุทร',
  },
  {
    id: 'gloss-war-of-the-ancients',
    term: 'War of the Ancients',
    category: 'war_event',
    eraLabel: 'Era 3 · Ancient Kalimdor',
    description:
      'มหาสงครามเมื่อ 10,000 ปีก่อน Dark Portal ระหว่างกองกำลังผสม Night Elves, Dragon Aspects และวิญญาณบรรพกาล เพื่อสกัดกั้นการบุกครั้งแรกของ Burning Legion',
    completionistNote:
      'จุดสิ้นสุดของสงครามนี้ก่อให้เกิด The Great Sundering และเปลี่ยนโฉมหน้าแผนที่ Azeroth ตลอดกาล',
  },
  {
    id: 'gloss-malfurion',
    term: 'Malfurion Stormrage',
    aliases: ['Tyrande Whisperwind', 'Illidan Stormrage'],
    category: 'character',
    eraLabel: 'Era 3 · Ancient Kalimdor',
    description:
      'มหาดรูอิดคนแรกแห่ง Night Elves ผู้นำการต่อต้าน Burning Legion เคียงข้างนักบวชสาว Tyrande Whisperwind และน้องชายฝาแฝด Illidan Stormrage',
    completionistNote:
      'Malfurion เป็นผู้ปลุกเสียงแตร Cenarius ในศึก Mount Hyjal ส่วน Tyrande ยังคงนำชาว Night Elves ในปี 25 ADP',
  },
  {
    id: 'gloss-great-sundering',
    term: 'The Great Sundering',
    category: 'war_event',
    eraLabel: 'Era 3 · Ancient Kalimdor',
    description:
      'มหาวิบัติเมื่อ 10,000 BDP จากแรงระเบิดของ Well of Eternity ที่ฉีกมหาทวีป Kalimdor ออกเป็น Eastern Kingdoms, Kalimdor, Northrend และ Pandaria พร้อมเกิดวังน้ำวน Maelstrom',
    completionistNote:
      'เหตุการณ์ที่แยกทวีปตะวันออกและตะวันตกออกจากกัน และเปิดทางให้เผ่ามนุษย์เติบโตใน Eastern Kingdoms',
  },

  // Era 4: Age of Kingdoms
  {
    id: 'gloss-long-vigil',
    term: 'The Long Vigil',
    aliases: ['Nordrassil'],
    category: 'war_event',
    eraLabel: 'Era 4 · Age of Kingdoms',
    description:
      'ยุคเฝ้าระวังอันยาวนาน 10,000 ปีของ Night Elves บนทวีป Kalimdor หลังการปลูก World Tree Nordrassil เหนือยอดเขา Mount Hyjal เพื่อปิดผนึก Well of Eternity แห่งใหม่',
    completionistNote:
      'พรจาก Nordrassil มอบความเป็นอมตะให้ Night Elves จนกระทั่งต้องสละมันเพื่อทำลาย Archimonde',
  },
  {
    id: 'gloss-quelthalas',
    term: "Quel'Thalas",
    aliases: ['High Elves', 'Sunwell'],
    category: 'faction_kingdom',
    eraLabel: 'Era 4 · Age of Kingdoms',
    description:
      'อาณาจักรทางตอนเหนือของ Eastern Kingdoms ที่กลุ่ม Highborne ผู้ถูกเนรเทศก่อตั้งขึ้นพร้อมบ่อพลัง Sunwell และต่อมากลายเป็นพันธมิตรสอนเวทมนตร์แก่มนุษย์',
    completionistNote:
      'ถูกกองทัพ Scourge ของ Arthas ทำลายใน Third War ทำให้ผู้รอดชีวิตเปลี่ยนชื่อเป็น Blood Elves',
  },
  {
    id: 'gloss-arathor',
    term: 'Arathor',
    aliases: ['King Thoradin', 'Troll Wars', 'Seven Kingdoms'],
    category: 'faction_kingdom',
    eraLabel: 'Era 4 · Age of Kingdoms',
    description:
      'จักรวรรดิมนุษย์แห่งแรกที่ King Thoradin รวบรวมชนเผ่าขึ้น ณ นคร Strom และจับมือกับ High Elves ชนะสงคราม Troll Wars (2,800 BDP) ก่อนแตกออกเป็น 7 อาณาจักร (Seven Kingdoms)',
    completionistNote:
      'หนึ่งในเจ็ดอาณาจักรที่แยกตัวออกมาคือ Kingdom of Stormwind และ Kingdom of Lordaeron',
  },
  {
    id: 'gloss-three-hammers',
    term: 'War of the Three Hammers',
    category: 'war_event',
    eraLabel: 'Era 4 · Age of Kingdoms',
    description:
      'สงครามกลางเมืองของ Dwarves เมื่อ 230 BDP หลังกษัตริย์สิ้นพระชนม์ เผ่า Bronzebeard ครองนคร Ironforge, Wildhammer ย้ายไป Hinterlands ส่วน Dark Iron ถอยร่นไป Blackrock Mountain',
    completionistNote:
      'เหตุการณ์ที่ทำให้ Dark Iron Dwarves เผลอปลุก Ragnaros Firelord ขึ้นมาใต้ภูเขา',
  },
  {
    id: 'gloss-aegwynn',
    term: 'Aegwynn',
    aliases: ['Guardians of Tirisfal', 'Guardian of Tirisfal'],
    category: 'character',
    eraLabel: 'Era 4 · Age of Kingdoms',
    description:
      'Guardian หญิงผู้ยิ่งใหญ่แห่งภาคี Guardians of Tirisfal ที่โค่น Avatar of Sargeras ลงได้ แต่ถูกวิญญาณของจอมมารแฝงตัวเข้าสู่บุตรชายของนางคือ Medivh',
    completionistNote:
      'โศกนาฏกรรมที่เป็นชนวนโดยตรงของเหตุการณ์เปิดประตูมิติ Dark Portal ในปีที่ 0 ADP',
  },
  {
    id: 'gloss-stormwind',
    term: 'Stormwind',
    aliases: ['Kingdom of Stormwind'],
    category: 'faction_kingdom',
    eraLabel: 'Era 4–7 · Bastion of Humanity',
    description:
      'อาณาจักรมนุษย์ทางตอนใต้ในเขต Elwynn Forest ที่ล่มสลายใน First War และได้รับการฟื้นฟูขึ้นใหม่จนเป็นเสาหลักของ The Alliance ในปี 25 ADP',
    completionistNote:
      'เมืองหลวงหลักของตัวละคร Human Paladin และศูนย์กลางเควสต์สายการเมือง/Defias Brotherhood',
  },
  {
    id: 'gloss-northshire-abbey',
    term: 'Northshire Abbey',
    aliases: ['Church of the Holy Light', 'Clerics of Northshire'],
    category: 'artifact_place',
    eraLabel: 'Era 4–7 · Sacred Sanctuary',
    description:
      'อารามศักดิ์สิทธิ์ทางเหนือของ Elwynn Forest ศูนย์กลางของ Church of the Holy Light และเหล่านักบวช Clerics of Northshire ที่ผันตัวเป็นปราการฝึกฝน Paladin รุ่นใหม่',
    completionistNote:
      'จุดเกิด Lv 1 ของ Human Paladin — มีเควสต์ห้องสมุดลับเฉพาะของ WoW: Forever และ Chronicle Journal ให้เก็บครบ',
  },

  // Era 5: First & Second Wars
  {
    id: 'gloss-medivh',
    term: 'Medivh',
    aliases: ["Gul'dan"],
    category: 'character',
    eraLabel: 'Era 5 · First & Second Wars',
    description:
      'จอมเวทผู้พิทักษ์แห่งหอคอย Karazhan ผู้ถูกวิญญาณ Sargeras ครอบงำให้ร่วมมือกับ Orc Warlock Gul\'dan เปิดประตู Dark Portal ก่อนที่ Medivh จะถูกปราบและคืนชีพในฐานะศาสดาใน Third War',
    completionistNote:
      'ผู้เปิดฉากการนับศักราช BDP / ADP ของจักรวาล Warcraft ทั้งหมด',
  },
  {
    id: 'gloss-dark-portal',
    term: 'Dark Portal',
    aliases: ['The Dark Portal'],
    category: 'artifact_place',
    eraLabel: 'Era 5 · First & Second Wars',
    description:
      'ประตูมิติขนาดมหึมาในเขต Blasted Lands ที่เชื่อมระหว่างดาว Draenor กับ Azeroth เป็นจุดแบ่งศักราช BDP และ ADP อย่างเป็นทางการ',
    completionistNote:
      'ถูกเปิดใน Year 0 ADP และถูกกองทัพ Alliance นำโดย Khadgar กับ Turalyon ปิดผนึกใน Second War',
  },
  {
    id: 'gloss-anduin-lothar',
    term: 'Anduin Lothar',
    aliases: ['King Llane Wrynn', 'Alliance of Lordaeron', 'Turalyon'],
    category: 'character',
    eraLabel: 'Era 5 · First & Second Wars',
    description:
      'แม่ทัพผู้บัญชาการสูงสุดแห่ง Stormwind และ Alliance of Lordaeron ผู้พยุงชาวเมืองหนีภัย First War และนำทัพร่วมกับ Turalyon ตีโต้ใน Second War จนสละชีพที่ Blackrock Spire',
    completionistNote:
      'ชื่อของกษัตริย์น้อย Anduin Wrynn ในปัจจุบันถูกตั้งขึ้นเพื่อเป็นเกียรติแก่ความเสียสละของ Anduin Lothar',
  },
  {
    id: 'gloss-alonsus-faol',
    term: 'Alonsus Faol',
    category: 'character',
    eraLabel: 'Era 5 · Church of the Holy Light',
    description:
      'Archbishop แห่งโบสถ์ Church of the Holy Light ผู้ตระหนักว่าเหล่านักบวช Clerics เปราะบางเกินไปในสมรภูมิ First War จึงริเริ่มก่อตั้งภาคีอัศวิน Paladin ขึ้นในช่วง Second War',
    completionistNote:
      'บิดาผู้ให้กำเนิดวิถี Paladin อย่างเป็นทางการ — ชื่อของท่านถูกจารึกไว้ในประวัติศาสตร์ศาสนจักร Stormwind และ Lordaeron',
  },
  {
    id: 'gloss-uther',
    term: 'Uther the Lightbringer',
    category: 'character',
    eraLabel: 'Era 5–6 · First Paladin',
    description:
      'อัศวิน Paladin คนแรกและผู้บัญชาการสูงสุดแห่ง Knights of the Silver Hand ผู้เป็นดั่งสัญลักษณ์แห่งความยุติธรรมและเกียรติยศ ก่อนสละชีพอย่างสมศักดิ์ศรีเมื่อปกป้องเถ้ากระดูกกษัตริย์ Terenas จากเงื้อมมือ Arthas',
    completionistNote:
      'ต้นแบบของ Human Paladin ทุกคน — คำสอนและสกิลของ Silver Hand สืบสานตรงจากท่าน',
  },
  {
    id: 'gloss-silver-hand',
    term: 'Knights of the Silver Hand',
    aliases: ['Silver Hand'],
    category: 'faction_kingdom',
    eraLabel: 'Era 5 · Birth of the Paladins',
    description:
      'ภาคีอัศวินศักดิ์สิทธิ์รุ่นแรกของโลกที่ Archbishop Alonsus Faol และ Uther the Lightbringer ก่อตั้งขึ้นในช่วง Second War โดยหลอมรวมศรัทธา Holy Light เข้ากับวิชาดาบและเกราะหนัก',
    completionistNote:
      'ต้นสายตรงของตัวละคร Human Paladin! สกิลคลาส Lv 1–10 ทั้งหมดล้วนสืบทอดจากคำสอนของภาคีนี้',
  },
  {
    id: 'gloss-nerzhul',
    term: "Ner'zhul",
    aliases: ['Draenor', 'Outland', "Kil'jaeden", 'Lich King'],
    category: 'character',
    eraLabel: 'Era 5 · Birth of the Lich King',
    description:
      'อดีต Orc Shaman บนดาว Draenor ที่เปิดประตูมิติมากเกินไปจนดาวทั้งดวงแตกสลายเป็น Outland ก่อนถูก Demon Lord Kil\'jaeden ผนึกวิญญาณไว้ใน Frozen Throne ณ Northrend ในฐานะ Lich King',
    completionistNote:
      'จุดกำเนิดของกองทัพ The Scourge ที่เปลี่ยนชะตากรรมของ Eastern Kingdoms ในสงครามครั้งที่ 3',
  },

  // Era 6: The Third War & Aftermath
  {
    id: 'gloss-arthas',
    term: 'Arthas Menethil',
    aliases: ['Frostmourne', 'Plague of Undeath', 'The Scourge'],
    category: 'character',
    eraLabel: 'Era 6 · The Third War',
    description:
      'เจ้าชายรัชทายาทแห่ง Lordaeron และอดีตศิษย์เอกของ Uther ที่ถูกล่อลวงให้หยิบดาบต้องสาป Frostmourne จนสูญเสียจิตวิญญาณ กลายเป็น Death Knight นำทัพ The Scourge ทำลายบ้านเกิดตนเอง',
    completionistNote:
      'การร่วงหล่นของ Arthas ทำให้ภาคี Silver Hand ทางเหนือแตกสลายและทิ้งให้ Stormwind เป็นความหวังหลักของแสง',
  },
  {
    id: 'gloss-lordaeron',
    term: 'Lordaeron',
    aliases: ['Ruins of Lordaeron'],
    category: 'faction_kingdom',
    eraLabel: 'Era 6 · Fall of the North',
    description:
      'อดีตอาณาจักรมนุษย์ที่ยิ่งใหญ่ที่สุดทางตอนเหนือและเป็นแกนนำ Alliance ใน Second War ก่อนล่มสลายจากโรคระบาด Scourge ใน Third War จนเหลือเพียงซากปรักหักพัง (Ruins of Lordaeron)',
    completionistNote:
      'หนึ่งในโบราณสถานและโซนความลับสำคัญที่มีเรื่องราวต่อเนื่องในจักรวาล WoW: Forever',
  },
  {
    id: 'gloss-sylvanas',
    term: 'Sylvanas Windrunner',
    aliases: ['The Forsaken', 'Undercity'],
    category: 'character',
    eraLabel: 'Era 6 · Third War & Aftermath',
    description:
      'อดีต Ranger-General ผู้พิทักษ์ Quel\'Thalas ที่ถูก Arthas สังหารและปลุกเป็น Banshee ก่อนปลดแอกตนเองได้สำเร็จและก่อตั้งกลุ่ม The Forsaken ใต้ซากนคร Lordaeron (Undercity)',
    completionistNote:
      'การเข้าร่วม Horde ของกลุ่ม The Forsaken ทำให้เกิดแนวรบตึงเครียดขึ้นใน Eastern Kingdoms',
  },
  {
    id: 'gloss-hyjal',
    term: 'Battle of Mount Hyjal',
    aliases: ['Mount Hyjal', 'Archimonde', 'Thrall', 'Jaina Proudmoore'],
    category: 'war_event',
    eraLabel: 'Era 6 · Year 21 ADP',
    description:
      'ยุทธการชี้ชะตาโลกเมื่อ Year 21 ADP ที่ทัพผสมของ Thrall (Horde ยุคใหม่), Jaina Proudmoore และ Night Elves ร่วมกันโค่นจอมปีศาจ Archimonde ณ ยอดเขา Mount Hyjal',
    completionistNote:
      'ชัยชนะนี้แลกมาด้วยความเป็นอมตะของชาว Night Elves และเปิดฉากยุคพักรบ 4 ปีก่อนเข้าสู่ปีที่ 25 ADP',
  },
  {
    id: 'gloss-orgrimmar',
    term: 'Orgrimmar',
    aliases: ['The Horde'],
    category: 'faction_kingdom',
    eraLabel: 'Era 6 · Year 21 ADP',
    description:
      'นครหลวงของ The Horde ยุคใหม่ในดินแดน Durotar ที่ Thrall ก่อตั้งขึ้นหลังปลดแอกชาว Orcs และรวมพันธมิตรกับ Darkspear Trolls และ Tauren',
    completionistNote:
      'ขั้วอำนาจตรงข้ามในภาวะสงครามเย็นปี 25 ADP บนทวีป Kalimdor',
  },

  // Era 7: Dawn of WoW: Forever (Year 25 ADP)
  {
    id: 'gloss-varian',
    term: 'Varian Wrynn',
    aliases: ['Bolvar Fordragon'],
    category: 'character',
    eraLabel: 'Era 7 · Year 25 ADP',
    description:
      'กษัตริย์แห่ง Stormwind ที่หายสาบสูญไปอย่างลึกลับระหว่างเดินทางเจรจาสันติภาพ ทำให้ Highlord Bolvar Fordragon ต้องทำหน้าที่ผู้สำเร็จราชการแทนราชบัลลังก์',
    completionistNote:
      'สูญญากาศทางอำนาจนี้เปิดช่องให้ผู้ไม่หวังดีแทรกซึมเข้ามาชักใยในราชสำนัก Stormwind',
  },
  {
    id: 'gloss-onyxia',
    term: 'Onyxia',
    aliases: ['Lady Katrana Prestor'],
    category: 'character',
    eraLabel: 'Era 7 · Year 25 ADP',
    description:
      'บุตรสาวแห่ง Deathwing ที่จำแลงกายเป็นขุนนางสาว Lady Katrana Prestor แฝงตัวเป็นที่ปรึกษาในราชสำนัก Stormwind คอยบิดเบือนการเมืองและปิดหูปิดตาขุนนางส่วนกลาง',
    completionistNote:
      'การที่กองทัพ Stormwind ถูกตรึงไว้ห่างไกลและปัญหาช่างหิน Defias ล้วนเป็นส่วนหนึ่งของแผนร้ายของ Onyxia',
  },
  {
    id: 'gloss-defias',
    term: 'Defias Brotherhood',
    aliases: ['Edwin VanCleef', 'Defias'],
    category: 'faction_kingdom',
    eraLabel: 'Era 7 · Year 25 ADP',
    description:
      'องค์กรกบฏผ้าโพกสีแดงที่ Edwin VanCleef และสมาคมช่างหิน Stonemasons Guild ก่อตั้งขึ้นหลังถูกสภาขุนนาง Stormwind เบี้ยวค่าจ้างบูรณะเมือง ยึดพื้นที่ใน Westfall และแทรกซึมถึง Elwynn Forest',
    completionistNote:
      'ศัตรูแรกๆ ที่คุณจะได้เผชิญหน้าตั้งแต่ Lv 4 ในไร่องุ่น Northshire (Brotherhood of Thieves)',
  },
  {
    id: 'gloss-kelthuzad',
    term: "Kel'Thuzad",
    aliases: ['Naxxramas'],
    category: 'character',
    eraLabel: 'Era 7 · Year 25 ADP',
    description:
      'Lich ผู้บัญชาการป้อมปราการลอยฟ้า Naxxramas ของกองทัพ The Scourge และเป็นหนึ่งในมหันตภัยระดับ Endgame ของยุค Year 25 ADP (ร่วมกับ C\'Thun ใต้ทะเลทราย Silithus)',
    completionistNote:
      'จุดหมายปลายทางของเหล่าฮีโร่หลังเติบโตจากผู้กล้าหน้าใหม่ใน Northshire Valley',
  },
  {
    id: 'gloss-northshire-npcs',
    term: 'Deputy Willem',
    aliases: ['Marshal McBride', 'Brother Sammuel', 'Northshire Valley', 'Hall of Thanes'],
    category: 'character',
    eraLabel: 'Era 7 · Starting Point',
    description:
      'ผู้พิทักษ์แนวหน้าของ Northshire Valley (Deputy Willem, Marshal McBride และครูฝึก Brother Sammuel) ผู้รับมือภัยคุกคามชายขอบในขณะที่กองทัพใหญ่ Stormwind ถูกตรึงไว้ต่างแดน',
    completionistNote:
      'จุดเริ่มต้นการผจญภัย Lv 1 ใน WoW: Forever — อย่าลืมเปิด Chronicle Journal และฟัง Spoken Places ทุกจุด!',
  },
];
