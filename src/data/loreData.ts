export interface LoreEra {
  id: string;
  eraNumber: number;
  timeframe: string;
  shortTitle: string;
  title: string;
  englishTitle: string;
  keyFigures: string[];
  summary: string;
  paragraphs: string[];
  paladinConnection: string;
}

export const LORE_ERAS: LoreEra[] = [
  {
    id: 'era_1',
    eraNumber: 1,
    timeframe: 'ก่อนประวัติศาสตร์ (ดึกดำบรรพ์)',
    shortTitle: 'Mythos & Creation',
    title: 'ปฐมกาลและตำนานแห่งจักรวาล',
    englishTitle: 'Mythos & Creation · Light, Void & The Pantheon',
    keyFigures: ['Light', 'Void', 'Pantheon', 'Sargeras', 'Burning Legion'],
    summary:
      'การปะทะกันของ Light และ Void ก่อเกิดจักรวาล Great Dark Beyond, การตื่นขึ้นของเหล่า Titans และจุดเริ่มต้นการแปรพักตร์ของ Sargeras',
    paragraphs: [
      'ไทม์ไลน์ทางการของจักรวาล Warcraft (อ้างอิงจาก World of Warcraft: Chronicle) ใช้การเปิดประตูมิติ Dark Portal เป็นเส้นแบ่งศักราชคือ BDP (ก่อนเปิดประตูมิติ) และ ADP (หลังเปิดประตูมิติ) โดยก่อนกาลเวลาจะเริ่มต้น จักรวาลถือกำเนิดจากการปะทะกันของสองขั้วพลังสูงสุดคือ Light (แสง) และ Void (ความมืด) จนก่อให้เกิดจักรวาลทางกายภาพ Great Dark Beyond และมิติแห่งเวทมนตร์แปรปรวน Twisting Nether',
      'จากประกายแสงและระเบียบที่กระจัดกระจาย เหล่าสิ่งมีชีวิตระดับเทพที่เรียกว่า Titans ได้ก่อตัวขึ้นจากแกนกลางของดวงดาว รวมตัวเป็นสภา Pantheon (นำโดย Aman\'Thul) ออกเดินทางจัดระเบียบจักรวาล และได้ค้นพบดาว Azeroth ซึ่งซ่อนวิญญาณแห่งโลก World-Soul ที่ทรงพลังที่สุดเท่าที่เคยพบ ทว่าแม่ทัพใหญ่ของ Pantheon อย่าง Sargeras กลับค้นพบแผนการของเหล่า Void Lords ที่ส่ง Old Gods ไปแปดเปื้อนดวงดาวต่างๆ เขาจึงสิ้นหวังและปลดปล่อยปีศาจก่อตั้งกองทัพ Burning Legion เพื่อเผาผลาญทุกชีวิตในจักรวาลไม่ให้ตกเป็นของความมืด',
    ],
    paladinConnection:
      'ขั้วพลัง Light ณ จุดกำเนิดจักรวาลคือรากฐานความศรัทธาของเหล่า Paladin — ต่างจากเวท Arcane หรือพลังมืด เพราะ Holy Light ตอบสนองต่อความมุ่งมั่น ความเมตตา และปณิธานในการปกป้องผู้อ่อนแอ',
  },
  {
    id: 'era_2',
    eraNumber: 2,
    timeframe: 'ดึกดำบรรพ์ – ก่อน 10,000 BDP',
    shortTitle: 'Black Empire & Ordering',
    title: 'จักรวรรดิดำและการจัดระเบียบอาเซรอธ',
    englishTitle: 'The Black Empire & The Ordering of Azeroth',
    keyFigures: ['Old Gods', 'Titan-forged', 'Keeper Tyr', 'Well of Eternity', 'Dragon Aspects'],
    summary:
      'เหล่า Old Gods ร่วงหล่นลงมาสถาปนา Black Empire ก่อนถูกกองทัพ Titan-forged กวาดล้าง ก่อเกิดบ่อพลัง Well of Eternity และผู้พิทักษ์ Dragon Aspects',
    paragraphs: [
      'เหล่า Old Gods ทั้งสี่ตน ได้แก่ Y\'Shaarj, N\'Zoth, Yogg-Saron และ C\'Thun ร่วงหล่นลงสู่พื้นผิวของ Azeroth กดขี่วิญญาณธาตุทั้ง 4 (รวมถึง Ragnaros เจ้าแห่งธาตุไฟ) มาเป็นทาสรับใช้ และสถาปนาจักรวรรดิ Black Empire ขึ้นมาปกครองโลกด้วยความโกลาหล',
      'เพื่อช่วย World-Soul ของ Azeroth สภา Pantheon จึงสร้างกองทัพ Titan-forged และเหล่าผู้พิทักษ์ Keepers (เช่น Odyn, Ra, Keeper Tyr และ Loken) ลงมาทำสงครามจัดระเบียบ พวกเขาปลิดชีพ Y\'Shaarj จนเกิดบาดแผลขนาดมหึมาบนผิวโลกซึ่งถูกปรับแต่งให้กลายเป็นบ่อพลังเวท Well of Eternity ส่วน Old Gods ที่เหลือถูกผนึกไว้ใต้พิภพ ก่อนจากไปเหล่า Titans ได้มอบพลังให้มังกรทั้ง 5 ฝูงกลายเป็น Dragon Aspects (Alexstrasza, Ysera, Nozdormu, Malygos และ Neltharion) เพื่อปกป้องโลก ก่อนที่สภา Pantheon จะถูก Sargeras ลอบสังหารในห้วงอวกาศ',
    ],
    paladinConnection:
      'Keeper Tyr ผู้เสียสละแขนขวาและชีวิตเพื่อปกป้องเผ่าพันธุ์โบราณ คือต้นแบบอุดมการณ์ของ Paladin (ดินแดน Tirisfal มาจากคำว่า Tyr\'s Fall และตรา Silver Hand ก็สืบสานมาจากค้อนของ Tyr) ขณะที่มนุษย์ Human มีต้นกำเนิดมาจาก Titan-forged เผ่า Vrykul ที่ถูก Curse of Flesh ของ Old Gods เปลี่ยนให้กลายเป็นสิ่งมีชีวิตเลือดเนื้อ',
  },
  {
    id: 'era_3',
    eraNumber: 3,
    timeframe: 'ราว 16,000 – 10,000 BDP',
    shortTitle: 'Ancient Kalimdor',
    title: 'ยุคโบราณและสงครามแห่งบรรพกาล',
    englishTitle: 'Ancient Kalimdor & War of the Ancients',
    keyFigures: ['Queen Azshara', 'Malfurion Stormrage', 'Tyrande Whisperwind', 'Illidan Stormrage', 'Deathwing'],
    summary:
      'อาเซรอธมีมหาทวีปเดียวชื่อ Kalimdor กำเนิดเผ่า Night Elves ริมบ่อ Well of Eternity จนถึงสงคราม War of the Ancients และมหาวิบัติ The Great Sundering',
    paragraphs: [
      'ในยุคบรรพกาล Azeroth มีมหาทวีปเพียงผืนเดียวชื่อว่า Kalimdor เผ่าพันธุ์โทรลล์โบราณรุ่งเรืองขึ้นทั่วแผ่นดิน ก่อนที่โทรลล์กลุ่มหนึ่งซึ่งตั้งรกรากริมบ่อพลัง Well of Eternity จะดูดซับพลังเวทมนตร์จนวิวัฒนาการกลายเป็นเผ่า Night Elves (Kaldorei) ผู้เฉลียวฉลาดและเป็นอมตะ',
      'ราว 10,000 BDP ราชินี Queen Azshara และชนชั้นสูง Highborne ใช้เวทมนตร์ Arcane จากบ่อพลังอย่างฟุ่มเฟือย จนดึงดูด Sargeras และกองทัพ Burning Legion ให้เปิดฉากบุก Azeroth เป็นครั้งแรกในสงคราม War of the Ancients ขณะเดียวกัน Neltharion ก็ถูกเสียงกระซิบของ Old Gods ครอบงำจนกลายเป็น Deathwing สุดท้ายฝ่ายต่อต้านนำโดย Malfurion Stormrage, Tyrande Whisperwind และ Illidan Stormrage ขับไล่ปีศาจได้สำเร็จ ทว่าแรงระเบิดของ Well of Eternity ได้ก่อให้เกิดมหาวิบัติ The Great Sundering ฉีกมหาทวีปออกเป็น Kalimdor, Eastern Kingdoms, Northrend และ Pandaria พร้อมเกิดวังน้ำวน Maelstrom กลางมหาสมุทร',
    ],
    paladinConnection:
      'หลังมหาวิบัติ The Great Sundering เหล่า Highborne ที่ไม่ยอมเลิกใช้เวทมนตร์ถูกเนรเทศข้ามทะเลมายัง Eastern Kingdoms ซึ่งต่อมาได้ถ่ายทอดศาสตร์และพันธมิตรให้แก่อาณาจักรมนุษย์ในยุคถัดไป',
  },
  {
    id: 'era_4',
    eraNumber: 4,
    timeframe: '10,000 BDP – 1 BDP',
    shortTitle: 'Age of Kingdoms',
    title: 'ยุคแห่งอาณาจักรใหม่และเหล่าผู้พิทักษ์',
    englishTitle: 'Age of Kingdoms & Guardians of Tirisfal',
    keyFigures: ['King Thoradin', 'Arathor', 'Aegwynn', 'Stormwind', 'Northshire Abbey'],
    summary:
      'การปลูกต้นไม้โลก Nordrassil, การก่อตั้งอาณาจักร Arathor และ Quel\'Thalas, สงครามคนแคระ และภาคีผู้พิทักษ์แห่ง Tirisfal จนถึง Aegwynn',
    paragraphs: [
      'หลังแผ่นดินแยก อารยธรรมฝั่ง Kalimdor ก้าวเข้าสู่ยุค The Long Vigil โดย Night Elves ปฏิเสธเวท Arcane และปลูกต้นไม้โลก Nordrassil บนยอดเขา Mount Hyjal เหนือบ่อน้ำแห่งใหม่เพื่อรับพรความเป็นอมตะ ส่วนฝั่ง Eastern Kingdoms กลุ่ม Highborne ที่ถูกเนรเทศได้ก่อตั้งอาณาจักร Quel\'Thalas กลายเป็นเผ่า High Elves พร้อมสร้างบ่อพลัง Sunwell ขณะที่เผ่ามนุษย์รวมตัวภายใต้กษัตริย์ King Thoradin ก่อตั้งจักรวรรดิ Arathor ณ นคร Strom และร่วมมือกับ High Elves เอาชนะสงคราม Troll Wars (2,800 BDP) ก่อนขยายตัวแตกออกเป็น Seven Kingdoms (รวมถึง Lordaeron และ Stormwind)',
      'ทางฝั่งภูเขา Khaz Modan เผ่าคนแคระเกิดสงครามกลางเมือง War of the Three Hammers (230 BDP) จนเผ่า Bronzebeard ครอง Ironforge ส่วนเผ่า Dark Iron ถอยร่นไป Blackrock Mountain และเผลอปลุก Ragnaros ขึ้นมา ขณะเดียวกันภาคีจอมเวทได้ส่งต่อพลังให้เหล่าผู้พิทักษ์ Guardians of Tirisfal คอยล่าปีศาจอย่างลับๆ จนถึงยุคของ Aegwynn ผู้โค่นร่างอวตารของ Sargeras ลงได้ แต่ถูกวิญญาณของจอมมารแอบแฝงเข้ามาและส่งต่อถึง Medivh บุตรชายของนาง',
    ],
    paladinConnection:
      'ทางตอนใต้ Kingdom of Stormwind เติบโตขึ้นใน Elwynn Forest โดยมี Northshire Abbey เป็นศูนย์กลางของ Church of the Holy Light และเหล่านักบวช Clerics of Northshire ผู้ปูรากฐานศรัทธาให้ตัวละคร Lv 1 ของคุณ',
  },
  {
    id: 'era_5',
    eraNumber: 5,
    timeframe: 'ปีที่ 0 – 8 ADP',
    shortTitle: 'First & Second Wars',
    title: 'สงครามครั้งที่ 1 และ 2 — การเปิดประตูมิติ',
    englishTitle: 'First & Second Wars · The Dark Portal & Silver Hand',
    keyFigures: ['Medivh', 'Anduin Lothar', 'Alonsus Faol', 'Uther the Lightbringer', "Ner'zhul"],
    summary:
      'Medivh และ Gul\'dan เปิดประตู Dark Portal, ความพินาศของ Stormwind, กำเนิดอัศวิน Paladin รุ่นแรกแห่ง Silver Hand และกำเนิด Lich King หลังจบสงคราม',
    paragraphs: [
      'สงครามครั้งที่ 1 (ปีที่ 0–4 ADP): จอมเวท Medivh (ที่ถูกวิญญาณ Sargeras ครอบงำ) ร่วมมือกับพ่อมดออร์ค Gul\'dan เปิดประตูมิติ Dark Portal เชื่อมดาว Draenor สู่ Azeroth กองทัพ Orcs (The Horde) ที่ดื่มเลือดปีศาจบุกถล่ม Stormwind จนล่มสลายและสังหาร King Llane Wrynn ทำให้แม่ทัพ Anduin Lothar ต้องอพยพชาวเมืองและเจ้าชาย Varian หนีขึ้นเหนือไปยังอาณาจักร Lordaeron',
      'สงครามครั้งที่ 2 (ปีที่ 4–6 ADP): มนุษย์ เอลฟ์ และคนแคระรวมตัวกันเป็น Alliance of Lordaeron นำโดย Anduin Lothar และ Turalyon ในศึกนี้อัครสังฆราช Alonsus Faol ได้คัดเลือกอัศวินผู้ทรงคุณธรรมอย่าง Uther the Lightbringer มาก่อตั้งภาคี Knights of the Silver Hand หรือ Paladin รุ่นแรกของโลก จนพลิกเกมผลักดัน Horde กลับเข้าและทำลาย Dark Portal ได้สำเร็จ ต่อมาในปีที่ 8 ADP ฝั่งดาว Draenor ชาแมน Ner\'zhul เปิดประตูมิติมากเกินไปจนดาวแตกสลายเป็น Outland และถูกจอมปีศาจ Kil\'jaeden จับวิญญาณผนึกไว้ในชุดเกราะน้ำแข็งบน Northrend กลายเป็น Lich King',
    ],
    paladinConnection:
      'นี่คือยุคกำเนิดของคลาส Human Paladin อย่างแท้จริง! ทุกวิชาที่คุณเริ่มฝึกตั้งแต่ Consecrated Letter, Seal of Righteousness ไปจนถึง Blessing of Might ล้วนสืบทอดโดยตรงจากคำสอนของ Alonsus Faol และ Uther the Lightbringer ในช่วง Second War',
  },
  {
    id: 'era_6',
    eraNumber: 6,
    timeframe: 'ปีที่ 20 – 21 ADP',
    shortTitle: 'The Third War',
    title: 'สงครามครั้งที่ 3 และระเบียบโลกใหม่',
    englishTitle: 'The Third War & Aftermath',
    keyFigures: ['Arthas Menethil', 'Sylvanas Windrunner', 'Thrall', 'Jaina Proudmoore', 'Archimonde'],
    summary:
      'โรคระบาด Scourge ทำลาย Lordaeron, เจ้าชาย Arthas หยิบดาบ Frostmourne, ยุทธการ Mount Hyjal และการก่อตั้ง Orgrimmar กับกลุ่ม The Forsaken',
    paragraphs: [
      'การล่มสลายของ Lordaeron: Lich King แพร่เชื้อโรคระบาด Plague of Undeath ไปทั่วอาณาจักรมนุษย์ทางเหนือ ทำให้เจ้าชาย Arthas Menethil ยอมขายวิญญาณให้ดาบต้องสาป Frostmourne สังหารบิดาและอาจารย์ Uther the Lightbringer ก่อนนำกองทัพ The Scourge ทำลาย Lordaeron และ Quel\'Thalas จนย่อยยับ พร้อมสังหารแม่ทัพเอลฟ์ Sylvanas Windrunner',
      'ยุทธการ Mount Hyjal (Battle of Mount Hyjal): กองทัพ Burning Legion นำโดย Archimonde บุกทำลายต้นไม้โลก Nordrassil แต่ถูกกองกำลังผสมของ Thrall (ผู้นำ Horde ยุคใหม่), Jaina Proudmoore และ Night Elves ร่วมมือกันโค่นล้มได้สำเร็จ แลกกับการสูญเสียความเป็นอมตะของชาว Night Elves หลังสงครามในปีที่ 21 ADP Thrall ได้นำชาวออร์ค โทรลล์ และทอเรน ก่อตั้งเมืองหลวง Orgrimmar ใน Durotar ขณะที่ Sylvanas Windrunner ปลดแอกเหล่าอันเดดก่อตั้งกลุ่ม The Forsaken ใต้ซากนคร Lordaeron (Undercity)',
    ],
    paladinConnection:
      'เมื่ออาณาจักร Lordaeron ล่มสลาย (กลายเป็นเพียงซาก Ruins of Lordaeron) และภาคี Silver Hand ทางเหนือแตกกระสานซ่านเซ็น ความหวังในการสืบทอดเจตนารมณ์ของแสงศักดิ์สิทธิ์จึงย้ายศูนย์กลางลงมายัง Kingdom of Stormwind ทางใต้',
  },
  {
    id: 'era_7',
    eraNumber: 7,
    timeframe: 'ปีที่ 25 ADP (ปัจจุบันในเกม)',
    shortTitle: 'Dawn of WoW: Forever',
    title: 'ยุคเริ่มต้น World of Warcraft / จุดสตาร์ท WoW: Forever',
    englishTitle: 'Year 25 ADP: Dawn of WoW: Forever',
    keyFigures: ['Varian Wrynn', 'Bolvar Fordragon', 'Onyxia', 'Defias Brotherhood', 'Deputy Willem'],
    summary:
      '4 ปีหลังสงครามครั้งที่ 3 สันติภาพอันเปราะบางพังทลาย ราชสำนัก Stormwind เผชิญเงาของ Onyxia และกบฏ Defias ขณะที่ผู้กล้าหน้าใหม่ก้าวออกจาก Northshire Abbey',
    paragraphs: [
      'สี่ปีหลังสงครามครั้งที่ 3 (ปีที่ 25 ADP) สันติภาพอันเปราะบางระหว่าง The Alliance และ The Horde เริ่มพังทลาย ฝั่งมนุษย์เผชิญวิกฤตการเมืองภายในเมื่อกษัตริย์ Varian Wrynn หายตัวไปอย่างลึกลับระหว่างเดินทางไปเจรจาสันติภาพ ทำให้ขุนนาง Bolvar Fordragon และที่ปรึกษา Lady Katrana Prestor (ร่างจำแลงของมังกรดำ Onyxia) กุมอำนาจใน Stormwind ขณะที่สมาคมช่างหินซึ่งถูกขุนนางบิดพลิ้วค่าจ้างได้หนีไปก่อตั้งองค์กรกบฏ Defias Brotherhood นำโดย Edwin VanCleef และแทรกซึมเข้ามาถึงชายขอบ Elwynn Forest ส่วนฝั่ง Horde ภายใต้การนำของ Thrall ก็ต้องเผชิญแรงกดดันจากกลุ่ม The Forsaken และความตึงเครียดตามพรมแดน',
      'นี่คือจุดเริ่มต้นการผจญภัยใน World of Warcraft: Forever (Classic+) — โลกที่ภัยคุกคามหลักไม่ได้มาจากต่างดาว แต่เป็นการเมืองภายใน มังกรดำ (Onyxia และ Nefarian), เจ้าแห่งไฟ Ragnaros, เทพโบราณที่เริ่มตื่นขึ้นอย่าง C\'Thun, ขุมกำลัง Scourge ของ Kel\'Thuzad ตลอดจนปริศนาเฉพาะของ Forever เช่น ห่วงโซ่ห้องสมุด Northshire Abbey, Hall of Thanes และ Ruins of Lordaeron ท่ามกลางสมรภูมิเหล่านี้ อัศวิน Human Paladin หน้าใหม่จึงก้าวออกมาปกป้องผืนแผ่นดินเกิดจากจุดเริ่มต้นเล็กๆ ใน Northshire Valley',
    ],
    paladinConnection:
      'จุดเริ่มต้นที่พิกัด (48.2, 42.9) หน้า Northshire Abbey เคียงข้าง Deputy Willem, Marshal McBride และครูฝึก Brother Sammuel (50.4, 42.0) คือช่วงเวลาที่ประวัติศาสตร์กว่าแสนปีส่งต่อมาถึงมือคุณ — พร้อมออกเดินทางสู่ระดับตำนาน!',
  },
];
