
export interface LoreTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface LoreSubsection {
  heading: string;
  lead?: string;
  points: string[];
  table?: LoreTable;
  note?: string;
}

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
  sections?: LoreSubsection[];
  paladinConnection: string;
  paladinSections?: LoreSubsection[];
}

export const LORE_ERAS: LoreEra[] = [
  {
    id: 'era_1',
    eraNumber: 1,
    timeframe: 'Before Millennia (ก่อนนับสหัสวรรษ)',
    shortTitle: 'Mythos & Creation',
    title: 'ปฐมกาลแห่งจักรวาล Warcraft',
    englishTitle: 'Mythos & Creation · Light, Void, The Pantheon & Nihilam',
    keyFigures: [
      'Light',
      'Void',
      'First Ones',
      'Naaru',
      'The Pantheon',
      'Sargeras',
      'Aggramar',
      'Void Lords',
      'Mereldar',
      'Danitha Morr',
    ],
    summary:
      'ระบบศักราช BDP/ADP และกรอบมุมมองระหว่าง Chronicle กับ First Ones, กำเนิด Light และ Void สู่ Great Dark Beyond และ Twisting Nether, สมาชิกทั้ง 7 แห่งสภา Pantheon, แรงจูงใจของ Void Lords และ Black Empire บน Azeroth, โศกนาฏกรรมที่ Nihilam จนถึงรากฐานและคลาส Rework ของ Human Paladin ใน WoW: Forever (2026)',
    paragraphs: [
      'ยุคที่ 1 (Era 1) ในปูมประวัติศาสตร์ World of Warcraft: Chronicle ถูกนิยามไว้ในบท "Mythos" ว่าเป็นช่วงเวลาก่อนนับสหัสวรรษ (Before Millennia) ซึ่งเป็นรากฐานทั้งโครงสร้างทางกายภาพ กฎฟิสิกส์ เวทมนตร์ และเทววิทยาของจักรวาล Warcraft ทั้งมวล ตั้งแต่การปะทะกันของ Light และ Void ที่ก่อเกิด Great Dark Beyond, Twisting Nether และ Naaru ไปจนถึงบทบาทของสภา Pantheon, การรุกรานของ Void Lords และโศกนาฏกรรมที่ Sargeras สังหารเหล่า Pantheon ณ ดาว Nihilam',
    ],
    sections: [
      {
        heading: '1. ระบบศักราช BDP/ADP และกรอบมุมมองของตำนานยุคที่ 1',
        lead: 'การศึกษาประวัติศาสตร์ยุคปฐมกาลจำเป็นต้องเข้าใจทั้งระบบปฏิทินมาตรฐานและกรอบมุมมอง (Perspective) ของผู้เล่าเรื่อง เพราะข้อมูลจากยุคหลังเริ่มตั้งคำถามต่อความสมบูรณ์ของบันทึกฝั่ง Order:',
        points: [
          'ระบบศักราช BDP / ADP: เส้นแบ่งกาลเวลาหลักของ World of Warcraft: Chronicle ใช้ระบบ BDP (Before Dark Portal) และ ADP (After Dark Portal) โดยยึดการเปิด Dark Portal ครั้งแรกเป็น Year 0 แทน King\'s Calendar แบบเดิม เหตุการณ์ในบท "Mythos" เกิดขึ้นในช่วง Before Millennia ก่อนจะมีหมุดหมายตัวเลขยุคโบราณอย่างการกำเนิด Trolls กับจักรวรรดิ Zandalari (~16,000 BDP) และการวิวัฒนาการของ Night Elves (~15,000 BDP) ในยุค Ancient Kalimdor (16,000–9,400 BDP)',
          'มุมมองฝั่ง Order ใน Chronicle กับปริศนา First Ones: Chronicle เล่มแรกๆ เล่าประวัติศาสตร์จากมุมมองของพลัง Order (เหล่า Titans) ซึ่งสอดคล้องกับหลักฐานในเกมที่ Odyn เคยสั่งห้ามสิ่งมีชีวิตบน Azeroth เชื่อเรื่องอื่นใดนอกเหนือจากผลงานของ Titans ต่อมา Shadowlands และหนังสือ Grimoire of the Shadowlands and Beyond ได้เปิดเผยกลุ่ม First Ones ผู้สร้าง Zereth Mortis และวางโครงสร้าง Cosmic Forces ทั้ง 6 ขั้ว (รวมถึงคำอธิบายบน Wowpedia ว่า Great Dark Beyond ถูกปั้นแต่งโดย First Ones)',
          'ข้อถกเถียงเชิงตำนาน (Chronicle Vol. 4 vs Uldaman): ชุมชนผู้เล่นตั้งข้อสังเกตว่า Chronicle Vol. 4 มองตำนาน First Ones ว่าเป็นเรื่องเล่าเชิงปรัมปราจาก Shadowlands (ที่เชื่อว่ามีผู้สร้าง 6 หรือ 7 ตน คล้ายจำนวนสมาชิกดั้งเดิมของ Pantheon) ทว่าบันทึกใน Uldaman กลับบ่งชี้ว่า First Ones และ Titans เป็นคนละกลุ่มกันเนื่องจากฝ่ายแรกเคยมอบของขวัญให้แก่ Titans ดังนั้น จึงควรใช้ Chronicle เป็นแกนหลักควบคู่กับการตระหนักถึงมุมมองที่แตกต่างของขั้วพลังอื่น',
        ],
      },
      {
        heading: '2. กำเนิด Light, Void และห้วงมิติแห่งสรรพสิ่ง',
        lead: 'ก่อนชีวิตและกาลเวลาจะถือกำเนิด มีเพียง Light ดำรงอยู่เป็นมหาสมุทรพลังงานชีวิตอันไร้ขอบเขต จนเมื่อการขยายตัวก่อให้เกิดช่องว่างอันหนาวเย็น ขั้วตรงข้ามจึงถือกำเนิดขึ้น:',
        points: [
          'การปะทะของ Light และ Void: เมื่อทะเลแห่ง Light เคลื่อนตัวจนเกิดพื้นที่ว่างอันปราศจากแสง พลังขั้วตรงข้ามอย่าง Void จึงก่อตัวขึ้น และเมื่อทั้งสองขั้วขยายมาปะทะกันตรงขอบเขตภาวะไร้รูป แรงระเบิดได้สร้าง Great Dark Beyond (จักรวาลทางกายภาพอันกว้างใหญ่ที่คุมด้วยกฎฟิสิกส์และ Time ที่พลัง Order กำหนดขึ้น)',
          'กำเนิด Twisting Nether: บริเวณรอบนอกและซ้อนทับอยู่ระหว่างโลกทั้งหลายใน Great Dark Beyond คือมิติคู่ขนานเชิงดาราศาสตร์ (Astral Plane) นาม Twisting Nether ซึ่งเต็มไปด้วยเวทมนตร์แปรปรวน (ขอบเขตพลัง Disorder/Fel และจุดปะปนของ Arcane กับ Fel) เป็นมิติบ้านเกิดของ Demons และมีกระแสเวลาต่างจากโลกกายภาพ ดังกรณีดาว Argus ที่เดิมอยู่ใน Great Dark Beyond ก่อนค่อยๆ เคลื่อนเข้าไปถูกห่อหุ้มใน Twisting Nether ตามบันทึก Tome of Blighted Implements',
          'Shards of Light, ธาตุพื้นฐาน และ Naaru: แรงปะทะยังสาดซัด Shards of Light ไปทั่ว Great Dark Beyond กระตุ้นให้เกิด Elements บนดาวเคราะห์เกิดใหม่ โดยนิสัยของวิญญาณธาตุขึ้นอยู่กับสมดุลของธาตุที่ห้าคือ Spirit (ขาด Spirit ธาตุจะดุร้ายก้าวร้าว, มี Spirit มากเกินไปธาตุจะสงบนิ่งเซื่องซึม) ขณะเดียวกันกลุ่มเมฆ Shards of Light บริสุทธิ์ได้รวมตัวเป็นสิ่งมีชีวิตระดับพลังงานแห่ง Holy Light นั่นคือเผ่าพันธุ์ Naaru',
          'ทวิลักษณ์ของ Naaru (Light ↔ Void): เนื่องจาก Light และ Void เป็นสองด้านของแกนพลังเดียวกัน หากกายหยาบของ Naaru เสียหายหนักหรือถูกสูบแสงออกไป มันจะเข้าสู่สภาวะ Darkened State (Void God) ที่แผ่พลัง Void แทน แต่สามารถชำระล้างคืนสู่แสงได้ด้วยความพยายามมหาศาล เช่น กรณีของ Saraka the Lighteater, Saa\'ra และการล่มสลายของ M\'uru ที่เชื่อมโยงกับการฟื้นคืน Sunwell (แม้ผู้เล่นยังถกเถียงว่าภาวะนี้เกิดเองตามวัฏจักรได้ยากหรือเกิดจากการถูกบีบคั้นจากภายนอกเป็นหลัก)',
        ],
        table: {
          caption: 'ตารางสรุปคู่ขั้วพลังแห่งจักรวาล (Opposing Cosmic Forces)',
          headers: [
            'คู่ขั้วพลัง (Opposing Forces)',
            'มิติ / ขอบเขตหลัก (Realm)',
            'ลักษณะพลังและเวทมนตร์',
            'ตัวแทนสำคัญในตำนานยุคแรก',
          ],
          rows: [
            [
              'Light และ Void',
              'มิติแห่ง Light และมิติแห่ง Void (ปะทะกันจนเกิด Great Dark Beyond)',
              'Hope / Creation / Holy Light ปะทะ Hunger / Shadow / Destruction',
              'Naaru (ฝั่ง Light) และ Void Lords / Old Gods (ฝั่ง Void)',
            ],
            [
              'Order และ Disorder',
              'Great Dark Beyond (โครงสร้างกายภาพที่คุมด้วย Time) เทียบกับ Twisting Nether',
              'เวท Arcane และระเบียบจักรวาล ปะทะ เวท Fel และความโกลาหล',
              'Titans / Pantheon (ฝั่ง Order) และ Demons / Burning Legion (ฝั่ง Disorder)',
            ],
            [
              'Life และ Death',
              'Emerald Dream (Life) และ Shadowlands (Death)',
              'วัฏจักรธรรมชาติ ชีวิต และระบบหลังความตายของดวงวิญญาณ',
              'Eonar, World Trees, Wild Gods เทียบกับ Eternal Ones ใน Shadowlands',
            ],
          ],
        },
      },
      {
        heading: '3. การตื่นขึ้นของ Titans, สภา Pantheon และชะตากรรมที่ Nihilam',
        lead: 'ภายในแกนกลางของดาวเคราะห์บางดวงมี World-Soul หลับใหลอยู่ เมื่อเติบโตเต็มที่จะตื่นขึ้นเป็น Titan ("โลกที่มีชีวิต" ที่มีผิวเป็นเทือกเขาและมหาสมุทร ทั้งยังมีรูปลักษณ์ดุจกลุ่มเมฆเนบิวลาขนาดมหึมาในอวกาศ):',
        points: [
          'Aman\'Thul และภารกิจ Ordering: Aman\'Thul (Highfather) เป็น Titan องค์แรกที่ตื่นขึ้นและออกเดินทางทั่ว Great Dark Beyond เพื่อปลุกและฟูมฟัก World-Soul ดวงอื่นจนรวมตัวกันเป็นสภา Pantheon ทั้ง 7 พระองค์ ออกทำ Terraforming เพื่อจัดระเบียบ (Ordering) และวางกลไกพิทักษ์ดวงดาวนับไม่ถ้วน',
          'ความตึงเครียดเรื่อง World Tree Elun\'ahir: แม้สภาจะร่วมมือกัน ทว่าอุดมการณ์ก็มีรอยร้าว ดังตำนานเมื่อ Eonar นำกิ่งของ G\'Hanir (ของขวัญจาก Elune) มาปลูกบน Azeroth เป็นต้นไม้โลก Elun\'ahir เพื่อเยียวยาโลกด้วยพลัง Life แต่ Aman\'Thul กลับตำหนิว่าเป็น "ความโกลาหลที่ควบคุมไม่ได้" และถอนรากต้นไม้นั้นทิ้ง แม้รากลึกใต้ดินจะยังคงแอบหยั่งรากหลบสายตาของเขาอยู่ก็ตาม',
        ],
        table: {
          caption: 'ทำเนียบสมาชิกทั้ง 7 แห่งสภา Pantheon',
          headers: [
            'สมาชิก Pantheon',
            'ตำแหน่งและบทบาทเฉพาะ',
            'มรดกบน Azeroth (Keepers & Dragon Aspects)',
            'ชะตากรรมในตำนาน',
          ],
          rows: [
            [
              "Aman'Thul",
              'Highfather ผู้นำสภา Pantheon, Titan องค์แรกที่ตื่นขึ้น',
              'มอบพลังให้ Keepers Ra และ Odyn; มอบพลัง Time ให้ Bronze Dragon Nozdormu',
              'ถูกสังหารที่ Nihilam เศษเสี้ยววิญญาณตกค้างใน Ra-den (ต่อมาผ่านสู่ Lei Shen และ Wrathion) ก่อนคืนสู่ Seat of the Pantheon',
            ],
            [
              'Eonar',
              'The Life-Binder ตัวแทนแห่ง Life, ธรรมชาติ และการเยียวยา ผู้ผลักดันให้ช่วย Azeroth',
              'มอบพลังให้ Freya (สร้าง Emerald Dream), Alexstrasza (Life) และ Ysera (Nature)',
              'หนีรอดจากการถูกทรมานที่ Antorus ได้นานที่สุด ก่อนร่วมผนึกกำลังกับสภาอีกครั้ง',
            ],
            [
              'Norgannon',
              'ผู้พิทักษ์ Arcane, ความรู้, ความลับ และปริศนาทั้งปวง',
              'มอบพลังให้ Loken และ Mimiron; แต่งตั้ง Blue Dragon Malygos คุมพลัง Arcane',
              'ร่ายเวทปกป้องวิญญาณของ Pantheon ก่อนตายที่ Nihilam ส่งดวงจิตพุ่งมายัง Keepers บน Azeroth',
            ],
            [
              'Golganneth',
              'เจ้าแห่งท้องฟ้าและมหาสมุทร',
              'บิดาผู้สร้าง Sea Giants; มอบพลังให้ Keepers Hodir และ Thorim',
              'ถูกสังหารที่ Nihilam ดวงจิตถูกทรมานโดย Coven of Shivarra ก่อนได้รับการปลดปล่อย',
            ],
            [
              "Khaz'goroth",
              'The Shaper ช่างตีเหล็กและผู้ปั้นแต่งโลก',
              'มอบค้อนประจำกายอันเป็นส่วนหนึ่งของ Pillars of Creation; มอบพลังให้ Archaedas และ Neltharion',
              'ชื่อของเขากลายเป็นรากศัพท์ของ Khaz Modan โดยชนเผ่า Dwarves',
            ],
            [
              'Sargeras',
              'อดีต Defender ผู้แปรพักตร์เป็นจอมทำลายล้าง',
              'พ่ายแพ้ต่อ Aegwynn ในร่าง Avatar (แฝงเสี้ยววิญญาณไว้ในร่างนาง) ก่อนแทงดาบใส่ Azeroth ในยุคหลัง',
              'ก่อตั้ง Burning Legion สังหาร Pantheon ก่อนถูกจำจองที่ Seat of the Pantheon ด้วยพลังที่เหลือของ Argus',
            ],
            [
              'Aggramar',
              'The Avenger อดีตมือขวาของ Sargeras ก่อนรับช่วงเป็นนักรบเอกแห่ง Pantheon ถือดาบ Taeshalach',
              'หลอมโลหะ Titansteel สร้าง Keepers และมอบความกล้าหาญให้แก่ Keeper Tyr',
              'ถูก Sargeras ลอบโจมตีเป็นคนแรกที่ Nihilam ถูกชุบชีวิตเป็นผู้คุม Antorus ก่อนคืนสติกลับสู่สภา',
            ],
          ],
        },
        note: 'หมายเหตุทางประวัติศาสตร์ข้อมูล: ในหนังสือ Warcraft RPG รุ่นเก่า (ซึ่งถูกยกเลิกแล้ว) เคยระบุว่า Aman\'Thul เป็นพี่น้องกับ Sargeras และเป็นสามีของ Eonar โดยมี Golganneth เป็นบุตร แต่ใน World of Warcraft: Chronicle ได้ปรับแก้ทั้งหมดเป็น Titans ที่ตื่นขึ้นจาก World-Soul ตามลำดับเวลาข้างต้น',
      },
      {
        heading: '4. Void Lords, Old Gods, การแปรพักตร์ของ Sargeras และวิกฤตการณ์แห่ง Azeroth',
        lead: 'ความริษยาของ Void Lords ที่มีต่ออำนาจของ Pantheon นำไปสู่แผนการแปดเปื้อน World-Soul, การล่มสลายทางอุดมการณ์ของ Sargeras และการรบครั้งสุดท้ายที่ Nihilam:',
        points: [
          'ข้อจำกัดของ Void Lords และกำเนิด Old Gods: Void Lords ไม่สามารถเจาะเกราะของ Titans ที่ตื่นแล้วได้ และหากฝืนสำแดงตนเข้าสู่ Great Dark Beyond พลังจะสลายตัวอย่างรวดเร็วจนต้องกลืนกินสสารมหาศาลเพื่อคงสภาพ (ดังกรณี Dimensius the All-Devouring ที่กัดกินดาว K\'aresh ของชาว Ethereal และถูกขับไล่ด้วยการสละชีวิตของ Naaru นาม T\'uure) พวกมันจึงส่งปรสิต Old Gods กระจายออกไปเกาะกิน World-Soul ที่ยังหลับใหลเพื่อปลุกเป็น Dark Titan',
          'การแปรพักตร์ของ Sargeras และคุก Mardum: เดิมที Sargeras ออกล่า Demons เคียงข้าง Aggramar และกักขังพวกมันไว้ในคุก Mardum ทว่าเมื่อเขาแกะรอยเวทเงามืดจนพบดาวเคราะห์ที่มี World-Soul ถูก Old Gods กลืนกินไปแล้ว เขาจึงฟันทำลายดาวดวงนั้นทิ้ง และเสนอต่อสภา Pantheon ว่าต้องล้างบางทุกชีวิตในจักรวาล (Burning Crusade) เมื่อ Pantheon คัดค้าน Sargeras จึงพังคุก Mardum ปลดปล่อย Demons ก่อตั้ง Burning Legion (โดยมี Nathrezim, Annihilan และ Man\'ari Eredar เป็นกำลังหลัก)',
          'Azeroth และ Black Empire: ณ ดาว Azeroth (ซึ่ง The War Within เผยว่าซ่อน World-Soul เพศหญิงไว้) การเติบโตของ World-Soul ที่ทรงพลังที่สุดดวงนี้ดูดซับ Spirit ไปจนเกือบหมด ทำให้วิญญาณธาตุคลุ้มคลั่งภายใต้ 4 Elemental Lords (Ragnaros, Al\'Akir, Neptulon และ Therazane) ไม่นานนัก 4 Old Gods (C\'Thun, N\'Zoth, Yogg-Saron และ Y\'Shaarj) ก็ร่วงลงมาสร้างเผ่า N\'raqi (Faceless Ones) และ Aqir จับ Elemental Lords เป็นทาสและสถาปนา Black Empire',
          'ปฏิบัติการของ Aggramar และ Titan-forged: หลังแวะผ่านดาว Draenor (ที่ไร้ World-Soul และสร้างผู้รับใช้ถ่วงดุลพืชยักษ์ Evergrowth) Aggramar สัมผัสถึงคลื่นความฝันอันทรงอานุภาพของ Azeroth ที่ Pantheon เชื่อว่าจะแข็งแกร่งพอปราบ Void Lords ได้อย่างถาวร เมื่อพบรอยมลทินของ Black Empire เขาและ Eonar จึงผลักดันให้ใช้โลหะ Titansteel สร้างกองทัพ Titan-forged และ Keepers ลงไปปราบปรามแทนเพื่อไม่ให้ตัว Titan ทำโลกแตกสลาย ผลลัพธ์คือกักขัง Elemental Lords ใน Elemental Plane, ผนึก Old Gods, สังหาร Y\'Shaarj จนเกิด Well of Eternity และแต่งตั้ง 5 Dragon Aspects ก่อนสภาจะจากไป',
          'โศกนาฏกรรมที่ Nihilam ("Doom World"): เมื่อกองทัพ Burning Legion เผชิญหน้ากับสภา Pantheon ณ ดาวเคราะห์ Nihilam (รากศัพท์ละติน nihil = ความว่างเปล่า) เหล่า Pantheon เข้าเจรจาอย่างสันติโดยปราศจากอาวุธ ทว่า Sargeras ลอบโจมตีสังหาร Aggramar เป็นคนแรกแล้วระดมพลัง Fel ทำลายร่างของสภาจนย่อยยับ ในเสี้ยววินาทีสุดท้าย Norgannon ร่ายเวทปกป้องดวงวิญญาณของ Titans ทั้งหมดให้พุ่งข้ามห้วงอวกาศมายัง Azeroth เข้าสถิตในเหล่า Keepers (เช่น เศษเสี้ยววิญญาณของ Aman\'Thul ใน Ra-den) ปิดฉากบทแรกของประวัติศาสตร์จักรวาล',
        ],
      },
    ],
    paladinConnection:
      'ยุคที่ 1 คือกุญแจไขทั้งรากเหง้าทางเทววิทยาของ Holy Light และโครงสร้างคลาส Human Paladin ใน World of Warcraft: Forever (เปิดให้บริการทั่วโลก 4 พฤศจิกายน 2026 — เพดาน Lv 60, ไม่มี Flying Mounts, เพิ่มกว่า 1,000 Quests, 4 โซนใหม่ และ 9 ดันเจี้ยนใหม่รวมถึง Ruins of Lordaeron และ City of Dalaran):',
    paladinSections: [
      {
        heading: 'ก. จาก Light ยุคปฐมกาลสู่ศรัทธาของมนุษย์และแรงสั่นสะเทือนจาก Forsaken Paladin',
        lead: 'สายธารพลังที่ไหลเวียนในตัว Human Paladin สืบย้อนกลับไปยังทะเลแห่งแสงยุคปฐมกาลโดยตรง ทว่าใน WoW: Forever ศรัทธาดั้งเดิมนี้ต้องเผชิญหน้ากับความจริงอันซับซ้อนของขั้วพลัง Light:',
        points: [
          'Light -> Naaru -> Mereldar และ Uther the Lightbringer: สะเก็ด Shards of Light ก่อรูปเป็นเผ่าพันธุ์ Naaru ผู้ถือครอง "Holy Light of Creation" ในฝั่งมนุษย์มีบันทึกถึง Mereldar เป็นบุคคลแรกๆ ที่ได้รับพลังแสง (และกลายเป็นศูนย์กลางของกลุ่ม Arathi ที่สืบเชื้อสายจาก Arathor ช่วง 2,800–1,200 BDP) ก่อนที่วิถี Paladin จะถูกสถาปนาอย่างเป็นทางการโดย Uther the Lightbringer',
          'ธรรมชาติสองคมของ Holy Light: Light ไม่ได้อาศัยสูตรเวท Arcane แต่ตอบสนองต่อความมุ่งมั่น ความเมตตา และปณิธานปกป้องผู้อ่อนแอ ทว่าเนื่องจาก Light ตอบสนองต่อ "ความเชื่อมั่นอันไร้ข้อกังขา" เป็นหลัก พลังนี้จึงอาจถูกใช้เพื่อเป้าหมายที่สุดโต่งได้เช่นกัน ดังกรณีกลุ่ม Scarlet factions หรือ Naaru นาม Xe\'ra',
          'การมาถึงของ Forsaken Paladin ณ Bandarion Keep: เส้นเวลาของ WoW: Forever เริ่มต้นหลังแคมเปญ Warcraft III: Reforged: Forsaken Kingdom และก่อนการเปิดเรด Molten Core โดยเพิ่ม Forsaken (Undead) Paladin เข้าสู่ฝ่าย Horde นำโดย Danitha Morr ณ ปราการ Bandarion Keep ใน Tirisfal Glades แม้การเรียกใช้ Light จะสร้างความเจ็บปวดแสนสาหัสให้ร่าง Undead แต่ Light ยังคงตอบรับเพราะพวกเขารักษาคำสัตย์ ความหวัง และปณิธานปกป้องพวกพ้อง',
          'ฐานที่มั่นแห่งจารีตใน Stormwind: ท่ามกลางโลกที่ Human ไม่ได้เป็นเผ่าเดียวที่ถือครองแสงอีกต่อไป Human Paladin จึงยืนหยัดเป็นตัวแทนของสายธารศรัทธาดั้งเดิม ณ Cathedral of Light ใน Stormwind (ที่รับเควสต์ The Tome of Nobility ที่ Lv 40) เคียงข้างแนวรบใหม่ใน Eastern Kingdoms อย่างดันเจี้ยน Ruins of Lordaeron',
        ],
      },
      {
        heading: 'ข. การปรับโฉมคลาสครั้งใหญ่และความได้เปรียบของ Human Paladin ใน WoW: Forever',
        lead: 'ด้านเกมเพลย์ Paladin ได้รับการยกเครื่องครั้งใหญ่ที่สุดในเกม (Blizzard ใช้เป็นต้นแบบสาธิต Class Rework) โดยมี 20 Talents ใหม่ และปรับปรุงอีก 23 รายการจากทั้งหมด 51 Talents เพื่อแก้ความเฉื่อยชาของ Classic:',
        points: [
          'แกนหลัก Holy Strike และ Seal/Judgement โฉมใหม่: เรียน Holy Strike ได้ตั้งแต่ Lv 6 (ตีประชิดธาตุ Holy ทันที, CD 12 วิ) ขณะที่ Judgement ไม่ล้าง Seal ทิ้งอีกต่อไป เปิดทางสู่กลไก Twist of Light (สลับ Seal of Command กับ Seal of Righteousness เพื่อสร้าง Echoes เสริมดาเมจ) และท่าจบ Unsealed Wrath (กักเก็บ Seal นาน 15 วิ) ส่วน Blessing of Kings กับ Consecration (Lv 20) เรียนจาก Trainer ได้เลย พร้อมบัฟ Blessing นาน 1 ชม. (ขยายเป็น 90 นาที เมื่อจับคู่ Permanence จากระบบตั้งแคมป์)',
          'การปลดล็อกทั้ง 3 สาย (Protection / Holy / Retribution): Protection ได้ Seal of Fury (ดูดซับตาม Spell Power + Judgement ยั่วยุ Taunt 10 หลา ไกลกว่า Warrior สองเท่า), Templar\'s Bulwark (โล่ดูดซับ 100% Max HP นาน 8 วิ) และ Shieldsworn; สาย Holy ได้ Holy Conduit, Infusion of Light และ Light\'s Vigil (Holy Shock ฮีลทั้งปาร์ตี้หรือทำดาเมจคืนมานา 75%); สาย Retribution ได้ Sacred Arbiter (เพิ่มดาเมจ Holy Strike + รีเฟรชเวลา Judgement) และ Champion of the Light (แปลง Intellect เป็น Spell Damage/Healing สำหรับ Shockadin) โดยยังคงจุดอ่อนเดิมคือไม่มี Interrupt มาตรฐานและไม่มี Slow',
          'ความได้เปรียบด้านเผ่าพันธุ์ (Human vs Forsaken): Mobalytics ประเมินว่า Human เป็นตัวเลือกที่แข็งแกร่งและยืดหยุ่นที่สุดรอบด้าน (All-round) สำหรับ Paladin ฝ่าย Alliance จาก Sword Specialization (เสริมทั้งกายภาพและทักษะสาย Holy), The Human Spirit และ Will to Survive ขณะที่ Mythic-Store ตั้งข้อสังเกตว่าทุกเผ่าพันธุ์ถูกปรับเหลือ 2 Active + 2 Passive และยังไม่นิ่งจนกว่าการจูนขั้นสุดท้ายจะเสร็จสิ้น โดยชี้ว่า Forsaken ก็เก็บเลเวลได้คล่องมากจาก Cannibalize โฉมใหม่ที่ฟื้นฟู Mana ได้โดยตรงระหว่างสู้',
        ],
        table: {
          caption: 'ตารางเปรียบเทียบ Human Paladin (Alliance) vs Forsaken Paladin (Horde) ใน WoW: Forever',
          headers: [
            'มิติเปรียบเทียบใน WoW: Forever',
            'Human Paladin (Alliance)',
            'Forsaken Paladin (Horde)',
          ],
          rows: [
            [
              'รากฐานเนื้อเรื่องในเกม',
              'ผู้สืบทอดจารีตโดยตรงของ Cathedral of Light (Stormwind) และตำนานของ Uther',
              'อดีตมนุษย์ที่ฟื้นคืนชีพหลัง WC3: Forsaken Kingdom ทนทุกข์จากแสงเพื่อปกป้องพวกพ้อง',
            ],
            [
              'จุดเด่นความสามารถเผ่าพันธุ์',
              'Mobalytics ประเมินว่าเด่นรอบด้านจาก Sword Specialization, The Human Spirit และ Will to Survive (รอเทียบผลหลังจูนขั้นสุดท้าย)',
              'Cannibalize (ปรับใหม่ให้ฟื้นฟู Mana ได้ เหมาะกับความกระหายมานาของ Paladin) และ Touch of the Grave',
            ],
            [
              'เควสต์เลเวล 12 (Redemption)',
              'The Tome of Divinity จากผู้ฝึกสอนประจำเมือง',
              'A Lesson in Divinity จาก Danitha Morr ที่ Bandarion Keep',
            ],
            [
              'เควสต์อาวุธเลเวล 20',
              'สายเควสต์ดั้งเดิมของ Alliance (หาวัตถุดิบจาก 3 ดันเจี้ยนเช่นเดียวกับฝั่ง Horde)',
              'สายเควสต์ Diplomatic Incident (Lv 18) และ A Moon-Kissed Blade (Lv 20) จบด้วยดาบสองมือ Wolfsbane หลังปราบ Old Fire-Eye',
            ],
            [
              'เควสต์ดันเจี้ยนเลเวล 50 (Sunken Temple)',
              'ได้รับเควสต์ Forging the Mightstone (เลือก Lightforged Blade, Sanctified Orb หรือ Chivalrous Signet พร้อม Holy Mightstone)',
              'ไม่สามารถทำได้ (สงวนสิทธิ์เฉพาะ Paladin ฝ่าย Alliance เท่านั้น)',
            ],
            [
              'เควสต์พาหนะเลเวล 40 และ 60',
              'Lv 40 รับ The Tome of Nobility ที่ Cathedral of Light สอน Summon Warhorse ฟรี; Lv 60 เควสต์ Charger (มีค่าใช้จ่าย ~350g) สอน Journeyman Riding ฟรีตั้งแต่ 25 พ.ย. 2026 ประหยัดทองถึง 1,000g',
              'มี Summon Warhorse และ Summon Forsaken Charger เฉพาะตัว พร้อมสิทธิ์เรียน Journeyman Riding ฟรีที่ Bandarion Keep เช่นกัน',
            ],
          ],
        },
        note: 'หมายเหตุข้อมูล Champion of the Light และบทสรุป Era 1: คู่มือ Mobalytics ระบุสัดส่วนการแปลง Intellect สูงสุดไว้ที่ 33% (3 ขั้น) ขณะที่ข้อมูลส่งออกวันที่ 30 ต.ค. บน WoW Forever Talent บันทึกไว้ที่ 12% / 24% / 36% / 48% / 60% ซึ่งรอการยืนยันตัวเลขสุทธิในตัวเกมจริง — โดยรวมการเดินทางของ Human Paladin ใน WoW: Forever คือภาพสะท้อนของ Era 1 อย่างสมบูรณ์ จากทะเลแห่งแสงสู่ Naaru และศรัทธาแห่ง Stormwind ผ่านคมดาบ Holy Strike และโล่แห่งคำสัตย์',
      },
    ],
  },
  {
    id: 'era_2',
    eraNumber: 2,
    timeframe: 'ก่อน 10,000 BDP (ยุคดึกดำบรรพ์ – The Ordering of Azeroth)',
    shortTitle: 'Black Empire & Ordering',
    title: 'ปฐมบทอาเซรอธ: Black Empire การจัดระเบียบของไททัน และรอยเชื่อมสู่พาลาดิน',
    englishTitle: 'The Black Empire, The Ordering of Azeroth & Roots of the Silver Hand',
    keyFigures: [
      'Old Gods',
      'Elemental Lords',
      "Xal'atath",
      'The Pantheon',
      'Titan-forged',
      'Keeper Tyr',
      'Highkeeper Ra',
      'Odyn',
      'Helya',
      'Keeper Loken',
      'Archaedas',
      'Ironaya',
      'Dragon Aspects',
      'Galakrond',
      'Zakajz',
    ],
    summary:
      'ตำนานช่วงก่อน 10,000 BDP ตามระบบปฏิทิน Chronicle ตั้งแต่การร่วงหล่นของ 4 Old Gods และ Black Empire พร้อมข้อมูลเสริมยุคใหม่ (Xal\'atath, Azj-Kahet, Elun\'Ahir, Chronicle Vol. 4 vs First Ones), สงครามจัดระเบียบของ Pantheon และ Keepers ทั้ง 9, Well of Eternity, สถาปัตยกรรมไททันและโศกนาฏกรรม Nihilam, ศึก Galakrond กับ 5 Dragon Aspects และความขัดแย้ง Odyn–Helya, การทรยศของ Loken กับ Curse of Flesh, การสละชีพ 6 วันของ Keeper Tyr ณ Tirisfal จนถึงการตรวจสอบข้อเท็จจริงสู่ Human Paladin และ Forsaken Paladin ใน WoW: Forever (พ.ย. 2026)',
    paragraphs: [
      'เรื่องราวช่วงก่อน 10,000 ปีก่อนการเปิด Dark Portal (Before Dark Portal หรือ BDP ตามระบบปฏิทินมาตรฐานที่ใช้ใน World of Warcraft: Chronicle) ครอบคลุมตั้งแต่การร่วงหล่นของเหล่า Old Gods สถาปนาจักรวรรดิ Black Empire เหนือ Elemental Lords ทั้งสี่ ไปจนถึงสงครามจัดระเบียบโลกของคณะไททัน Pantheon และกองทัพ Titan-forged และการสละชีพของ Keeper Tyr ณ ดินแดนที่จะกลายเป็น Tirisfal Glades เหตุการณ์ในยุคดึกดำบรรพ์นี้เองที่เป็นรากเหง้าทางชีววิทยาและศรัทธาของเผ่าพันธุ์มนุษย์ รวมถึงภาคีพาลาดิน Order of the Silver Hand ที่สืบสานอุดมการณ์แห่งมือเงินของ Tyr ขณะเดียวกัน เนื้อเรื่องเสริมยุคร่วมสมัยอย่าง The War Within (สิงหาคม 2024) และโลกคู่ขนานยุคคลาสสิกฉบับขยายใหม่อย่าง World of Warcraft: Forever (เปิดตัวพฤศจิกายน 2026) ต่างดึงมรดกจากยุคนี้กลับมาขับเคลื่อนปมความขัดแย้งอย่างต่อเนื่อง',
    ],
    sections: [
      {
        heading: '1. การร่วงหล่นของ Old Gods การสถาปนา Black Empire และข้อมูลเสริมยุคใหม่',
        lead: 'ความเข้าใจยุคบรรพกาลครอบคลุมตั้งแต่การปะทะของ Light และ Void, กรอบมุมมองบันทึกฝ่าย Order เทียบกับ First Ones, การกดขี่ Elemental Lords ทั้งสี่ ไปจนถึงความขัดแย้งภายในที่เปิดเผยในยุคใหม่:',
        points: [
          'จักรวาลวิทยาดึกดำบรรพ์และความน่าเชื่อถือของกรอบบันทึก: Light และ Void ปะทะกันก่อเกิด Great Dark Beyond และ (ตามความเห็นชุมชนวิเคราะห์ตำนาน) Twisting Nether ควบคู่กัน เศษ Light ก่อเกิดวิญญาณธาตุ (Elements) และ Naaru ส่วนดาวเคราะห์บางดวงซ่อน World-soul ไว้ โดย The War Within ยืนยันว่า World-soul ของอาเซรอธเป็นเพศหญิง และ Pantheon เชื่อว่าเธอแข็งแกร่งพอพิชิต Void Lords ได้เด็ดขาด ทั้งนี้ แม้ Chronicle เล่มต้นๆ เคยเป็นบรรทัดฐานสูงสุด แต่ Shadowlands และ Grimoire of the Shadowlands and Beyond ได้แนะนำกลุ่ม First Ones ผู้สร้างโครงสร้างจักรวาลและ Zereth ต่างๆ ต่อมา Chronicle เล่มที่ 4 จัดกรอบใหม่ว่า Chronicle บันทึกจากมุมมองไททัน (Order) จึงมอง First Ones ทั้ง 6 หรือ 7 องค์ว่าเป็นตำนานท้องถิ่นของ Shadowlands ขณะที่บันทึกใน Uldaman ยังกล่าวถึงของขวัญที่ First Ones เคยมอบให้ไททัน ทำให้คำถามเรื่องลำดับชั้นผู้สร้างยังเปิดกว้าง',
          'การร่วงหล่นของ 4 Old Gods และการปราบ 4 Elemental Lords: เหล่า Void Lords ไม่อาจคงร่างใน Great Dark Beyond ได้นานหากไม่กลืนกินพลังงานมหาศาล (ดังกรณี Dimensius the All-Devouring ที่ใช้เวลาหลายปีกัดกินดาว K\'aresh และถูกขับไล่ด้วยการสละชีพของ Naaru นาม T\'uure) พวกมันจึงหว่าน Old Gods ลงสู่ห้วงอวกาศ โดย Chronicle Vol. 1 ยืนยันว่ามีตกลงมาบนอาเซรอธเพียง 4 ตน ได้แก่ Y\'Shaarj, C\'Thun, Yogg-Saron และ N\'Zoth (หักล้างสมมติฐานเก่าเรื่อง Old God ตนที่ 5 ใต้ Tirisfal/Duskwood) พวกมันสร้างทาส 2 กลุ่มคือ N\'raqi (Faceless Ones และแม่ทัพ C\'Thraxxi) กับเผ่าแมลง Aqir ก่อนหน้านั้น World-soul ได้ดูดซับธาตุที่ห้าคือ Spirit จนวิญญาณธาตุคลุ้มคลั่งทำ Elemental Wars เมื่อ Black Empire ขยายตัว Elemental Lords ทั้งสี่ — Ragnaros แห่งไฟ (ผู้มีโทสะรุนแรงปรารถนาเผาผลาญทุกสิ่งจนอีก 3 ตนเกลียดชัง), Al\'Akir แห่งลม, Neptulon แห่งน้ำ และ Therazane แห่งดิน (ผู้สันโดษที่สุด) — ต่างเปิดศึกต่อต้านแต่พ่ายแพ้ฝูง Aqir และ N\'raqi จนถูกพันธนาการรับใช้ความมืด',
          'ความขัดแย้งภายใน Black Empire และข้อมูลเสริมยุคใหม่ (Xal\'atath, Azj-Kahet และ Elun\'Ahir): Black Empire ไม่ได้เป็นปึกแผ่น เหล่า Old Gods ห้ำหั่นกันเองอยู่เนืองๆ (ผนวกกับการที่ Ragnaros มักสร้างความแตกแยกในหมู่จ้าวธาตุ) จนเปิดช่องโหว่ให้ Titan-forged เจาะเข้าขัง Yogg-Saron ทางเหนือได้ ด้านเนื้อหาเสริมยุคใหม่ขยายมิติผ่าน Xal\'atath (อดีตกริชมีชีวิต Blade of the Black Empire) ที่เรียก Naaru ว่า "พี่น้องที่พลัดพรากมานาน", เอ่ยถึง "The Scouring" (ซึ่ง Wowpedia สันนิษฐานว่าหมายถึงการกวาดล้าง Aqir และ N\'raqi โดย Titan-forged) และใน The War Within เธอใช้ Dark Heart ทำลาย Dalaran ปล่อยความเสื่อมทรามลงใต้พิภพท่ามกลางเสียง Radiant Song จากแกนโลกและการไหลซึมของ Black Blood (ดึงดูดทั้งชาว Haranir อย่าง Orweyna และ Venture Company) ขณะที่ใน Azj-Kahet แห่ง Khaz Algar ภาพจิตรกรรมเผยว่าชาว Nerubian (Kaheti) เคยถูกส่งสังเวยเป็นอาหารให้ Old Gods (ต่างจาก Qiraji และ Mantid ที่ภักดี) จึงชิงชังเจ้านายเก่า และภาพสลักแมงมุมก่อนยุคไททันใน The Transformatory ก็ก่อให้เกิดข้อถกเถียงเรื่อง retcon กับสายวิวัฒนาการของ Aqir นอกจากนี้บันทึกโบราณยังเล่าถึงต้นไม้โลกต้นแรกนาม Elun\'Ahir ที่ Eonar นำกิ่ง G\'Hanir (ของขวัญจาก Elune) มาปลูกเพื่อขับไล่ความมืด แต่ถูก Aman\'Thul ถอนทำลายด้วยความโกรธเพราะมองว่าเป็นความโกลาหลที่ขัดต่อ Order ทว่ารากของต้นไม้ยังซ่อนอยู่ใต้ผืนดินจนถึงปัจจุบัน',
        ],
      },
      {
        heading: '2. การค้นพบอาเซรอธ สงครามจัดระเบียบของ Pantheon และ Keepers ทั้งเก้า',
        lead: 'เมื่อ Aggramar พบความฝันอันทรงพลังของ World-soul แห่งอาเซรอธ คณะ Pantheon จึงสร้างกองทัพ Titansteel ลงมาโค่นล้ม Black Empire เพื่อมิให้การปะทะโดยตรงของเทพทำโลกแตกสลาย:',
        points: [
          'การแปรพักตร์ของ Sargeras, การสร้าง Titan-forged และข้อควรระวังเรื่อง Aesir/Vanir: เดิมที Sargeras และ Aggramar ล่าและกักขังปีศาจใน Mardum จน Sargeras ฟันทำลาย World-soul ที่แปดเปื้อนและแยกตัวไปปลดปล่อยปีศาจตั้ง Burning Legion ต่อมา Aggramar ผู้เป็นแชมเปียนแทนได้พบอาเซรอธและร่วมกับ Eonar ผลักดันให้กอบกู้โลกแทนการทำลาย โดยเสนอให้หลอมแท่งโลหะ Titansteel สร้างขุนพล Keepers และกองทัพ Titan-forged (ข้อควรระวังด้านแหล่งข้อมูล: ตำรา Warcraft RPG รุ่นเก่าที่ถูกยกเลิกและปรับแก้แล้วเคยจำแนกตัวไททันเองเป็น Aesir ผิวแพลตินัมกับ Vanir ผิวทองสัมฤทธิ์ รวมถึงให้ Aman\'Thul เป็นพี่ชาย Sargeras และสามี Eonar ขณะที่วิกิอ้างอิงบางแห่งจัดหมวดหมู่ Titan-forged เป็น Aesir และ Vanir ด้วย แต่ไม่ปรากฏรายละเอียดแบ่งระดับชั้นสองสายนี้ในเอกสารยุคร่วมสมัยที่ตรวจสอบ)',
          'การเนรเทศ 4 Elemental Lords และการสังหาร Y\'Shaarj สู่กำเนิด Well of Eternity: Keepers ทั้ง 9 พร้อมผู้ช่วยอย่างจอมเวท Helya, Ironaya, Jotun และ Kronn บุกทลายแนวรบ Black Empire (Archaedas กับ Freya บีบให้ Therazane จำนน; Ra, Thorim และ Hodir ย้อนพลังใส่ Al\'Akir; Loken กับ Mimiron ทำลายทัพ Neptulon; Tyr กับ Odyn โค่น Ragnaros) จากนั้น Highkeeper Ra และ Helya ร่วมกันสร้างมิติ Elemental Plane (เช่น Skywall และ Deepholm) เพื่อเนรเทศธาตุออกจากพื้นพิภพ เมื่อรุกเข้าสู่ใจกลางจักรวรรดิและปราบขุนพลมืดอย่าง Soggoth the Slitherer, Warlord Zon\'ozz และ Lord Rhyolith แล้ว Aman\'Thul ได้ดึงถอนและสังหาร Y\'Shaarj โดยตรง ทว่ากลับฉีกแผ่นดินเป็นบาดแผลเหวอะหวะจนพลังชีวิตของอาเซรอธรั่วไหลเกือบคร่าชีวิต World-soul ไททันจึงเปลี่ยนยุทธวิธีมาจองจำ Yogg-Saron ทางเหนือ, C\'Thun ทางตะวันตกเฉียงใต้ (Ahn\'Qiraj) และ N\'Zoth แทน แล้วสมานบาดแผลเป็น Well of Eternity เพื่อหล่อเลี้ยงมหาทวีป Kalimdor ("ดินแดนแห่งแสงดาวนิรันดร์")',
        ],
        table: {
          caption: 'ทำเนียบคณะไททัน Pantheon, Keepers ผู้ได้รับมอบพลัง และภารกิจจัดระเบียบอาเซรอธ',
          headers: [
            'ไททันแห่ง Pantheon',
            'บทบาทหลักและพลังประจำตัว',
            'Keepers ผู้ได้รับมอบพลัง',
            'ภารกิจสำคัญและการปะทะในสงครามจัดระเบียบ',
          ],
          rows: [
            [
              "Aman'Thul",
              'Highfather ผู้นำสูงสุดแห่ง Pantheon',
              'Highkeeper Ra (Ra-den) และ Odyn',
              'แต่งตั้ง Odyn เป็น Prime Designate ส่วน Ra ร่วมปราบ Al\'Akir สร้าง Elemental Plane และคุมภาคใต้',
            ],
            [
              'Eonar',
              'Life-Binder ผู้พิทักษ์ชีวิต ธรรมชาติ และการเยียวยา',
              'Freya',
              'ร่วมกับ Archaedas ปราบ Therazane และสร้างมิติต้นแบบ Emerald Dream',
            ],
            [
              'Norgannon',
              'ผู้พิทักษ์เวทมนตร์ องค์ความรู้ และความลับจักรวาล',
              'Loken และ Mimiron',
              'ร่วมกันปราบ Neptulon และกำกับดูแลคลังความรู้กับสิ่งประดิษฐ์ใน Ulduar',
            ],
            [
              'Golganneth',
              'เจ้าแห่งท้องฟ้าและมหาสมุทร',
              'Thorim และ Hodir',
              'ร่วมกับ Ra ปราบ Al\'Akir; Hodir เป็นผู้พิทักษ์และบิดาแห่งยักษ์น้ำแข็ง (Frost Giants)',
            ],
            [
              "Khaz'goroth",
              'ช่างหลอมและผู้ปั้นแต่งโลก (มอบค้อนทรงพลังช่วยสร้างโลก)',
              'Archaedas',
              'ร่วมกับ Freya ปราบ Therazane และสร้างสรรค์ศิลปะการหลอมโลหะร่วมกับ Tyr',
            ],
            [
              'Aggramar',
              'The Avenger แชมเปียนแห่ง Pantheon (หลอมแท่ง Titansteel)',
              'Tyr',
              'มอบพละกำลังและความกล้าหาญให้ Tyr เป็นยอดนักรบและร่วมกับ Odyn ปราบ Ragnaros',
            ],
          ],
        },
      },
      {
        heading: '3. สถาปัตยกรรมแห่งไททันและการล่มสลายของ Pantheon ณ Nihilam',
        lead: 'หลังจัดระเบียบอาเซรอธ เหล่า Keepers ได้สร้างระบบปราการและเครื่องจักรสำคัญเพื่อรักษาเสถียรภาพระยะยาว ก่อนที่ชะตากรรมของสภาผู้สร้างจะพลิกผันนอกดวงดาว:',
        points: [
          'เครือข่ายปราการและเครื่องจักรไททัน: Keepers ก่อสร้างศูนย์ปฏิบัติการทั้งในโลกกายภาพและมิติคู่ขนานตั้งแต่แดนเหนือ (Ulduar, Forge of Wills) จนถึงแดนใต้ (Uldum, Forge of Origination, Uldaman) รวมถึง Emerald Dream และศูนย์บัญชาการ Tyrhold',
          'การจากไปของ Pantheon และโศกนาฏกรรมที่ Nihilam: หลังวางระบบป้องกันและแต่งตั้ง Dragon Aspects คณะ Pantheon ได้อำลาอาเซรอธออกเดินทางสู่ห้วงอวกาศ และเข้าเผชิญหน้ากับ Sargeras กับกองทัพ Burning Legion ณ ดาว Nihilam โดยปราศจากอาวุธเพื่อหวังเจรจา ทว่า Sargeras ซุ่มโจมตีสังหาร Aggramar ก่อนกวาดล้างคณะ Pantheon ทั้งหมดจนสิ้น ในวาระสุดท้าย Norgannon ร่ายเวทมนตร์รักษาเศษเสี้ยววิญญาณของไททันส่งกลับมายังอาเซรอธเพื่อเข้าสิงสู่ในร่าง Keepers เหล่า Keepers ได้รับเพียงภาพความทรงจำและอารมณ์โศกเศร้าชั่ววูบโดยไร้คำอธิบาย เศษวิญญาณของ Aman\'Thul ที่เหลือในร่าง Ra-den ทำให้เขาปลีกวิเวกอย่างเงียบงันทางตอนใต้ ก่อนถูก Lei Shen ช่วงชิงหัวใจในยุคหลังและตกทอดสู่ Wrathion ในที่สุด',
        ],
        table: {
          caption: 'สารบบศูนย์ปฏิบัติการและมิติแห่งไททัน (Titan Facilities & Realms)',
          headers: [
            'ศูนย์ปฏิบัติการ / มิติไททัน',
            'ผู้สร้าง / ผู้ดูแลหลัก',
            'หน้าที่ทางจักรวาลวิทยาและประวัติศาสตร์สำคัญ',
          ],
          rows: [
            [
              'Ulduar',
              'Keepers และ Algalon',
              'เรือนจำคุมขัง Yogg-Saron ทางเหนือ และเป็นที่ตั้งหอดูดาวของ Algalon ผู้ส่งสารแห่ง Pantheon',
            ],
            [
              'Forge of Wills',
              'สร้างภายใน Ulduar โดย Mimiron และ Archaedas ตามคำสั่ง Odyn',
              'ถ่ายเทพลังงานให้ World-soul และหลอมสร้างสิ่งมีชีวิต Titan-forged เช่น Mechagnomes, Earthen และ Vrykul (ต่อมาถูกสาปด้วย Curse of Flesh)',
            ],
            [
              'Uldum',
              'Highkeeper Ra (Ra-den)',
              'ศูนย์ปฏิบัติการและคลังนิรภัยทางตอนใต้สำหรับดูแลเสถียรภาพของภูมิภาคใต้และเฝ้าระวัง C\'Thun',
            ],
            [
              'Forge of Origination',
              'ติดตั้งใน Uldum โดย Ra-den',
              'เครื่องจักรคู่แฝดของ Forge of Wills ที่ตั้งอยู่ทางใต้',
            ],
            [
              'Uldaman',
              'Archaedas และ Ironaya',
              'ป้อมปราการทางตอนใต้ (ใน Badlands) ที่ซ่อน Discs of Norgannon และเป็นสถานที่จำศีลของ Earthen เพื่อหนีคำสาป Curse of Flesh',
            ],
            [
              'Emerald Dream',
              'Freya (ด้วยพลังของ Eonar)',
              'มิติคู่ขนานที่เป็นพิมพ์เขียวในอุดมคติของอาเซรอธก่อนการแทรกแซง และเป็นที่ตั้งของต้นไม้แม่ G\'Hanir',
            ],
            [
              'Tyrhold',
              'Keeper Tyr',
              'ศูนย์บัญชาการของ Tyr (รวมถึง Tyrhold Forge) ที่ใช้ทดลองและสร้างร่าง Titansteel สำรองไว้เผื่อกรณีเสียชีวิต',
            ],
          ],
        },
      },
      {
        heading: '4. วิกฤตการณ์ Galakrond การแต่งตั้ง 5 Dragon Aspects และจุดแตกหักของ Odyn กับ Helya',
        lead: 'ในยุคที่ไททันจากไปแล้ว มังกรดึกดำบรรพ์กลายเป็นจุดเปลี่ยนสำคัญที่ก่อให้เกิดทั้งผู้พิทักษ์ Dragon Aspects และรอยร้าวระหว่างเหล่า Keepers:',
        points: [
          'เบื้องหลัง Galakrond และการเสียมือของ Keeper Tyr: Galakrond พญามังกรโปรโตเดรกร่างมหึมา ("Progenitor of dragonkind" ซึ่งโครงกระดูกยังอยู่ที่ Galakrond\'s Rest ใน Dragonblight) ก่อวิกฤตคุกคามแดนเหนือ แม้ Dawn of the Aspects จะบรรยายถึงความหวาดกลัวและการรวมตัวสู้ของโปรโตเดรกทั้งห้า แต่ Uldaman: Tyr\'s Legacy ในยุค Dragonflight เผยว่า Tyr เคยใช้น้ำที่ผสานเวท Order ปรับแต่งมังกรให้สนับสนุนระเบียบไททัน และ Galakrond คือผลผลิตที่ล้มเหลว (ส่วนทฤษฎีว่าลักษณะคล้ายอันเดดของมันเกี่ยวข้องกับพลัง Decay หรือ Yogg-Saron ยังไม่ยืนยันทางการ) ระหว่างร่วมมือกับโปรโตเดรกทั้งห้าสังหาร Galakrond นั้น Tyr สูญเสียมือข้างหนึ่งไป ก่อนร่วมมือกับ Watcher Jotun หลอมมือเทียมจากโลหะเงินหรือ Silver Hand อันเป็นสัญลักษณ์แห่งการเสียสละและความยุติธรรมสืบต่อมา',
          'การแต่งตั้ง 5 Dragon Aspects และการถือกำเนิดของ Primal Incarnates: หลังชัยชนะ เหล่า Keepers ขออนุมัติ Pantheon ถ่ายทอดพลังศักดิ์สิทธิ์สถาปนาโปรโตเดรกทั้งห้าเป็น Dragon Aspects โดย Tyr มอบ Silver Scale (เกล็ดเงิน) ไว้เป็นหลักประกันเชื่อมโยงในอนาคต ทว่าการรับพลังไททันก่อให้เกิดมังกรฝ่ายต่อต้านที่ผูกพันกับธาตุบริสุทธิ์จนกลายเป็น Primal Incarnates ได้แก่ Raszageth (ลม พายุ สายฟ้า), Iridikron (ปฐพี), Fyrakk (ไฟ ลาวา) และ Vyranoth (น้ำ น้ำแข็ง) นำไปสู่สงครามจนฝ่าย Aspects จับกุม Incarnates ที่เหลือคุมขังไว้ได้',
          'ความขัดแย้งระหว่าง Odyn กับ Helya และการสร้าง Halls of Valor: Prime Designate Odyn โกรธแค้นการแต่งตั้ง Dragon Aspects เพราะดูแคลนสิ่งมีชีวิตพื้นถิ่นและยืนกรานว่า "life is chaos" เมื่อแพ้มติของ Keepers ส่วนใหญ่ Odyn จึงแยกตัวและสั่งให้ Helya (จอมเวท Titan-forged เปรียบเสมือนบุตรสาวบุญธรรม) ยกปีกอาคาร Ulduar ขึ้นฟ้าเป็น Halls of Valor เพื่อสร้างทัพนักรบอมตะ Valarjar จากวิญญาณ Vrykul ผู้กล้า เมื่อ Helya คัดค้านหน้าที่นำวิญญาณข้ามมาจาก Shadowlands ทาง Odyn จึงทำลายร่างเดิมและบังคับเปลี่ยนเธอเป็น Val\'kyr ตนแรก พร้อมร่ายอาคมพันธนาการเจตจำนง ปลูกฝังความแค้นลึกที่ Loken จะใช้ประโยชน์ในเวลาต่อมา',
        ],
        table: {
          caption: 'ทำเนียบ 5 Dragon Aspects ผู้พิทักษ์อาเซรอธ',
          headers: [
            'Dragon Aspect',
            'ฝูงมังกร',
            'ไททันผู้มอบพลัง',
            'ขอบเขตอำนาจและหน้าที่พิทักษ์',
          ],
          rows: [
            [
              'Nozdormu',
              'Bronze (ทองแดง)',
              "Aman'Thul",
              'พลังแห่งกาลเวลา เพื่อเฝ้าระวังและปกป้องความสมบูรณ์ของเส้นเวลา',
            ],
            [
              'Alexstrasza',
              'Red (แดง)',
              'Eonar',
              'พลังแห่งชีวิต เพื่อคุ้มครองสิ่งมีชีวิตทั้งปวง (รับสมญา Life-Binder)',
            ],
            [
              'Ysera',
              'Green (เขียว)',
              'Eonar',
              'พลังแห่งธรรมชาติและมิติ Emerald Dream',
            ],
            [
              'Malygos',
              'Blue (น้ำเงิน)',
              'Norgannon',
              'พลังแห่งเวทมนตร์และศาสตร์ Arcane',
            ],
            [
              'Neltharion',
              'Black (ดำ)',
              "Khaz'goroth",
              'อำนาจเหนือผืนดินและห้วงลึกใต้พิภพ (ภายหลังกลายเป็น Deathwing)',
            ],
          ],
        },
      },
      {
        heading: '5. การทรยศของ Keeper Loken คำสาป Curse of Flesh และการสละชีพของ Tyr ณ Tirisfal',
        lead: 'เสียงกระซิบของ Yogg-Saron จากใต้คุก Ulduar ทำลายความสามัคคีของเหล่า Keepers จากภายใน นำไปสู่คำสาปเลือดเนื้อและการอพยพครั้งประวัติศาสตร์ลงสู่แดนใต้:',
        points: [
          'โศกนาฏกรรมของ Sif และ Thorim กับการรัฐประหารใน Ulduar: หลัง Odyn จากไป Loken (น้องชายของ Thorim ผู้รับพลังจาก Norgannon) ขึ้นเป็น Prime Designate แทน (หมายเหตุลำดับเวลา: เอกสารชุดหนึ่งระบุว่าเขาเป็นทันทีเมื่อ Odyn ออกไป ขณะที่อีกชุดชี้ว่าเขาสถาปนาตนสมบูรณ์หลัง Helya ขัง Odyn แล้ว) Yogg-Saron กระซิบปลุกปั่นความปรารถนาในตัว Loken ต่อ Sif (สตรี Vrykul น้ำแข็งภรรยาของ Thorim) จน Loken พลั้งมือสังหารเธอและใช้ภาพลวงตาป้ายความผิดให้เหล่ายักษ์น้ำแข็ง จุดชนวนสงครามระหว่างทัพยักษ์พายุของ Thorim กับยักษ์น้ำแข็งของ Hodir รวมถึง Winterskorn War (จบลงด้วยการที่ Dragon Aspects ผนึกนักรบ Winterskorn หลับใหลในนครสุสาน) จากนั้น Loken สังหารและขัง Mimiron (Mechagnome กู้ประกายวิญญาณใส่ร่างจักรกลได้ทันแต่สติพร่าเลือน) เมื่ออีกฝ่ายสังเกตเห็นสิ่งผิดปกติใน Forge of Wills และสมคบกับ Helya ใช้เวทผนึกแบบเดียวกับ Elemental Plane กักขัง Odyn กับ Valarjar ไว้ใน Halls of Valor ก่อนเข้าคุมอำนาจเหนือ Thorim, Hodir, Freya และ Mimiron ทั้งหมด',
          'คำสาป Curse of Flesh และการขโมย Discs of Norgannon: Yogg-Saron แพร่ Curse of Flesh ลงใน Forge of Wills เปลี่ยนสิ่งมีชีวิตโลหะและศิลาเป็นสิ่งมีชีวิตเลือดเนื้อที่เสื่อมสลายได้ตลอดหลายพันปี ได้แก่ Earthen เป็น Dwarves (Stone Troggs เป็น Troggs), Mechagnomes เป็น Gnomes, Mogu แปรสภาพเป็นเนื้อหนังตกใต้อารมณ์โลภโกรธหลง (ก่อน Lei Shen ค้นพบวิธีย้อนคำสาป), Vrykul ให้กำเนิดทารกตัวเล็กอ่อนแอจนพัฒนาเป็น Humans และ Vrykul อีกกลุ่มที่พึ่งวิญญาณมืดกลายเป็น Kvaldir ด้าน Keeper Tyr เป็นผู้เดียวทางเหนือที่รู้ทันแผนชั่ว จึงชักชวน Archaedas, Ironaya และ Watcher Jotun พร้อม Earthen, Mechagnomes และ Vrykul ลอบเข้า Ulduar Tyr ล่อความสนใจ Loken ขณะ Archaedas กับ Ironaya ชิงแผ่นจารึกประวัติศาสตร์ Discs of Norgannon หลบหนี ส่วน Watcher Jotun ยอมสละตนขวางทางจนถูก Loken สาปด้วยพลัง Yogg-Saron ให้เร่ร่อนโจมตีพันธมิตรของ Tyr ไปชั่วนิรันดร์',
          'การสละชีพ 6 วันของ Keeper Tyr ณ Tirisfal: Loken ส่งขุนพล C\'Thraxxi สองตนคือ Zakajz และ Kith\'ix (หมายเหตุ: ชุดหลักฐานที่ตรวจสอบระบุเพียงชื่อ Zakajz โดยไม่ปรากฏฉายา "Zakajz the Corruptor") ออกไล่ล่าโดยทั้งคู่ยอมทำตามคำสั่งเพราะสัมผัสได้ถึง Yogg-Saron ในจิตใจของ Loken เมื่อไล่ทัน ณ ทุ่งหญ้าทางใต้ของ Ulduar Tyr ยืนหยัดต้านทานทั้งสองตนเพียงลำพังนานถึง 6 วันเพื่อให้ Archaedas, Ironaya และ Earthen พา Discs of Norgannon หนีลงสู่ Uldaman นิมิตใน Dragonflight (10.1.5) เผยว่า Zakajz ใช้ Void ฉายภาพอนาคตอันเสื่อมทรามของ Aspects เพื่อทำลายขวัญ แต่ Tyr ยืนหยัดด้วยความหวังในสิ่งมีชีวิตเลือดเนื้อ ก่อนระเบิดพลังศักดิ์สิทธิ์สังหาร Zakajz ร่วงลงทะเลสาบและบาดเจ็บขับไล่ Kith\'ix หนีไปทางตะวันตก Archaedas และ Ironaya พบร่างไร้ลมหายใจของทั้ง Tyr และ Zakajz กลางหลุมอุกกาบาต Ironaya ตั้งชื่อแผ่นดินว่า Tyr\'s Fall (เพี้ยนเสียงเป็น Tirisfal) ชาว Vrykul ที่ปักหลักร่วมสร้าง Tomb of Tyr และ Grave-Prison of Zakajz ใต้ทะเลสาบ พร้อมประดิษฐานสัญลักษณ์ Silver Hand โดยมีภาคี Tyr\'s Guard พิทักษ์เรื่อยมา (ก่อนถูก Twilight\'s Hammer บุกปลุกในยุค Legion จนสุสานถล่มและวีรชนกู้ Silver Hand ออกมา และต่อมาในยุค Dragonflight เหล่า Aspects ใช้ Silver Scale สร้างร่าง Titansteel ใหม่ให้ Tyr ณ Tyrhold จนคืนชีพอีกครั้ง)',
        ],
      },
    ],
    paladinConnection:
      'เหตุการณ์ใน Era 2 คือรากเหง้าทางชีววิทยาและอุดมการณ์ของ Human Paladin ผ่านชาว Vrykul ณ Tirisfal และการตรวจสอบข้อเท็จจริง ณ ช่วงเปิดตัว World of Warcraft: Forever (พ.ย. 2026) กับแคมเปญ Warcraft III Reforged: Forsaken Kingdom เผยให้เห็นเส้นแบ่งสำคัญระหว่างสายธาร Stormwind กับ Bandarion Keep:',
    paladinSections: [
      {
        heading: 'ก. กำเนิดเผ่าพันธุ์มนุษย์จาก Vrykul และศรัทธาสู่ Order of the Silver Hand',
        lead: 'จากคำสั่งสังหารทารกในแดนเหนือ สู่แผ่นดินสุสานของ Tyr และมรดกสองด้านของคำสาปใต้ทะเลสาบ Tirisfal:',
        points: [
          'จากทารก Vrykul ที่ถูกลอบพามาชายฝั่งสู่เผ่าพันธุ์มนุษย์: เมื่อ Curse of Flesh ทำให้ทารก Vrykul ใน Northrend ตัวเล็กและอ่อนแอ King Ymiron สั่งสังหารทารกทั้งหมดและละทิ้งผู้สร้าง ทว่าพ่อแม่ Vrykul จำนวนหนึ่งแอบพาทารกลงเรือข้ามทะเลมาทิ้งไว้ที่ชายฝั่งอันห่างไกลใน Eastern Kingdoms นั่นคือแผ่นดิน Tirisfal ที่ชาว Vrykul รุ่นบรรพบุรุษเฝ้าสุสานของ Tyr มาตั้งแต่ยุคหลังสงคราม Loken ทารกเหล่านั้นเติบโตเป็นเผ่าพันธุ์ Humans โดยสืบสานตำนานความเสียสละและมือเงินของ Tyr เป็นอุดมคติแห่งความยุติธรรม',
          'Silver Hand, Tyr\'s Hand และร่องรอยมืดของ Zakajz: หลายพันปีต่อมา อุดมคติมือเงินของ Tyr หลอมรวมเข้ากับศรัทธาแห่ง Holy Light เมื่อ Archbishop Alonsus Faol และ Uther the Lightbringer ก่อตั้งภาคี Order of the Silver Hand แห่ง Lordaeron และตั้งชื่อเมืองป้อมปราการทางตะวันออกว่า Tyr\'s Hand เพื่อเป็นอนุสรณ์ ขณะเดียวกันมรดกด้านมืดจากซาก Zakajz ใต้ทะเลสาบ Tirisfal ยังคงแผ่อิทธิพล ดังที่บันทึก The Foundation of Quel\'Thalas ระบุว่าเมื่อชาว High Elves ขึ้นฝั่งตั้งค่ายที่ Tirisfal Glades เป็นครั้งแรก หลายคนเกิดอาการคลุ้มคลั่งวิกลจริตจนต้องอพยพหนีขึ้นเหนือ (ยืนยันตาม Canon ยุคใหม่ว่าเกิดจากร่างของ Zakajz ไม่ใช่ Old God ตนที่ 5)',
        ],
      },
      {
        heading: 'ข. ตรวจสอบข้อเท็จจริงใน WoW: Forever และ WC3 Reforged: Forsaken Kingdom (พ.ย. 2026)',
        lead: 'เอกสารการตลาด Blizzard ระบุว่า WoW: Forever (เปิด 4 พ.ย. 2026) ต่อเนื่องจาก WC3 Reforged: Forsaken Kingdom (หรือ Kingdoms of the Forsaken) สู่ช่วงก่อนเหตุการณ์ Molten Core โดยต้องแยกแยะข้อเท็จจริงของสาย Human Paladin และ Forsaken Paladin ให้ชัดเจน 3 ประการ:',
        points: [
          'Garek Bandarion — Forsaken Paladin คนแรก (แยกข้อเท็จจริงจากม็อดแฟนคลับ): ร้านค้าทางการ Battle.net, พอร์ตโฟลิโอหัวหน้าศิลปินตัวละคร 3D ของโครงการ และ NamuWiki ยืนยันตรงกันว่า Garek Bandarion คือตัวเอกครึ่งหลังของแคมเปญ Forsaken Kingdom ในอดีตเขาเป็นร้อยโทและรองผู้บัญชาการราชองครักษ์แห่ง Lordaeron ที่ไล่ล่าผู้ทรยศเข้าไปใน Stratholme ที่ติดโรคระบาดจนสิ้นชีพและฟื้นคืนเป็นกัปตันแห่ง Death Guard (ข้อควรระวัง: รายละเอียดปลีกย่อยในหน้าโมเดลแฟนคลับบน HiveWorkshop ที่ระบุว่า Garek สู้เคียงข้าง Ilastar และสังหาร Baron Rivendare เป็นข้อมูลจากม็อดชุมชนที่ยังไม่มีการยืนยันซ้ำในบันทึกทางการ) ในฉากจบภายใน Naxxramas เมื่อสหายเก่าเข้าควบคุมจิตใจของเขา Garek ได้เพรียกหา Holy Light ทำลายพันธนาการและปกป้อง Undercity จนได้รับการจารึกเป็น Forsaken Paladin คนแรก (ผู้เล่นสังเกตว่าผ้าพันคอปิดแผลที่คอและการฟื้นคืนชีพอาจได้แรงบันดาลใจจาก Beric Dondarrion และเหตุระเบิด Naxxramas ที่ไม่พบศพยังเป็นคำถามว่าเขาจะปรากฏตัวใน Forever หรือไม่)',
          'Danitha Morr และ Bandarion Keep (ฝ่าย Horde) vs Human Paladin (Stormwind): คู่มือผู้เล่นหลายสำนัก (ConquestCapped, KingBoost, Zockify) และชุมชนยืนยันว่า Danitha Morr และ Bandarion Keep เป็นศูนย์กลางของ Forsaken Paladin ฝ่าย Horde มิใช่ Human Paladin ป้อมนี้ตั้งใน Whispering Wood ทางตะวันตกของ Tirisfal Glades เหนือทะเลสาบ เดิมเป็นฐาน Dawn\'s Watch ของ Argent Dawn ก่อนถอนตัวไป Plaguelands Danitha Morr จึงเปลี่ยนชื่อเป็น Bandarion Keep เพื่อเป็นเกียรติแก่ Garek และปฏิเสธข้อเสนอเข้าร่วม Argent Dawn ของ Leonid Barthalomew (ตัวแทนจาก Tyrosus) เพราะยังมองชาว Forsaken ว่าเป็นประชาชน Lordaeron ที่พาลาดินเคยสาบานปกป้อง แม้ชาว Forsaken ส่วนใหญ่จะหวาดระแวงผู้ใช้แสงก็ตาม ในทางกลับกัน สายธาร Human Paladin ใน WoW: Forever ยังคงยึดมั่นใน Order of the Silver Hand ฝ่าย Alliance ผ่าน Stormwind และ Cathedral of Light ภายใต้การนำของ Lord Grayson Shadowbreaker และ Duthorian Rall โดยไม่เชื่อมโยงทางเนื้อเรื่องเข้ากับ Bandarion Keep',
          'สุสานของ Tyr, Zakajz และเมืองใหม่ Shadowvale ใกล้ Tyr\'s Rest: บันทึกสำรวจของชุมชนบน r/warcraftlore ระบุว่าใน WoW: Forever ยังไม่มีทางเข้าสุสานของ Tyr ปรากฏใต้ทะเลสาบเลยแม้แต่บานประตูที่ปิดตาย อย่างไรก็ดี ทางตะวันตกเฉียงใต้ของ Bandarion Keep ใกล้เขต Tyr\'s Rest มีเมืองใหม่ของ Lordaeron ชื่อ Shadowvale ถูกยึดครองโดยกลุ่ม The Tarnished (อดีต Scarlet Crusade ที่กลายเป็นอันเดดแต่ยังคลั่งศาสนา นำโดย Rudolph Gelhardt ผู้สวมเกราะคล้ายฝ่าย Alliance) ชาวเมืองมีประวัติปรุงยาต้องห้าม "Whispering elixir" จากสมุนไพรท้องถิ่นท่ามกลางข่าวลือแผ่นดินต้องคำสาป และภายในห้องใต้ดินขนาดใหญ่ยังพบผลึกเรืองแสงประหลาด เสียงกระซิบ (Whisper) กลิ่นอาย Old Gods และเศษผลึกจาก Naxxramas ที่ Cult of the Damned ลักลอบนำมาซ่อนไว้ นักวิเคราะห์ชุมชนจึงตีความว่าเสียงกระซิบใน Shadowvale ใกล้ Tyr\'s Rest เป็นการบอกใบ้เชิงบรรยากาศถึงซาก Zakajz และสุสาน Tyr ที่ยังคงปิดตายอยู่เบื้องล่าง',
        ],
        table: {
          caption: 'ตารางตรวจสอบความถูกต้องของข้อมูลและระดับความน่าเชื่อถือของแหล่งอ้างอิง',
          headers: [
            'ประเด็นที่ตรวจสอบ',
            'ผลการตรวจสอบความถูกต้อง',
            'แหล่งอ้างอิงและระดับความน่าเชื่อถือ',
            'ข้อสังเกตและเงื่อนไขทางหลักฐาน',
          ],
          rows: [
            [
              'Old Gods มี 4 ตน และสิ่งชั่วร้ายใต้ Tirisfal คือ Zakajz',
              'ยืนยันตาม Canon ยุคใหม่',
              'Chronicle Vol. 1, Wowpedia, บันทึกผู้วิเคราะห์ตำนาน (เชื่อถือได้สูง)',
              'หักล้างทฤษฎียุคเก่าก่อน Chronicle ที่เคยคาดว่าใต้ Tirisfal หรือ Duskwood มี Old God ตนที่ 5',
            ],
            [
              'สถานะ Aesir/Vanir และเครือญาติ Aman\'Thul กับ Eonar',
              'ถูกปรับแก้แล้ว (Retcon)',
              'Warcraft RPG / BlizzPlanet เทียบกับ Chronicle (ต้องระมัดระวัง)',
              'ตำรา Warcraft RPG เดิมให้ Aman\'Thul เป็นพี่ชาย Sargeras และสามี Eonar แต่ Chronicle ยกเลิกไปแล้ว',
            ],
            [
              'ลำดับชั้น First Ones กับมุมมองใน Chronicle Vol. 4',
              'ยังเป็นประเด็นเปิดกว้างใน Lore',
              'Shadowlands / Grimoire vs Chronicle Vol. 4 และ Uldaman',
              'Chronicle Vol. 4 มอง First Ones เป็นตำนานท้องถิ่นจากมุมมองไททัน แต่หนังสือใน Uldaman ยังกล่าวถึงของขวัญจาก First Ones',
            ],
            [
              'Galakrond เกิดจากการทดลอง Order ของ Keeper Tyr',
              'ยืนยันในเนื้อเรื่องยุค Dragonflight',
              'Uldaman: Tyr\'s Legacy, Namuwiki (ทางการยุคใหม่)',
              'ส่วนทฤษฎีว่า Galakrond ใช้ธาตุ Decay หรือเกี่ยวข้องกับ Yogg-Saron ยังเป็นข้อสันนิษฐานของชุมชน',
            ],
            [
              'ฉายา "Zakajz the Corruptor"',
              'ไม่พบฉายานี้ในชุดหลักฐานที่ตรวจสอบ',
              'Wowpedia, Namuwiki, บันทึกตำนาน',
              'แหล่งอ้างอิงทั้งหมดระบุเพียงชื่อ Zakajz (หรือตัวสะกด Zakazj/Zakaiz) ในฐานะขุนพล C\'Thraxxi',
            ],
            [
              'Garek Bandarion คือ Forsaken Paladin คนแรก',
              'ยืนยันตามหลักฐานทางการ (พ.ย. 2026)',
              'ร้านค้า Battle.net ทางการ, ArtStation ศิลปินโครงการ Blizzard, คู่มือ WoW: Forever',
              'รายละเอียดเรื่องต่อสู้เคียงข้าง Ilastar และสังหาร Rivendare มาจากหน้าม็อดแฟนคลับใน HiveWorkshop เท่านั้น',
            ],
            [
              'Danitha Morr และ Bandarion Keep เป็นเนื้อหา Human Paladin',
              'ไม่ถูกต้อง (คลาดเคลื่อน)',
              'คู่มือเกมหลายสำนัก (ConquestCapped, Kingboost, Zockify) และ Reddit',
              'ทั้งคู่สังกัด Forsaken Paladin (Horde) ส่วน Human Paladin ยังยึดฐานใน Stormwind และ Cathedral of Light',
            ],
            [
              'ความเชื่อมโยงกับสุสานของ Tyr และ Zakajz ใน WoW: Forever',
              'ยืนยันเฉพาะจากบันทึกผู้เล่น (สุสานยังปิดตาย)',
              'กระทู้บันทึก Lore บน Reddit (r/warcraftlore) และคู่มือ Kingboost (หลักฐานระดับชุมชน)',
              'ไม่มีทางเข้าสุสานของ Tyr ใต้ทะเลสาบใน WoW: Forever พบเพียงเสียงกระซิบและผลึกต้องสาปใน Shadowvale ใกล้ Tyr\'s Rest',
            ],
          ],
        },
        note: 'หมายเหตุการจัดระดับหลักฐาน: ข้อมูลใน Era 2 นี้แยกแยะชัดเจนระหว่าง Canon ทางการ (Chronicle, เนื้อหาทางการ Blizzard, Battle.net), ข้อมูลจากเกมที่ยังอยู่ระหว่างการสำรวจของชุมชนใน WoW: Forever (เช่น เมือง Shadowvale ใกล้ Tyr\'s Rest) และข้อมูลดัดแปลงนอกระบบทางการ (เช่น ม็อด HiveWorkshop) เพื่อความเที่ยงตรงทางประวัติศาสตร์',
      },
    ],
  },
  {
    id: 'era_3',
    eraNumber: 3,
    timeframe: 'ราว 16,000 – 10,000 BDP (ต่อเนื่องหลัง Sundering สู่ ~7,300 BDP)',
    shortTitle: 'Ancient Kalimdor',
    title: 'ยุคที่ 3: Ancient Kalimdor มหาสงคราม War of the Ancients และสายธารสู่ WoW: Forever',
    englishTitle: 'Ancient Kalimdor, War of the Ancients & Roots of Skyborne / Silver Hand',
    keyFigures: [
      'Queen Azshara',
      'Malfurion Stormrage',
      'Tyrande Whisperwind',
      'Illidan Stormrage',
      'Jarod Shadowsong',
      'Neltharion (Deathwing)',
      "Kith'ix",
      'Xavius',
      "Dath'Remar Sunstrider",
      'Broxigar',
      'Orweyna',
    ],
    summary:
      'การสังเคราะห์และตรวจสอบความถูกต้องของ Era 3 (ราว 16,000–10,000 BDP): แยกเหตุการณ์ War of the Scaleborn (~20,000 BDP) ออกอย่างชัดเจน, กำเนิดเผ่า Trolls และสงคราม Aqir and Troll War หลังอสูร Kith\'ix หนีจากมือ Tyr, วิวัฒนาการ Dark Trolls สู่ Kaldorei และสายแยก Haranir, มหาสงคราม War of the Ancients กับคณะย้อนเวลา Broxigar–Rhonin–Krasus และการปรับแก้พลัง Old Gods ใน Chronicle, มหาวิบัติ The Great Sundering สู่ยุคใหม่ (Dragon Isles, Khaz Algar/Beledar), การเนรเทศ Highborne (~7,300 BDP) สู่ Quel\'Thalas กับ Arathor เทียบกับการแยกสายของ Skyborne (Shen\'dorei) และบทบาทเชื่อมโยงสู่ Human Paladin, Tyr\'s Guard และขุมกำลังใน World of Warcraft: Forever (2026)',
    paragraphs: [
      'การตรวจสอบประวัติศาสตร์ของจักรวาล Warcraft ยุคที่ 3 (Era 3: ราว 16,000–10,000 BDP) ตั้งแต่กำเนิดทวีป Ancient Kalimdor จนถึงมหาสงคราม War of the Ancients และการแตกแยกสู่ยุคใหม่ เผยให้เห็นความเปลี่ยนแปลงเชิงโครงสร้างของเรื่องเล่าที่ซ้อนทับกันระหว่างพงศาวดาร World of Warcraft: Chronicle Volume 1, นิยายไตรภาค War of the Ancients Trilogy, การปรับแก้และขยายปมประวัติศาสตร์ในภาคเสริม Dragonflight กับ The War Within ตลอดจนการต่อยอดสู่โลกของ World of Warcraft: Forever (ซึ่งดำเนินเรื่องต่อจากแคมเปญ Warcraft III: Reforged: Forsaken Kingdom) จากการสอบทานข้อมูลทั้งหมด พบจุดคลาดเคลื่อนสำคัญที่ต้องแยกแยะ ได้แก่ เหตุการณ์ War of the Scaleborn ที่เกิดขึ้นจริงราว 20,000 BDP ก่อนยุครุ่งเรืองของเผ่า Trolls ถึงสี่พันปี, ความแตกต่างระหว่างเส้นเวลาดั้งเดิมใน Chronicle Vol. 1 กับคณะย้อนเวลาในฉบับนิยาย, การปรับระดับพลัง Old Gods ให้ด้อยกว่าไททัน และการแยกสายวิวัฒนาการของ Haranir กับ Skyborne ออกจาก High Elves แห่ง Quel\'Thalas — ทั้งนี้ เส้นเรื่องไม่ได้จบลงที่มหาวิบัติ The Great Sundering หากแต่แตกเป็นสองสายธารที่มาบรรจบกันใน WoW: Forever (สายการสละชีพของ Tyr ใน Tirisfal ที่ปลุก Kith\'ix และฝังราก Silver Hand กับสายการแตกแขนงของ Highborne สู่ Quel\'Thalas และ Skyborne) โดยรายงานฉบับนี้ระบุขอบเขตข้อเท็จจริงที่ยืนยันได้พร้อมชี้แจงช่องว่างของหลักฐานช่วงรอยต่อหลัง Sundering อย่างตรงไปตรงมา',
    ],
    sections: [
      {
        heading: '1. กรอบศักราช บริบทจักรวาล และเหตุการณ์ก่อนยุคที่ 3 (แยก War of the Scaleborn ~20,000 BDP)',
        lead: 'การวางลำดับเหตุการณ์ตั้งแต่กำเนิดจักรวาล การจัดระเบียบของ Pantheon จนถึง War of the Scaleborn และการสละชีพของ Keeper Tyr เป็นเงื่อนไขสำคัญก่อนเข้าสู่ยุค Trolls และ Ancient Kalimdor:',
        points: [
          'กรอบศักราชและข้อถกเถียงเรื่อง First Ones / Old Gods: ไทม์ไลน์มาตรฐานใน Chronicle ใช้ระบบ BDP/ADP ยึดการเปิด Dark Portal เป็นปีที่ 0 แทน King\'s Calendar เดิม โดยยุค Ancient Kalimdor ครอบคลุมราว 16,000–10,000 BDP (แม้สรุปชุมชนอย่าง WoW Lore TL;DR จะจัดบทที่ 2 ต่อเนื่องไปถึงราว 9,400 BDP) ก่อนหน้านั้น Light ปะทะ Void ก่อเกิด Great Dark Beyond และ Twisting Nether ด้านประเด็น First Ones ใน Shadowlands ทาง Chronicle Vol. 4 ตีความว่าเป็นตำนานท้องถิ่นของ Shadowlands แต่ผู้เล่นส่วนหนึ่งแย้งว่า Chronicle เขียนจากมุมมองไททันขณะที่บันทึกใน Uldaman ยังกล่าวถึงของขวัญจาก First Ones แก่ไททัน ส่วนบนอาเซรอธ Chronicle Vol. 1 จำกัดจำนวน Old Gods ของ Black Empire ไว้ตาม Canon ที่ 4 ตน (Y\'Shaarj, C\'Thun, Yogg-Saron, N\'Zoth) เพื่อยุติความสับสนยุคเก่า',
          'ลำดับที่ถูกต้องของ Pantheon, Elun\'Ahir และโศกนาฏกรรม Nihilam: หลัง Sargeras แยกตัวไปตั้ง Burning Legion ทาง Aggramar ค้นพบอาเซรอธและร่วมกับสภาสร้าง Titan-forged และ Keepers ปราบ Black Empire พร้อมเนรเทศ Elemental Lords สู่ Elemental Plane เมื่อ Aman\'Thul กระชาก Y\'Shaarj จนเกิดแผลลึกถึงแกนกลาง พลังอาร์เคนได้พุ่งทะลักเป็น Well of Eternity นอกจากนี้ Dragonflight และ The War Within ยังเผยตำนานต้นไม้โลกต้นแรกนาม Elun\'Ahir ที่ Eonar ปลูกจากกิ่ง G\'Hanir (ของขวัญจาก Elune) แต่ถูก Aman\'Thul ถอนทำลายเพราะมองว่าเป็นความโกลาหล ทว่ารากลึกของมันยังคงแอบหยั่งรากเติบโตใต้พิภพ หลังจัดระเบียบ Ancient Kalimdor และมอบหมายให้ Keepers อัญเชิญพลังแก่ Dragon Aspects ทั้งห้าเรียบร้อยแล้ว คณะ Pantheon จึงอำลาอาเซรอธและไปถูก Sargeras สังหาร ณ ดาว Nihilam (Aggramar สิ้นชีพเป็นรายแรก แต่ Norgannon ร่ายมนตร์ส่งเศษวิญญาณมาสถิตในร่าง Keepers ก่อให้เกิดนิมิตอันสับสนแก่ Ra-den)',
          'War of the Scaleborn (~20,000 BDP) และจุดเริ่มการแปรพักตร์ของ Neltharion: เหตุการณ์นี้เกิดขึ้นก่อนยุครุ่งเรืองของเผ่า Trolls ถึง 4,000 ปี หลัง Prime Designate Odyn ไม่เห็นด้วยกับการตั้ง Dragon Aspects จึงแยกไปสร้าง Halls of Valor และบังคับเปลี่ยน Helya เป็น Val\'kyr ตนแรก กลุ่มมังกรต่อต้านไททันนาม Primal Incarnates (Raszageth, Iridikron, Fyrakk, Vyranoth) จึงโจมตี Forbidden Reach บนหมู่เกาะ Dragon Isles (ซึ่ง Dragonflight ยืนยันว่าแยกออกจากแผ่นดินใหญ่ Ancient Kalimdor อยู่แล้วตั้งแต่ก่อน Great Sundering) ระหว่างศึกนี้ Neltharion แอบสร้างกองทัพ Dracthyr ในห้องทดลอง Aberrus และยอมจำนนต่อเสียงกระซิบของ Old Gods เปิดรับพลัง Void เป็นครั้งแรกเพื่อสยบ Raszageth ก่อนผนึก Dracthyr เข้าสู่ภาวะจำศีลนานเกือบสองหมื่นปีและขังเหล่า Incarnates ไว้ใน Vault of the Incarnates',
          'การทรยศของ Loken และเส้นทางสู่ Tirisfal: หลังการจัดระเบียบ Ulduar ทาง Loken (ภายใต้การชักใยของ Yogg-Saron) ปล่อย Curse of Flesh ลงสู่ Forge of Wills สังหาร Sif จัดฉากฆ่า Mimiron และสมคบกับ Helya กักขัง Odyn ทำให้ Keeper Tyr (ผู้สวมมือเงิน Silver Hand แทนมือที่เสียไปในศึก Galakrond) ร่วมมือกับ Archaedas และ Ironaya ชิง Discs of Norgannon หนีออกจาก Ulduar Loken ส่งอสูร C\'Thraxxi นาม Zakajz และ Kith\'ix ไล่ล่า Tyr ยืนหยัดต้านทานนาน 6 วันในป่าร่มรื่นทางตะวันออกก่อนระเบิดสละชีพสังหาร Zakajz ในแผ่นดินที่ Vrykul ขนานนามว่า Tyr\'s Fall (Tirisfal) ส่วน Kith\'ix บาดเจ็บสาหัสและหลบหนีไปทางตะวันตก',
        ],
      },
      {
        heading: '2. กำเนิดเผ่า Trolls โบราณ, สงคราม Aqir and Troll War และสายแยกของ Haranir',
        lead: 'ต่างจากเผ่าพันธุ์ที่เกิดจาก Curse of Flesh ชาว Trolls คือสิ่งมีชีวิตพื้นเมืองดั้งเดิมของอาเซรอธที่วิวัฒนาการราว 16,000 BDP และกลายเป็นทั้งผู้พิชิตทัพแมลง Aqir และบรรพชนของเผ่าพันธุ์เอลฟ์:',
        points: [
          'Zandalari และจักรวรรดิมหาอำนาจของเผ่า Trolls (~16,000 BDP): ชนเผ่าทรงอำนาจกลุ่มแรกตั้งรกรากบนเทือกเขาสูงทางใต้ของ Ancient Kalimdor อันเต็มไปด้วยจิตวิญญาณ Loa (ซึ่ง Chronicle Vol. 1 ยืนยันว่าเป็นสิ่งมีชีวิตกลุ่มเดียวกับ Ancients หรือ Wild Gods ของ Night Elves) พวกเขาสถาปนานคร Zuldazar ในนาม Zandalari ทำหน้าที่เป็นปราชญ์และศูนย์ศรัทธาโดยไม่รวมศูนย์อำนาจเผด็จการ จึงเกิดเผ่าแยกย่อยออกไปขยายอำนาจ ได้แก่ Amani (Forest Trolls), Gurubashi (Jungle Trolls) และ Drakkari (Ice Trolls) ทั้งนี้ในยุคหลังต่อมา Zandalari ยังจับ Goblins บนเกาะในอาณัติเป็นทาสขุดเหมืองอย่างโหดร้ายจนชาว Goblins ปลดแอกตนเองได้สำเร็จราว 100 BDP',
          'สงคราม Aqir and Troll War และชะตากรรมของ Kith\'ix: เมื่อ Trolls กลุ่มหนึ่งบังเอิญปลุกอสูร C\'Thrax นาม Kith\'ix ที่หนีจาก Tyr มาซ่อนตัวทางตะวันตกให้ตื่นขึ้น Kith\'ix ได้ระดมทัพแมลง Aqir แห่ง Azj\'Aqir ออกกวาดล้างชนเผ่า Trolls จนชาว Zandalari ต้องรวมทุกเผ่าเข้าด้วยกันในนาม Empire of Zul ร่วมมือกับเหล่า Loa สร้างบาดแผลฉกรรจ์ให้ Kith\'ix แล้วส่ง Amani, Gurubashi และ Drakkari ออกไล่ล่าตั้งถิ่นฐานถาวร เผ่า Amani แกะรอยเข้าป่าลึกทางตะวันออกเฉียงเหนือและสละชีวิตประชากรเกือบทั้งเผ่าเพื่อสังหาร Kith\'ix ลงได้ ก่อนสถาปนานครวิหาร Zul\'Aman เหนือจุดที่มันสิ้นใจเป็น Amani Empire ด้าน Gurubashi ครองแดนใต้ตั้ง Gurubashi Empire ที่ Zul\'Gurub (Stranglethorn Vale ก่อนแตกเป็น Darkspear และ Sandfury หลัง Sundering)',
          'การแตกสายของ Aqir และปริศนา Kaheti Nerubians: ทัพ Azj\'Aqir ที่แตกพ่ายหนีไปซ่อนตัวตามขอบทวีป กลายเป็น Qiraji (ทางใต้), Nerubians (ทางเหนือใกล้อิทธิพล Yogg-Saron) และ Mantid แห่ง Manti\'vess (ทางตะวันออกเฉียงใต้สู่ซากพลัง Y\'Shaarj) แม้เหตุการณ์ยุค Battle for Azeroth จะเผยว่ามี Aqir สายพันธุ์ดั้งเดิมรอดชีวิตใต้ดินและหวนคืนในทัพ N\'Zoth ด้าน The War Within เปิดเผยอาณาจักรใต้ดิน Azj-Kahet แห่ง Khaz Algar (ปกครองโดย Queen Neferess สู่ Queen Ansurek) ซึ่งชาว Kaheti Nerubians เคยมีไมตรีกับ King Anub\'arak แห่ง Azjol-Nerub แต่รังเกียจการบูชา Old Gods อย่างรุนแรง ต่างจาก Mantid และ Qiraji ที่ยอมพลีชีพเป็นอาหารและทาส ทั้งนี้ภาพความทรงจำของ Azeroth และจิตรกรรมใน Transformatory ที่ปรากฏร่างคล้าย Nerubian ตั้งแต่ยุค Black Empire ยังก่อให้เกิดข้อถกเถียงว่าเป็นการปรับแก้ (retcon) ให้เก่าแก่ขึ้นหรือเป็นเพียงสรีระแมงมุมของ Aqir บรรพบุรุษ',
          'วิวัฒนาการ Dark Trolls สู่ Kaldorei (~15,000 BDP) และสายแยกของ Haranir: ราว 15,000 BDP Dark Trolls จากถ้ำใต้ Mount Hyjal อพยพสู่ฝั่ง Well of Eternity พลังอาร์เคนเปลี่ยนพวกเขาให้สง่างามและเป็นอมตะในนาม Kaldorei ("Children of the Stars") หรือ Night Elves พร้อมละทิ้ง Loa หันมาบูชาเทพีแห่งดวงจันทร์ Elune (โดยเชื่อว่าเทพีหลับใหลใน Well of Eternity ยามกลางวัน) ต่อมาข้อมูล Alpha ของดินแดน Harandar ใน The War Within เปิดเผยเผ่าสันโดษ Haranir (เช่น Orweyna) ที่อ้างตนเป็นบรรพบุรุษยุคแรกเริ่ม (proto-Dark Trolls) ซึ่งซ่อนตัวใต้ Mount Hyjal มาตั้งแต่ยุค Ordering สมัย Freya กับ Wild Gods และเรียนรู้ศาสตร์ Druid ตั้งแต่นั้น พวกเขามอง Trolls อื่นเป็น "lesser trollkind" และเล่าว่าเผ่าเคยแยกเป็นสองสาย สายหนึ่งเงยหน้าบูชาดวงจันทร์และดวงดาว (กลายเป็น Dark Trolls และ Kaldorei) อีกสายได้ยินเสียงเพรียกของโลก (Radiant Song) จึงตามรากลึกของ Elun\'Ahir ลงใต้พิภพเป็น Haranir นักวิเคราะห์ชี้ว่าแม้ Well of Eternity และ Alndust ต่างมาจากเลือดของ Azeroth แต่ Kaldorei ถูกหล่อหลอมด้วย Elune ผสานอาร์เคนเข้มข้น ขณะที่ Haranir ผูกพันโดยตรงกับ World-soul และรากของ Elun\'Ahir',
        ],
      },
      {
        heading: '3. จักรวรรดิของ Queen Azshara, มหาสงคราม War of the Ancients และการตรวจสอบข้อมูล',
        lead: 'ความรุ่งเรืองสูงสุดของจักรวรรดิ Kaldorei นำไปสู่การรุกรานของ Burning Legion ครั้งแรก และความแตกต่างสำคัญระหว่างบันทึกฉบับพงศาวดารกับนิยายไตรภาคและภาคเสริมสมัยใหม่:',
        points: [
          'Queen Azshara, Highborne และศูนย์กลาง Eldre\'Thalas กับ Suramar: Queen Azshara แห่งมหานคร Zin-Azshari ส่งเสริมให้ชนชั้นสูง Highborne ศึกษาพลังงานจาก Well of Eternity จนครองศาสตร์ Arcane มหาศาลและบดขยี้อำนาจของ Amani Empire ให้ถอยร่นเข้าป่าลึก ทว่าการใช้เวทอย่างฟุ่มเฟือยได้ดึงดูดสายตาของ Sargeras ข้าม Great Dark Beyond และ Twisting Nether นอกจากนี้ยังมีศูนย์กลาง Highborne สำคัญอื่นก่อนสงคราม ได้แก่ กลุ่ม Shen\'dralar ที่ย้ายไปตั้งนคร Eldre\'Thalas (Dire Maul) ตั้งแต่ราว 12,000 BDP และนคร Suramar ซึ่งกางม่านพลังปิดเมืองเอาตัวรอดในช่วงมหาวิบัติ (แม้ Shandris Feathermoon มองว่าเป็นการทอดทิ้งชาว Kaldorei แต่ Thalyssra แห่ง Nightborne ยืนยันว่าชาว Suramar ลุกฮือต้าน Azshara เช่นกันและเป็นผู้สืบสานความก้าวหน้าทางเวทมนตร์ของ Kaldorei อย่างต่อเนื่อง)',
          'จุดเริ่มต้น War of the Ancients (~10,000 BDP) และ Kaldorei Resistance: Xavius ที่ปรึกษาคนสนิทของ Azshara เป็น Highborne คนแรกที่ได้ยินเสียงกระซิบของ Sargeras และดัดแปลง Well of Eternity เป็นประตูมิติเชื่อม Zin-Azshari ให้ทัพ Burning Legion นำโดย Archimonde และ Mannoroth (รวมถึงทัพปีศาจจาก Nihilam ผ่านประตูที่ Balaadur เปิด ณ Black Rook Hold) บุกสังหารหมู่ชาว Night Elves และเมื่อ Xavius ปิดกั้นพลังจากบ่อน้ำ ทาง Malfurion Stormrage จึงต่อสู้กับ Xavius ใน Emerald Dream จนสังหารเขาได้ ก่อนที่ Sargeras จะชุบชีวิต Xavius เป็น Satyr ตนแรก ด้านฝ่ายต่อต้าน Kaldorei Resistance ก่อตั้งโดย Lord Kur\'talos Ravencrest (แต่งตั้ง Illidan Stormrage คุมหน่วย Moon Guard) ก่อน Ravencrest ถูกลอบสังหารโดย Kelorn Nightblade ตามคำสั่ง Varo\'then และผู้รับช่วงอย่าง Desdel Stareye เสียชีวิตจากความประมาท ทำให้ Jarod Shadowsong ก้าวขึ้นนำแนวร่วมข้ามเผ่าพันธุ์ ทั้ง Night Elves, Earthen (Dungard Ironcutter), Mountain Tauren (Huln Highmountain), Furbolgs (Unng Ak) และ Wild Gods นำโดยกึ่งเทพ Cenarius (พร้อม Malorne, Ursoc, Ursol, Agamaggan, Aviana และ Ashamane ซึ่งหลายองค์พลีชีพ) ขณะที่ Tyrande Whisperwind สืบทอดตำแหน่งผู้นำ Sisterhood of Elune ต่อจาก Dejahna และเคยได้รับการช่วยเหลือจากกลุ่ม Highborne ผู้กลับใจนำโดย Dath\'Remar Sunstrider',
          'Dragon Soul, ความจริงเบื้องหลัง Deathwing และบทบาทของ Illidan: Alexstrasza และ Neltharion ร่วมสร้างจานทองคำ Dragon Soul (ต่อมาเรียก Demon Soul) ก่อนที่ Neltharion จะทรยศใช้มันถล่ม Blue Dragonflight ของ Malygos จนแทบสูญพันธุ์ในฐานะ Deathwing โดย Lore ใน Dragonflight ยืนยันว่าเขาไม่ได้เพิ่งคลั่งตอนนั้น แต่ยอมรับพลัง Void มาตั้งแต่ War of the Scaleborn (~20,000 BDP) และบังคับพวก Drogbar ทดลองหลอมแร่ธาตุอย่างน้อย 50 ครั้งจนได้ Dragon Soul ต่อมา Malfurion ชิงจานพลังคืนได้ก่อนถูก Varo\'then และ Illidan ช่วงชิง ด้าน Illidan แม้ถูก Sargeras เผาทำลายดวงตาแทนที่ด้วยเนตรปีศาจและต่อสู้กับการเสพติด Arcane แต่เขาก็แกล้งสวามิภักดิ์เพื่อชิง Dragon Soul, สังหาร Satyr นาม Peroth\'arn ร่วมกับผู้ย้อนเวลา, ปิดประตูมิติย่อย และตรึงกำลัง Mannoroth ริมชายฝั่งบ่อน้ำเพื่อเปิดทางให้ Malfurion กับ Tyrande พลิกกลับประตูมิติ',
          'การตรวจสอบคณะย้อนเวลา (Broxigar, Rhonin, Krasus) และระดับพลังใน Chronicle: ในนิยายไตรภาค War of the Ancients จอมเวท Rhonin, มังกรแดง Korialstrasz (Krasus) และนักรบออร์ค Broxigar (พี่ชาย Varok Saurfang) ถูก Nozdormu ส่งย้อนเวลามาหยุดแผน Old Gods โดย Broxigar กระโดดเข้าประตูมิติ Well of Eternity สังหารทัพปีศาจเป็นภูเขาเลากาและใช้ขวานวิเศษฟันสร้างบาดแผลเล็กๆ ให้แก่ Sargeras ได้สำเร็จเป็นมอร์ทัลเพียงผู้เดียวก่อนสิ้นใจ เหตุที่ Chronicle Vol. 1 ไม่เอ่ยถึงทั้งสามคนเนื่องจากเล่าตาม "เส้นเวลาดั้งเดิมก่อนการแทรกแซงกาลเวลา" ทว่าเนื้อเรื่องทางการใน Cataclysm (การยืม Dragon Soul) และ Legion (ภาพนิมิตการสู้ของ Broxigar ณ Black Rook Hold) ยังคงรับรองคณะย้อนเวลาไว้ในเส้นเวลาหลักปัจจุบัน นอกจากนี้ Chronicle ยังปรับแก้ (Retcon) เนื้อหาจากไตรภาคนิยายที่เคยสื่อราวกับ Old Gods เหนือกว่า Sargeras ให้ Titans มีพลังระดับดวงดาวที่เหนือกว่า Old Gods อย่างเทียบกันไม่ได้',
        ],
        table: {
          caption: 'ตารางตรวจสอบความถูกต้องทางประวัติศาสตร์และจุด Retcon สำคัญใน Era 3',
          headers: [
            'ประเด็นทางประวัติศาสตร์',
            'ความเข้าใจเดิมหรือความขัดแย้งในเอกสาร',
            'ผลการตรวจสอบความถูกต้องตาม Canon และ Lore สมัยใหม่',
            'หมายเหตุหลักฐาน',
          ],
          rows: [
            [
              'จุดเริ่มการแปรพักตร์ของ Neltharion',
              'เข้าใจว่าเพิ่งถูก Old Gods ครอบงำตอนสร้าง Dragon Soul ช่วง 10,000 BDP',
              'ยอมรับพลัง Void ครั้งแรกตั้งแต่ War of the Scaleborn (~20,000 BDP) เพื่อปราบ Raszageth และทดลองหลอมแร่กับ Drogbar อย่างน้อย 50 ครั้งจนได้ Dragon Soul',
              'ยืนยันใน Dragonflight / Wowpedia (War of the Scaleborn)',
            ],
            [
              'ภูมิศาสตร์หมู่เกาะ Dragon Isles',
              'มักเข้าใจว่าแตกออกจากแผ่นดินใหญ่ในช่วง Great Sundering',
              'แยกตัวออกจากทวีป Ancient Kalimdor ก่อน Great Sundering แล้ว แต่สูญเสียพลังงานเวทหลังมหาวิบัติจนต้องพรางตัวด้วย Beacon of Tyrhold',
              'ยืนยันใน Dragonflight / Wowpedia (Dragon Isles)',
            ],
            [
              'คณะย้อนเวลา (Broxigar, Rhonin, Krasus)',
              'ถูกตั้งข้อสงสัยว่าถูกลบจาก Canon เพราะไม่ปรากฏใน Chronicle Vol. 1',
              'Chronicle Vol. 1 เล่าเส้นเวลาดั้งเดิมก่อนการแทรกแซงเวลา แต่เนื้อเรื่องใน Cataclysm และ Legion ยังคงรับรองบทบาทของคณะย้อนเวลาและบาดแผลของ Sargeras',
              'ยืนยันใน Cataclysm, Legion (Black Rook Hold) และชุมชน Lore',
            ],
            [
              'ระดับพลังของ Old Gods เทียบกับ Sargeras',
              'ไตรภาคนิยาย War of the Ancients สื่อว่า Old Gods เหนือกว่า Sargeras',
              'ถูก Retcon ในยุค Chronicle ให้ Titans เป็นขุมพลังขนาดดวงดาวที่เหนือกว่า Old Gods อย่างมหาศาล',
              'World of Warcraft: Chronicle Vol. 1 / TV Tropes',
            ],
            [
              'ต้นกำเนิด Dark Trolls และ Night Elves',
              'เชื่อว่า Dark Trolls เป็นบรรพบุรุษตรงเพียงสายเดียวของ Night Elves',
              'The War Within เพิ่มสายพันธุ์ Haranir ผู้สืบสาย proto-Dark Trolls ใต้ Mount Hyjal ที่แยกตัวกับกลุ่มผู้บูชาดวงจันทร์ซึ่งกลายเป็น Kaldorei',
              'รายงานเนื้อหา Harandar (Alpha) / r/warcraftlore',
            ],
            [
              'การเปลี่ยนแปลงกายภาพของ High Elves',
              'เคยเชื่อว่า Sunwell เปลี่ยน Highborne ให้ตัวเล็กและผิวซีด',
              'ชุมชน Lore ระบุว่า Chronicle แก้ไขให้เกิดจาก "การตัดขาดจาก Well of Eternity" ส่วน Sunwell เป็นแหล่งพลังใหม่ที่สร้างความเสพติดรายวัน',
              'World of Warcraft: Chronicle / ชุมชน Lore',
            ],
            [
              'ที่มาของเผ่า Skyborne ใน WoW: Forever',
              'มักถูกเรียกเหมารวมว่าเป็น "High Elves" แบบเดียวกับ Quel\'Thalas',
              'เป็น Shen\'dorei เชื้อสาย Shen\'dralar Highborne แห่ง Eldre\'Thalas ไม่ใช่ Thalassian High Elves (ยังมีข้อขัดแย้งปีแยกตัวระหว่าง 7,300 BDP กับ 10,000 ปีก่อน)',
              'Icy Veins vs วิดีโอเปิดตัวทางการ Skyborne (r/wowforever)',
            ],
          ],
        },
      },
      {
        heading: '4. มหาวิบัติ The Great Sundering, การเนรเทศ Highborne (7,300 BDP) และสายธารสู่ยุคใหม่',
        lead: 'แรงระเบิดยุบตัวของ Well of Eternity ฉีกทวีป Ancient Kalimdor ออกจากกัน นำไปสู่การกำเนิดเผ่า Naga อารยธรรมใต้พิภพ การอพยพสู่ Quel\'Thalas และการแยกสายของ Skyborne:',
        points: [
          'The Great Sundering, เผ่า Naga และผลพวงสู่ Dragon Isles กับ Khaz Algar: แรงปะทะระหว่างเวทเปิดประตูมิติของ Azshara กับการพลิกกลับของ Malfurion และ Illidan ทำให้ Well of Eternity ระเบิดยุบตัว (Implosion) ฉีกมหาทวีปและเกิดวังน้ำวน The Maelstrom คร่าชีวิต Wild Gods จำนวนมาก ส่วน Queen Azshara กับ Highborne ผู้ภักดีทำสัญญากับ N\'Zoth กลายพันธุ์เป็น Naga สร้างนครใต้สมุทร Nazjatar ด้าน Dragon Isles พลังงานบนเกาะเหือดแห้งจนมังกรต้องละทิ้งฝาก Drakonid และ Dryads ดูแลพร้อมเปิด Beacon of Tyrhold พรางเกาะนานหมื่นปี (และแผนสำรองที่ Tyrhold กับ Uldaman: Tyr\'s Legacy เอื้อให้สร้างร่าง Titansteel ใหม่ด้วย Silver Scale เพื่อฟื้นฟู Tyr\'s Guard ในภายหลัง) ขณะที่ใต้พิภพ Khaz Algar (Isle of Dorn, The Ringing Deeps, Hallowfall และ Azj-Kahet) เก็บรักษาอารยธรรม Earthen, Kaheti Nerubians, Haranir และชาว Arathi ใน Hallowfall ที่อาศัยใต้ผลึกยักษ์ Beledar ซึ่งสลับขั้วจาก Light เป็น Void เป็นระยะนับแต่วันที่ Sargeras แทงดาบลงอาเซรอธ (ผู้เล่นตั้งข้อสังเกตว่าอาจเชื่อมโยงกับ Naaru แต่ยังไร้คำยืนยันทางการ)',
          'การเนรเทศ Highborne (7,300 BDP), Tirisfal, Quel\'Thalas และ Arathor: หลังมหาวิบัติ Night Elves หันมาปฏิเสธ Arcane และยึดมั่นในวิถี Druid กับ Elune จนบานปลายนำไปสู่การเนรเทศ Highborne ราว 7,300 BDP (กลุ่มผู้ถูกขับไล่ไม่เคยได้รับพรอมตะจาก Nozdormu และ World Tree) กลุ่มหลักนำโดย Dath\'Remar Sunstrider ข้ามทะเลสู่ Eastern Kingdoms และเปลี่ยนเป็น High Elves (Quel\'dorei) พวกเขาขึ้นฝั่งตั้งค่ายแรกใน Tirisfal Glades ทว่าบันทึก The Foundation of Quel\'Thalas ระบุว่าหลังตั้งถิ่นฐานไม่กี่ปี ชาว High Elves เกิดอาการเสียสติและคลุ้มคลั่งจากขุมพลังชั่วร้ายใต้ผืนดิน (ปัจจุบันเชื่อมโยงกับสุสาน Tyr และซาก C\'Thrax นาม Zakajz ใต้ทะเลสาบ) จึงอพยพขึ้นเหนือสร้างอาณาจักร Quel\'Thalas ทับพื้นที่ศักดิ์สิทธิ์ของ Amani Forest Trolls สองพันปีต่อมาเมื่อถูกทัพ Zul\'Aman บดขยี้ High Elves จึงแลกเปลี่ยนพันธมิตรกับจักรวรรดิ Arathor ด้วยการถ่ายทอดเวท Arcane ให้มนุษย์ 100 คน แล้วรวมพลังปลดปล่อยเพลิงอาร์เคนเผาผลาญทัพ Amani ณ เชิงเขา Alterac Mountains ทำลายพลังสมานแผลของ Trolls จนจักรวรรดิ Amani ล่มสลายถาวร',
          'สายแยกของ Skyborne (Shen\'dorei) แห่ง Eldre\'Thalas และข้อขัดแย้งด้านศักราช: ชาว Shen\'dralar Highborne แห่ง Eldre\'Thalas คือต้นตระกูลของเผ่า Skyborne (Shen\'dorei) ทว่าแหล่งข้อมูลทุติยภูมิระบุปีแยกตัวขัดแย้งกัน โดย Icy Veins ระบุว่า Prince Tortheldrin กักขังดูดพลังปีศาจ Immol\'thar จนเกิดกบฏและหนีสู่ฟากฟ้าช่วงราว 7,300 BDP (ร่วมสมัยกับการเนรเทศ Dath\'Remar) ขณะที่ชุมชน Reddit ซึ่งอ้างอิงวิดีโอเปิดตัวทางการของ Skyborne ระบุว่าแยกตัวตั้งแต่ 10,000 ปีก่อน (ก่อนกลุ่ม High Elves ออกจาก Kalimdor ราว 3,000 ปี) และคู่มือ Koroboost ใช้คำกว้างว่า "หลายศตวรรษก่อน หลัง War of the Ancients" อย่างไรก็ดี สื่อทางการและบทสนทนาของ Tyrande Whisperwind ยืนยันตรงกันว่า Skyborne สืบสายจากกบฏแห่ง Eldre\'Thalas ที่เชื่อกันว่า Malfurion เคยสนับสนุน มิใช่ Thalassian High Elves แห่ง Quel\'Thalas และ Sunwell',
        ],
        note: 'ข้อจำกัดของหลักฐานช่วงรอยต่อหลัง Sundering: จากการตรวจสอบความครบถ้วนของชุดข้อมูลอ้างอิงยุคที่ 3 นี้ ยังไม่ปรากฏรายละเอียดเฉพาะของพิธีสร้าง Well of Eternity แห่งที่สองโดย Illidan, ขั้นตอนการปลูกต้นไม้โลก Nordrassil โดย Dragon Aspects, บทบาทส่วนบุคคลของจักรพรรดิ Thoradin แห่ง Arathor และขั้นตอนการก่อตั้งนคร Dalaran หลังสงคราม จึงรายงานเฉพาะข้อเท็จจริงที่มีหลักฐานยืนยันได้ในชุดเอกสาร (และแยกไปขยายความตามช่วงเวลาใน Era 4)',
      },
    ],
    paladinConnection:
      'มรดกจาก Era 3 มิได้สิ้นสุดที่การแตกแยกของทวีป หากแต่ไหลมาบรรจบเป็นความขัดแย้งทางอุดมการณ์และชาติพันธุ์ใน World of Warcraft: Forever (พ.ย. 2026) — ทั้งสายศรัทธาจาก Tyr\'s Guard สู่ Order of the Silver Hand การเผชิญหน้ากับพาลาดินอันเดดสองขั้วใน Lordaeron และสถานะของ High Elves กับเผ่า Skyborne:',
    paladinSections: [
      {
        heading: 'ก. สายธารศรัทธาแห่งมนุษย์: Tyr\'s Guard, ตระกูล Stilwell และ Order of the Silver Hand',
        lead: 'จากทารก Vrykul ที่หนีคำสั่งประหารของ King Ymiron สู่การพิทักษ์สุสาน Tyr ใน Tirisfal และการสถาปนาภาคีอัศวินศักดิ์สิทธิ์:',
        points: [
          'Tyr\'s Guard และสายสัมพันธ์ตระกูล Stilwell: แม้คำสาป Curse of Flesh จะพรากกายภาพอันแข็งแกร่งจาก Vrykul ไป แต่มนุษย์ยังคงเทิดทูนตำนานของ Tyr และสัญลักษณ์ Silver Hand โดยสืบทอดผ่านภาคีลับ Tyr\'s Guard ที่เฝ้ารักษา Tyr\'s Fall ใต้ทะเลสาบใน Tirisfal Glades มานับพันปี (เช่น Travard ในยุคสมัยใหม่) ความน่าสนใจใน WoW: Forever คือสายเลือดตระกูล Stilwell ที่เชื่อมโยงตั้งแต่พาลาดินมนุษย์ยุคดั้งเดิม (Landen, Jordan และ Daphne Stilwell) สู่ Kelissa Stilwell แห่ง Tyr\'s Guard และปรากฏชื่อ Shari Stilwell เป็นครูฝึก Forsaken Paladin ในเมือง Brill อีกด้วย พร้อมทั้งมีเมืองใหม่ Shadowvale ใกล้ Tyr\'s Rest ที่มีเรื่องเล่ายา "Whispering elixir" ผลึกเรืองแสงและเสียงกระซิบแห่ง Old Gods ซึ่งผู้เล่นวิเคราะห์ว่าบอกใบ้ถึงสุสาน Tyr กับซาก Zakajz ใต้ทะเลสาบแม้ยังไม่มีทางเข้าสุสานอย่างเป็นทางการก็ตาม',
          'Order of the Silver Hand ใน WoW: Forever: ก่อตั้งขึ้นใน Lordaeron ช่วง Second War โดย Archbishop Alonsus Faol และ Uther the Lightbringer ก่อนแตกสลายจากการทรยศของ Arthas ใน Third War (อัศวินส่วนหนึ่งแปรพักตร์สู่ Scarlet Crusade) ภายใต้ฉากหลังของ WoW: Forever เหนือซากปรักหักพังของ Ruins of Lordaeron เหล่า Human Paladin ฝ่าย Alliance (ภายใต้ Lord Grayson Shadowbreaker และ Duthorian Rall ณ Cathedral of Light ใน Stormwind) ยังคงรักษาคำสัตย์ปฏิญาณทั้งใน Stormwind, Ironforge และ Plaguelands สืบสานอุดมการณ์การฟื้นฟูชีวิตและปกป้องผู้บริสุทธิ์อย่างภาคภูมิ เช่น ภารกิจช่วยเหลือและชุบชีวิต Henze Faulk รวมถึงการปราบกลุ่ม Defias ใน Elwynn Forest',
        ],
      },
      {
        heading: 'ข. ปมขัดแย้งเชิงปรัชญาใน WoW: Forever: พาลาดินอันเดดสองขั้ว, High Elves และ Skyborne',
        lead: 'บททดสอบทางศีลธรรมของ Human Paladin และภาพสะท้อนการแตกสายของ Highborne ในโลกยุคก่อน The Burning Crusade แห่ง World of Warcraft: Forever (พ.ย. 2026):',
        points: [
          'การเผชิญหน้าทางอุดมการณ์กับพาลาดินสายอันเดดสองขั้วใน Lordaeron: ขั้วแรกคือ Forsaken Paladins ณ ป้อม Bandarion Keep (อดีต Dawn\'s Watch ของ Argent Dawn ใน Whispering Wood) ที่ตั้งชื่อตามวีรกรรมของ Garek Bandarion อดีตรองผู้บัญชาการกองรักษาการณ์หลวงแห่ง Lordaeron ผู้ไล่ล่าทรชนเข้าเมือง Stratholme จนสิ้นชีพจากโรคระบาดและฟื้นเป็น Forsaken ก่อนปลุกพลัง Light ปลดแอกตนจากการควบคุมจิตใจใน Naxxramas ท้ายแคมเปญ Forsaken Kingdom เป็น Forsaken Paladin คนแรก (หมายเหตุหลักฐาน: รายละเอียดเรื่องสังหาร Rivendare เป็นข้อมูลจากม็อด HiveWorkshop ขณะที่บันทึกทางการยืนยันการไล่ล่าผู้ทรยศใน Stratholme สู่การทำลายพันธนาการใน Naxxramas) ผู้นำป้อมอย่าง Danitha Morr ปฏิเสธคำเชิญของ Leonid Barthalomew แห่ง Argent Dawn (ตัวแทน Tyrosus) โดยยืนกรานว่าความเป็น Forsaken มิใช่โรคร้ายและจะใช้ Light ปกป้องชาว Lordaeron แม้แผดเผาร่างจนเจ็บปวด ส่วนขั้วตรงข้ามคือกลุ่ม The Tarnished อดีต Scarlet Crusaders ที่กลายเป็นอันเดดแต่ยังทำสงครามครูเสดด้วยพลัง Light ใน Shadowvale นำโดย Rudolph Gelhardt ผู้สวมเกราะ Alliance (ชวนให้สงสัยถึงสายสัมพันธ์กับตระกูล Gelhardt แห่ง Stormwind) ซึ่งทำให้ Sylvanas Windrunner ตระหนักว่าเขาจะไม่ใช่ผู้ถือ Light ที่เป็นอันเดดรายสุดท้ายที่หันคมดาบใส่ชาว Forsaken',
          'บทบาทของ High Elves และ Dalaran ก่อนยุค Blood Elves: เพราะ WoW: Forever ดำเนินเรื่องก่อนเหตุการณ์ The Burning Crusade (ก่อนที่ Blood Elves แห่ง Quel\'Thalas จะเสพติดพลังปีศาจจนตาเขียวและเข้า Horde) High Elves จึงยังคงผูกพันกับอาณาจักรมนุษย์ ร่องรอย Second War ปรากฏผ่านซากเรือพิฆาต High Elven นาม Flying Osprey ณ Menethil Harbor ในเควสต์ Bloom of the Heavens (ซึ่งผู้เล่นพบข้อผิดพลาดบทสนทนาที่ NPC Night Elf เรียกเรือ High Elven ลำนี้ว่าเป็นเรือของเผ่าตนเอง) ขณะที่ชุมชนระบุว่า Dalaran พันธมิตรเก่าของ Silvermoon ได้ประกาศสวามิภักดิ์ต่อ Alliance เป็นพื้นที่สำคัญในเกม แม้ข้อเรียกร้องให้ Silvermoon เข้า Alliance เต็มรูปแบบจะยังคงเป็นเพียงความคาดหวังของผู้เล่นก็ตาม',
          'การลงสู่พื้นโลกของ Skyborne (Shen\'dorei): หลังจากกบฏ Shen\'dralar Highborne ยกผืนดิน Zephras Isle ขึ้นซ่อนตัวในมิติ Skywall นับพันปี เมื่อจิตวิญญาณลมอันตรธานและเวทมนตร์บนเกาะพังทลาย ชาว Skyborne จึงต้องลงสู่อาเซรอธและแตกเป็น 2 ขั้ว คือ High Order Skyborne (เดินตามจารีต Arcane และ Ley-line เข้าสู่ Alliance โดยได้รับคำต้อนรับทางการทูตจาก Tyrande Whisperwind ณ Darnassus แม้มีเสียงคัดค้านจาก Night Elves บางส่วน) และ Windshaper Skyborne (ยึดมั่นจิตวิญญาณธาตุลมเข้าสู่ Horde) ทั้งนี้ สอดคล้องกับสายวัฒนธรรมตั้งแต่ยุค Eldre\'Thalas ชาว Skyborne ทั้งสองฝ่ายไม่มีความเชื่อมโยงทางศรัทธาหรือวิถีแห่ง Paladin แห่ง Light เช่นเดียวกับมนุษย์และชาว Lordaeron แต่อย่างใด',
        ],
        table: {
          caption: 'ตารางเปรียบเทียบขุมกำลังและภาคีจากมรดก Era 3 ใน World of Warcraft: Forever (2026)',
          headers: [
            'กลุ่มและภาคีใน Lore',
            'รากเหง้าทางประวัติศาสตร์ (Era 3 – ยุคโบราณ)',
            'สถานะและบทบาททางเนื้อเรื่องใน World of Warcraft: Forever',
            'ความสัมพันธ์กับอุดมการณ์ Human Paladin และสายธาร Light/Arcane',
          ],
          rows: [
            [
              'Human Paladin / Order of the Silver Hand',
              'สืบเชื้อสายจาก Vrykul ที่โดน Curse of Flesh; เทิดทูนวีรกรรมของ Tyr ใน Tirisfal ก่อนก่อตั้งภาคีใน Second War',
              'รักษาคำสัตย์ปฏิญาณใน Stormwind, Ironforge และ Plaguelands ฟื้นฟูศรัทธาหลังการล่มสลายของ Lordaeron',
              'เป็นแกนหลักของอุดมการณ์ Light แห่งมวลมนุษย์ เผชิญบททดสอบทางศีลธรรมต่อการกำเนิดพาลาดินสายอันเดด',
            ],
            [
              'Tyr\'s Guard',
              'พิทักษ์สุสาน Tyr\'s Fall และซาก C\'Thrax นาม Zakajz ใน Tirisfal มานับพันปี',
              'เชื่อมโยงทางสายเลือดผ่านตระกูล Stilwell (เช่น Kelissa Stilwell) สะท้อนมรดกศรัทธาใต้แผ่นดิน Lordaeron',
              'เป็นภาคีลับต้นแบบที่รักษามรดกของ Tyr ก่อนการสถาปนา Order of the Silver Hand',
            ],
            [
              'Forsaken Paladin (Bandarion Keep) & Tarnished',
              'อดีตชาว Lordaeron และนักรบแห่งแสงที่ล่มสลายใน Third War',
              'Danitha Morr สืบทอดเจตนารมณ์ของ Garek Bandarion ปฏิเสธ Argent Dawn เพื่อคุ้มครอง Forsaken; ส่วน Tarnished คลั่ง Light ใน Shadowvale',
              'สะท้อนความขัดแย้งทางปรัชญาใน WoW: Forever ว่า Light สร้างความเจ็บปวดแก่ร่างอันเดดแต่ยังคงตอบสนองต่อความมุ่งมั่นอันแรงกล้าได้',
            ],
            [
              'High Elves & Dalaran',
              'สาย Dath\'Remar Sunstrider ที่ถูกเนรเทศ (~7,300 BDP) หนีคำสาปใน Tirisfal ไปตั้ง Quel\'Thalas และสอนเวทแก่ Arathor',
              'ชุมชนผู้เล่นระบุว่า Dalaran ประกาศภักดีต่อ Alliance; ร่องรอยยุค Second War ปรากฏผ่านซากเรือ Flying Osprey',
              'เป็นพันธมิตรทางประวัติศาสตร์และเวทมนตร์ของอาณาจักรมนุษย์ตั้งแต่สมัย Troll Wars ก่อนยุคแตกสายเป็น Blood Elves',
            ],
            [
              'Skyborne (Shen\'dorei)',
              'กบฏ Shen\'dralar Highborne แห่ง Eldre\'Thalas ผู้ต่อต้าน Tortheldrin และอพยพสู่ Zephras Isle ใน Skywall',
              'อพยพลงจากเกาะที่กำลังล่มสลาย แตกเป็น High Order (สาย Arcane เข้า Alliance) และ Windshaper (สายธาตุลมเข้า Horde)',
              'แยกขาดจาก High Elves แห่ง Quel\'Thalas มาตั้งแต่ยุคโบราณ และไม่ได้สืบทอดวิถีแห่ง Paladin',
            ],
          ],
        },
        note: 'บทสรุป Era 3: ข้อมูลยุคใหม่จาก Dragonflight และ The War Within ขยายความเสื่อมของ Neltharion บรรพชน Haranir และอารยธรรมใต้พิภพ ขณะที่ World of Warcraft: Forever นำมรดกจาก Tirisfal (Tyr, Kith\'ix, Stilwell) และการแตกสาย Highborne (High Elves, Skyborne) มาถักทอเป็นความขัดแย้งทางอุดมการณ์อันเข้มข้นได้อย่างสอดรับกับสายธารประวัติศาสตร์',
      },
    ],
  },
  {
    id: 'era_4',
    eraNumber: 4,
    timeframe: '10,000 BDP – 1 BDP',
    shortTitle: 'Age of Kingdoms',
    title: 'ยุคแห่งอาณาจักรใหม่และ Guardians of Tirisfal',
    englishTitle: 'Age of Kingdoms · Highborne Exiles, Seven Kingdoms & Guardians of Tirisfal',
    keyFigures: [
      'King Thoradin',
      "Dath'Remar Sunstrider",
      'Mereldar',
      'Modimus Anvilmar',
      'Sorcerer-Thane Thaurissan',
      'Aegwynn',
      'Medivh',
      'Stormwind',
      'Northshire Abbey',
    ],
    summary:
      'การปลูก World Tree Nordrassil และกักขัง Illidan ใน Barrow Deeps, การแยกสาขาของ Highborne สู่ Quel\'Thalas และเกาะลอยฟ้า Zephras Isle ของ Skyborne, กำเนิดจักรวรรดิ Arathor จนถึง Seven Kingdoms, สงคราม Three Hammers ใต้ขุนเขา Khaz Modan และภาคี Guardians of Tirisfal สู่รากฐานศรัทธาและดันเจี้ยนยุคแรกใน WoW: Forever (2026)',
    paragraphs: [
      'หลังมหาวิบัติ The Great Sundering ฉีกมหาทวีป Kalimdor ออกจากกัน อารยธรรมของ Mortals บน Azeroth ก้าวเข้าสู่สหัสวรรษแห่งการฟื้นฟูและการสถาปนาอาณาจักรใหญ่ ฝั่งตะวันตกเข้าสู่ยุคแห่งการเฝ้าระวังอันยาวนานของ Night Elves และการเร้นกายของ Highborne บางส่วน ขณะที่ฝั่ง Eastern Kingdoms กลายเป็นสมรภูมิสร้างชาติของ High Elves, Humans และ Dwarves ควบคู่กับการทำสงครามลับเพื่อสกัดกั้น Burning Legion ภายใต้ภาคี Order of Tirisfal',
    ],
    sections: [
      {
        heading: '1. The Long Vigil, Barrow Deeps และการแยกสาขาของ Highborne สู่ Skyborne',
        lead: 'ความตึงเครียดเรื่องการใช้เวท Arcane หลังสงคราม War of the Ancients ทำให้เผ่าพันธุ์เอลฟ์แตกออกเป็นหลายสายธารอารยธรรมที่สืบโยงตรงสู่แผนที่และผู้คนใน WoW: Forever:',
        points: [
          'The Long Vigil และ Nordrassil (ราว 10,000 BDP): เมื่อ Illidan Stormrage แอบสร้างบ่อพลัง Well of Eternity แห่งที่สองบนยอด Mount Hyjal เหล่า Night Elves จึงจับเขาขังไว้ในคุกใต้ดิน Barrow Deeps นานนับหมื่นปี และได้ Dragon Aspects (Alexstrasza, Ysera, Nozdormu) ปลูก World Tree Nordrassil คลุมบ่อพลังไว้เพื่อฟื้นฟูโลก ประทานความเป็นอมตะ และเชื่อมโยงชาว Kaldorei เข้ากับ Emerald Dream',
          'Dath\'Remar Sunstrider กับกำเนิด Quel\'Thalas (7,300–6,800 BDP): เหล่า Highborne ที่ปฏิเสธการละทิ้งเวท Arcane ถูกเนรเทศข้ามมหาสมุทรไปยัง Eastern Kingdoms ภายใต้การนำของ Dath\'Remar Sunstrider พวกเขาฝ่าฟันดินแดน Tirisfal ก่อนตั้งรกรากในป่าทางเหนือ ก่อตั้งอาณาจักร Quel\'Thalas เป็นเผ่า High Elves (Quel\'dorei) ซึ่งการถูกตัดขาดจาก Well of Eternity ดั้งเดิมทำให้สรีระเล็กลงและผิวซีดลง ขณะที่การใช้น้ำสร้างบ่อพลัง Sunwell กลายเป็นแหล่งพลังงานใหม่ที่สร้างความเสพติดทางเวทมนตร์รายวัน',
          'สายเลือด Eldre\'Thalas (Shen\'dralas) และต้นกำเนิด Skyborne (shen\'dorei): บนแผ่นดิน Kalimdor กลุ่ม Highborne ตระกูล Shen\'dralar ยังคงซ่อนตัวอยู่ในมหานคร Eldre\'Thalas ทว่าเมื่อ Prince Tortheldrin หันไปกักขังและดูดพลังจากปีศาจ Immol\'thar เหล่ากบฏต่อ Tortheldrin จึงหลบหนีออกจาก Eldre\'Thalas แล้วทำพันธสัญญากับวิญญาณธาตุลมยกผืนดิน Zephras Isle ขึ้นสู่ Skywall กลายเป็นเผ่า Skyborne (shen\'dorei) ที่สืบทอดอารยธรรมกลางฟากฟ้าแยกขาดจากสาย Quel\'Thalas',
        ],
      },
      {
        heading: '2. จักรวรรดิ Arathor, Troll Wars และกำเนิด Seven Kingdoms',
        lead: 'เผ่าพันธุ์มนุษย์ผู้สืบเชื้อสายจาก Vrykul แห่ง Tirisfal รวมตัวกันจากชนเผ่าเร่ร่อนขึ้นเป็นมหาอำนาจฝั่ง Eastern Kingdoms ผ่านสงครามชี้ชะตากับจักรวรรดิป่า Amani:',
        points: [
          'King Thoradin และนคร Strom (2,800 BDP): ชนเผ่า Arathi ภายใต้การนำของ King Thoradin รวบรวมเผ่ามนุษย์ทั้งมวลเข้าด้วยกัน สถาปนาจักรวรรดิ Arathor ณ ป้อมปราการ Strom ใน Arathi Highlands นับเป็นยุคทองแรกของมนุษยชาติ',
          'พันธมิตร Quel\'Thalas และ Troll Wars: เมื่อจักรวรรดิ Amani Trolls เปิดฉากถล่ม Quel\'Thalas จนเกือบพินาศ High Elves จึงขอความช่วยเหลือจาก Arathor แลกกับการถ่ายทอดศาสตร์เวท Arcane ให้แก่มนุษย์ 100 คนแรก กองทัพผสมของมนุษย์และเอลฟ์รวมพลังร่ายเพลิงเวทมหาศาลเผาผลาญทัพ Amani จนล่มสลายอย่างถาวร และจุดประกายให้จอมเวทมนุษย์ก่อตั้งมหานครเวทมนตร์ Dalaran ในเวลาต่อมา',
          'การแตกตัวเป็น Seven Kingdoms (1,200 BDP): เมื่อเวลาผ่านไป จักรวรรดิ Arathor แผ่ขยายและแยกออกเป็นเจ็ดนครรัฐของมนุษย์ ได้แก่ Lordaeron (ศูนย์กลางศาสนาและการปกครองทางเหนือ), Stormwind (ปราการแนวหน้าทางใต้), Dalaran (นครแห่งสภา Kirin Tor), Kul Tiras (มหาอำนาจทางทะเล), Gilneas, Alterac และ Stromgarde (ผู้สืบทอดสายเลือด Strom ดั้งเดิม)',
        ],
        table: {
          caption: 'ทำเนียบ Seven Kingdoms แห่งมนุษย์และรอยต่อสำคัญใน WoW: Forever',
          headers: [
            'อาณาจักร (Kingdom)',
            'อัตลักษณ์และบทบาททางประวัติศาสตร์',
            'สถานะและความเชื่อมโยงใน WoW: Forever (2026)',
          ],
          rows: [
            [
              'Lordaeron',
              'นครหลวงทางศาสนาและอารยธรรมหลักของทวีปทางเหนือ ราชวงศ์ Menethil',
              'ซากพระราชวังกลายเป็นดันเจี้ยน Ruins of Lordaeron (Lv 15–20) เหนือ Undercity และสมรภูมิศรัทธารอบ Bandarion Keep กับ Shadowvale',
            ],
            [
              'Stormwind',
              'อาณาจักรเกษตรกรรมและอัศวินแดนใต้ ราชวงศ์ Wrynn และ Northshire Abbey',
              'เสาหลักแห่ง Alliance ปัจจุบัน ขยายอำนาจเชื่อมสู่เขตชายแดนใหม่ Riverglades ผ่าน Farholde Keep',
            ],
            [
              'Dalaran',
              'นครเวทมนตร์ริมทะเลสาบ Lordamere ปกครองโดยสภาจอมเวท Kirin Tor',
              'ม่านเวทเปิดออกเผยซากเมืองที่กำลังฟื้นฟู: เปิดให้ Alliance เข้าเยือน พร้อมดันเจี้ยน City of Dalaran (Lv 28–33) และ Sky Enclave',
            ],
            [
              'Stromgarde',
              'ทายาทสายตรงของนคร Strom และ King Thoradin ใน Arathi Highlands',
              'แตกสลายเป็นซากปรักหักพังที่ถูกรุมเร้าโดย Syndicate และ Boulderfist Ogres เหลือเพียงป้อมสันติแห่ง Refuge Pointe',
            ],
            [
              'Kul Tiras',
              'มหาอำนาจแห่งท้องทะเลทางตะวันตก ก่อตั้งโดยเหล่านักเดินเรือจาก Gilneas',
              'กองเรือส่วนหน้าภายใต้การนำของ Jaina Proudmoore ตั้งฐานมั่น ณ Theramore ใน Kalimdor และเกาะย่อยชายฝั่ง',
            ],
            [
              'Gilneas & Alterac',
              'Gilneas ปิดประเทศหลังกำแพง Greymane Wall; Alterac เสื่อมโทรมจากความทะเยอทะยาน',
              'Gilneas ยังคงปิดตายไม่ยุ่งเกี่ยวกับโลกภายนอก ส่วนพื้นที่ Alterac Mountains กลายเป็นเขตอิทธิพลของ Syndicate และ Frostwolf',
            ],
          ],
        },
      },
      {
        heading: '3. สงคราม War of the Three Hammers และวิกฤตแห่ง Khaz Modan',
        lead: 'ในห้วงเทือกเขา Khaz Modan อารยธรรม Dwarves ที่ตื่นขึ้นจาก Uldaman ได้สร้างมหานครใต้พิภพ Ironforge ก่อนเกิดความขัดแย้งภายในที่ส่งแรงสั่นสะเทือนมาถึงยุคปัจจุบัน:',
        points: [
          'การแตกหักของ 3 ตระกูล (~230 BDP): หลังการสวรรคตของ High King Modimus Anvilmar ตระกูลทั้งสามคือ Bronzebeard (Madoran), Wildhammer (Khardros) และ Dark Iron (Sorcerer-Thane Thaurissan) เปิดศึกชิงบัลลังก์ Ironforge จบลงด้วยชัยชนะของ Bronzebeard ขณะที่ Wildhammer ย้ายขึ้นเหนือสู่ Grim Batol และ Hinterlands ส่วน Dark Iron ถูกขับไล่ลงใต้สู่เทือกเขา Redridge',
          'ความพ่ายแพ้ของ Dark Iron และการตื่นของ Ragnaros: ตระกูล Dark Iron ยกทัพกลับขึ้นไปโจมตีทั้ง Ironforge และ Grim Batol ทว่าพ่ายแพ้ยับเยิน จน Sorcerer-Thane Thaurissan ตัดสินใจอัญเชิญพลังโบราณจากใจกลางโลกมาช่วยรบ แต่กลับปลุก Firelord Ragnaros หลุดจาก Elemental Plane ขึ้นมาถล่มเทือกเขา Redridge กลายเป็น Searing Gorge, Burning Steppes และป้อมไฟ Blackrock Mountain พร้อมบังคับใช้ชีวิตชาว Dark Iron เป็นทาสรับใช้',
          'สุสาน Hall of Thanes ใต้บัลลังก์ Ironforge: ลึกใต้ห้องโถงใหญ่ของ King Magni Bronzebeard คือสุสานโบราณ Hall of Thanes ที่บรรจุร่างและเกียรติยศของขุนนางและกษัตริย์ Dwarves ยุคเก่าแก่ซึ่งเชื่อมต่อถึงเครือข่ายอุโมงค์ใต้พิภพของ Khaz Modan',
        ],
      },
      {
        heading: '4. Order of Tirisfal, Magna Aegwynn และมลทินแห่ง Sargeras',
        lead: 'การใช้เวทมนตร์อย่างไร้ขอบเขตใน Dalaran ดึงดูดฝูง Demons ให้แอบแทรกซึมเข้าสู่ Azeroth อีกครั้ง นำไปสู่การจัดตั้งองค์กรลับผู้พิทักษ์โลก:',
        points: [
          'สถาปนา Council of Tirisfal (~2,680 BDP): สภาจอมเวท Kirin Tor ร่วมมือกับผู้นำแห่ง Quel\'Thalas ก่อตั้งสภาลับเพื่อส่งผ่านพลังเวทมหาศาลเข้าสู่จอมเวทผู้ถูกเลือกเพียงคนเดียวในนาม Guardian of Tirisfal ทำหน้าที่ไล่ล่าปีศาจอย่างลับๆ',
          'Aegwynn ปะทะ Avatar of Sargeras (~823 BDP): Magna Aegwynn ผู้เป็น Guardian หญิงที่กล้าแกร่งที่สุด ออกเดินทางไปปราบกองทัพ Demons ที่กำลังล่ามังกรในทวีป Northrend นางเผชิญหน้ากับ Avatar of Sargeras และสามารถทำลายร่างอวตารนั้นได้สำเร็จ ทว่านั่นคือกับดัก—เศษเสี้ยววิญญาณของ Sargeras แอบแทรกซึมเข้าซ่อนในร่างของนางโดยไม่รู้ตัว',
          'การกบฏต่อสภาและกำเนิด Medivh (~45 BDP): ด้วยความหวาดระแวงการควบคุมทางการเมืองของ Council of Tirisfal ทาง Aegwynn จึงแยกตัวจากสภา เก็บซาก Avatar ไว้ใน Tomb of Sargeras ใต้ท้องทะเล และตั้งใจมีบุตรกับจอมเวท Nielas Aran แห่ง Stormwind นั่นคือ Medivh โดยนางได้ผนึกพลัง Guardian พร้อมวิญญาณร้ายของ Sargeras ที่แอบซ่อนอยู่ส่งต่อให้บุตรชายตั้งแต่อยู่ในครรภ์',
        ],
        note: 'หมายเหตุช่วงเวลา BDP: ตัวเลขปีอย่าง Troll Wars (~2,800 BDP) และ War of the Three Hammers (~230 BDP) เป็นหมุดหมายสำคัญที่สร้างสมดุลอำนาจบน Eastern Kingdoms ก่อนที่ Medivh จะตื่นจากอาการโคม่าในวัยเยาว์และเปิดม่านสู่สงคราม First War ในปีที่ 0 ADP',
      },
    ],
    paladinConnection:
      'Era 4 คือยุคที่ "ศรัทธาแห่ง Holy Light" ก่อร่างเป็นสถาบันในสังคมมนุษย์อย่างเป็นรูปธรรม และทิ้งโบราณสถานสำคัญที่กลายเป็นสมรภูมิเก็บเลเวลและ Endgame ของ Human Paladin ใน World of Warcraft: Forever (2026):',
    paladinSections: [
      {
        heading: 'ก. จากนิมิตของ Mereldar สู่ Church of the Holy Light และ Northshire Abbey',
        lead: 'ก่อนที่จะมีการถือค้อนและโล่ในนาม Paladin ศรัทธาของมนุษย์ได้หยั่งรากผ่านเหล่านักบวชและนักปราชญ์ผู้รับฟังเสียงเพรียกแห่งแสง:',
        points: [
          'นิมิตของ Mereldar และปรัชญา Three Virtues: หลังสงคราม Troll Wars มนุษย์นาม Mereldar และผู้ศรัทธาใน Tirisfal และ Lordaeron ได้รับนิมิตจาก Naaru จนก่อเกิดคำสอนหลักเรื่อง "Three Virtues" (ความเคารพ, ความเพียรพยายาม และความเมตตา) กลายเป็นรากฐานทางจริยธรรมของ Church of the Holy Light',
          'ความรุ่งเรืองของ Clerics of Northshire ใน Stormwind: ขณะที่ Lordaeron เป็นศูนย์กลางการบริหารศาสนจักร อาณาจักร Stormwind ทางใต้ได้สร้างวิหาร Northshire Abbey ขึ้นใน Elwynn Forest เพื่อฝึกฝนเหล่านักบวช Clerics of Northshire ที่ทำหน้าที่ทั้งแพทย์ ผู้พิพากษา และครูผู้สอนสัจธรรมให้แก่ชาวบ้านและทหารหาญ ก่อนที่ภัยคุกคามยุคใหม่จะบีบให้ต้องยกระดับเป็นอัศวิน Paladin',
        ],
      },
      {
        heading: 'ข. ร่องรอยยุค Age of Kingdoms ใน World of Warcraft: Forever (2026)',
        lead: 'ผู้เล่น Human Paladin ใน WoW: Forever จะได้สัมผัสผลพวงจากยุคอาณาจักรทั้ง 4 ด้านตั้งแต่ระดับต้นจนถึงระดับ Endgame:',
        points: [
          'Hall of Thanes (ดันเจี้ยน Lv 13–18, ใต้ Ironforge): เมื่อสายลับ Dark Iron Dwarves ลักลอบขุดอุโมงค์ใต้ Dun Morogh เข้าปล้นสุสานกษัตริย์โบราณใต้บัลลังก์ King Magni และปลุกวิญญาณ Thanes ยุคเก่าให้คลุ้มคลั่ง (บอส Faldrim Anvilmar, Magmatus และ Durgen Dirgehammer) ผู้เล่น Paladin ฝ่าย Alliance คือแนวหน้าหลักในการกวาดล้างผู้บุกรุกและคืนความสงบให้บรรพชนชาวคนแคระ',
          'Verigan\'s Fist และพรแห่ง Holy Forgefire (Lv 20): อาวุธระดับตำนานสายเควสต์ของ Alliance Paladin อย่าง Verigan\'s Fist ได้รับการอัปเกรดใน WoW: Forever ด้วยเอฟเฟกต์ใหม่ Holy Forgefire (สร้างโบนัสความเสียหาย Holyfire 39–59 หน่วย และแรงขึ้น 3 เท่าต่อธาตุ Fire กับ Earth Elementals) สะท้อนการต่อกรกับภัยพิบัติจากยุคสงคราม Three Hammers โดยตรง',
          'The Barrow Deeps (10-Player Raid) & เผ่าพันธุ์ Skyborne: คุก 10,000 ปีใต้ Mount Hyjal ที่สร้างขึ้นในยุค Long Vigil เพื่อคุมขัง Illidan ถูกเปิดออกเป็น Raid ระดับ 60 (8 บอส เชื่อมทางเข้าจาก Hyjal, Winterspring และ Blackmaw Hold) เพื่อสืบหาว่าเกิดอะไรขึ้นกับผู้ถูกทิ้งไว้เบื้องล่าง ขณะที่การแยกตัวของ Highborne ยุคโบราณถูกเล่าขานอย่างสมบูรณ์ผ่านเกาะ Zephras Isle และเขต Shen\'dralas',
          'City of Dalaran (ดันเจี้ยน Lv 28–33, Alterac Mountains): นครจอมเวทที่ก่อตั้งหลัง Troll Wars เปิดม่านบาเรียให้ผู้กล้าบุกทะลวงจากทางท่อระบายน้ำสู่ท้องถนนที่เต็มไปด้วยเวทมนตร์แปรปรวน โดยมีตัวแทนฝ่าย Alliance จาก High Order แห่ง Skyborne ตั้งฐาน Sky Enclave อยู่ร่วมกับ Kirin Tor ภายในเมือง',
        ],
        table: {
          caption: 'ตารางเชื่อมโยงโบราณสถานยุค Era 4 สู่ระบบการเล่นใน WoW: Forever',
          headers: [
            'สถานที่ / เหตุการณ์ใน Era 4',
            'ผู้เกี่ยวข้องสำคัญ',
            'บทบาทใน World of Warcraft: Forever (2026)',
          ],
          rows: [
            [
              'สุสานบรรพชนใต้ Ironforge',
              'Bronzebeard vs Dark Iron',
              'ดันเจี้ยน Hall of Thanes (Lv 13–18) ปราบผู้บุกรุก Dark Iron และ Magmatus',
            ],
            [
              'การอพยพของ Highborne แห่ง Eldre\'Thalas',
              'Shen\'dralar & กบฏต่อ Tortheldrin',
              'โซนใหม่ Shen\'dralas และเกาะลอยฟ้า Zephras Isle (Lv 1–12) ของเผ่า Skyborne',
            ],
            [
              'คุกคุมขัง Illidan ยุค Long Vigil',
              'Malfurion & The Wardens',
              'เรด The Barrow Deeps (10 ผู้เล่น, Lv 60) เปิดตัวพร้อม Phase 1 วันที่ 9 ธ.ค. 2026',
            ],
            [
              'นครแห่งสภา Kirin Tor',
              'จอมเวทมนุษย์ 100 คนแรก',
              'ดันเจี้ยน City of Dalaran (Lv 28–33, 8 บอส) ต้องทำเควสต์รับ Dalaran Sewer Key ก่อนเข้า',
            ],
          ],
        },
      },
    ],
  },
  {
    id: 'era_5',
    eraNumber: 5,
    timeframe: 'ปีที่ 0 – 8 ADP',
    shortTitle: 'First & Second Wars',
    title: 'First War & Second War — การเปิด Dark Portal',
    englishTitle: 'First & Second Wars · The Dark Portal & Knights of the Silver Hand',
    keyFigures: [
      'Medivh',
      'Anduin Lothar',
      'King Llane Wrynn',
      'Alonsus Faol',
      'Uther the Lightbringer',
      'Turalyon',
      'Orgrim Doomhammer',
      "Gul'dan",
      "Ner'zhul",
    ],
    summary:
      'Medivh และ Gul\'dan เปิดประตู Dark Portal นับเป็นปีที่ 0 ADP, ความพินาศของ Stormwind ใน First War, การก่อตั้ง Alliance of Lordaeron และภาคี Paladin รุ่นแรกแห่ง Silver Hand ใน Second War, การปิดประตูมิติและการแตกสลายของ Draenor สู่กำเนิด Lich King จนถึงมรดกแห่งสงครามใน WoW: Forever (2026)',
    paragraphs: [
      'ศักราชใหม่ของโลก Warcraft (ADP: After Dark Portal) เริ่มต้นขึ้นด้วยเสียงกลองศึกเมื่อจอมเวทผู้ถูกครอบงำ Medivh จับมือกับพ่อมดแห่งความมืด Gul\'dan เปิดทางให้กองทัพ Orcs (The Horde) ข้ามจากดาว Draenor เข้าสู่ Azeroth ห้วงเวลา 8 ปีนี้เต็มไปด้วยความสูญเสีย การทรยศ และการถือกำเนิดของพันธมิตรอันยิ่งใหญ่ รวมถึงการสถาปนาภาคีอัศวินศักดิ์สิทธิ์ Knights of the Silver Hand ที่พลิกโฉมประวัติศาสตร์ตลอดกาล',
    ],
    sections: [
      {
        heading: '1. ปีที่ 0–4 ADP: การเปิด Dark Portal และโศกนาฏกรรมแห่ง First War',
        lead: 'ความล่มสลายของดาว Draenor ภายใต้เงื้อมมือของ Kil\'jaeden และ Blood Pact ของ Mannoroth ผลักดันให้กองทัพ Orcs ต้องแสวงหาโลกใบใหม่เพื่อความอยู่รอดและการทำลายล้าง:',
        points: [
          'Year 0 ADP — Dark Portal เปิดออก: วิญญาณของ Sargeras ที่แฝงในตัว Guardian Medivh สื่อสารข้ามห้วงอวกาศกับ Warlock Gul\'dan แห่ง Shadow Council ร่วมกันเปิดประตูมิติ Dark Portal เชื่อมจากดินแดน Hellfire บน Draenor มายังหนองน้ำ Black Morass (Blasted Lands) ทางตอนใต้ของอาณาจักร Stormwind',
          'ความพินาศของ Northshire Abbey และ Stormwind: กองทัพ Orcs นำโดย Warchief Blackhand กรีธาทัพเข้าขยี้ Stormwind เหล่านักบวช Clerics of Northshire ที่ไม่มีวิชาป้องกันตัวพยายามเยียวยาทหารแนวหน้าอย่างสุดกำลังจนถูกกองทัพ Horde สังหารหมู่เกือบหมดสิ้น แม้แม่ทัพ Anduin Lothar และศิษย์เอกของ Medivh อย่าง Khadgar จะบุกสังหาร Medivh ที่หอคอย Karazhan เพื่อปลดปล่อยดวงวิญญาณจาก Sargeras ได้ทัน ทว่า King Llane Wrynn ก็ถูกลอบปลงพระชนม์โดยมือสังหาร Garona ส่งผลให้ Stormwind Capital แตกพ่ายในปีที่ 4 ADP',
          'การอพยพขึ้นเหนือสู่ Lordaeron: Anduin Lothar รวบรวมพลเมืองผู้รอดชีวิตและเจ้าชาย Varian Wrynn (ผู้เยาว์) หนีลงเรือข้ามอ่าวไปยังทวีปทางเหนือ เพื่อเตือน King Terenas Menethil II แห่ง Lordaeron ถึงมหันตภัยสีเขียวที่กำลังคืบคลาน',
        ],
      },
      {
        heading: '2. ปีที่ 4–6 ADP: Alliance of Lordaeron และกำเนิด Knights of the Silver Hand (Second War)',
        lead: 'เพื่อรับมือทัพ Horde ที่รุกรานขึ้นเหนือภายใต้ Warchief คนใหม่ Orgrim Doomhammer ชาติพันธุ์ฝั่งมนุษย์ เอลฟ์ และคนแคระจึงรวมตัวกันเป็นปึกแผ่นครั้งแรกในนาม Alliance of Lordaeron:',
        points: [
          'Alonsus Faol และ 5 อัศวิน Paladin รุ่นก่อตั้ง: บทเรียนอันขมขื่นจากการสังหารหมู่ Clerics of Northshire ทำให้ Archbishop Alonsus Faol แห่ง Church of the Holy Light ตัดสินใจก่อตั้งภาคี Knights of the Silver Hand (ตั้งชื่อตามแขนเงินของ Keeper Tyr) โดยผสานศิลปะการรบด้วยเกราะหนักเข้ากับพลังศักดิ์สิทธิ์ของ Holy Light คัดเลือกอัศวินผู้เปี่ยมคุณธรรม 5 นายแรก ได้แก่ Uther, Turalyon, Saidan Dathrohan, Tirion Fordring และ Gavinrad the Dire',
          'Death Knights, Dragonmaw Clan และความแตกแยกใน Horde: Orgrim Doomhammer ใช้ศพอัศวิน Stormwind บรรจุวิญญาณ Shadow Council สร้างเป็น Death Knights รุ่นแรก (นำโดย Teron Gorefiend) และให้เผ่า Dragonmaw ใช้จานพลัง Demon Soul จับ Dragon Aspect Alexstrasza เป็นทาสเพื่อบังคับฝูง Red Dragons มาช่วยรบ ทว่าการบุกเข้าใกล้ชัยชนะต้องหยุดชะงักเมื่อ Gul\'dan แปรพักตร์ถอนกำลังไปค้นหา Tomb of Sargeras ทำให้ทัพ Horde เสียเปรียบ',
          'วีรกรรม ณ Blackrock Spire และการปิด Dark Portal: ณ ยุทธการตีนเขา Blackrock Spire แม่ทัพ Anduin Lothar สิ้นชีพในการดวลตัวต่อตัวกับ Orgrim Doomhammer ทว่านายทหารเอก Paladin นาม Turalyon ได้คว้าดาบหักของ Lothar ชูขึ้นนำทัพ Silver Hand ปลุกขวัญกำลังใจจนจับกุม Doomhammer และผลักดัน Horde ถอยร่นกลับไปปิดทำลายโครงสร้าง Dark Portal ลงได้ในปีที่ 6 ADP',
        ],
        table: {
          caption: 'ทำเนียบ 5 อัศวิน Paladin รุ่นก่อตั้งแห่ง Knights of the Silver Hand (The Original Five)',
          headers: [
            'นามอัศวิน',
            'ภูมิหลังก่อนรับการเจิม (Infusion)',
            'บทบาทสำคัญใน Second War',
            'มรดกและจุดเปลี่ยนสำคัญ',
          ],
          rows: [
            [
              'Uther the Lightbringer',
              'อัศวินผู้ทรงธรรมและศิษย์เอกคนสนิทของ Archbishop Alonsus Faol',
              'ผู้นำกองกำลัง Silver Hand ในแนวหน้าและได้รับฉายา Lightbringer จาก Turalyon',
              'ก้าวเป็นแม่ทัพใหญ่แห่ง Silver Hand ก่อนพลีชีพใน Third War เพื่อปกป้องโกศอัฐิกษัตริย์ Terenas',
            ],
            [
              'Turalyon',
              'อดีตนักบวชผู้เปี่ยมศรัทธาที่ลังเลในการจับดาบ จนกระทั่งได้รับความไว้วางใจจาก Lothar',
              'กุมบังเหียนทัพ Alliance แทน Lothar ที่สละชีพ และเป็นผู้บัญชาการทัพบุก Draenor',
              'หายสาบสูญข้ามมิติพร้อม Alleria Windrunner หลังปิดประตู Dark Portal จากอีกฟากฝั่ง',
            ],
            [
              'Saidan Dathrohan',
              'อัศวินสายเหยี่ยวผู้เข้มงวดและจงรักภักดีต่อ Lordaeron',
              'ร่วมบัญชาการยุทธการสำคัญหลายแห่งในแดนเหนือร่วมกับ Uther',
              'ต่อมากลายเป็นผู้นำฝ่ายหัวรุนแรงใน Scarlet Crusade หลังถูกปีศาจ Balnazzar สังหารและสวมรอย',
            ],
            [
              'Tirion Fordring',
              'ขุนนางผู้ครองปราการ Hearthglen และนักรบผู้ยึดมั่นในเกียรติยศ',
              'ปราบปรามทัพ Horde ที่รุกรานดินแดนทางเหนือและ Quel\'Thalas',
              'ถูกเนรเทศจาก Silver Hand ในยุคหลังเพราะรักษาคำสัตย์ที่ให้ไว้แก่ Orc ชรา Eitrigg',
            ],
            [
              'Gavinrad the Dire',
              'อัศวินผู้เคร่งขรึมแห่ง Stormwind และสหายร่วมรบของ Lothar',
              'รวบรวมผู้รอดชีวิตแดนใต้เข้าร่วมศึกและพิทักษ์ความมั่นคงของค่ายกักกัน',
              'พลีชีพในสงครามปลดปล่อยทวีปยุคหลังด้วยคมดาบของศิษย์ทรยศ Arthas',
            ],
          ],
        },
      },
      {
        heading: '3. ปีที่ 6–8 ADP: การข้ามสู่ Draenor, การแตกเป็น Outland และกำเนิด Lich King',
        lead: 'แม้สงครามบน Azeroth จะยุติลง แต่เศษซากของ Old Horde ภายใต้เงาของ Orc Shaman Ner\'zhul ยังคงสร้างหายนะข้ามดวงดาว:',
        points: [
          'Sons of Lothar และปฏิบัติการปิดประตูจากต่างโลก: Ner\'zhul รวบรวมเผ่า Orcs ที่เหลือบน Draenor ลอบเปิดรอยแยกมิติชิงวัตถุเวทมนตร์จาก Azeroth (เช่น Book of Medivh และ Scepter of Sargeras) ทำให้ Turalyon, Khadgar, Alleria Windrunner, Kurdran Wildhammer และ Danath Trollbane นำทัพ Alliance Expedition บุกข้าม Dark Portal เพื่อหยุดยั้งแผนการ',
          'การแตกสลายของ Draenor และกำเนิด Lich King (8 ADP): Ner\'zhul เปิดประตูมิติพร้อมกันมากเกินไปจนพลังงานฉีกดาว Draenor แตกสลายเป็นชิ้นส่วนในอวกาศที่เรียกว่า Outland (ส่วนทัพ Alliance Expedition ยอมสละสิทธิ์กลับบ้านเพื่อทำลายประตูจากฝั่งตรงข้าม) ขณะที่วิญญาณของ Ner\'zhul ถูก Kil\'jaeden จับทรมานและผนึกไว้ในชุดเกราะกับดาบ Frostmourne ภายใน Frozen Throne บนยอดน้ำแข็ง Northrend เพื่อสร้างกองทัพ Scourge ในฐานะ Lich King',
          'ความขัดแย้งหลังสงครามบน Azeroth: ชาว Orcs ส่วนใหญ่ถูกจับเข้าค่ายกักกัน (Internment Camps) ขณะที่ Stormwind จ้างสมาคมช่างหิน Stonemasons Guild บูรณะเมืองหลวงจนเกิดความขัดแย้งเรื่องค่าจ้างกับขุนนาง (จุดกำเนิด Defias Brotherhood) และเผ่า Orcs ที่ไม่ยอมจำนนอย่าง Blackrock Clan กับ Dragonmaw Clan ยังคงซ่องสุมกำลังตามแนวเทือกเขา Redridge และ Wetlands',
        ],
      },
    ],
    paladinConnection:
      'Era 5 คือ "บทปฐมบทแห่งเกียรติยศ" ของคลาส Paladin อย่างแท้จริง หลักคำสอน การหลอมรวมพลัง และสายภารกิจสำคัญใน World of Warcraft: Forever (2026) ล้วนถือกำเนิดขึ้นจากบาดแผลและชัยชนะของสองมหาสงครามนี้:',
    paladinSections: [
      {
        heading: 'ก. จาก "ท่อส่งแสง" สู่ "ภาชนะแห่งแสง" — อุดมการณ์ของ Silver Hand',
        lead: 'สิ่งที่ทำให้ Human Paladin แตกต่างจาก Priests แห่ง Northshire คือพิธีกรรมและปณิธานที่ Archbishop Alonsus Faol ออกแบบขึ้นเพื่อรับมือความตายโดยตรง:',
        points: [
          'Living Vessels of the Light: ในขณะที่ Clerics อาศัยการอธิษฐานเพื่อส่งผ่าน Holy Light จากภายนอก เหล่า Paladin รุ่นแรกถูกหลอมรวมเข้ากับแสง (Infused) ให้เป็นภาชนะที่มีชีวิต ทำให้ความเมตตาและปณิธานอันแรงกล้าแผ่ออกมาเป็น Aura ปกป้องเพื่อนร่วมรบ เสริมพลังการโจมตีด้วย Holy Strike และสลายคำสาปความตายของ Death Knights ได้อย่างฉับพลัน',
          'คัมภีร์ Tomes แห่ง Silver Hand: ชื่อเควสต์คลาสของ Human Paladin อย่าง The Tome of Divinity (Lv 12: เรียนวิชาชุบชีวิต Redemption เพื่อเยียวยาความสูญเสียแบบยุค First War), The Tome of Valor (Lv 20) และ The Tome of Nobility (Lv 40) ล้วนเป็นบันทึกคำสอนและหลักเกียรติยศที่สืบทอดตรงจาก Alonsus Faol และ Uther',
        ],
      },
      {
        heading: 'ข. เศษซากแห่ง First & Second War ใน World of Warcraft: Forever (2026)',
        lead: 'แม้ Dark Portal จะปิดตายไปแล้วเกือบสองทศวรรษ ทว่าผลพวงของสงครามใหญ่ทั้งสองยังคงปะทุอยู่ในโซนใหม่และเควสต์เฉพาะของ Human Paladin:',
        points: [
          'Dragonmaw Clan ณ Excavation Site: Wetlands (ดันเจี้ยน Lv 24–29): เศษเดนของเผ่า Dragonmaw ที่เคยควบคุมมังกรแดงในยุค Second War ยังคงซุ่มโจมตีขบวนนักสำรวจ Explorers\' League เหนือบริเวณ Whelgar\'s Excavation ทำให้ Paladin และพันธมิตรต้องบุกเข้ายับยั้งแผนปลุกวัตถุโบราณ Titan ร่วมกับการทลายฐาน Orcs',
          'ภารกิจล้างมลทิน Blackrock ณ Redridge — Cloak of the Divine Storm (Lv 22–30): ในห่วงโซ่เควสต์เฉพาะของ Forever อย่าง A Strange Artifact (เริ่มจาก Darkshore สู่ Ashenvale และ Stormwind Cathedral) Paladin ต้องออกล่า Blackrock Orcs ผู้หลงเหลือจากยุคสงครามใน Redridge Mountains เพื่อชิง Summoner\'s Salt มาทำลายลูกแก้วอาถรรพ์ Althalaxx และรับผ้าคลุม Cloak of the Divine Storm',
          'Riverglades และภัย Krol\'dok / Twilight\'s Hammer (โซน Lv 35–45 & ดันเจี้ยน Lv 40–45): พรมแดนใหม่ทางเหนือของ Redridge คือพื้นที่ซึ่งมนุษย์ผู้รอดชีวิตจากสงครามก่อตั้งป้อม Farholde Keep ทว่าต้องรับศึกหนักจากเผ่ายักษ์ Ogres แห่ง Krol\'dok Stronghold (ลูกหลานทัพ Horde ยุคเก่า) ที่จับมือกับลัทธิวันสิ้นโลก Twilight\'s Hammer อันมีรากฐานจาก Cho\'gall ในยุค Second War',
        ],
      },
    ],
  },
  {
    id: 'era_6',
    eraNumber: 6,
    timeframe: 'ปีที่ 20 – 24 ADP',
    shortTitle: 'Third War & Forsaken',
    title: 'Third War และกำเนิด Forsaken Kingdom',
    englishTitle: 'The Third War & Warcraft III Reforged: Forsaken Kingdom',
    keyFigures: [
      'Arthas Menethil',
      'Uther the Lightbringer',
      'Sylvanas Windrunner',
      'Garek Bandarion',
      'Danitha Morr',
      'Thrall',
      'Jaina Proudmoore',
      'Tyrande Whisperwind',
      'Archimonde',
      'Illidan Stormrage',
    ],
    summary:
      'โรคระบาด Plague of Undeath ทำลาย Lordaeron และ Quel\'Thalas, Arthas หยิบดาบ Frostmourne สังหารพระบิดาและ Uther, ยุทธการ Mount Hyjal และการล่มสลายของ Archimonde ต่อเนื่องสู่แคมเปญ Forsaken Kingdom เมื่ออดีตรองผู้บัญชาการราชองครักษ์ Garek Bandarion กลายเป็น Forsaken Paladin คนแรกใน Naxxramas ก่อนเกิดการเปลี่ยนผ่านป้อม Dawn\'s Watch สู่ Bandarion Keep ของ Danitha Morr',
    paragraphs: [
      'สิบสองปีหลังการแตกสลายของ Draenor ภัยคุกคามที่แท้จริงไม่ได้มาจากประตูมิติที่พังทลาย แต่ก่อตัวจากภายในอาณาจักร Lordaeron เองในรูปแบบของโรคระบาดแห่งความตาย (Plague of Undeath) มหาสงคราม Third War (20–21 ADP) กวาดล้างอาณาจักรทางเหนือจนพินาศ และต่อด้วยยุค Forsaken Kingdom (21–24 ADP) ที่พลิกโฉมภูมิรัฐศาสตร์และศรัทธาแห่ง Eastern Kingdoms อย่างไม่มีวันหวนกลับ',
    ],
    sections: [
      {
        heading: '1. ปีที่ 20 ADP: Plague of Undeath, Frostmourne และความพินาศของ Lordaeron กับ Quel\'Thalas',
        lead: 'Lich King ใช้ลัทธิ Cult of the Damned ของอดีตจอมเวท Kel\'Thuzad แพร่เชื้อโรคระบาดไปตามธัญพืชในแดนเหนือ เพื่อทำลายรากฐานมนุษย์ก่อนการมาถึงของ Burning Legion:',
        points: [
          'Culling of Stratholme และดาบต้องสาป Frostmourne: เจ้าชาย Arthas Menethil ผู้เปี่ยมความปรารถนาจะปกป้องราษฎร ตัดสินใจสั่งสังหารชาวเมือง Stratholme ที่ติดเชื้อจนแตกหักกับอาจารย์ Uther the Lightbringer และจอมเวทหญิง Jaina Proudmoore จากนั้นเขาล่องเรือไล่ล่า Dreadlord Mal\'Ganis ถึงทวีป Northrend และยอมสละจิตวิญญาณคว้า Runeblade นาม Frostmourne ขึ้นมาครอบครอง',
          'ปิตุฆาตและการล่มสลายของ Silver Hand: Arthas เดินทางกลับ Lordaeron ในฐานะ Death Knight แห่ง The Scourge สังหารพระบิดา King Terenas Menethil II ด้วยมือตนเอง ยุบภาคี Knights of the Silver Hand และสังหาร Uther the Lightbringer ณ Andorhal ขณะอีกฝ่ายปกป้องโกศพระอัฐิกษัตริย์จนลมหายใจสุดท้าย',
          'โศกนาฏกรรมแห่ง Silvermoon และ Dalaran: Arthas กรีธาทัพเข้าทำลายอาณาจักร Quel\'Thalas สังหาร Ranger-General Sylvanas Windrunner แล้วปลุกวิญญาณนางเป็น Banshee เพื่อทรมาน จากนั้นทำลายและแปดเปื้อนบ่อพลัง Sunwell เพื่อชุบชีวิต Kel\'Thuzad ขึ้นเป็น Lich ก่อนที่ทั้งคู่จะอัญเชิญเจ้าจอมมาร Archimonde เข้าสู่ Azeroth และบดขยี้มหานครเวทมนตร์ Dalaran จนพังพินาศ (Kirin Tor ที่รอดชีวิตจึงกางโดมเวทสีม่วงครอบซากเมืองไว้เพื่อซ่อมแซม)',
        ],
      },
      {
        heading: '2. ปีที่ 21 ADP: การอพยพสู่ Kalimdor และยุทธการ Mount Hyjal',
        lead: 'ท่ามกลางไฟสงคราม มีบุรุษลึกลับนาม The Prophet (ดวงวิญญาณของ Medivh ที่กลับมาไถ่บาป) ออกเตือนผู้นำรุ่นใหม่ให้ละทิ้งแผ่นดินเกิดที่กำลังล่มสลาย:',
        points: [
          'พันธมิตรใหม่บนทวีป Kalimdor: Warchief Thrall (Orc อิสระผู้ปลดแอกเผ่าพันธุ์จากค่ายกักกันและสลายคำสาปเลือดปีศาจร่วมกับ Grommash Hellscream) ผนึกกำลังกับ Darkspear Trolls ของ Vol\'jin และ Tauren ของ Cairne Bloodhoof ล่องเรือสู่ Kalimdor ขณะที่ฝั่งมนุษย์มี Jaina Proudmoore นำผู้รอดชีวิตข้ามทะเลมาตั้งมั่นเช่นกัน',
          'การปลดปล่อย Illidan จาก Barrow Deeps: ในป่า Ashenvale ทาง Tyrande Whisperwind ปลุกเหล่า Druids และตัดสินใจฝ่าคำทัดทานของ Malfurion Stormrage บุกเข้าปลดปล่อย Illidan Stormrage ออกจากคุก Barrow Deeps เพื่อช่วยรบ Illidan ดูดซับพลังจาก Skull of Gul\'dan สังหาร Dreadlord Tichondrius จนถูก Malfurion เนรเทศออกจากแผ่นดิน Kaldorei',
          'Battle of Mount Hyjal และราคาแห่งชัยชนะ: กองกำลังผสมของ Humans (Jaina), New Horde (Thrall) และ Night Elves (Malfurion & Tyrande) ร่วมต้านทัพ Burning Legion บนยอด Mount Hyjal เพื่อซื้อเวลาให้ Malfurion เป่า Horn of Cenarius ปลุกวิญญาณธรรมชาติ Wisps นับพันระเบิดทำลาย Archimonde ณ ยอดต้นไม้โลก Nordrassil ชัยชนะครั้งนี้แลกมาด้วยการสละความเป็นอมตะของ Night Elves และบาดแผลไฟนรกที่ยังหลงเหลือใน Hyjal หลังจบศึก Thrall ก่อตั้งอาณาจักร Durotar และเมืองหลวง Orgrimmar ส่วน Jaina ก่อตั้งเมืองท่า Theramore',
        ],
      },
      {
        heading: '3. ปีที่ 21–24 ADP: แคมเปญ Forsaken Kingdom และกำเนิด Forsaken Paladin คนแรก',
        lead: 'ในขณะที่สายตาของโลกจับจ้องไปที่ Kalimdor ทวีปทางเหนือของ Eastern Kingdoms ได้เข้าสู่บทเปลี่ยนผ่านอย่างเป็นทางการในแคมเปญ Warcraft III Reforged: Forsaken Kingdom:',
        points: [
          'การปลดแอกของ Sylvanas Windrunner: เมื่อพลังของ Lich King อ่อนแรงลงจากรอยร้าวของ Frozen Throne เหล่า Undead จำนวนมากรวมถึง Sylvanas Windrunner ชิงเจตจำนงเสรีกลับคืนมาได้ นางรวบรวมผู้ตื่นรู้ในนาม The Forsaken เอาชนะกลุ่ม Dreadlords (Varimathras แปรพักตร์มารับใช้ ขณะที่ Garithos ถูกทรยศและสังหาร) และแปรสภาพห้องใต้ดินใต้ซากวังเก่าเป็นมหานคร The Undercity',
          'เส้นทางทางการของ Garek Bandarion (Forsaken Paladin คนแรก): ครึ่งหลังของแคมเปญ Forsaken Kingdom ถ่ายทอดเรื่องราวของ Garek Bandarion อดีตร้อยโทและรองผู้บัญชาการราชองครักษ์แห่งอาณาจักร Lordaeron ขณะไล่ล่าผู้ทรยศเข้าไปยังเมือง Stratholme ที่ติดโรคระบาด เขาสิ้นชีพและฟื้นคืนขึ้นมาเป็นชาว Forsaken ในยศกัปตันแห่ง Death Guard',
          'จุดจบใน Naxxramas และการสืบทอดเจตนารมณ์: ในฉากจบของแคมเปญภายในป้อมลอยฟ้า Naxxramas เมื่อสหายเก่าเข้าควบคุมจิตใจของ Garek เขาได้เพรียกหาพลังแห่ง Holy Light เพื่อทำลายพันธนาการและปกป้อง Undercity ไว้ได้สำเร็จ ทำให้เขาได้รับการจารึกเป็น Forsaken Paladin คนแรกอย่างเป็นทางการ (แม้เหตุระเบิดภายใน Naxxramas จะทำให้ไม่พบศพของเขา และเศษผลึกจาก Naxxramas ยังคงถูกลักลอบซ่อนไว้ในภูมิภาค Tirisfal ในเวลาต่อมา)',
        ],
        table: {
          caption: 'สรุปเหตุการณ์ชี้ชะตาใน Era 6 (Third War – Forsaken Kingdom) และจุดเชื่อมสู่ WoW: Forever',
          headers: [
            'เหตุการณ์สำคัญ (ปีที่ 20–24 ADP)',
            'ผลลัพธ์ทางประวัติศาสตร์',
            'ผลสืบเนื่องใน World of Warcraft: Forever (2026)',
          ],
          rows: [
            [
              'การสิ้นชีพของ Uther และการล่มสลายของ Lordaeron',
              'ภาคี Silver Hand ทางเหนือแตกกระจาย, เมืองหลวงกลายเป็นซากปรักหักพัง',
              'ดันเจี้ยน Ruins of Lordaeron (Lv 15–20) เหนือ Undercity และศูนย์ศรัทธา Human ยึดมั่นใน Stormwind',
            ],
            [
              'Archimonde บดขยี้ Dalaran',
              'นครเวทมนตร์เสียหายหนัก Kirin Tor กางโดมเวทปกป้องเมืองเพื่อฟื้นฟู',
              'โดมเวทเพิ่งเปิดออกใน Forever เปิดดันเจี้ยน City of Dalaran (Lv 28–33) และต้อนรับกลุ่ม Skyborne',
            ],
            [
              'Battle of Mount Hyjal ณ ต้นไม้ Nordrassil',
              'Archimonde ถูกสังหาร, Night Elves สูญเสียความเป็นอมตะ',
              'โซนใหม่ Mount Hyjal (Lv 55–60) และเรด 20 คน Hyjal Summit เผชิญภัยใหม่ของ Wild King',
            ],
            [
              'แคมเปญ Forsaken Kingdom และเหตุการณ์ Naxxramas',
              'Garek Bandarion เรียกใช้ Light ปกป้อง Undercity ในฐานะ Forsaken Paladin คนแรก',
              'ป้อม Dawn\'s Watch ถูกเปลี่ยนชื่อเป็น Bandarion Keep ภายใต้ Danitha Morr และพบเศษผลึก Naxxramas ใน Shadowvale',
            ],
          ],
        },
      },
      {
        heading: '4. ระเบียบโลกใหม่: การแตกขั้วของศรัทธาใน Tirisfal และ Argent Dawn',
        points: [
          'Tirisfal Glades ที่แบ่งออกเป็นหลายขั้ว: หลังสงครามสิ้นสุด ดินแดน Tirisfal กลายเป็นพื้นที่ทับซ้อนระหว่าง The Forsaken (ที่เข้าร่วมกับ Horde เพื่อความอยู่รอด), กองกำลัง The Scourge และกลุ่มคลั่งศาสนาอย่าง Scarlet Crusade (รวมถึงกลุ่มแยกอย่าง The Tarnished ที่กลายเป็นอันเดดแต่ยังคงความคลั่งศาสนาในเมือง Shadowvale)',
          'การถือกำเนิดของ Argent Dawn: อัศวินและผู้กล้าที่ไม่ยอมจำนนต่อความคลั่งไคล้ของ Scarlet Crusade ได้แยกตัวออกมาก่อตั้งภาคีกลางนาม Argent Dawn (เคยตั้งฐาน Dawn\'s Watch ใน Whispering Wood ก่อนถอนกำลังไป Plaguelands) เพื่อชำระล้าง The Scourge โดยปราศจากอคติทางเผ่าพันธุ์',
        ],
        note: 'หมายเหตุตรวจสอบหลักฐาน (Forsaken Kingdom): รายละเอียดเรื่อง Garek Bandarion ต่อสู้ร่วมกับ Ilastar และสังหาร Baron Rivendare เป็นข้อมูลจากหน้าม็อดแฟนคลับบน HiveWorkshop ที่ยังไม่ปรากฏการยืนยันซ้ำในบันทึกทางการชุดอื่น ส่วนเหตุการณ์ใน Stratholme, ยศกัปตัน Death Guard และการทำลายพันธนาการด้วย Holy Light ใน Naxxramas ได้รับการยืนยันตามหลักฐานทางการ (Battle.net / ArtStation / NamuWiki)',
      },
    ],
    paladinConnection:
      'Era 6 คือบททดสอบศรัทธาที่โหดร้ายที่สุดของ Paladin เมื่อความตายพราก Uther และความคลั่งไคล้กัดกินแดนเหนือ แสงสว่างจึงแยกสายธารชัดเจนระหว่าง Human Paladin แห่ง Stormwind กับภาคี Forsaken Paladin ณ Bandarion Keep ใน World of Warcraft: Forever (2026):',
    paladinSections: [
      {
        heading: 'ก. วิกฤตการณ์ของ Silver Hand: สายธาร Stormwind vs ปราการ Bandarion Keep',
        lead: 'ความล่มสลายของ Lordaeron ได้แบ่งผู้ถือครอง Holy Light ใน Eastern Kingdoms ออกเป็นสองอุดมการณ์หลักที่ต่างต้องพิสูจน์ความชอบธรรมท่ามกลางโลกหลังสงคราม:',
        points: [
          'Stormwind ในฐานะป้อมปราการสายตรงของ Human Paladin: เมื่อ Lordaeron เหลือเพียงซากปรักหักพังและ Scarlet Crusade บิดเบือนแสงเพื่อเข่นฆ่าผู้บริสุทธิ์ Cathedral of Light ใน Stormwind ภายใต้การนำของ Lord Grayson Shadowbreaker และ Duthorian Rall จึงยืนหยัดเป็นศูนย์บัญชาการหลักของ Human Paladin ฝ่าย Alliance เพื่อสืบสานคำสอนของ Uther',
          'Danitha Morr กับการเปลี่ยน Dawn\'s Watch เป็น Bandarion Keep (ฝ่าย Horde): เมื่อ Argent Dawn ถอนตัวจากป้อม Dawn\'s Watch ใน Whispering Wood ไปยัง Plaguelands ผู้นำ Forsaken Paladin นาม Danitha Morr จึงเข้ามาครอบครองและเปลี่ยนชื่อป้อมเป็น Bandarion Keep เพื่อเป็นเกียรติแก่ Garek Bandarion เธอปฏิเสธคำชวนเข้าร่วม Argent Dawn ของ Leonid Barthalomew (ตัวแทนจาก Tyrosus) เพราะยังคงมองว่าชาว Forsaken คือประชาชนชาว Lordaeron ที่พาลาดินเคยสาบานว่าจะปกป้อง แม้ต้องทนทุกข์จากพลังแสงและถูกชาว Forsaken ด้วยกันหวาดระแวงก็ตาม',
        ],
      },
      {
        heading: 'ข. สนามรบที่สืบเนื่องจาก Third War & Forsaken Kingdom ใน WoW: Forever (2026)',
        lead: 'ผู้เล่น Human Paladin ใน WoW: Forever จะได้ก้าวเข้าสู่สมรภูมิที่เคยเป็นจุดเปลี่ยนของ Third War เพื่อรักษาสมดุลของโลกหลังสงคราม:',
        points: [
          'Ruins of Lordaeron (ดันเจี้ยน Lv 15–20, Tirisfal Glades): ดันเจี้ยนระดับต้นที่สืบเรื่องราวต่อจาก Forsaken Kingdom โดยตรง ผู้กล้าต้องเข้าสำรวจซากพระราชวัง Capital City เหนือ Undercity เพื่อสืบค้นร่องรอยของ Cult of the Damned และกวาดล้างภัยมืดที่หลงเหลือ',
          'Shadowvale ใกล้ Tyr\'s Rest และเงาของ Naxxramas: เมืองใหม่ทางตะวันตกเฉียงใต้ของ Bandarion Keep ซึ่งถูกกลุ่ม The Tarnished (นำโดย Rudolph Gelhardt) ยึดครอง มีร่องรอยการปรุงยา "Whispering elixir" ห้องใต้ดินผลึกเรืองแสง เสียงกระซิบกลิ่นอาย Old Gods (บอกใบ้ถึงซาก Zakajz ใต้ทะเลสาบ) และเศษผลึก Naxxramas ที่ Cult of the Damned ลักลอบนำมาซ่อนไว้',
          'City of Dalaran (ดันเจี้ยน Lv 28–33, Alterac Mountains) & Hyjal Summit (20-Player Raid): นคร Dalaran ที่ Archimonde เคยทำลายเพิ่งปลดม่านโดมเวทออก (ต้องทำเควสต์รับ Dalaran Sewer Key จาก Image of Archmage Modera) ขณะที่บนยอด Mount Hyjal (Lv 55–60) ใต้รากของ Nordrassil เกิดภัยร้ายใหม่ของ The Wild King และ Ve\'han Talongrasp ในเรด 20 คน Hyjal Summit',
        ],
      },
    ],
  },
  {
    id: 'era_7',
    eraNumber: 7,
    timeframe: 'ปีที่ 25 ADP (Year 1 · WoW: Forever)',
    shortTitle: 'Dawn of WoW: Forever',
    title: 'ยุคเริ่มต้น World of Warcraft: Forever',
    englishTitle: 'Year 25 ADP · Year 1 of World of Warcraft: Forever (2026)',
    keyFigures: [
      'Varian Wrynn',
      'Bolvar Fordragon',
      'Onyxia',
      'Edwin VanCleef',
      'Thrall',
      'Lord Grayson Shadowbreaker',
      'Duthorian Rall',
      'Danitha Morr',
      'Supreme Magister Elaadrin Evengale',
      'Grand Skyseer Ayessa Dawnsinger',
      'Deputy Willem',
      'Brother Sammuel',
    ],
    summary:
      'สี่ปีหลัง Third War และบทสรุปแห่ง Forsaken Kingdom สันติภาพอันเปราะบางแตกสลายลง ณ ปีที่ 1 แห่ง World of Warcraft: Forever (เปิด 4 พ.ย. 2026, เพดาน Lv 60 ถาวร): การหายตัวของ Varian Wrynn สู่ Alcaz Prison, เงาของ Onyxia, การลงสู่พื้นโลกของเผ่า Skyborne จาก Zephras Isle, แผนที่ใหม่ 4 โซน 9 ดันเจี้ยน 3 เรด Phase 1, Legacy System และเส้นทางเติบโต Lv 1–60 ของ Human Paladin ภายใต้ Cathedral of Light และ Northshire Abbey',
    paragraphs: [
      'สี่ปีหลังยุทธการ Mount Hyjal (ปีที่ 25 ADP หรือ "Year 1" ของยุคหลังสงคราม) สันติภาพระหว่าง The Alliance และ The Horde เหลือเพียงเปลือกนอกที่พร้อมแตกหักทุกเมื่อ ในเส้นเวลาของ World of Warcraft: Forever (เปิดให้บริการ 4 พฤศจิกายน 2026) โลกไม่เดินหน้าสู่การเปิดประตู Dark Portal ซ้ำรอยเดิม แต่หันกลับมามองบาดแผล ภัยคุกคามใต้พิภพ และความลับที่ถูกปิดผนึกทั่ว Azeroth ภายใต้คำถามหลักของยุคสมัย: "เมื่อผู้คนและอาณาจักรต่างถูกโชคชะตาทำลายล้าง พวกเขาจะเลือกกำหนดตัวตนและอนาคตของตนเองอย่างไร"',
    ],
    sections: [
      {
        heading: '1. วิกฤตการณ์การเมืองและสงครามเย็นแห่ง Azeroth (Year 1)',
        lead: 'ก่อนที่เรดยุคแรกจะเปิดฉากขึ้น ทุกดินแดนบนทั้งสองทวีปต่างเผชิญกับความโกลาหลภายในที่สั่นคลอนเสถียรภาพของทั้ง Alliance และ Horde:',
        points: [
          'การหายตัวของ Varian Wrynn, Lady Prestor และ Alcaz Prison: กษัตริย์ Varian Wrynn แห่ง Stormwind หายสาบสูญระหว่างเดินทางไปเจรจาสันติภาพที่ Theramore ทิ้งให้จอมทัพ Bolvar Fordragon และที่ปรึกษาผู้ลึกลับ Lady Katrana Prestor (ร่างจำแลงของ Black Dragon Onyxia) กุมอำนาจใน Stormwind Keep เงื่อนงำการลักพาตัวกษัตริย์เชื่อมโยงตรงสู่เกาะคุก Alcaz Prison (ดันเจี้ยน Lv 48–53) ใน Dustwallow Marsh และรังมังกร Onyxia\'s Lair',
          'Defias Brotherhood และความเสื่อมโทรมภายใน Stormwind: กลุ่มช่างหิน Stonemasons Guild ที่ถูกขุนนาง Stormwind เบี้ยวค่าจ้างบูรณะเมืองหลังสงคราม ได้ซ่องสุมกำลังเป็นกองโจร Defias Brotherhood ภายใต้ Edwin VanCleef ยึดครองพื้นที่ Westfall และแทรกซึมเข้ามาสร้างความปั่นป่วนถึงชายขอบ Elwynn Forest',
          'ความตึงเครียดใน Horde, Darkspear Islands และ Twilight\'s Hammer: Warchief Thrall ต้องรักษาสมดุลระหว่าง Orcs, Tauren และ Darkspear Trolls (ที่เปิดศึกชิงอาณาเขตใน Darkspear Islands 15v15 Battleground) กับพันธมิตรที่ไม่น่าไว้วางใจอย่าง The Forsaken ขณะเดียวกันลัทธิ Twilight\'s Hammer ก็แผ่ขยายอิทธิพลจับมือกับกลุ่มยักษ์ Ogres รุกรานดินแดนใหม่ Riverglades',
        ],
      },
      {
        heading: '2. ดินแดนใหม่ที่ถูกปลดผนึก: เผ่า Skyborne, 4 โซนใหม่ และ 9 ดันเจี้ยน',
        lead: 'World of Warcraft: Forever ขยายแผนที่ของ Azeroth ที่ถูกปิดกั้นมานานกว่าสองทศวรรษ เพิ่มภารกิจกว่า 1,000 เควสต์ พร้อมโซนใหม่ 4 แห่ง และดันเจี้ยนใหม่ 9 แห่ง (โดยยังคงความบริสุทธิ์ของการผจญภัยบนพื้นดินไร้ Flying Mounts):',
        points: [
          'Zephras Isle (Lv 1–12) และการมาถึงของ Skyborne (shen\'dorei): เกาะลอยฟ้าที่ค้ำจุนด้วยวิญญาณธาตุลมเริ่มสูญเสียสายลมและร่วงหล่นลงสู่ผืนโลก บีบให้ชาว Skyborne ต้องลงมาเปิดเรือเหาะเชื่อมโลก (จาก Dalaran และ Thunder Bluff) พร้อมแตกอุดมการณ์เป็น 2 ฝ่าย คือ The High Order (นำโดย Supreme Magister Elaadrin Evengale เข้าร่วม Alliance ตั้งมั่นที่ Sky Enclave ใน Dalaran) และ The Windshapers (นำโดย Grand Skyseer Ayessa Dawnsinger เข้าร่วม Horde ณ Camp Gev\'rek ใน Mulgore)',
          'Riverglades (Lv 35–45), Shen\'dralas และ Mount Hyjal (Lv 55–60): เปิดเขตชายแดนใหญ่เหนือ Redridge ชื่อ Riverglades ที่มีกว่า 150 เควสต์ (ป้อม Farholde Keep ของ Alliance ปะทะ Rog\'mar Outpost ของ Horde ท่ามกลางศึกชิงอำนาจระหว่างเผ่า Ogre Bolder\'ok กับ Krol\'dok), เปิดโซนกลางระหว่าง Mulgore–Desolace อย่าง Shen\'dralas (เจาะลึกชนเผ่า Centaur และ Eldre\'Thalas) และเปิดประตูสู่ Mount Hyjal ยุคฟื้นฟูหลัง Third War',
          'ปริศนาที่ถูกไขทั่วโลก — จาก The Drowned City ถึง Blackmaw Hold: กองทัพ Naga และโจรสลัดคุกคามน่านน้ำ Stranglethorn ใน The Drowned City (Lv 35–40), ประตูหินที่ปิดตายมานานทางเหนือของ Azshara เปิดออกสู่เมือง Furbolg นาม Blackmaw Hold (Lv 55–60) ที่มีอุโมงค์เชื่อมถึง Barrow Deeps, และสวนทดลอง Titan กลาง Un\'Goro เปิดต้อนรับใน Shaper\'s Terrace (Lv 58–60)',
        ],
        table: {
          caption: 'สารบบ 4 โซนใหม่, 9 ดันเจี้ยนใหม่ และ 3 เรดเปิดฉาก Phase 1 ใน WoW: Forever (2026)',
          headers: [
            'หมวดหมู่คอนเทนต์',
            'ชื่อสถานที่ / เลเวลแนะนำ',
            'ที่ตั้งและแก่นเนื้อเรื่องสำคัญใน WoW: Forever',
          ],
          rows: [
            [
              'โซนใหม่ (4 Zones)',
              'Zephras Isle (1–12), Riverglades (35–45), Shen\'dralas, Mount Hyjal (55–60)',
              'บ้านเกิด Skyborne, สมรภูมิชายแดนเหนือ Redridge, ดินแดน Centaur/Highborne และยอดเขาหลังสงคราม Third War',
            ],
            [
              'ดันเจี้ยนช่วงต้น',
              'Hall of Thanes (13–18), Ruins of Lordaeron (15–20)',
              'สุสานคนแคระใต้ Ironforge ที่ถูก Dark Iron บุกรุก และซากพระราชวังเหนือ Undercity หลังแคมเปญ Forsaken Kingdom',
            ],
            [
              'ดันเจี้ยนช่วงกลาง (1)',
              'Excavation Site: Wetlands (24–29), City of Dalaran (28–33)',
              'ซากโบราณสถาน Titan กับทัพ Dragonmaw ใน Wetlands และนครเวทมนตร์ Dalaran ที่เพิ่งปลดบาเรียสีม่วง',
            ],
            [
              'ดันเจี้ยนช่วงกลาง (2)',
              'The Drowned City (35–40), Krol\'dok Stronghold (40–45)',
              'มหานครจมน้ำของ Troll/Naga นอกชายฝั่ง Stranglethorn และป้อม Ogre พันธมิตร Twilight\'s Hammer ใน Riverglades',
            ],
            [
              'ดันเจี้ยนระดับสูง',
              'Alcaz Prison (48–53), Blackmaw Hold (55–60), Shaper\'s Terrace (58–60)',
              'เกาะคุกปริศนาของ Varian Wrynn, เมือง Furbolg หลังประตู Azshara และศูนย์ทดลอง Titan ของ Keeper Freya',
            ],
            [
              'เรดเปิดฉาก Phase 1 (9 ธ.ค. 2026)',
              'Barrow Deeps (10 คน), Hyjal Summit (20 คน), Onyxia\'s Lair (40 คน)',
              '8 บอสใต้คุก Hyjal, 13 บอสศึก Wild King พร้อมไม้เท้า Legendary Taldramir และรังมังกรดำ Onyxia (กระจายชิ้นส่วน Tier 1)',
            ],
          ],
        },
      },
      {
        heading: '3. สถาปัตยกรรมเกมเพลย์ใหม่: Horizontal Progression & Legacy System',
        lead: 'WoW: Forever ปรับจูนระบบการเล่นใหม่เพื่อคงมนต์เสน่ห์ความท้าทายของโลกเลเวล 60 ให้สนุกอย่างยั่งยืนโดยไม่เร่งรีบไปสู่เพดานเลเวลใหม่:',
        points: [
          'Legacy System (ปลดล็อกที่ Lv 25): ระบบความก้าวหน้าระดับบัญชีที่ให้ผู้เล่นพิชิต 65 Challenges เพื่อสะสม Legacy Points นำมาจัดสรรได้สูงสุด 16 แต้มต่อตัวละครใน 3 สาย คือ Adventure (เช่น Well Rested, Talented, Frequent Flier), Resourcefulness (เช่น Permanence และ Reagent Economy) และ Professions พร้อมรางวัลเกียรติยศอย่างสัตว์ขี่ Reins of the Spectral Bear ที่ 55 แต้ม',
          'ระบบ Tier 1, Artisan\'s Tier และ Legendary แห่ง Forever: ดันเจี้ยนทั้ง 9 แห่งถูกออกแบบให้ต้องคุมจังหวะดึงมอนสเตอร์และให้รางวัลเควสต์ที่คุ้มค่า ส่วนเรด Phase 1 (9 ธ.ค. 2026) กระจายชิ้นส่วนชุดเกราะ Tier 1 ข้ามทั้ง 3 เรด (Barrow Deeps, Hyjal Summit, Onyxia\'s Lair) เสริมด้วยไอเทมคราฟต์ Artisan\'s Tier 72 ชิ้น และไม้เท้า Legendary ชิ้นแรกนาม Taldramir, the Whispering Wood',
          'Dual Specialization และ Class Rework เต็มรูปแบบ: ผู้เล่นสามารถปลดล็อก Dual Spec ได้ที่ Lv 40 เพื่อสลับสายการเล่นระหว่างเก็บเลเวล, PvP ใน Darkspear Islands หรือลงดันเจี้ยนได้อย่างอิสระ โดยมีโครงสร้าง Talent ทอง 4 ระดับ (11, 16, 21 และ 31 แต้ม)',
        ],
        note: 'หมายเหตุ Timeline สถานะปัจจุบัน: ข้อมูลใน Era 7 ครอบคลุมช่วงเปิดเซิร์ฟเวอร์ Phase 1 (4 พฤศจิกายน – 9 ธันวาคม 2026) ก่อนการเปิดเรดระดับใหญ่ขั้นถัดไปอย่าง Molten Core โดยถือเป็นจุดสตาร์ทอย่างเป็นทางการของการผจญภัยบนเส้นเรื่อง World of Warcraft: Forever',
      },
    ],
    paladinConnection:
      'ณ พิกัด (48.2, 42.9) หน้าประตู Northshire Abbey ต่อเนื่องถึง Cathedral of Light ใน Stormwind มรดกนับแสนปีตั้งแต่ยุคปฐมกาลและคำสอนของ Silver Hand ถูกส่งต่อถึงมือ Human Paladin รุ่นใหม่เพื่อเผชิญหน้ากับภัยพิบัติของ World of Warcraft: Forever (2026):',
    paladinSections: [
      {
        heading: 'ก. จุดสตาร์ท ณ Northshire Abbey และห่วงโซ่เควสต์ประจำคลาส Lv 1–60',
        lead: 'การเดินทางของ Human Paladin ดำเนินตามสายธารจารีต Order of the Silver Hand ฝ่าย Alliance ภายใต้การชี้นำของ Lord Grayson Shadowbreaker และ Duthorian Rall โดยไม่เกี่ยวข้องทางเนื้อเรื่องกับ Bandarion Keep:',
        points: [
          'ก้าวแรกหน้าวิหาร (Lv 1–10): รับคำสั่งแรก A Threat Within จาก Deputy Willem (48.2, 42.9) รายงานตัวต่อ Marshal McBride (48.9, 41.6) และฝึกฝนเพลงดาบศักดิ์สิทธิ์จาก Brother Sammuel (50.4, 42.0) พร้อมเควสต์เสริมเฉพาะของ Forever ที่ห้ามพลาดในห่วงโซ่ห้องสมุด Northshire Abbey ได้แก่ Rare Books (ช่วย Brother Paxton กู้ตำราหายากจาก Jasperlode Mine) และ The Big Picture (ช่วย Kelsey Fargo ปราบ Kobold ระดับ Elite ใน Fargodeep Mine เพื่อรับกระเป๋าใบใหญ่ฟรี)',
          'ภารกิจหล่อหลอมอัศวิน (Lv 12–30): Lv 12 รับ The Tome of Divinity จาก Duthorian Rall เพื่อปลดล็อกวิชา Redemption (รวมถึงภารกิจช่วยเหลือและชุบชีวิต Henze Faulk); Lv 20 ทำเควสต์ The Tome of Valor / The Test of Righteousness ตีค้อน Verigan\'s Fist (ที่มาพร้อมพร Holy Forgefire ใหม่); Lv 22–30 ทำห่วงโซ่เควสต์ใหม่ A Strange Artifact จาก Darkshore สู่ Stormwind Cathedral และ Redridge เพื่อรับผ้าคลุม Cloak of the Divine Storm รวมถึงสามารถล่าดาบสองมือใหม่ Moonsilver Blade ช่วงราว Lv 26',
          'ม้าศึกและบทพิสูจน์ปลายทาง (Lv 40–60): Lv 40 เดินทางเข้าสู่ Cathedral of Light ใน Stormwind รับ The Tome of Nobility เพื่อเรียก Summon Warhorse ฟรี; Lv 50 ลุย Sunken Temple ในเควสต์ Forging the Mightstone จาก Lord Grayson Shadowbreaker (สิทธิพิเศษเฉพาะ Paladin ฝ่าย Alliance); และ Lv 60 ทำเควสต์ม้าศึกทองคำ Charger (มีค่าใช้จ่ายวัตถุดิบ ~350g) ซึ่งได้รับสิทธิ์สอนทักษะ Journeyman Riding ฟรีตั้งแต่ Hotfix วันที่ 25 พฤศจิกายน 2026',
        ],
      },
      {
        heading: 'ข. ยุทธศาสตร์ Class Rework จับคู่ Legacy System สำหรับ Human Paladin',
        lead: 'การปรับโฉม Paladin ครั้งใหญ่ใน Forever (20 Talents ใหม่ / ปรับปรุง 23 รายการ) ผสานกับ Legacy System ช่วยขจัดจุดอ่อนดั้งเดิมและเปิดบทบาทครบทั้ง 3 สายในคอนเทนต์ Phase 1:',
        points: [
          'ทักษะหลักและการจัดการ Threat / Mana โฉมใหม่: เรียน Holy Strike ได้ทันทีที่ Lv 6, Righteous Fury (Lv 10) เพิ่ม Threat +33% (และ +90% สำหรับสกิล Holy), Consecration กับ Voice of Truth (Lv 20 ป้องกันการถูก Silence/Interrupt นาน 6 วิ) เรียนจาก Trainer ได้เลย ขณะที่ Judgement ไม่ล้าง Seal ทิ้ง และ Blessing คงอยู่นาน 1 ชม. (ปรับตัด Blessing of Salvation และ Blessing of Light ออกตาม Patch พ.ย. 2026 เพื่อให้ทุกสายมีบัฟที่กระชับและทรงพลัง)',
          'Legacy Synergy สำหรับ Paladin: การจัดสรรแต้ม Legacy สาย Resourcefulness อย่าง Permanence (ขยายเวลาบัฟ Blessing จาก 60 นาทีเป็น 90 นาที) และ Reagent Economy (ทำให้สกิลที่ใช้ Reagent ไม่ต้องเสียค่าซื้อ Symbol of Kings/Divinity อีกต่อไป) ช่วยเสริมประสิทธิภาพของ Human Paladin ทั้งในดันเจี้ยนยาวอย่าง Blackmaw Hold, Shaper\'s Terrace และเรด Hyjal Summit ได้อย่างยอดเยี่ยม',
        ],
        table: {
          caption: 'แผนผัง Progression Roadmap (Lv 1–60) ของ Human Paladin ใน World of Warcraft: Forever',
          headers: [
            'ช่วงเลเวล',
            'หมุดหมายสำคัญด้าน Lore / เควสต์คลาส',
            'สกิลหลัก & จุดเด่นในคอนเทนต์ Forever',
          ],
          rows: [
            [
              'Lv 1 – 12',
              'Northshire Abbey (48.2, 42.9), เควสต์ Rare Books & The Big Picture, The Tome of Divinity (Lv 12)',
              'ปลดล็อก Holy Strike (Lv 6), Righteous Fury (Lv 10) และ Redemption (Lv 12) เตรียมลง Hall of Thanes (13–18)',
            ],
            [
              'Lv 15 – 30',
              'The Test of Righteousness (Verigan\'s Fist), A Strange Artifact (Cloak of the Divine Storm), Moonsilver Blade (~Lv 26)',
              'ปลดล็อก Consecration & Voice of Truth (Lv 20), ปลดล็อก Legacy System (Lv 25) และลุย Excavation Site / City of Dalaran',
            ],
            [
              'Lv 35 – 45',
              'The Tome of Nobility (Lv 40: Summon Warhorse), ปกป้อง Farholde Keep ใน Riverglades',
              'ปลดล็อก Dual Specialization (Lv 40) และลุยดันเจี้ยน The Drowned City กับ Krol\'dok Stronghold',
            ],
            [
              'Lv 48 – 59',
              'Forging the Mightstone (Lv 50 Sunken Temple), สืบคดี Varian Wrynn ใน Alcaz Prison',
              'สะสมของเตรียม Endgame ที่ Blackmaw Hold (55–60), Mount Hyjal และ Shaper\'s Terrace (58–60)',
            ],
            [
              'Lv 60 (Endgame)',
              'เควสต์ Charger (+ Journeyman Riding ฟรี), ปกป้อง Stormwind และปราบภัยแห่ง Hyjal',
              'จับคู่ Talent ทอง 4 ขั้น + Legacy (Permanence/Reagent Economy) ลุย Barrow Deeps (10), Hyjal Summit (20) และ Onyxia (40)',
            ],
          ],
        },
        note: 'บทส่งท้าย Timeline: จากแสงสว่างแห่งปฐมกาลและมือเงินของ Tyr สู่ดาบและโล่ใน Northshire Valley — เส้นเรื่องของ World of Warcraft: Forever เพิ่งจะเปิดม่านปีที่ 1 เท่านั้น ชะตากรรมของ King Varian Wrynn, ปริศนาใต้คุก Barrow Deeps และความลับของสุสาน Tyr กับเมือง Shadowvale ใน Tirisfal Glades ยังคงรอผู้กล้าออกไปค้นพบต่อไปครับ',
      },
    ],
  },
];
