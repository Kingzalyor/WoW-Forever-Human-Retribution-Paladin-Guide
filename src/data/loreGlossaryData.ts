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
      'ขั้วพลังแห่งความมืดมิดและความหิวกระหายอันไร้ก้นบึ้ง เหล่า Void Lords พยายามส่งปรสิต Old Gods เข้าแปดเปื้อน World-Soul เพื่อสร้างเทพมืด Dark Titan',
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
      'ห้วงอวกาศที่สภา Pantheon ออกเดินทางจัดระเบียบและค้นหาวิญญาณโลก',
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
    term: 'Pantheon',
    aliases: ['Titans', 'Titan', "Aman'Thul"],
    category: 'titan_oldgod',
    eraLabel: 'Era 1 · Mythos & Creation',
    description:
      'สภาแห่งเหล่าเทพ Titan ผู้ตื่นขึ้นจากแกนกลางของดวงดาว (นำโดย Aman\'Thul) ออกเดินทางมอบระเบียบให้จักรวาลและปกป้องวิญญาณโลกดวงอื่นๆ',
    completionistNote:
      'มรดกของเหล่า Titan ยังหลงเหลือในซากโบราณสถานอย่าง Uldaman และเรื่องเล่าในห้องสมุด Ironforge',
  },
  {
    id: 'gloss-world-soul',
    term: 'World-Soul',
    category: 'cosmology',
    eraLabel: 'Era 1 · Mythos & Creation',
    description:
      'ดวงจิตของ Titan ที่กำลังหลับใหลและเติบโตอยู่ภายในแกนกลางของดวงดาวบางดวง โดย World-Soul ของ Azeroth ถูกยกย่องว่าทรงพลังที่สุดเท่าที่เคยพบ',
    completionistNote:
      'เหตุผลสำคัญที่ทั้ง Pantheon, Burning Legion และ Void Lords ต่างหมายปองโลก Azeroth',
  },
  {
    id: 'gloss-sargeras',
    term: 'Sargeras',
    category: 'character',
    eraLabel: 'Era 1 · Mythos & Creation',
    description:
      'อดีตนักรบผู้พิทักษ์ที่แข็งแกร่งที่สุดของ Pantheon ซึ่งสิ้นหวังหลังพบแผนการของ Void Lords จึงปลดปล่อยปีศาจและหันมาทำลายทุกชีวิตในจักรวาลเพื่อรีเซ็ตทุกสิ่ง',
    completionistNote:
      'ผู้บงการเบื้องหลัง Medivh ในการเปิด Dark Portal และเป็นต้นเหตุของมหาสงครามบน Azeroth',
  },
  {
    id: 'gloss-burning-legion',
    term: 'Burning Legion',
    category: 'faction_kingdom',
    eraLabel: 'Era 1 · Mythos & Creation',
    description:
      'กองทัพปีศาจไร้ที่สิ้นสุดที่ Sargeras รวบรวมขึ้นเพื่อเผาผลาญโลกทั้งปวงใน Great Dark Beyond โดยมีแม่ทัพอย่าง Archimonde และ Kil\'jaeden',
    completionistNote:
      'ศัตรูที่ผลักดันให้เกิดทั้ง War of the Ancients, Orcish Horde และกองทัพ Scourge',
  },

  // Era 2: The Black Empire & Ordering
  {
    id: 'gloss-old-gods',
    term: 'Old Gods',
    aliases: ["Y'Shaarj", "C'Thun", 'Yogg-Saron', "N'Zoth"],
    category: 'titan_oldgod',
    eraLabel: 'Era 2 · Black Empire & Ordering',
    description:
      'ปรสิตแห่งความมืดทั้ง 4 ตน (Y\'Shaarj, N\'Zoth, Yogg-Saron, C\'Thun) ที่ Void Lords ส่งลงมายึดครอง Azeroth และแผ่คำสาป Curse of Flesh',
    completionistNote:
      'แม้จะถูกผนึกไว้ใต้พิภพ แต่เสียงกระซิบของ Old Gods ยังคงปลุกความโกลาหลในยุค Year 25 ADP',
  },
  {
    id: 'gloss-black-empire',
    term: 'Black Empire',
    category: 'faction_kingdom',
    eraLabel: 'Era 2 · Black Empire & Ordering',
    description:
      'จักรวรรดิบรรพกาลอันมืดมิดที่เหล่า Old Gods ก่อตั้งขึ้นหลังจับวิญญาณธาตุทั้ง 4 มาเป็นทาส ก่อนถูกกองทัพ Titan-forged โค่นล้มลง',
    completionistNote:
      'ร่องรอยของ Black Empire ยังหลงเหลือในซากอาณาจักรแมลงโบราณ Qiraji และ Nerubian',
  },
  {
    id: 'gloss-titan-forged',
    term: 'Titan-forged',
    aliases: ['Keepers', 'Vrykul'],
    category: 'titan_oldgod',
    eraLabel: 'Era 2 · Black Empire & Ordering',
    description:
      'สิ่งมีชีวิตศิลาและโลหะที่เหล่า Titan สร้างขึ้นเพื่อสู้กับ Black Empire นำโดย Keepers (Odyn, Ra, Tyr, Loken) ซึ่งภายหลังเผ่าพันธุ์อย่าง Vrykul และ Earthen วิวัฒนาการเป็น Human และ Dwarf',
    completionistNote:
      'คำสาป Curse of Flesh เปลี่ยน Titan-forged ให้กลายเป็นสิ่งมีชีวิตเลือดเนื้อซึ่งคือบรรพบุรุษของเผ่า Human',
  },
  {
    id: 'gloss-keeper-tyr',
    term: 'Keeper Tyr',
    aliases: ['Tyr', "Tyr's Fall", 'Tirisfal'],
    category: 'titan_oldgod',
    eraLabel: 'Era 2 · Black Empire & Ordering',
    description:
      'ผู้พิทักษ์ Titan-forged ผู้เปี่ยมคุณธรรมและสละแขนขวาในการต่อสู้เพื่อปกป้องเผ่าพันธุ์โบราณ ชื่อดินแดน Tirisfal มาจาก "Tyr\'s Fall"',
    completionistNote:
      'สัญลักษณ์ Silver Hand (ค้อน/หัตถ์เงิน) ของภาคี Paladin สืบทอดแรงบันดาลใจมาจากความเสียสละของ Keeper Tyr',
  },
  {
    id: 'gloss-well-of-eternity',
    term: 'Well of Eternity',
    category: 'artifact_place',
    eraLabel: 'Era 2 · Black Empire & Ordering',
    description:
      'ทะเลสาบพลังงาน Arcane บริสุทธิ์ที่ถือกำเนิดหลัง Aman\'Thul กระชาก Y\'Shaarj ออกจากผิวโลก เป็นแหล่งกำเนิดวิวัฒนาการของ Night Elves และจุดปะทุของ Sundering',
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
      'พญามังกรทั้ง 5 ฝูงที่ได้รับพลังจาก Pantheon ให้พิทักษ์ชีวิต ความฝัน กาลเวลา เวทมนตร์ และผืนดิน ทว่า Neltharion ถูก Old Gods ครอบงำจนกลายเป็น Deathwing',
    completionistNote:
      'สายเลือดมังกรดำของ Deathwing (Onyxia และ Nefarian) คือศัตรูตัวฉกาจของ Stormwind ในปี 25 ADP',
  },
  {
    id: 'gloss-ragnaros',
    term: 'Ragnaros',
    category: 'titan_oldgod',
    eraLabel: 'Era 2 · Black Empire & Ordering',
    description:
      'เจ้าแห่งธาตุไฟ (Firelord) อดีตขุนพลของ Old Gods ที่ถูกผนึกใน Elemental Plane ก่อนถูกพวก Dark Iron Dwarves อัญเชิญกลับมาใต้ Blackrock Mountain',
    completionistNote:
      'หนึ่งในบอสระดับตำนานของ Classic / WoW: Forever ที่คุกคามภูมิภาค Khaz Modan และ Stormwind',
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
      'ยุคเฝ้าระวังอันยาวนาน 10,000 ปีของ Night Elves บนทวีป Kalimdor หลังการปลูกต้นไม้โลก Nordrassil เหนือยอดเขา Mount Hyjal เพื่อปิดผนึก Well of Eternity แห่งใหม่',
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
      'สงครามกลางเมืองของคนแคระเมื่อ 230 BDP หลังกษัตริย์สิ้นพระชนม์ เผ่า Bronzebeard ครองนคร Ironforge, Wildhammer ย้ายไป Hinterlands ส่วน Dark Iron ถอยร่นไป Blackrock Mountain',
    completionistNote:
      'เหตุการณ์ที่ทำให้ Dark Iron Dwarves เผลอปลุก Ragnaros เจ้าแห่งธาตุไฟขึ้นมาใต้ภูเขา',
  },
  {
    id: 'gloss-aegwynn',
    term: 'Aegwynn',
    aliases: ['Guardians of Tirisfal', 'Guardian of Tirisfal'],
    category: 'character',
    eraLabel: 'Era 4 · Age of Kingdoms',
    description:
      'ผู้พิทักษ์หญิงผู้ยิ่งใหญ่แห่งภาคี Guardians of Tirisfal ที่โค่นร่างอวตารของ Sargeras ลงได้ แต่ถูกวิญญาณของจอมมารแฝงตัวเข้าสู่บุตรชายของนางคือ Medivh',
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
      'จอมเวทผู้พิทักษ์แห่งหอคอย Karazhan ผู้ถูกวิญญาณ Sargeras ครอบงำให้ร่วมมือกับพ่อมดออร์ค Gul\'dan เปิดประตู Dark Portal ก่อนที่ Medivh จะถูกปราบและคืนชีพในฐานะศาสดาใน Third War',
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
      'อัครสังฆราชแห่งโบสถ์ Holy Light ผู้ตระหนักว่าเหล่านักบวช Clerics เปราะบางเกินไปในสมรภูมิ First War จึงริเริ่มก่อตั้งภาคีอัศวิน Paladin ขึ้นในช่วง Second War',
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
      'ภาคีอัศวินศักดิ์สิทธิ์รุ่นแรกของโลกที่อัครสังฆราช Alonsus Faol และ Uther the Lightbringer ก่อตั้งขึ้นในช่วง Second War โดยหลอมรวมศรัทธา Holy Light เข้ากับวิชาดาบและเกราะหนัก',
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
      'อดีตชาแมนออร์คบนดาว Draenor ที่เปิดประตูมิติมากเกินไปจนดาวทั้งดวงแตกสลายเป็น Outland ก่อนถูกจอมปีศาจ Kil\'jaeden ผนึกวิญญาณไว้ในบัลลังก์น้ำแข็ง ณ Northrend ในฐานะ Lich King',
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
      'อดีตแม่ทัพนักธนูผู้พิทักษ์ Quel\'Thalas ที่ถูก Arthas สังหารและปลุกเป็น Banshee ก่อนปลดแอกตนเองได้สำเร็จและก่อตั้งกลุ่ม The Forsaken ใต้ซากนคร Lordaeron (Undercity)',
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
    aliases: ['Lady Katrana Prestor', 'Nefarian'],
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
    id: 'gloss-cthun-kelthuzad',
    term: "C'Thun",
    aliases: ["Kel'Thuzad"],
    category: 'titan_oldgod',
    eraLabel: 'Era 7 · Year 25 ADP',
    description:
      'C\'Thun (Old God ใต้ทะเลทราย Silithus) และ Kel\'Thuzad (Lich ผู้บัญชาการป้อม Naxxramas ของ The Scourge) คือมหันตภัยระดับปลายเกมที่กำลังเริ่มเคลื่อนไหวในยุค Year 25 ADP',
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
