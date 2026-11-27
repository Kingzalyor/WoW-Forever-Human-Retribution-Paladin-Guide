export type CvarCategory = 'performance' | 'combat' | 'interface';

export interface CvarEntry {
  id: string;
  category: CvarCategory;
  cvarName: string;
  command: string;
  recommendedValue: string;
  description: string;
  isCustom?: boolean;
}

export interface CvarCategoryMeta {
  id: CvarCategory;
  title: string;
  subtitle: string;
}

export const CVAR_CATEGORIES: CvarCategoryMeta[] = [
  {
    id: 'performance',
    title: 'Performance & Network',
    subtitle: 'จูนเฟรมเรต, การโหลดแมป และลดดีเลย์สกิลสำหรับ Ping ~150 ms',
  },
  {
    id: 'combat',
    title: 'Combat & Gamepad',
    subtitle: 'ตั้งค่าจอย GameSir Nova 2 Lite, Soft Target, ทิศทางการฟัน และ Auto Loot',
  },
  {
    id: 'interface',
    title: 'Interface & Camera',
    subtitle: 'ระยะซูมกล้อง, พฤติกรรม Follow Camera และการแสดงผลบนจอ',
  },
];

export const ESSENTIAL_CVARS: CvarEntry[] = [
  // Performance & Network (5)
  {
    id: 'cvar-spellqueue',
    category: 'performance',
    cvarName: 'SpellQueueWindow',
    command: '/console SpellQueueWindow 250',
    recommendedValue: '250',
    description:
      'กำหนดหน้าต่างส่งคิวสกิลล่วงหน้าเป็น 250 ms (Ping 150 + Buffer 100 ms) เพื่อลดช่องว่างระหว่างท่าโจมตี',
  },
  {
    id: 'cvar-gxmaximize',
    category: 'performance',
    cvarName: 'gxMaximize',
    command: '/console gxMaximize 1',
    recommendedValue: '1',
    description:
      'เปิดโหมด Windowed Fullscreen ให้สลับหน้าต่างมาอ่าน Guide หรือ Warcraft Lore ได้ลื่นไม่ค้าง',
  },
  {
    id: 'cvar-maxfps',
    category: 'performance',
    cvarName: 'maxFPS',
    command: '/console maxFPS 120',
    recommendedValue: '120',
    description:
      'ล็อกเฟรมเรตสูงสุดที่ 120 FPS เพื่อให้ Frame Time นิ่งและคุมอุณหภูมิเครื่องระหว่างฟาร์มยาว',
  },
  {
    id: 'cvar-maxfpsbk',
    category: 'performance',
    cvarName: 'maxFPSBk',
    command: '/console maxFPSBk 30',
    recommendedValue: '30',
    description:
      'ลดเฟรมเรตเมื่อพับจอเหลือ 30 FPS เพื่อประหยัดทรัพยากรเครื่องขณะเปิดหน้าอื่นอ่านคู่มือ',
  },
  {
    id: 'cvar-worldpreload',
    category: 'performance',
    cvarName: 'worldPreloadNonCritical',
    command: '/console worldPreloadNonCritical 0',
    recommendedValue: '0',
    description:
      'ลดระยะเวลารอโหลดฉากที่ไม่จำเป็นตอนย้ายโซนหรือเข้าดันเจี้ยนให้เข้าเล่นได้ไวขึ้น',
  },

  // Combat & Gamepad (7)
  {
    id: 'cvar-gamepad-enable',
    category: 'combat',
    cvarName: 'GamePadEnable',
    command: '/console GamePadEnable 1',
    recommendedValue: '1',
    description:
      'เปิดระบบ Blizzard Native Gamepad UI ถาวรสำหรับจอย GameSir Nova 2 Lite',
  },
  {
    id: 'cvar-keydown',
    category: 'combat',
    cvarName: 'ActionButtonUseKeyDown',
    command: '/console ActionButtonUseKeyDown 1',
    recommendedValue: '1',
    description:
      'สั่งออกสกิลทันทีในเสี้ยววินาทีที่กดปุ่มลง (จำเป็นต่อการทำงานของ Press and Hold Casting)',
  },
  {
    id: 'cvar-face-angle',
    category: 'combat',
    cvarName: 'GamePadFaceMovementMaxAngleCombat',
    command: '/console GamePadFaceMovementMaxAngleCombat 180',
    recommendedValue: '180',
    description:
      'ตั้งองศาหันหน้าในโหมดต่อสู้ (แนะนำ 105–180) เพื่ออนุญาตให้ Strafe หรือเดินถอยหลังจัดระยะตีได้อิสระ',
  },
  {
    id: 'cvar-turn-camera',
    category: 'combat',
    cvarName: 'GamePadTurnWithCamera',
    command: '/console GamePadTurnWithCamera 0',
    recommendedValue: '0',
    description:
      'ไม่บังคับตัวละครหันตามมุมกล้องอัตโนมัติ (0 = Off) ช่วยให้หันมุมกล้องส่องรอบตัวขณะฟันศัตรูได้แม่นยำ',
  },
  {
    id: 'cvar-soft-enemy',
    category: 'combat',
    cvarName: 'SoftTargetEnemy',
    command: '/console SoftTargetEnemy 1',
    recommendedValue: '1',
    description:
      'เปิด Soft Target ศัตรูอัตโนมัติในโหมดจอย (1 = Gamepad Only) ให้หันหน้าเข้าหามอนสเตอร์แล้วฟันได้ทันที',
  },
  {
    id: 'cvar-soft-interact',
    category: 'combat',
    cvarName: 'SoftTargetInteract',
    command: '/console SoftTargetInteract 1',
    recommendedValue: '1',
    description:
      'เปิด Soft Target Interact ในโหมดจอย (1 = Gamepad Only) สำหรับกด X คุยกับ NPC หรือเก็บของเควสต์บนพื้น',
  },
  {
    id: 'cvar-autoloot',
    category: 'combat',
    cvarName: 'autoLootDefault',
    command: '/console autoLootDefault 1',
    recommendedValue: '1',
    description:
      'เก็บของเข้ากระเป๋าอัตโนมัติทันทีที่กดปุ่ม Interact (X) หรือคลิกศพมอนสเตอร์',
  },

  // Interface & Camera (5)
  {
    id: 'cvar-camera-zoom',
    category: 'interface',
    cvarName: 'cameraDistanceMaxZoomFactor',
    command: '/console cameraDistanceMaxZoomFactor 2.6',
    recommendedValue: '2.6',
    description:
      'ขยายระยะซูมกล้องออกสุดเป็น 2.6x เพื่อมองเห็นพื้นที่รอบตัว มอนสเตอร์ และตำแหน่ง NPC ชัดเจน',
  },
  {
    id: 'cvar-camera-follow',
    category: 'interface',
    cvarName: 'cameraSmoothStyle',
    command: '/console cameraSmoothStyle 0',
    recommendedValue: '0',
    description:
      'ตั้ง Follow Camera เป็น Never ไม่ให้กล้องหมุนดึงกลับเองระหว่างเดินสำรวจด้วยจอย',
  },
  {
    id: 'cvar-target-of-target',
    category: 'interface',
    cvarName: 'showTargetOfTarget',
    command: '/console showTargetOfTarget 1',
    recommendedValue: '1',
    description:
      'เปิดแสดงเป้าหมายของเป้าหมาย (Target of Target) เพื่อดูว่ามอนสเตอร์กำลังหันตีใครอยู่',
  },
  {
    id: 'cvar-combat-text',
    category: 'interface',
    cvarName: 'floatingCombatTextCombatDamage',
    command: '/console floatingCombatTextCombatDamage 1',
    recommendedValue: '1',
    description:
      'แสดงตัวเลขความเสียหายบนหัวมอนสเตอร์เพื่อให้เห็นจังหวะฟันและ Seal of Righteousness ชัดเจน',
  },
  {
    id: 'cvar-script-errors',
    category: 'interface',
    cvarName: 'ScriptErrors',
    command: '/console ScriptErrors 0',
    recommendedValue: '0',
    description:
      'ปิดหน้าต่างแจ้งเตือน Script Errors กลางจอแล้วปล่อยให้ BugSack จัดการแทนอย่างเงียบๆ',
  },
];
