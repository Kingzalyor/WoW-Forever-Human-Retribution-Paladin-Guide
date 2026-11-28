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
    timeframe: 'ดึกดำบรรพ์ – ก่อน 10,000 BDP',
    shortTitle: 'Black Empire & Ordering',
    title: 'Black Empire และการจัดระเบียบ Azeroth',
    englishTitle: 'The Black Empire & The Ordering of Azeroth',
    keyFigures: [
      'Old Gods',
      'Elemental Lords',
      'Titan-forged',
      'Keeper Tyr',
      'Highkeeper Ra',
      'Archaedas',
      'Dragon Aspects',
      'Galakrond',
    ],
    summary:
      'การร่วงหล่นของ Old Gods และการสถาปนา Black Empire เหนือ 4 Elemental Lords, สงครามจัดระเบียบของ Pantheon และกองทัพ Titan-forged, การกำเนิด Well of Eternity, การสร้าง Titan Facilities, การแต่งตั้ง Dragon Aspects, การทรยศของ Keeper Loken กับ Curse of Flesh และการสละชีพของ Keeper Tyr ณ Tirisfal สู่รากเหง้าของ Human Paladin ใน WoW: Forever',
    paragraphs: [
      'ยุคดึกดำบรรพ์ของ Azeroth คือช่วงเวลาที่โลกยังไร้ซึ่งอารยธรรมของ Mortals และมีมหาทวีปผืนเดียวอันปั่นป่วน เป็นสมรภูมิชี้ชะตาว่า Worldsoul แห่ง Azeroth จะตกเป็นของขั้วพลัง Void หรือได้รับการจัดระเบียบภายใต้ Order แห่ง Pantheon เรื่องราวในยุคนี้กำหนดโครงสร้างทางภูมิศาสตร์ ภัยคุกคามใต้พิภพ และต้นกำเนิดสายเลือดของเผ่าพันธุ์ต่างๆ บน Azeroth ทั้งหมด',
    ],
    sections: [
      {
        heading: '1. การถือกำเนิดของ Black Empire และสงครามธาตุบรรพกาล',
        points: [
          'การร่วงหล่นของ 4 Old Gods: เหล่า Void Lords หว่านสิ่งมีชีวิตปรสิต Old Gods ลงสู่ผิวโลก Azeroth เพื่อกัดกิน Worldsoul โดยมี 4 ตนหลักหยั่งรากลึกลงบนแผ่นดิน ได้แก่ Y\'Shaarj (ตนที่ทรงพลังที่สุด ครองศูนย์กลางทวีป), C\'Thun (ทางตะวันตกเฉียงใต้), Yogg-Saron (ทางเหนือ) และ N\'Zoth (ทางตะวันออก) รวมถึงตำนานยุคใหม่เกี่ยวกับ Xal\'atath ที่เผยให้เห็นความขัดแย้งภายในของกลุ่มความมืดโบราณด้วยเช่นกัน',
          'การกดขี่ 4 Elemental Lords: ก่อนหน้านี้ Azeroth ตกอยู่ในความโกลาหลของสงครามวิญญาณธาตุ โดยมี Elemental Lords ทั้ง 4 ปกครอง ได้แก่ Ragnaros (ไฟ), Al\'Akir (ลม), Therazane (ดิน) และ Neptulon (น้ำ) พวกมันลุกขึ้นต่อต้าน Old Gods จนพ่ายแพ้และถูกบังคับให้กลายเป็นทาสรับใช้ความมืด',
          'จักรวรรดิ Black Empire และเหล่าสมุน: รอบกายของ Old Gods ก่อเกิดมหานครศิลาสีดำมืดมิด (อย่าง Ny\'alotha) พร้อมกองทัพสมุนที่ผุดขึ้นจากเนื้อหนังแห่งความโกลาหล ทั้งเผ่า N\'raqi (Faceless Ones), ขุนพล C\'Thraxxi และเผ่าแมลงดึกดำบรรพ์ Aqir ซึ่งขยายอาณาเขตปกคลุมโลกด้วยความทรมานและสงครามไม่รู้จบ',
        ],
      },
      {
        heading: '2. การมาถึงของ The Pantheon, บาดแผล Y\'Shaarj และกองทัพ Titan-forged',
        points: [
          'เสียงเพรียกของ Prime Worldsoul และโศกนาฏกรรมของ Y\'Shaarj: Aggramar แห่ง Pantheon ได้ยินเสียงฝันของ Azeroth จึงนำสภาเทพมายังโลกใบนี้ เมื่อเห็น Old Gods หยั่งรากลึก Aman\'Thul (The Highfather) จึงเอื้อมมือจากอวกาศกระชาก Y\'Shaarj ออกจากผิวโลกจนแหลกสลาย ทว่ากลับฉีกแผ่นดินเป็นบาดแผลขนาดมหึมาที่พลังงาน Arcane พุ่งทะลักออกมา เหล่า Pantheon จึงตระหนักว่าไม่อาจสังหาร Old Gods ที่เหลือด้วยวิธีเดิมโดยไม่ทำลายดาวเคราะห์ได้ ส่วนใจกลางและลมหายใจสุดท้ายของ Y\'Shaarj ได้ทิ้งพลังมืด Sha ไว้ในดินแดนทางใต้ (Pandaria ในอนาคต)',
          'กำเนิด Well of Eternity: เหล่า Titans ร่วมกันสมานบาดแผลนั้นและปรับแต่งจนกลายเป็นทะเลสาบพลังงาน Arcane บริสุทธิ์นาม Well of Eternity เพื่อหล่อเลี้ยงชีวิตและเร่งการเติบโตของ Worldsoul บน Azeroth',
          'การหล่อหลอม Titan-forged และ 9 Keepers: Khaz\'goroth ใช้เปลือกโลกสร้างกองทัพศิลาและโลหะ (Titan-forged) แบ่งเป็นสาย Aesir (ควบคุมพายุและท้องฟ้า) กับสาย Vanir (ควบคุมผืนดินและหิน) ได้แก่ Earthen, Mechagnomes, Vrykul, Tol\'vir, Mogu และ Giants จากนั้นสภา Pantheon ได้มอบเศษเสี้ยวพลังและบุคลิกของตนให้ผู้นำทั้ง 9 หรือเหล่า Keepers ได้แก่ Odyn, Highkeeper Ra, Keeper Tyr, Archaedas, Thorim, Hodir, Freya, Mimiron และ Loken',
        ],
      },
      {
        heading: '3. การล่มสลายของ Black Empire, Elemental Plane และ Titan Facilities',
        points: [
          'การเนรเทศ Elemental Lords สู่ Elemental Plane: เหล่า Keepers นำทัพ Titan-forged แยกกำลังปราบขุนพลธาตุทีละตน (Keeper Tyr และ Odyn ปราบ Ragnaros, Highkeeper Ra ร่วมกับ Thorim และ Hodir สู้ Al\'Akir, Archaedas และ Freya โค่น Therazane, ส่วน Loken และ Mimiron สยบ Neptulon) จากนั้น Highkeeper Ra ร่วมกับแม่มด Helya ได้สร้างมิติจำลองชื่อ Elemental Plane แบ่งเป็น 4 อาณาจักร คือ Firelands, Skywall, Deepholm และ Abyssal Maw เพื่อกักขังเหล่า Elemental Lords ไม่ให้ป่วนโลกกายภาพอีก',
          'การกักขัง Old Gods และการแตกสลายของ Aqir: กองทัพ Titan-forged บุกทะลาย Black Empire จับกุม Yogg-Saron ขังไว้ในมหานครคุก Ulduar ทางเหนือ และผนึก C\'Thun กับ N\'Zoth ไว้ในห้องขังใต้พิภพฝั่งใต้ ส่วนเผ่า Aqir ถูกทัพ Keepers กวาดล้างจนแตกกระจายออกเป็น 3 สาขาหลัก ได้แก่ Nerubians ทางเหนือ (Azjol-Nerub), Qiraji ทางตะวันตกเฉียงใต้ (Ahn\'Qiraj) และ Mantid ทางตอนใต้',
          'Titan Facilities และการจัดระเบียบโลก (The Ordering): เหล่า Keepers ปรับแต่งผืนดินให้เป็นมหาทวีปเดียวชื่อ Kalimdor, สร้างมิติ Emerald Dream รวมถึงแหล่งอนุบาลชีวิตอย่าง Un\'Goro Crater, Sholazar Basin และ Vale of Eternal Blossoms ผ่านฝีมือของ Freya พร้อมก่อสร้างศูนย์ปฏิบัติการสำคัญทั่วโลก เช่น Ulduar (ที่ตั้งของ Forge of Wills สำหรับหล่อหลอม Titan-forged รุ่นใหม่), Uldaman, Uldum (ที่ตั้งของ Forge of Origination อาวุธรีเซ็ตโลกหากเกิดการแปดเปื้อนระดับวิกฤต), Engine of Nalak\'sha และ Dragon Isles',
        ],
      },
      {
        heading: '4. Dragon Aspects, การทรยศของ Loken, Curse of Flesh และการสละชีพของ Tyr',
        points: [
          'ศึก Galakrond และกำเนิด 5 Dragon Aspects: เมื่อ Proto-Drake มหึมานาม Galakrond กลายพันธุ์และไล่กลืนกินเผ่าพันธุ์เดียวกันใน Northrend ทาง Keeper Tyr จึงร่วมมือกับ Proto-Drakes ทั้ง 5 ตัว (Alexstrasza, Ysera, Nozdormu, Malygos และ Neltharion) โค่นล้ม Galakrond ลงได้ แม้ Odyn จะคัดค้าน แต่เหล่า Keepers ที่เหลือเห็นชอบให้ส่งผ่านพลังของ Pantheon ผ่าน Tyr และเพื่อนพ้อง ยกระดับพวกมันขึ้นเป็น Dragon Aspects เพื่อพิทักษ์ Azeroth ความขัดแย้งนี้ทำให้ Odyn แยกตัวแล้วยก Halls of Valor ลอยขึ้นฟ้า พร้อมบังคับเปลี่ยน Helya เป็น Val\'kyr ตนแรก',
          'Yogg-Saron, Curse of Flesh และการทรยศของ Loken: จากในคุกใต้ Ulduar ทาง Yogg-Saron ได้แพร่เชื้อ Curse of Flesh ผ่านเครื่อง Forge of Wills ทำให้ Titan-forged รุ่นใหม่ค่อยๆ เปลี่ยนจากหินและโลหะเป็นสิ่งมีชีวิตเลือดเนื้อ (Mortals) และยังแทรกซึมบิดเบือนจิตใจ Keeper Loken หลังโศกนาฏกรรมของ Sif จน Loken หลงผิดสังหารและกักขังสหาย Keepers คนอื่นๆ ก่อนยึด Ulduar แล้วปลอมแปลงบันทึกผ่านระบบ Tribunal of Ages',
          'การหลบหนีสู่แดนใต้และวีรกรรมของ Tyr ณ Tirisfal: Keeper Tyr ร่วมมือกับ Archaedas และ Ironaya ชิงแผ่นจารึก Discs of Norgannon (บันทึกประวัติศาสตร์ที่แท้จริงของ Azeroth) แล้วพา Earthen, Mechagnomes และ Vrykul ที่เริ่มได้รับ Curse of Flesh อพยพลงใต้ ทาง Loken จึงส่งอสุรกาย C\'Thraxxi สองตนคือ Zakajz และ Kith\'ix ไล่ล่าจนทันบริเวณทุ่งทางตะวันตกเฉียงเหนือ Keeper Tyr สละชีวิตระเบิดพลังศักดิ์สิทธิ์สังหาร Zakajz และขับไล่ Kith\'ix ให้หนีบาดเจ็บลงใต้ เหล่า Vrykul จึงฝังร่างท่านริมทะเลสาบ ขนานนามดินแดนนั้นว่า Tirisfal (Tyr\'s Fall) และก่อตั้งภาคี Tyr\'s Guard ส่วน Archaedas และ Ironaya พา Earthen ที่เหลือมุ่งลงใต้ไปหลับใหลใน Uldaman เพื่อรอวันตื่นขึ้นเป็น Dwarves, Gnomes และ Humans',
        ],
      },
    ],
    paladinConnection:
      'มรดกจาก The Ordering ใน Era 2 ไม่ได้หยุดอยู่แค่ตำนานยุคบรรพกาล แต่คือต้นกำเนิดสายเลือด Humans, สัญลักษณ์ Silver Hand ของภาคี Paladin รวมถึงรากของ Raid Bosses และดันเจี้ยนสำคัญใน World of Warcraft: Forever (2026):',
    paladinSections: [
      {
        heading: 'ก. รากเหง้าจาก The Ordering สู่ Human Paladin',
        points: [
          'Curse of Flesh — จาก Vrykul สู่ Humans และ Free Will: แม้ Old Gods จะหวังให้ Curse of Flesh ทำให้ Titan-forged อ่อนแอลง ทว่าสำหรับ Vrykul ที่อพยพลงสู่ Eastern Kingdoms (จนลูกหลานกลายมาเป็น Humans รุ่นแรก) ความเป็น Mortals กลับมอบความกล้าหาญ ความเห็นอกเห็นใจ และ Free Will ที่เปิดใจรับศรัทธาแห่ง Holy Light ได้อย่างแท้จริง',
          'แขนเงินของ Tyr -> ตรา Silver Hand และ Tyr\'s Guard: Keeper Tyr เคยสละแขนขวาในการต่อสู้กับ Galakrond และหลอมแขนเงินบริสุทธิ์ขึ้นมาแทนที่ จนเมื่อท่านสละชีวิตปกป้องเผ่าพันธุ์โบราณใน Tirisfal ความเสียสละนี้ถูกสืบทอดผ่านภาคี Tyr\'s Guard และกลายมาเป็นค้อนศึกกับตราประจำภาคี Knights of the Silver Hand',
          'ความลับใน Uldaman และ Discs of Norgannon: Archaedas และ Ironaya ปิดผนึกตนเองใน Uldaman (เขต Badlands แห่ง Khaz Modan) เพื่อพิทักษ์ Discs of Norgannon สำหรับ Human Paladin ช่วงกลางเกม การบุก Uldaman และอ่านแผ่นจารึกโบราณคือช่วงเวลาเปิดเผยความจริงว่าสายเลือดของ Humans และ Dwarves ล้วนถือกำเนิดร่วมกันจากยุค The Ordering',
        ],
      },
      {
        heading: 'ข. ความเชื่อมโยงกับ World of Warcraft: Forever (2026) — มรดกใต้พิภพ Lv 1–60',
        points: [
          'สมรภูมิอุดมการณ์ ณ Tirisfal Glades: ใน WoW: Forever ดินแดน Tirisfal (Tyr\'s Fall) คือกระจกสะท้อนความศรัทธา เมื่ออดีตทหารแห่ง Lordaeron ฟื้นคืนชีพเป็น Undead Paladin ในนาม Tyr\'s Watch เพื่อเฝ้าซากป้อมของ Silver Hand ริมทะเลสาบที่ Zakajz เคยถูกปราบ ทำให้ Human Paladin แห่ง Stormwind ต้องยืนหยัดพิสูจน์อุดมการณ์ของ Tyr ท่ามกลางทั้งความเจ็บปวดของ Forsaken และความคลั่งไคล้ของ Scarlet Crusade',
          'ไฟแค้นจาก Elemental Plane — Ragnaros แห่ง Molten Core: Ragnaros ขุนพลยุค Black Empire ที่ Keeper Tyr และ Odyn เคยผนึกไว้ใน Firelands ถูกพวก Dark Iron Dwarves อัญเชิญหลุดออกมาใต้ Blackrock Mountain ใกล้พรมแดน Stormwind กลายเป็นภัยคุกคามระดับ Raid ยุคแรกที่ Human Paladin ต้องนำทัพลงไปดับไฟบรรพกาล',
          'เงามืดแห่ง Dragon Aspects — Black Dragonflight และ Nefarian: การเสื่อมทรามของ Neltharion จากเสียงกระซิบของ Old Gods ในยุค Era 2 ส่งผลตรงถึงปี 25 ADP เมื่อสายเลือด Black Dragonflight แผ่อิทธิพลครอบงำทั้งราชสำนัก Stormwind และป้อมปราการ Blackwing Lair บนยอด Blackrock Spire ภายใต้การนำของ Nefarian',
          'มรดกแห่ง Aqir และ Titan Facilities (Ahn\'Qiraj, Uldaman & Shaper\'s Terrace): อสุรกาย Kith\'ix ที่หนีรอดจากมือ Keeper Tyr ใน Tirisfal ได้ปลุกเหล่า Aqir ทางใต้ให้กลายพันธุ์เป็นอาณาจักร Qiraji ใต้ Ahn\'Qiraj เพื่อรับใช้ C\'Thun ในศึก Endgame Lv 60 ขณะเดียวกัน Human Paladin ใน WoW: Forever ยังได้สำรวจมรดกยุค Ordering ทั้ง Uldaman และดันเจี้ยนใหม่ Shaper\'s Terrace (Lv 58–60, Un\'Goro Crater สวนทดลองของ Keeper Freya) เพื่อปกป้องความลับของ Titans',
        ],
      },
    ],
  },
  {
    id: 'era_3',
    eraNumber: 3,
    timeframe: 'ราว 16,000 – 10,000 BDP',
    shortTitle: 'Ancient Kalimdor',
    title: 'Ancient Kalimdor และ War of the Ancients',
    englishTitle: 'Ancient Kalimdor & War of the Ancients',
    keyFigures: ['Queen Azshara', 'Malfurion Stormrage', 'Tyrande Whisperwind', 'Illidan Stormrage', 'Deathwing'],
    summary:
      'Azeroth มีมหาทวีปเดียวชื่อ Kalimdor กำเนิดเผ่า Night Elves ริมบ่อ Well of Eternity จนถึงสงคราม War of the Ancients และมหาวิบัติ The Great Sundering',
    paragraphs: [
      'ในยุคบรรพกาล Azeroth มีมหาทวีปเพียงผืนเดียวชื่อว่า Kalimdor เผ่าพันธุ์ Trolls โบราณรุ่งเรืองขึ้นทั่วแผ่นดิน ก่อนที่ Dark Trolls กลุ่มหนึ่งซึ่งตั้งรกรากริมบ่อพลัง Well of Eternity จะดูดซับพลังเวทมนตร์จนวิวัฒนาการกลายเป็นเผ่า Night Elves (Kaldorei) ผู้เฉลียวฉลาดและเป็นอมตะ',
      'ราว 10,000 BDP ทาง Queen Azshara และชนชั้นสูง Highborne ใช้เวท Arcane จากบ่อพลังอย่างฟุ่มเฟือย จนดึงดูด Sargeras และกองทัพ Burning Legion ให้เปิดฉากบุก Azeroth เป็นครั้งแรกในสงคราม War of the Ancients ขณะเดียวกัน Neltharion ก็ถูกเสียงกระซิบของ Old Gods ครอบงำจนกลายเป็น Deathwing สุดท้ายฝ่ายต่อต้านนำโดย Archdruid Malfurion Stormrage, Tyrande Whisperwind และ Illidan Stormrage ขับไล่ Demons ได้สำเร็จ ทว่าแรงระเบิดของ Well of Eternity ได้ก่อให้เกิด The Great Sundering ฉีกมหาทวีปออกเป็น Kalimdor, Eastern Kingdoms, Northrend และ Pandaria พร้อมเกิดวังน้ำวน Maelstrom กลางมหาสมุทร',
    ],
    paladinConnection:
      'หลังเหตุการณ์ The Great Sundering เหล่า Highborne ที่ไม่ยอมเลิกใช้เวท Arcane ถูกเนรเทศข้ามทะเลมายัง Eastern Kingdoms ซึ่งต่อมาได้ถ่ายทอดศาสตร์และพันธมิตรให้แก่อาณาจักรของ Humans ในยุคถัดไป',
  },
  {
    id: 'era_4',
    eraNumber: 4,
    timeframe: '10,000 BDP – 1 BDP',
    shortTitle: 'Age of Kingdoms',
    title: 'ยุคแห่งอาณาจักรใหม่และ Guardians of Tirisfal',
    englishTitle: 'Age of Kingdoms & Guardians of Tirisfal',
    keyFigures: ['King Thoradin', 'Arathor', 'Aegwynn', 'Stormwind', 'Northshire Abbey'],
    summary:
      'การปลูก World Tree Nordrassil, การก่อตั้งอาณาจักร Arathor และ Quel\'Thalas, สงคราม War of the Three Hammers ของ Dwarves และภาคี Guardians of Tirisfal จนถึง Aegwynn',
    paragraphs: [
      'หลังแผ่นดินแยก อารยธรรมฝั่ง Kalimdor ก้าวเข้าสู่ยุค The Long Vigil โดย Night Elves ปฏิเสธเวท Arcane และปลูก World Tree Nordrassil บนยอดเขา Mount Hyjal เหนือบ่อน้ำแห่งใหม่เพื่อรับพรความเป็นอมตะ ส่วนฝั่ง Eastern Kingdoms กลุ่ม Highborne ที่ถูกเนรเทศได้ก่อตั้งอาณาจักร Quel\'Thalas กลายเป็นเผ่า High Elves พร้อมสร้างบ่อพลัง Sunwell ขณะที่เผ่า Humans รวมตัวภายใต้ King Thoradin ก่อตั้งจักรวรรดิ Arathor ณ นคร Strom และร่วมมือกับ High Elves เอาชนะสงคราม Troll Wars (2,800 BDP) ก่อนขยายตัวแตกออกเป็น Seven Kingdoms (รวมถึง Lordaeron และ Stormwind)',
      'ทางฝั่งภูเขา Khaz Modan เผ่า Dwarves เกิดสงครามกลางเมือง War of the Three Hammers (230 BDP) จนเผ่า Bronzebeard ครอง Ironforge ส่วนเผ่า Dark Iron ถอยร่นไป Blackrock Mountain และเผลอปลุก Firelord Ragnaros ขึ้นมา ขณะเดียวกันเหล่า Guardians of Tirisfal ได้รับการส่งต่อพลังเพื่อคอยล่า Demons อย่างลับๆ จนถึงยุคของ Aegwynn ผู้โค่น Avatar of Sargeras ลงได้ แต่ถูกวิญญาณของจอมมารแอบแฝงเข้ามาและส่งต่อถึง Medivh บุตรชายของนาง',
    ],
    paladinConnection:
      'ทางตอนใต้ Kingdom of Stormwind เติบโตขึ้นใน Elwynn Forest โดยมี Northshire Abbey เป็นศูนย์กลางของ Church of the Holy Light และเหล่านักบวช Clerics of Northshire ผู้ปูรากฐานศรัทธาให้ตัวละคร Lv 1 ของคุณ',
  },
  {
    id: 'era_5',
    eraNumber: 5,
    timeframe: 'ปีที่ 0 – 8 ADP',
    shortTitle: 'First & Second Wars',
    title: 'First War & Second War — การเปิด Dark Portal',
    englishTitle: 'First & Second Wars · The Dark Portal & Silver Hand',
    keyFigures: ['Medivh', 'Anduin Lothar', 'Alonsus Faol', 'Uther the Lightbringer', "Ner'zhul"],
    summary:
      'Medivh และ Gul\'dan เปิดประตู Dark Portal, ความพินาศของ Stormwind, กำเนิดอัศวิน Paladin รุ่นแรกแห่ง Silver Hand และกำเนิด Lich King หลังจบสงคราม',
    paragraphs: [
      'First War (ปีที่ 0–4 ADP): Guardian Medivh (ที่ถูกวิญญาณ Sargeras ครอบงำ) ร่วมมือกับ Orc Warlock Gul\'dan เปิดประตูมิติ Dark Portal เชื่อมดาว Draenor สู่ Azeroth กองทัพ Orcs (The Horde) ที่ดื่มเลือดปีศาจบุกถล่ม Stormwind จนล่มสลายและสังหาร King Llane Wrynn ทำให้แม่ทัพ Anduin Lothar ต้องอพยพชาวเมืองและเจ้าชาย Varian หนีขึ้นเหนือไปยังอาณาจักร Lordaeron',
      'Second War (ปีที่ 4–6 ADP): Humans, Elves และ Dwarves รวมตัวกันเป็น Alliance of Lordaeron นำโดย Anduin Lothar และ Turalyon ในศึกนี้ Archbishop Alonsus Faol ได้คัดเลือกอัศวินผู้ทรงคุณธรรมอย่าง Uther the Lightbringer มาก่อตั้งภาคี Knights of the Silver Hand หรือ Paladin รุ่นแรกของโลก จนพลิกเกมผลักดัน Horde กลับเข้าและทำลาย Dark Portal ได้สำเร็จ ต่อมาในปีที่ 8 ADP ฝั่งดาว Draenor ทาง Orc Shaman Ner\'zhul เปิดประตูมิติมากเกินไปจนดาวแตกสลายเป็น Outland และถูก Demon Lord Kil\'jaeden จับวิญญาณผนึกไว้ใน Frozen Throne บน Northrend ในฐานะ Lich King',
    ],
    paladinConnection:
      'นี่คือยุคกำเนิดของคลาส Human Paladin อย่างแท้จริง! ทุกวิชาที่คุณเริ่มฝึกตั้งแต่ Consecrated Letter, Seal of Righteousness ไปจนถึง Blessing of Might ล้วนสืบทอดโดยตรงจากคำสอนของ Alonsus Faol และ Uther the Lightbringer ในช่วง Second War',
  },
  {
    id: 'era_6',
    eraNumber: 6,
    timeframe: 'ปีที่ 20 – 21 ADP',
    shortTitle: 'The Third War',
    title: 'Third War และระเบียบโลกใหม่',
    englishTitle: 'The Third War & Aftermath',
    keyFigures: ['Arthas Menethil', 'Sylvanas Windrunner', 'Thrall', 'Jaina Proudmoore', 'Archimonde'],
    summary:
      'โรคระบาด Plague of Undeath ทำลาย Lordaeron, Prince Arthas หยิบดาบ Frostmourne, Battle of Mount Hyjal และการก่อตั้ง Orgrimmar กับ The Forsaken',
    paragraphs: [
      'การล่มสลายของ Lordaeron: Lich King แพร่เชื้อโรคระบาด Plague of Undeath ไปทั่วอาณาจักร Humans ทางเหนือ ทำให้ Prince Arthas Menethil ยอมขายวิญญาณให้ Runeblade Frostmourne สังหารบิดาและอาจารย์ Uther the Lightbringer ก่อนนำกองทัพ The Scourge ทำลาย Lordaeron และ Quel\'Thalas จนย่อยยับ พร้อมสังหาร Ranger-General Sylvanas Windrunner',
      'Battle of Mount Hyjal: กองทัพ Burning Legion นำโดย Archimonde บุกทำลาย World Tree Nordrassil แต่ถูกกองกำลังผสมของ Thrall (ผู้นำ Horde ยุคใหม่), Jaina Proudmoore และ Night Elves ร่วมมือกันโค่นล้มได้สำเร็จ แลกกับการสูญเสียความเป็นอมตะของ Night Elves หลังสงครามในปีที่ 21 ADP ทาง Thrall ได้นำ Orcs, Trolls และ Tauren ก่อตั้งเมืองหลวง Orgrimmar ใน Durotar ขณะที่ Sylvanas Windrunner ปลดแอกเหล่า Undead ก่อตั้งกลุ่ม The Forsaken ใต้ซากนคร Lordaeron (Undercity)',
    ],
    paladinConnection:
      'เมื่ออาณาจักร Lordaeron ล่มสลาย (กลายเป็นเพียงซาก Ruins of Lordaeron) และภาคี Silver Hand ทางเหนือแตกกระสานซ่านเซ็น ความหวังในการสืบทอดเจตนารมณ์ของ Holy Light จึงย้ายศูนย์กลางลงมายัง Kingdom of Stormwind ทางใต้',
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
      '4 ปีหลัง Third War สันติภาพอันเปราะบางพังทลาย ราชสำนัก Stormwind เผชิญเงาของ Onyxia และ Defias Brotherhood ขณะที่ผู้กล้าหน้าใหม่ก้าวออกจาก Northshire Abbey',
    paragraphs: [
      'สี่ปีหลัง Third War (ปีที่ 25 ADP) สันติภาพอันเปราะบางระหว่าง The Alliance และ The Horde เริ่มพังทลาย ฝั่งมนุษย์เผชิญวิกฤตการเมืองภายในเมื่อกษัตริย์ Varian Wrynn หายตัวไปอย่างลึกลับระหว่างเดินทางไปเจรจาสันติภาพ ทำให้ขุนนาง Bolvar Fordragon และที่ปรึกษา Lady Katrana Prestor (ร่างจำแลงของ Black Dragon นาม Onyxia) กุมอำนาจใน Stormwind ขณะที่ Stonemasons Guild ซึ่งถูกขุนนางเบี้ยวค่าจ้างได้หนีไปก่อตั้งกลุ่มกบฏ Defias Brotherhood นำโดย Edwin VanCleef และแทรกซึมเข้ามาถึงชายขอบ Elwynn Forest ส่วนฝั่ง Horde ภายใต้การนำของ Thrall ก็ต้องเผชิญแรงกดดันจากกลุ่ม The Forsaken และความตึงเครียดตามพรมแดน',
      'นี่คือจุดเริ่มต้นการผจญภัยใน World of Warcraft: Forever (Classic+) — โลกที่ภัยคุกคามหลักไม่ได้มาจากต่างดาว แต่เป็นการเมืองภายใน รวมถึง Black Dragons (Onyxia และ Nefarian), Firelord Ragnaros, Old God C\'Thun ที่เริ่มตื่นขึ้น, กองทัพ The Scourge ของ Kel\'Thuzad ตลอดจนปริศนาเฉพาะของ Forever เช่น ห่วงโซ่ห้องสมุด Northshire Abbey, Hall of Thanes และ Ruins of Lordaeron ท่ามกลางสมรภูมิเหล่านี้ อัศวิน Human Paladin หน้าใหม่จึงก้าวออกมาปกป้องผืนแผ่นดินเกิดจากจุดเริ่มต้นเล็กๆ ใน Northshire Valley',
    ],
    paladinConnection:
      'จุดเริ่มต้นที่พิกัด (48.2, 42.9) หน้า Northshire Abbey เคียงข้าง Deputy Willem, Marshal McBride และครูฝึก Brother Sammuel (50.4, 42.0) คือช่วงเวลาที่ประวัติศาสตร์กว่าแสนปีส่งต่อมาถึงมือคุณ — พร้อมออกเดินทางสู่ระดับตำนาน!',
  },
];
