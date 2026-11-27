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
    timeframe: '~150,000+ BDP',
    shortTitle: 'Cosmic Genesis',
    title: 'กำเนิดจักรวาล, เหล่า Titan และ Black Empire',
    englishTitle: 'Cosmic Genesis & The Ordering of Azeroth',
    keyFigures: ['Pantheon', 'Sargeras', 'Keeper Tyr', 'Old Gods', 'Dragon Aspects'],
    summary:
      'จุดเริ่มต้นของ Light และ Void, การตื่นขึ้นของเหล่า Titan และการสร้างระเบียบให้โลก Azeroth ก่อนยุคของสิ่งมีชีวิต',
    paragraphs: [
      'ก่อนกาลเวลาจะเริ่มต้น จักรวาลมีเพียงมหาสมุทรแห่งแสง Light และความว่างเปล่า Void ที่ปะทะกันจนก่อเกิดแรงระเบิดครั้งใหญ่ กลายเป็นมิติดารา The Great Dark Beyond และมิติเวทมนตร์ปั่นป่วน Twisting Nether จากประกายแสงที่กระจัดกระจาย เหล่าสิ่งมีชีวิตอันทรงพลังที่เรียกว่า Titan ได้ตื่นขึ้นจากแกนกลางของดวงดาวต่างๆ และรวมตัวเป็นสภา Pantheon นำโดย Aman\'Thul เพื่อค้นหาและปกป้องวิญญาณโลก (World-Soul) ดวงอื่น',
      'เมื่อ Pantheon ค้นพบ Azeroth พวกเขาพบว่ามันซ่อน World-Soul ที่ทรงพลังที่สุดเท่าที่เคยมีมา แต่เหล่า Void Lords ผู้ชั่วร้ายได้ส่งปรสิต Old Gods ได้แก่ Y\'Shaarj, C\'Thun, Yogg-Saron และ N\'Zoth ลงมาครอบงำโลกและก่อตั้งจักรวรรดิ Black Empire ขึ้นมา เหล่า Titan จึงสร้างกองทัพ Titan-forged และผู้พิทักษ์ Keepers (นำโดย Odyn, Ra และ Tyr) ลงมาทำสงครามกวาดล้าง จับ Elemental Lords อย่าง Ragnaros ขังไว้ใน Elemental Plane และกักขัง Old Gods ไว้ใต้พิภพ พร้อมสร้างบ่อน้ำแห่งนิรันดร์ Well of Eternity และแต่งตั้ง 5 Dragon Aspects (Alexstrasza, Ysera, Nozdormu, Malygos, Neltharion) เป็นผู้พิทักษ์โลก',
    ],
    paladinConnection:
      'Keeper Tyr ผู้เสียสละแขนขวาและชีวิตเพื่อปกป้องเผ่าพันธุ์โบราณ คือต้นแบบอุดมการณ์ของเหล่า Paladin ในยุคหลัง (ชื่อดินแดน Tirisfal มาจาก Tyr\'s Fall และสัญลักษณ์ค้อนเงิน Silver Hand ก็สืบสานมาจากค้อนของ Tyr) ขณะที่มนุษย์ Human ก็มีรากเหง้ามาจาก Titan-forged เผ่า Vrykul ที่ถูก Curse of Flesh ของ Old Gods เปลี่ยนให้กลายเป็นสิ่งมีชีวิตเลือดเนื้อ',
  },
  {
    id: 'era_2',
    eraNumber: 2,
    timeframe: '~10,000 BDP',
    shortTitle: 'The Sundering',
    title: 'การร่วงหล่นของ Sargeras และสงคราม War of the Ancients',
    englishTitle: 'Fall of Sargeras & War of the Ancients',
    keyFigures: ['Sargeras', 'Queen Azshara', 'Malfurion Stormrage', 'Illidan', 'Deathwing'],
    summary:
      'Sargeras แปรพักตร์ตั้งกองทัพ Burning Legion และบุก Azeroth จนทวีปโบราณแตกแยกเป็นมหาสมุทรในเหตุการณ์ Great Sundering',
    paragraphs: [
      'Sargeras อดีตนักรบผู้พิทักษ์ที่ยิ่งใหญ่ที่สุดของ Pantheon ค้นพบแผนการของ Void Lords ที่ต้องการแปรสภาพ World-Soul ให้กลายเป็นเทพมืด เขาจึงสิ้นหวังและเชื่อว่าวิธีเดียวที่จะกอบกู้จักรวาลคือการทำลายทุกชีวิตทิ้งทั้งหมด Sargeras ปลดปล่อยเหล่าปีศาจจากคุก Mardum ก่อตั้งกองทัพ Burning Legion และสังหารเพื่อนร่วมสภา Pantheon (มีเพียงเศษเสี้ยววิญญาณของเหล่า Titan ที่หนีรอดมาหลบในร่าง Keepers บน Azeroth)',
      'หนึ่งหมื่นปีก่อนยุคปัจจุบัน Queen Azshara และชนชั้นสูง Highborne แห่งเผ่า Night Elves ใช้พลัง Arcane จาก Well of Eternity เกินขอบเขตจนดึงความสนใจของ Burning Legion เข้ามา เกิดเป็นมหาสงคราม War of the Ancients ขณะเดียวกัน Neltharion ถูกเสียงกระซิบของ Old Gods ครอบงำจนบ้าคลั่งและแปรพักตร์กลายเป็น Deathwing สุดท้าย Malfurion Stormrage, Tyrande Whisperwind และเหล่าวีรบุรุษร่วมกันทำลายพอร์ทัล จน Well of Eternity ระเบิดเกิดเหตุการณ์ The Great Sundering ฉีกมหาทวีป Kalimdor โบราณออกเป็น Eastern Kingdoms, Kalimdor และ Northrend พร้อมเกิดวังน้ำวน Maelstrom กลางทะเล',
    ],
    paladinConnection:
      'หลังการแตกแยก Highborne ที่ไม่ยอมเลิกใช้เวท Arcane ถูกเนรเทศข้ามทะเลมายัง Eastern Kingdoms ก่อตั้งอาณาจักร Quel\'Thalas กลายเป็นเผ่า High Elves และถ่ายทอดความรู้ด้านเวทมนตร์ให้มนุษย์ในเวลาต่อมา จนเกิดสภา Kirin Tor แห่ง Dalaran และผู้พิทักษ์ Guardian of Tirisfal',
  },
  {
    id: 'era_3',
    eraNumber: 3,
    timeframe: '2,800 – 1,200 BDP',
    shortTitle: 'Human Kingdoms',
    title: 'การผงาดของมนุษยชาติ, Arathor และ Church of the Holy Light',
    englishTitle: 'Rise of Arathor & The Seven Kingdoms',
    keyFigures: ['King Thoradin', 'Aegwynn', 'Seven Kingdoms', 'Stormwind', 'Ironforge'],
    summary:
      'มนุษย์รวมตัวตั้งอาณาจักรแรก Arathor ทำพันธมิตรกับเอลฟ์และคนแคระ ก่อนแยกออกเป็นเจ็ดอาณาจักรและสร้างศรัทธาแห่ง Holy Light',
    paragraphs: [
      'ท่ามกลางป่าเขาทางเหนือของ Eastern Kingdoms กษัตริย์ Thoradin รวบรวมชนเผ่ามนุษย์ที่กระจัดกระจายให้เป็นหนึ่งเดียว ก่อตั้งอาณาจักร Arathor ณ นคร Strom เมื่อเผ่าโทรลล์จักรวรรดิ Amani Empire ยกทัพมาคุกคาม Thoradin ได้จับมือเป็นพันธมิตรกับ High Elves แห่ง Quel\'Thalas ส่งมนุษย์ 100 คนแรกไปเรียนเวทมนตร์ เพื่อแลกกับการที่กองทัพมนุษย์ช่วยปกป้องดินแดนเอลฟ์ จนได้รับชัยชนะในสงคราม Troll Wars',
      'เมื่อเวลาผ่านไป อาณาจักร Arathor ได้ขยายตัวและแตกแขนงออกเป็น Seven Kingdoms ได้แก่ Lordaeron, Stormwind, Stromgarde, Dalaran, Kul Tiras, Gilneas และ Alterac ทางตอนใต้ Kingdom of Stormwind เติบโตขึ้นใน Elwynn Forest โดยมี Northshire Abbey เป็นศูนย์กลางของ Church of the Holy Light ที่นักบวช Clerics of Northshire ใช้แสงศักดิ์สิทธิ์เยียวยาผู้คน ขณะเดียวกันฝั่งภูเขา Khaz Modan คนแคระเกิดสงครามกลางเมือง War of the Three Hammers จนเผ่า Bronzebeard ครอง Ironforge ส่วนเผ่า Dark Iron ถอยร่นไป Blackrock Mountain และเผลอปลุก Ragnaros เจ้าแห่งไฟขึ้นมา',
    ],
    paladinConnection:
      'Northshire Abbey ที่ตัวละครเลเวล 1 ของคุณยืนอยู่ตั้งแต่เริ่มเกม คือรากฐานศรัทธาของมนุษย์ทางใต้ เหล่า Clerics of Northshire ที่สละชีพปกป้องผู้คนในยุคนี้ คือผู้ปูทางให้กำเนิดสายอาชีพ Paladin ในสงครามครั้งถัดไป',
  },
  {
    id: 'era_4',
    eraNumber: 4,
    timeframe: 'Years 0 – 8 ADP',
    shortTitle: 'First & Second Wars',
    title: 'The Dark Portal, ความพินาศของ Stormwind และกำเนิด Paladin รุ่นแรก',
    englishTitle: 'The Dark Portal & Birth of the Silver Hand',
    keyFigures: ['Medivh', 'Anduin Lothar', 'King Llane Wrynn', 'Alonsus Faol', 'Uther the Lightbringer'],
    summary:
      'Orcs จาก Draenor บุกทำลาย Stormwind ใน First War นำไปสู่การก่อตั้ง Knights of the Silver Hand เพื่อปกป้องมนุษยชาติใน Second War',
    paragraphs: [
      'บนดาว Draenor จอมปีศาจ Kil\'jaeden หลอกใช้ Gul\'dan และ Ner\'zhul ให้เผ่า Orcs ดื่มเลือดของ Mannoroth จนกลายร่างเป็นกองทัพกระหายเลือด The Horde ด้านบน Azeroth จอมเวท Medivh (ผู้ถูกวิญญาณของ Sargeras สิงสู่ตั้งแต่ก่อนเกิด) ร่วมมือกับ Gul\'dan เปิดประตูมิติ The Dark Portal ใน Blasted Lands ก่อเกิด First War (Years 0–4) กองทัพ Horde บุกถล่ม Kingdom of Stormwind สังหาร King Llane Wrynn จนแม่ทัพ Anduin Lothar ต้องอพยพเจ้าชาย Varian Wrynn และชาวเมืองที่เหลือรอดหนีข้ามทะเลขึ้นเหนือไปยัง Lordaeron',
      'กษัตริย์ Terenas Menethil II แห่ง Lordaeron จึงรวบรวมอาณาจักรมนุษย์ คนแคระ และเอลฟ์ ก่อตั้ง Alliance of Lordaeron เพื่อรับมือ Second War (Years 5–8) เมื่อเห็นว่าเหล่านักบวช Clerics of Northshire เปราะบางเกินไปในแนวหน้า อัครสังฆราช Alonsus Faol จึงคัดเลือกอัศวินผู้ทรงคุณธรรมอย่าง Uther the Lightbringer, Turalyon และ Tirion Fordring มาฝึกวิถีแห่งแสงและดาบ ก่อตั้งภาคี Knights of the Silver Hand หรือ Paladin รุ่นแรกของโลก จนพลิกเกมขับไล่ Horde กลับสู่ Dark Portal และ Turalyon กับ Khadgar ยอมเสียสละข้ามไปปิดประตูมิติจากอีกฝั่ง',
    ],
    paladinConnection:
      'นี่คือจุดกำเนิดที่แท้จริงของคลาส Human Paladin! ทุกสกิลที่คุณเรียนตั้งแต่ Consecrated Letter, Seal of Righteousness ไปจนถึง Blessing of Might ล้วนเป็นมรดกโดยตรงจากคำสอนของ Archbishop Alonsus Faol และ Uther the Lightbringer ในช่วง Second War',
  },
  {
    id: 'era_5',
    eraNumber: 5,
    timeframe: 'Years 18 – 21 ADP',
    shortTitle: 'The Third War',
    title: 'ความวิบัติของ Lordaeron, Arthas และยุทธการ Mount Hyjal',
    englishTitle: 'The Third War: Fall of Lordaeron & Mount Hyjal',
    keyFigures: ['Arthas Menethil', 'Lich King', 'Sylvanas Windrunner', 'Thrall', 'Jaina Proudmoore'],
    summary:
      'โรคระบาด Scourge ทำลายอาณาจักร Lordaeron, เจ้าชาย Arthas ก้าวสู่ความมืดเป็น Lich King และโลกต้องร่วมมือต้าน Archimonde',
    paragraphs: [
      'วิญญาณของ Ner\'zhul ถูก Kil\'jaeden กักขังไว้ในบัลลังก์น้ำแข็ง Frozen Throne ณ Northrend กลายเป็น Lich King เพื่อสร้างกองทัพซอมบี้ The Scourge และส่งโรคระบาด Plague of Undeath เข้ามาทำลาย Lordaeron จากภายใน เจ้าชาย Arthas Menethil ถูกความแค้นครอบงำจนตัดสินใจกวาดล้างเมือง Stratholme และไล่ล่าจอมปีศาจ Mal\'Ganis ไปถึง Northrend ที่นั่นเขาหยิบดาบต้องสาป Frostmourne จนสูญเสียจิตวิญญาณ กลับมาปลงพระชนม์บิดา King Terenas สังหารอาจารย์ Uther the Lightbringer และบุกทำลาย Quel\'Thalas สังหาร Sylvanas Windrunner เพื่อชุบชีวิต Kel\'Thuzad',
      'เมื่อประตูมิติเปิดทางให้ Archimonde และ Burning Legion บุกเข้ามาอีกครั้ง ศาสดา Medivh (ที่คืนชีพเพื่อไถ่บาป) ได้ชี้ทางให้ Thrall (ผู้นำ Horde รุ่นใหม่ที่ปลดแอก Orcs จากค่ายกักกัน), Jaina Proudmoore (ผู้นำผู้รอดชีวิตแห่ง Theramore) และ Night Elves ร่วมมือกันหยุดยั้ง Archimonde ณ ต้นไม้โลก Nordrassil ใน Battle of Mount Hyjal (Year 21) หลังสงคราม Sylvanas แยกตัวเป็นอิสระก่อตั้ง The Forsaken ณ ซากใต้ดิน Undercity ส่วน Arthas ขึ้นสู่ Icecrown หลอมรวมกับ Lich King และหลับใหลอยู่ทางเหนือ',
    ],
    paladinConnection:
      'เมื่อ Lordaeron ล่มสลาย ภาคี Silver Hand ทางเหนือก็แตกเป็นเสี่ยง (บางส่วนบ้าคลั่งกลายเป็น Scarlet Crusade ส่วน Alexandros Mograine ตีดาบ Ashbringer ขึ้นปราบ Undead ก่อนถูกหักหลัง) ทำให้ความหวังสุดท้ายในการธำรงไว้ซึ่งแสงศักดิ์สิทธิ์จึงย้ายลงมายัง Kingdom of Stormwind ทางใต้',
  },
  {
    id: 'era_6',
    eraNumber: 6,
    timeframe: 'Years 22 – 24 ADP',
    shortTitle: 'Stormwind Rebuilt',
    title: 'การฟื้นฟู Stormwind, เงาของ Onyxia และกลุ่ม Defias Brotherhood',
    englishTitle: 'Rebuilding Stormwind & Rise of the Defias',
    keyFigures: ['Varian Wrynn', 'Bolvar Fordragon', 'Onyxia', 'Edwin VanCleef', 'Anduin Wrynn'],
    summary:
      'Stormwind ถูกสร้างขึ้นใหม่แต่ขุนนางที่ถูก Onyxia ชักใยบิดพลิ้วค่าจ้างช่างหิน จนเกิดกบฏ Defias Brotherhood และกษัตริย์ Varian หายสาบสูญ',
    paragraphs: [
      'หลังสงครามสิ้นสุด อาณาจักร Stormwind ได้รับการบูรณะให้ยิ่งใหญ่อีกครั้งด้วยฝีมือของสมาคมช่างหิน Stonemasons Guild นำโดย Edwin VanCleef ทว่าสภาขุนนางของ Stormwind ซึ่งถูก Lady Katrana Prestor (ร่างจำแลงของมังกรดำ Onyxia บุตรสาวแห่ง Deathwing) ชักใยอยู่เบื้องหลัง ได้ปฏิเสธการจ่ายค่าจ้างและขับไล่เหล่าช่างหินออกจากเมือง VanCleef จึงนำพรรคพวกหลบหนีไปยึดพื้นที่การเกษตรใน Westfall และเหมือง Deadmines ก่อตั้งองค์กรกบฏ Defias Brotherhood ที่แทรกซึมเข้ามาถึงชายขอบของ Elwynn Forest',
      'ซ้ำร้ายระหว่างที่ King Varian Wrynn เดินทางทางเรือไปประชุมสันติภาพที่ Theramore พระองค์ได้ถูกลักพาตัวหายสาบสูญ ทำให้ Highlord Bolvar Fordragon ต้องทำหน้าที่ผู้สำเร็จราชการเคียงข้างเจ้าชายน้อย Anduin Wrynn ขณะเดียวกันใน Ironforge กษัตริย์ Magni Bronzebeard ต้องรับมือกับภัยจาก Dark Iron Dwarves และเผ่า Gnomes ต้องอพยพมาอาศัยใน Tinker Town หลังนคร Gnomeregan ล่มสลาย',
    ],
    paladinConnection:
      'พวก Defias Thugs และ Garrick Padfoot ในไร่องุ่น Northshire ที่คุณจะได้ปราบช่วงเลเวล 3–4 ไม่ใช่แค่โจรขโมยองุ่นธรรมดา แต่เป็นแขนขาของ Defias Brotherhood ที่สืบเนื่องมาจากแผนร้ายของ Onyxia ภายในราชสำนัก Stormwind โดยตรง',
  },
  {
    id: 'era_7',
    eraNumber: 7,
    timeframe: 'Year 25 ADP (Present)',
    shortTitle: 'Dawn of WoW: Forever',
    title: 'รุ่งอรุณแห่ง WoW: Forever — ก้าวแรกหน้าประตู Northshire Abbey',
    englishTitle: 'Year 25 ADP: Your Journey Begins in Northshire Valley',
    keyFigures: ['Deputy Willem', 'Marshal McBride', 'Brother Sammuel', 'Brother Wilhelm'],
    summary:
      'สี่ปีหลังสงคราม Mount Hyjal กองทัพหลักของ Stormwind ถูกตรึงไว้ที่แนวหน้า ทิ้งให้ผู้กล้าหน้าใหม่ต้องลุกขึ้นปกป้องแผ่นดินเกิด',
    paragraphs: [
      'สี่ปีหลังชัยชนะที่ Mount Hyjal (Year 25 ADP) โลก Azeroth กำลังอยู่ในภาวะสงครามเย็นที่เปราะบาง The Alliance (Stormwind, Ironforge, Gnomeregan, Darnassus) และ The Horde (Orgrimmar, Thunder Bluff, Darkspear Trolls, The Forsaken) ต่างระดมกำลังคุมเชิงตามพรมแดน ขณะที่กองทหารหลักของ Stormwind ถูกส่งไปประจำการยัง Redridge Mountains, Duskwood และแนวหน้าห่างไกล ภัยคุกคามใกล้ตัวอย่างฝูง Kobolds, หมาป่า และสายลับ Defias จึงรุกคืบเข้ามาประชิดหุบเขา Northshire Valley',
      'ในโลกของ WoW: Forever (Classic+) เรื่องราวยังคงรักษารากฐานดั้งเดิมของยุค Vanilla ปี 25 ADP เอาไว้อย่างเข้มข้น แต่ได้เปิดเผยความลับที่หลงเหลืออยู่ตามมุมโลก ไม่ว่าจะเป็นหีบหนังสือที่หายไปใน Northshire, ขบวนการลับใน Elwynn Forest หรือโบราณสถานลึกอย่าง Hall of Thanes ใต้ Ironforge และ Ruins of Lordaeron ท่ามกลางความวุ่นวายเหล่านี้ คุณคืออัศวิน Human Paladin รุ่นใหม่ที่ยืนถือศรัทธาแห่ง Holy Light อยู่ข้าง Deputy Willem พร้อมเริ่มต้นตำนานของตัวเอง',
    ],
    paladinConnection:
      'จุดเริ่มต้นที่พิกัด (48.2, 42.9) หน้า Northshire Abbey และคำสอนจาก Brother Sammuel (50.4, 42.1) คือช่วงเวลาที่ประวัติศาสตร์กว่าแสนปีส่งต่อมาถึงมือคุณ — กดปุ่มกลับไปยัง Prep Checklist เพื่อเริ่มผจญภัยได้อย่างสมบูรณ์แบบ!',
  },
];
