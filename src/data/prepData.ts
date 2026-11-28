export type AlertSeverity = 'danger' | 'warning';

export interface CriticalAlert {
  id: string;
  severity: AlertSeverity;
  title: string;
  detail: string;
}

export interface PrepItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  commands: string[];
  tip?: string;
}

export interface PrepPhase {
  phase_id: string;
  title: string;
  subtitle: string;
  items: PrepItem[];
}

export interface EssentialAddonItem {
  id: string;
  name: string;
  category: string;
  priority: 'Core' | 'Forever Built-in / Lore' | 'Combat & Quality of Life';
  purpose: string;
  setupNote: string;
}

export interface ControllerSlot {
  id: string;
  input: string;
  mode: string;
  assignment: string;
  rationale: string;
}

export interface PaladinMacroEntry {
  id: string;
  title: string;
  unlockStage: string;
  slotSuggestion: string;
  code: string;
  explanation: string;
}

export interface PrepData {
  app_meta: {
    title: string;
    scope: string;
    profile: {
      main_character: string;
      alt_character: string;
      hardware_and_ui: string;
      network_target: string;
    };
  };
  critical_alerts: CriticalAlert[];
  phases: PrepPhase[];
}

export const ESSENTIAL_ADDONS: EssentialAddonItem[] = [
  {
    id: 'addon-chronicle',
    name: 'Chronicle Journal',
    category: 'Forever Core Lore',
    priority: 'Forever Built-in / Lore',
    purpose: 'บันทึกเรื่องราวของเควสต์และมอนสเตอร์ตัวแรกทุกสายพันธุ์ในโลก WoW: Forever',
    setupNote: 'เปิดอ่านทุกครั้งหลังส่งเควสต์และหลังฆ่า Mob สายพันธุ์ใหม่ตัวแรก (เช่น Wolf, Kobold, Defias)',
  },
  {
    id: 'addon-spoken-dialogue',
    name: 'Spoken Places + DialogueUI',
    category: 'Immersive Narration',
    priority: 'Forever Built-in / Lore',
    purpose: 'บรรยายประวัติพื้นที่เมื่อเดินเข้าโซนใหม่ และจัดหน้าต่างคุย NPC ให้กดปุ่ม X บนจอยอ่านง่าย',
    setupNote: 'เปิด Audio Ducking เพื่อลดเสียงเกมขณะอ่าน/ฟัง Spoken Places และกดปุ่ม Interact (X) เดินบทสนทนา',
  },
  {
    id: 'addon-questie',
    name: 'Questie',
    category: 'Zone Completionist',
    priority: 'Core',
    purpose: 'แสดงเครื่องหมาย ! / ? ของทุกเควสต์ในโซน (รวมเควสต์ Lv 5 ใหม่ของ Forever) เพื่อไม่ให้พลาด Missables',
    setupNote: 'ใน Pop-up แรกให้เลือก Blizzard Tracker และปิด Quest Blobs ของตัวเกมหลักเพื่อไม่ให้ไอคอนซ้อนกัน',
  },
  {
    id: 'addon-fivesecondrule',
    name: 'FiveSecondRule',
    category: 'Paladin Mana Economy',
    priority: 'Combat & Quality of Life',
    purpose: 'แสดงแถบจับเวลา 5 วินาทีหลังร่ายเวท (Spirit Regeneration) ควบคู่กับ Built-in Swing Timer',
    setupNote: 'ช่วยคุมจังหวะ Front-Loading (Judgement เปิดไฟต์ครั้งเดียว -> ตีธรรมดาปิดฉากจน Mana เด้งเต็ม)',
  },
  {
    id: 'addon-bugsack',
    name: 'BugSack (+ !BugGrabber)',
    category: 'Client Stability',
    priority: 'Combat & Quality of Life',
    purpose: 'ดักจับ Lua Errors จาก Addon เงียบๆ ไม่ให้เด้งบังกลางหน้าจอระหว่างสู้ด้วยจอย',
    setupNote: 'ตั้งค่า Mute เสียงแจ้งเตือนใน BugSack และรัน /console ScriptErrors 0 คู่กัน',
  },
];

export const CONTROLLER_BINDINGS: ControllerSlot[] = [
  {
    id: 'pad-l4',
    input: 'L4 (Back Left Paddle)',
    mode: 'Hardware Remap',
    assignment: 'D-Pad Left (เช่น Target Nearest Enemy / Tab Target)',
    rationale: 'GameSir Nova 2 Lite ไม่สามารถ Bind L4 เป็นปุ่มคีย์บอร์ดได้ จึงแมปเป็น D-Pad Left ผ่านปุ่ม M + L4',
  },
  {
    id: 'pad-r4',
    input: 'R4 (Back Right Paddle)',
    mode: 'Hardware Remap',
    assignment: 'D-Pad Right (ผูก Macro /startattack)',
    rationale: 'แมปเป็น D-Pad Right ผ่านปุ่ม M + R4 แล้ววาง Macro /startattack เพื่อเปิดการฟันทันทีโดยไม่ต้องปล่อยอนาล็อก',
  },
  {
    id: 'pad-abxy',
    input: 'A / B / X / Y (Locked by Gamepad UI)',
    mode: 'Direct Action Bar',
    assignment: 'A = Jump · X = Interact · B / Y + LT/RT = Judgement, Seal, Holy Light [@player]',
    rationale: 'Gamepad UI ล็อกปุ่ม ABXY ไว้กับ Action Bar และ Interact จึงใช้ Macro รวม /startattack และ [@player] เพื่อลดจำนวนปุ่มที่ต้องกด',
  },
  {
    id: 'pad-triggers',
    input: 'LT / RT + Face / D-Pad',
    mode: 'Modifier Bar',
    assignment: 'Auras (Devotion Aura), Blessings [@player], Basic Campfire, Mount / Bags',
    rationale: 'ย้ายสกิลบัฟระยะยาว 1 ชั่วโมงและของใช้นอกคอมแบตมาอยู่บนแถบ LT/RT เพื่อเก็บปุ่มเดี่ยวไว้ใช้ในไฟต์',
  },
];

export const PALADIN_MACROS: PaladinMacroEntry[] = [
  {
    id: 'macro-startattack',
    title: 'Pure Start Attack (ผูก R4)',
    unlockStage: 'Lv 1+',
    slotSuggestion: 'R4 (D-Pad Right)',
    code: '/startattack',
    explanation: 'สั่งเริ่มโจมตีเป้าหมายตรงหน้า (Soft Target) ทันทีโดยไม่ยกเลิกการโจมตีหากกดซ้ำ',
  },
  {
    id: 'macro-judgement',
    title: 'Judgement + Start Attack',
    unlockStage: 'Lv 4+',
    slotSuggestion: 'ABXY หลัก',
    code: '#showtooltip Judgement\n/startattack\n/cast Judgement',
    explanation: 'ยิง Judgement (Off-GCD) พร้อมเปิด Swing อัตโนมัติ ไม่ลบ Seal ออกจากตัว และนับจังหวะ FiveSecondRule ต่อได้ทันที',
  },
  {
    id: 'macro-seal',
    title: 'Seal of Righteousness + Start Attack',
    unlockStage: 'Lv 1+',
    slotSuggestion: 'ABXY หลัก',
    code: '#showtooltip Seal of Righteousness\n/startattack\n/cast Seal of Righteousness',
    explanation: 'เปิด Seal พร้อมเข้าฟันทันทีในปุ่มเดียว สลับไปใช้กับอาวุธ 2H จังหวะช้าได้อย่างลื่นไหล',
  },
  {
    id: 'macro-holylight',
    title: 'Self-Heal Holy Light [@player]',
    unlockStage: 'Lv 1+',
    slotSuggestion: 'ABXY / LT+ABXY',
    code: '#showtooltip Holy Light\n/cast [@player] Holy Light',
    explanation: 'ร่าย Holy Light ใส่ตัวเองเสมอแม้ยังล็อกเป้าศัตรูอยู่ เหมาะมากสำหรับ Gamepad UI ที่เลื่อนเมาส์คลิกเฟรมตัวเองยาก',
  },
  {
    id: 'macro-might',
    title: 'Self-Buff Blessing of Might [@player]',
    unlockStage: 'Lv 4+',
    slotSuggestion: 'LT/RT + D-Pad',
    code: '#showtooltip Blessing of Might\n/cast [@player] Blessing of Might',
    explanation: 'ต่อบัฟ Attack Power 1 ชั่วโมงให้ตัวเองโดยไม่หลุดเป้าศัตรู (เปลี่ยนชื่อเป็น Blessing of Wisdom เมื่อถึง Lv 14)',
  },
  {
    id: 'macro-bubble',
    title: 'Emergency Stopcast + Divine Protection',
    unlockStage: 'Lv 6+',
    slotSuggestion: 'LT + B/Y (ฉุกเฉิน)',
    code: '#showtooltip Divine Protection\n/stopcasting\n/cast Divine Protection',
    explanation: 'ตัดการร่ายเวทที่ค้างอยู่แล้วกดโล่อมตะทันทีเมื่อพลาดดึงมอนสเตอร์เกิน 2 ตัว',
  },
];

export const PREP_DATA: PrepData = {
  app_meta: {
    title: 'World of Warcraft: Forever (2026) — คู่มือเตรียมความพร้อม Addons (Questie Primary), GameSir Nova 2 Lite & Macro Lv 1–20',
    scope: 'Human Retribution Paladin Completionist Hub (PvE · GameSir Nova 2 Lite · Lv 1–20 Setup)',
    profile: {
      main_character: 'Human Paladin (ตัวละครหลักเดียวตลอดไป)',
      alt_character: '1 Alliance Bank Alt หน้า Auction House',
      hardware_and_ui: 'GameSir Nova 2 Lite (L4=D-Pad Left, R4=D-Pad Right) + Blizzard Native Gamepad UI (PadForge Optional)',
      network_target: 'Ping ~150 ms',
    },
  },
  critical_alerts: [
    {
      id: 'ALERT-1',
      severity: 'danger',
      title: 'กฎเหล็กเรื่องชื่อหน้า (First Name Uniqueness Rule)',
      detail:
        "แม้ WoW: Forever จะตั้งชื่อ-นามสกุล (First Name + Surname) ได้ แต่ระบบจดหมายและ Auction House ตรวจสอบเฉพาะ 'ชื่อหน้า (First Name)' เท่านั้น และไม่สามารถแอดตัวละครของตัวเองเข้า Friends List ได้ หากตั้งชื่อหน้าซ้ำกับผู้เล่นอื่นหรือซ้ำกันเองระหว่าง Paladin กับ Bank Alt จะส่งของหากันไม่ได้หรือของประมูลเด้งผิดตัว",
    },
    {
      id: 'ALERT-2',
      severity: 'warning',
      title: 'กฎ Launch Build 2 ข้อที่ต้องทำเอง',
      detail:
        '(1) สกิลที่เรียนใหม่จากครูฝึกจะไม่เด้งเข้า Action Bar ของจอยอัตโนมัติ (2) กระเป๋าใหม่ที่เก็บหรือซื้อได้จะไม่สวมใส่อัตโนมัติ ต้องเปิดกระเป๋า (Combine Bags) ลากใส่ช่องกระเป๋าเองทุกครั้ง',
    },
    {
      id: 'ALERT-3',
      severity: 'danger',
      title: 'ห้ามขายไอเทมเริ่มเควสต์เด็ดขาด',
      detail:
        "มอนสเตอร์ทั่วไปและ Rare ใน Forever มักดรอปไอเทมหน้าตาเหมือนขยะที่เริ่มเควสต์ได้ ให้ตรวจ Tooltip คำว่า 'This Item Begins a Quest' เสมอ โดยเฉพาะ Nibbled-On Book (เปิดสายเควสต์รับกระเป๋าหนังสือ 6 ช่อง) และ Croaky (ดรอป Croaky's Head 82%)",
    },
  ],
  phases: [
    {
      phase_id: 'phase_a',
      title: 'Phase A: หน้าสร้างตัวละคร & วางระบบ Bank Alt หน้า Auction House',
      subtitle: 'ทำก่อนเริ่มเก็บเลเวลเพื่อวางรากฐานพื้นที่เก็บของและการเงินระยะยาว',
      items: [
        {
          id: 'A1',
          tag: 'Server Ruleset',
          title: 'เลือกเซิร์ฟเวอร์แบบ Normal หรือ Roleplay (RP)',
          description:
            'หลีกเลี่ยงเซิร์ฟเวอร์ PvP / RP-PvP เพราะสภาพแวดล้อม Ping 150 ms และความเร็วการหันมุมกล้องของจอยจะเสียเปรียบผู้เล่นเมาส์+คีย์บอร์ดใน Open World มาก',
          commands: [],
          tip: 'แนะนำเลือก Normal / RP เพราะระบบ GameSir Nova 2 Lite และ Ping ~150ms เหมาะกับ PvE มากกว่า ช่วยให้โฟกัสการทำ Lore และ Completionist ได้ 100% โดยไม่ต้องกังวล Gankers',
        },
        {
          id: 'A2',
          tag: 'Character Name',
          title: 'ตั้งชื่อหน้า (First Name) ของทั้ง 2 ตัวละครให้ไม่ซ้ำใคร',
          description:
            'กำหนด First Name ตัวหลัก Human Paladin และ Bank Alt ให้มีเอกลักษณ์เฉพาะตัว เพื่อให้ระบบจดหมายส่งของระหว่างตัวละครและ Auction House ทำงานได้ถูกต้องทันที',
          commands: [],
          tip: 'ตั้งชื่อหน้าไม่ซ้ำใครบนเซิร์ฟเวอร์เพื่อให้ระบบจดหมาย Instant Mail ภายในบัญชีและ AH ทำงานราบรื่น 100%',
        },
        {
          id: 'A3',
          tag: 'Bank Alt Setup',
          title: 'สร้าง Bank Alt ฝั่ง Alliance และวิ่งเข้าเมืองหลักทันที',
          description:
            'สร้างเผ่า Human วิ่งตรงออกจาก Northshire ขึ้นเหนือเข้า Stormwind City Trade District (~4–5 นาที) หรือเผ่า Dwarf/Gnome วิ่งเข้า Ironforge เพื่อใช้เป็นจุดจอดใน Rest Area (ล็อกเอาต์ได้ทันทีไม่ต้องรอ 20 วินาที)',
          commands: [],
          tip: 'ใช้เส้นทางลัดเลาะผ่านป่า Elwynn (หลีกเลี่ยงมอนสเตอร์แดง) วิ่งเกาะถนนใหญ่ถึง Stormwind Gates ภายใน 4 นาที',
        },
        {
          id: 'A4',
          tag: 'Stormwind Hub',
          title: 'ปักหลักจุดยุทธศาสตร์หน้า Auction House ใน Stormwind',
          description:
            'จอด Bank Alt ใน Trade District ระหว่าง Auctioneer Jaxon (มีตู้จดหมายตั้งอยู่หน้าประตูอาคาร AH ทันที), ธนาคารฝั่ง Valley of Heroes (Olivia Burnside: ช่องเก็บของ 48 ช่อง + 8 ช่องกระเป๋าธนาคาร โดยช่องแรกปลดล็อกราคา 10 silver) และครูฝึก Enchanting (Betty Quin ใกล้ Stockades) สำหรับไว้แยกธาตุของเขียว/ฟ้า',
          commands: [],
          tip: 'จุดนี้ใกล้ทั้งตู้จดหมาย ธนาคาร และ AH มากที่สุดในเกม เดินไม่เกิน 3 ก้าว ประหยัดเวลาส่งของทุกรอบ',
        },
        {
          id: 'A5',
          tag: 'Mail Mechanics',
          title: 'เข้าใจระบบจดหมายและพื้นที่ฝากของฟรี 60 วัน',
          description:
            "จดหมายที่ส่งระหว่างตัวละครในบัญชีเดียวกันส่งถึง 'ทันที (Instant)' เสียค่าส่งชิ้นละ 30 copper กล่องจดหมายแสดงได้สูงสุด 50 ชิ้น เก็บได้ 30 วันและตีกลับอีก 30 วัน รวมเป็นที่พักของชั่วคราว 60 วัน (ส่วนดีเลย์ 1 ชั่วโมงใช้เฉพาะจดหมายส่งหาผู้เล่นอื่นและเงินค่าขายของจาก AH)",
          commands: [],
          tip: 'ใช้กล่องจดหมาย Bank Alt เป็นคลังแสงสำรองเก็บวัตถุดิบทำเควสต์และหินลับมีดได้นาน 60 วัน',
        },
        {
          id: 'A6',
          tag: 'Legacy Bonus',
          title: 'ทางเลือกเสริม: เก็บ Bank Alt ถึงเลเวล 10 เพื่อช่วยปั้น Legacy Points',
          description:
            'เนื่องจากคุณเล่น Paladin เพียงตัวเดียวตลอดไป การนำ Bank Alt ไปเก็บถึงเลเวล 10 จะช่วยให้เรียน Journeyman Crafting Professions (เช่น Enchanting + Tailoring) เพื่อช่วยเก็บ Account-Wide Legacy Points ให้บัญชีหลักได้เร็วขึ้น',
          commands: [],
          tip: 'คุ้มค่ามากเพราะปลดล็อกโบนัส Legacy Account-Wide ที่ช่วยเพิ่มอัตราดรอปและแต้มสะสมให้ตัวหลัก Paladin',
        },
        {
          id: 'A7',
          tag: 'First Login',
          title: 'เลือก Experience Preset ตอนล็อกอินแรกเป็น Enhanced',
          description:
            'ช่วยให้ได้ระบบ One-Bag, โมเดลความละเอียดสูง, Transmog และ UI กึ่งกลางทันที จากนั้นค่อยปิด Quest Blobs ของตัวเกมเพื่อให้ไอคอน Questie ทำงานเป็นหลัก',
          commands: [],
          tip: 'ตั้งค่านี้ตั้งแต่เข้าเกมครั้งแรกเพื่อความสะอาดตาของ UI และระบบกระเป๋าใบเดียว (One-Bag)',
        },
      ],
    },
    {
      phase_id: 'phase_b',
      title: 'Phase B: ตั้งค่าเร่งด่วน ณ จุดเกิดเลเวล 1 (ก่อนเดินออกจากลาน)',
      subtitle: 'ปรับจูนฮาร์ดแวร์, คำสั่งลด Ping 150 ms และระบบจอยให้พร้อมก่อนรับเควสต์แรก',
      items: [
        {
          id: 'B1',
          tag: 'Hardware',
          title: 'เชื่อมต่อ GameSir Nova 2 Lite โหมด 1000Hz และรีแมป L4/R4',
          description:
            'ใช้ 2.4GHz Wireless Dongle (Home + X ค้าง 2 วิ) หรือสาย USB-C เท่านั้น (ห้ามใช้ Bluetooth), เช็กโหมด XInput (Menu + View ค้าง 2 วิ), กด M สองครั้งล้าง Turbo, ปิด Hair Trigger บน LT/RT และแมป L4 = D-Pad Left, R4 = D-Pad Right (กด M + L4/R4 ค้างจนไฟกระพริบช้า -> กด D-Pad -> กด L4/R4 ยืนยัน)',
          commands: [],
          tip: 'ห้ามใช้ Bluetooth เด็ดขาดเพราะ Latency สูงกว่า 2.4GHz Dongle 3 เท่า ใช้ 2.4GHz เพื่อให้ตอบสนองใต้ 1ms เหมาะกับ Ping 150ms',
        },
        {
          id: 'B2',
          tag: 'CVars (Ping 150ms)',
          title: 'รันชุดคำสั่ง Console ลด Latency และเปิดระบบจอยถาวร',
          description:
            'พิมพ์คำสั่งด้านล่างทีละบรรทัดในช่องแชทเพื่อปรับ SpellQueueWindow เป็น 250 ms (Ping 150 + Buffer 100 ms), ออกสกิลทันทีที่กดปุ่มลง (ActionButtonUseKeyDown 1), เปิดจอยถาวร, Soft Target และขยายมุมกล้องให้กว้างขึ้น',
          commands: [
            '/console GamePadEnable 1',
            '/console SpellQueueWindow 250',
            '/console ActionButtonUseKeyDown 1',
            '/console SoftTargetEnemy 1',
            '/console SoftTargetInteract 1',
            '/console cameraDistanceMaxZoomFactor 2.6',
            '/console autoLootDefault 1',
          ],
          tip: 'ชุดคำสั่งนี้จำเป็นอย่างยิ่งสำหรับผู้เล่นจอย + Ping 150ms ช่วยลดความหน่วงเวลาออกสกิลและกดเควสต์',
        },
        {
          id: 'B3',
          tag: 'Options',
          title: 'ตั้งค่า Esc -> Options หมวดสำคัญสำหรับ Controller & Swing',
          description:
            'ตั้ง Follow Camera = Never | Max Camera Distance = Max | Sticky Targeting = OFF | Auto Loot = ON | Combine Bags = ON | Status Text = Both | Target of Target = ON | Personal Resource Display = ON | Low-Health Flash = ON | Built-in Swing Timer = ON (หรือใช้ Addon ForeverSwing แทน) | Optimize Network for Speed = ON',
          commands: [],
          tip: 'เปิด Auto Loot และ Combine Bags ช่วยให้เล่นผ่านจอย GameSir ได้ลื่นไหล ไม่ต้องใช้เมาส์คลิกเก็บของ',
        },
        {
          id: 'B4',
          tag: 'Gamepad & Edit Mode',
          title: 'จัด Edit Mode (แก้บั๊กล็อกโปรไฟล์) และตั้งค่า Gamepad UI / PadForge',
          description:
            'ปิด Enable Gamepad UI ชั่วคราวก่อนเข้าไปจัด/เซฟหน้าต่างหลักใน Edit Mode (Modern Preset) จากนั้นเปิด Enable Gamepad UI กลับมาตั้งค่า: Movement Face Angle Combat = 105–180, Back Pedal Stick Threshold = 0.65, Press and Hold Casting = ON, Soft Target Enemy & Interact = ON และเปิด Compact Mode บนแถบสกิลจอย (หากลง PadForge ให้คง Narcissus_GamePad = Disabled)',
          commands: [],
          tip: 'ต้องปิด Gamepad UI ก่อนจัด Edit Mode ทุกครั้ง มิฉะนั้น UI จะล็อกไม่ยอมให้ย้ายเฟรม',
        },
        {
          id: 'B5',
          tag: 'Addon Sync & Test',
          title: 'จูน Questie-Primary, ปิด Auto-Quest ใน Leatrix_Plus และเทส Spoken + R4',
          description:
            'เลือก Blizzard Tracker ใน Pop-up แรกของ Questie, ปิด Gathering/Herbs/Ores ใน Questie เพื่อให้ GatherLite ดูแลแทน, ปิด Automate Quests ใน /ltp (เพื่อไม่ข้ามเสียง Spoken), ปิดหมุดแผนที่ของ ATT/BtWQuests และ Mute เสียง BugSack จากนั้นเดินไปกด X คุยกับ Deputy Willem (48.2, 42.9) และกด R4 เทส Macro /startattack',
          commands: [],
          tip: 'สังเกตเสียงพากย์ Spoken Places จะดังแทรกเบาลงอัตโนมัติ (Audio Ducking) ยืนยันว่า Addon ทำงานสมบูรณ์โดยไม่ทับซ้อนกัน',
        },
      ],
    },
    {
      phase_id: 'phase_c',
      title: 'Phase C: ความพร้อมการรบ & เช็กลิสต์สำคัญ Northshire Valley (Lv. 1–5)',
      subtitle: 'กฎเหล็กการต่อสู้ Paladin, อาวุธ 2H, เควสต์ลับ และการเตรียมเสบียง (ดูไกด์เดินเควสต์ละเอียดในหน้า Lv 1–5 Guide)',
      items: [
        {
          id: 'C1',
          tag: 'Lv 1 Class Quest',
          title: 'รับ Consecrated Letter และเข้าพบครูฝึก Brother Sammuel ในโบสถ์',
          description:
            "เกิดข้าง Deputy Willem (48.2, 42.9) รับ 'A Threat Within' ส่ง Marshal McBride (48.9, 41.6) แล้วรับ 'Consecrated Letter' ไปคุยกับครูฝึก Paladin Brother Sammuel (50.4, 42.1) ภายในโบสถ์ทันที",
          commands: [],
          tip: 'Be mindful of respawn timers at Northshire before venturing outside—always speak to Paladin Trainer Brother Sammuel inside the Abbey first to claim your starter weapon.',
        },
        {
          id: 'C2',
          tag: 'Route Step 1',
          title: 'เป้าหมายรอบที่ 1: เคลียร์ Kobold Vermin และล่าหมาป่าหลังโบสถ์',
          description:
            "รับ 'Kobold Camp Cleanup' และ 'Wolves Across the Border' จาก Eagan (48.9, 40.1) กวาดล้าง Kobold Vermin (48.9, 36.4) และ Timber Wolves ตุน Stringy Wolf Meat ไว้ในกระเป๋าห้ามขาย",
          commands: [],
          tip: 'Be mindful of respawn timers at Northshire around the Kobold camps and hills; pull wolves individually to avoid multi-target overwhelm on controller.',
        },
        {
          id: 'C3',
          tag: 'Route Step 2',
          title: 'เป้าหมายรอบที่ 2: เคลียร์ไร่องุ่นและคว้าอาวุธ 2H จาก Brotherhood of Thieves',
          description:
            "ทำเควสต์ 'Milly\'s Harvest' และ 'Brotherhood of Thieves' ในไร่องุ่น (53.5, 50.0) เลือกรับอาวุธ 2H ช้าทรงพลัง (เช่น Militia Warhammer) ซึ่งเป็นอาวุธหลักใช้ยาวไปถึง Westfall",
          commands: [],
          tip: 'Choose the Militia Warhammer (2H) from Brotherhood of Thieves; slow, hard-hitting two-handers maximize your Seal of Righteousness holy burst all the way through Westfall.',
        },
        {
          id: 'C4',
          tag: 'Route Step 3',
          title: 'เป้าหมายรอบที่ 3: ปราบ Garrick Padfoot และบุกเหมือง Echo Ridge',
          description:
            "ส่ง 'Grape Manifest', ปราบ Garrick Padfoot (57.5, 48.2) และเคลียร์เหมือง Echo Ridge Mine (47.8, 31.6) ให้ครบทุกเควสต์ก่อนรับ 'Report to Goldshire' และ 'Rest and Relaxation'",
          commands: [],
          tip: 'Be mindful of respawn timers at Northshire inside Echo Ridge Mine and Garrick Padfoot’s camp—pull Garrick’s two Defias bodyguards away first.',
        },
        {
          id: 'C5',
          tag: 'Special Loot',
          title: 'เควสต์ลับและแรร์ไอเทม: ดรอป Nibbled-On Book และ Croaky\'s Head',
          description:
            "ห้ามขายไอเทมเริ่มเควสต์: ดรอป 'Nibbled-On Book' จาก Kobold เพื่อทำเควสต์รับกระเป๋า 6-slot Book Bag และล่าแรร์กบ 'Croaky' เอา Croaky\'s Head ก่อนเดินออกสู่ Elwynn Forest",
          commands: [],
          tip: "Never vendor the 'Nibbled-On Book' from Kobolds—it unlocks the hidden Book Inventory quest chain for a free 6-slot Book Bag in Northshire.",
        },
        {
          id: 'C6',
          tag: 'Combat & Racials',
          title: 'กลยุทธ์การต่อสู้ Paladin: อาวุธ 2H ช้า + Front-Loading & FiveSecondRule',
          description:
            'ถืออาวุธ 2H ช้าที่ดาเมจสูงสุดเพื่อ Seal of Righteousness; เมื่อถึง Lv 4 ใช้ Judgement เปิดไฟต์ครั้งเดียวแล้วปล่อยฟันธรรมดาปิดฉาก เพื่อให้หลอด FiveSecondRule ฟื้น Mana เต็มอัตรา',
          commands: [],
          tip: 'Use Judgement during the pull to front-load holy damage without dropping your Seal, then let the FiveSecondRule kick in for passive mana regen.',
        },
        {
          id: 'C7',
          tag: 'Campfire & Cooking',
          title: 'เตรียมเสบียงและวิชาชีพ: ตุน Stringy Wolf Meat และใช้ Basic Campfire',
          description:
            'ตุนเนื้อ Wolf Meat อย่างน้อย 15 ชิ้นไปเรียน Cooking (+5% XP) กับ Tomas ใน Goldshire และใช้ Basic Campfire นอกเมืองรับบัฟ Rested XP พร้อมติดตั้งอุปกรณ์แคมป์เสริม',
          commands: [],
          tip: 'Stockpile at least 15 Stringy Wolf Meat before heading to Goldshire—cooked food provides a valuable +5% monster XP buff in WoW: Forever.',
        },
      ],
    },
    {
      phase_id: 'phase_d',
      title: 'Phase D: แผนต่อยอดหลังพ้นเลเวล 5 สู่เลเวล 20 และระบบระยะยาว',
      subtitle: 'ตารางเรียนสกิล Lv 4–20, Talents Retribution, ดันเจี้ยนช่วงต้น และการจัด Action Bar จอย',
      items: [
        {
          id: 'D1',
          tag: 'Trainer Lv 4–20',
          title: 'กลับหาครูฝึกทุกเลเวลคู่ (Goldshire / Stormwind Cathedral)',
          description:
            'Lv 4: Judgement + Blessing of Might | Lv 6: Holy Strike + Seal of the Crusader + Divine Protection | Lv 8: Hammer of Justice + Purify | Lv 10: Seal of Fury + Lay on Hands + Blessing of Protection | Lv 12: เควสต์ Tome of Divinity รับ Redemption | Lv 14: Blessing of Wisdom + Retribution Aura | Lv 16: Righteous Fury | Lv 18: Blessing of Freedom | Lv 20: Consecration + Flash of Light + Exorcism + Blessing of Kings + เควสต์อาวุธค้อนสีฟ้า Verigan’s Fist (ส่วน Mount ปลดล็อกที่ Lv 40)',
          commands: [],
          tip: 'อย่าลืมแวะกลับหาครูฝึกทุกเลเวลคู่ (Lv 4, 6, 8, 10... ถึง Lv 20) และลากสกิลหรือ Macro ใหม่ลงช่อง LT/RT บน Action Bar จอยด้วยตัวเองทุกครั้ง',
        },
        {
          id: 'D2',
          tag: 'Talents Lv 10–20',
          title: 'วางแต้ม Retribution สู่ Seal of Command ที่เลเวล 20',
          description:
            'ปลดล็อก Talent ที่เลเวล 10: ลง Benediction 5/5 (Lv 10–14) เพื่อลด Mana ท่าฉับพลันทั้งหมด → ต่อด้วย Sanctified Judgement / Improved Blessing of Might (Lv 15–19) → และปลดล็อก Seal of Command ที่เลเวล 20 เพื่อเปลี่ยนจาก Seal of Righteousness ไปใช้คู่กับอาวุธ 2H ช้า + ForeverSwing',
          commands: [],
          tip: 'การอัป Benediction 5/5 ก่อนต่อด้วย Seal of Command ที่ Lv 20 ช่วยให้ประหยัด Mana มหาศาลและเพิ่มดาเมจ Holy Burst ช่วงลงดันเจี้ยน',
        },
        {
          id: 'D3',
          tag: 'Dungeons Lv 13–20',
          title: 'เตรียมตัวลง Hall of Thanes, Ruins of Lordaeron และ The Deadmines',
          description:
            'ดันเจี้ยนแรกคือ Hall of Thanes (Lv 13–18 ใน Ironforge นั่งรถไฟ Deeprun Tram จาก Stormwind) ตามด้วย Ruins of Lordaeron (Lv 15–20) และ The Deadmines ใน Westfall (Lv 17–21) ใช้คำสั่ง /ofa (OneForAll) เช็กบอส/ดรอป และให้ DBM-Party-Forever + CompactRaidFrames ช่วยคุมสถานการณ์; หากรับหน้าที่ Tank ให้ถือ 1H ไว + โล่ เปิด Righteous Fury + Seal of Fury และกด Consecration (Lv 20)',
          commands: [],
          tip: 'Hall of Thanes และ Deadmines มีเควสต์อาวุธ/เกราะสีฟ้าคุ้มค่ามาก แนะนำให้เตรียม Macro [@player] Purify และ Blessing of Protection บน LT+X / LT+L4 ให้พร้อมก่อนเข้าดันเจี้ยน',
        },
        {
          id: 'D4',
          tag: 'Legacy System',
          title: 'วางแผน Legacy System (กด Y) สำหรับสายเล่นตัวละครเดียว',
          description:
            'ตัวละครเดียวของคุณสามารถเก็บ Legacy Points ได้สูงสุดถึง 29 แต้ม ซึ่งเกินเพดานการอัปสกิลสูงสุดที่ 16 แต้มต่อตัวละคร ทำให้สามารถปลดล็อก Perk เต็ม 16 แต้มข้ามทั้ง 3 สาย (Profession, Adventure, Resourcefulness) ได้ครบ 100% โดยไม่ถูกบังคับให้เล่นหลายตัว',
          commands: [],
          tip: 'แม้เล่นตัวเดียว คุณก็สามารถเก็บสะสม Legacy Points จนเต็ม 29 แต้มได้ครบทุกความสำเร็จในระยะยาว',
        },
      ],
    },
  ],
};
