export interface RoadmapMilestone {
  id: string;
  order: number;
  levelRange: string;
  zoneTitle: string;
  shortZone: string;
  pacingPhase: string;
  estimatedPace: string;
  paladinPowerSpike: string;
  talentAndProfessionNote: string;
  keyHighlights: string[];
  missableOrWarning: string;
}

export const LV6_15_ROADMAP_MILESTONES: RoadmapMilestone[] = [
  {
    id: 'roadmap-lv6-7',
    order: 1,
    levelRange: 'Lv 6–7',
    zoneTitle: 'Goldshire & Western Elwynn Forest',
    shortZone: 'Goldshire / Fargodeep',
    pacingPhase: 'Phase 1 · Town Prep & +5% XP Cooking',
    estimatedPace: '1.5 – 2 hrs',
    paladinPowerSpike:
      'Lv 6 @ Brother Wilhelm (Goldshire): เรียน Divine Protection + Seal of the Crusader เพื่อสลับ Seal ช่วยเร่งดาเมจมอนเลือดเยอะ',
    talentAndProfessionNote:
      'เรียน Cooking กับ Tomas ในโรงเตี๊ยม Lion\'s Pride Inn ใช้ Stringy Wolf Meat ที่ตุนมาจาก Northshire รับบัฟ +5% XP + เรียน First Aid และ Mining/Camping 101',
    keyHighlights: [
      'ส่ง Report to Goldshire & Rest and Relaxation → Bind Hearthstone ที่ Lion\'s Pride Inn',
      'ทำสายฟาร์ม Maclure / Stonefield (Princess Must Die!) ควบคู่ Kobold Candles และ Goldtooth ในเหมือง Fargodeep Mine',
      'คอยเปิด Find Minerals ขุด Copper Ore ใน Fargodeep Mine ส่งให้ตัว Alt หน้า AH',
    ],
    missableOrWarning:
      'อย่าเพิ่งวิ่งเข้า Jasperlode Mine หรือค่าย Murloc คนเดียวตอน Lv 6 — เก็บเควสต์ฝั่งฟาร์มตะวันตกและ Goldshire ให้ครบก่อน',
  },
  {
    id: 'roadmap-lv8-9',
    order: 2,
    levelRange: 'Lv 8–9',
    zoneTitle: 'Crystal Lake, Jasperlode & Eastvale',
    shortZone: 'Crystal Lake / Eastvale',
    pacingPhase: 'Phase 2 · Murloc Pulls & Eastvale Loop',
    estimatedPace: '2 – 2.5 hrs',
    paladinPowerSpike:
      'Lv 8 @ Brother Wilhelm: ปลดล็อก Hammer of Justice (Stun ขัดสกิล/หนีฉุกเฉิน), Blessing of Protection และ Purify',
    talentAndProfessionNote:
      'อัปเกรด First Aid (Linen Bandage) เพื่อลดเวลาพักดื่มน้ำระหว่างตีมอนต่อเนื่อง และอัปเกรดอาวุธ/เกราะสีเขียวจากเควสต์ Eastvale',
    keyHighlights: [
      'เคลียร์เควสต์ริม Crystal Lake (A Fishy Peril → Further Concerns) และ Murloc รอบหอคอย Guard Thomas',
      'เก็บเควสต์เหมือง Jasperlode Mine และค่าย Eastvale Logging Camp (Protect the Frontier, Red Linen Goods, A Bundle of Trouble)',
      'เดินเปิดหมอกแผนที่ Elwynn Forest ให้ครบทุกจุดเพื่อสะสม XP สำรวจโซนและ ForeverChronicle',
    ],
    missableOrWarning:
      'Murloc ริมน้ำเรียกเพื่อนไวและตีพร้อมกันหลายตัว ที่ Ping ~150 ms ให้ใช้ Judgement (L4) ดึงริมสุดออกมาสู้ทีละตัวเสมอ และเก็บ Hammer of Justice ไว้ขัดสกิลฮีล/หนี',
  },
  {
    id: 'roadmap-lv10',
    order: 3,
    levelRange: 'Lv 10',
    zoneTitle: 'Ridgepoint Tower & Wanted: Hogger',
    shortZone: 'Elwynn Finale',
    pacingPhase: 'Phase 3 · Talents Unlock & Elite Finale',
    estimatedPace: '1 – 1.5 hrs',
    paladinPowerSpike:
      'Lv 10 Milestone: ปลดล็อก Talent Tree (เริ่มสาย Retribution: Benediction ลด Mana Seal/Judgement) + เรียน Lay on Hands & Seal of Justice',
    talentAndProfessionNote:
      'ทำเควสต์คลาส Lv 10 Paladin (Tome of Divinity / Symbol of Life) ต่อเนื่องจาก Goldshire / Stormwind Cathedral เพื่อปูทางสู่สกิลชุบชีวิต Redemption',
    keyHighlights: [
      'ตั้งปาร์ตี้ 2–3 คนใน /1 จัดการ Wanted: "Hogger" (Lv 11 Elite) ทางตะวันตกเฉียงใต้และ The Collector',
      'ตรวจ Questie ให้แน่ใจว่าเก็บเควสต์ Elwynn Forest และจุด Spoken Places / Chronicle Journal ครบ 100%',
      'แวะ Stormwind (Cathedral Square) ส่งเควสต์คลาสและเปิด Flight Path เมืองหลวง',
    ],
    missableOrWarning:
      'ห้ามลืมรับและทำเควสต์คลาส Paladin ช่วง Lv 10–12 เพราะสกิลชุบชีวิต (Redemption) ไม่ได้เปิดขายจาก Trainer ทั่วไป ต้องทำสายเควสต์คลาสเท่านั้น!',
  },
  {
    id: 'roadmap-lv11-12',
    order: 4,
    levelRange: 'Lv 11–12',
    zoneTitle: 'Dun Morogh & Loch Modan Detour',
    shortZone: 'Ironforge / Loch Modan',
    pacingPhase: 'Phase 4 · Deeprun Tram & Rep Catch-up',
    estimatedPace: '2.5 – 3 hrs',
    paladinPowerSpike:
      'Lv 12 @ Paladin Trainer: เรียน Redemption (หลังจบเควสต์คลาส), Righteous Fury และเติม Talent Retribution (Improved Judgement)',
    talentAndProfessionNote:
      'ขึ้นรถไฟ Deeprun Tram ไป Ironforge เพื่อเปิดเส้นทางบิน (Flight Path) และสำรวจ Hall of Thanes พร้อมเก็บเควสต์เลเวลต่ำใน Loch Modan ให้ XP เกินระดับก่อนลง Westfall',
    keyHighlights: [
      'นั่ง Deeprun Tram จาก Stormwind → Ironforge ทำเควสต์เชื่อมต่อและเก็บ Flight Path Ironforge',
      'เดินผ่านอุโมงค์เข้า Loch Modan เก็บเควสต์ Thelsamar, Trogg camps และ In Defense of the King\'s Lands ช่วงแรก',
      'สะสม Ironforge Reputation และเกราะ/อาวุธระดับ Lv 11–13 ทำให้ตอนเข้า Westfall มอนสเตอร์จะไม่แดงเกินไป',
    ],
    missableOrWarning:
      'ช่วงเข้าอุโมงค์หรือเขต Mo\'grosh Ogres ใน Loch Modan มอนบางกลุ่มเป็น Lv 14–16+ — เคลียร์เฉพาะเควสต์ Lv 10–13 รอบ Thelsamar แล้วค่อยวนกลับ Stormwind',
  },
  {
    id: 'roadmap-lv13-15',
    order: 5,
    levelRange: 'Lv 13–15',
    zoneTitle: 'Westfall & Deadmines Preparation',
    shortZone: 'Westfall / Moonbrook',
    pacingPhase: 'Phase 5 · Defias Arc & Dungeon Ready',
    estimatedPace: '3 – 4 hrs',
    paladinPowerSpike:
      'Lv 14 @ Paladin Trainer: เรียน Blessing of Wisdom (ต่อ Mana ยืนสู้ยาว) และเตรียมความพร้อมสำหรับบทบาท Retribution / Off-Heal ใน Deadmines',
    talentAndProfessionNote:
      'เลือกอัปเกรดอาวุธ 2H ช้าดาเมจหนักอย่างต่อเนื่อง, เก็บเกราะ Mail/Armor สูงสุดเท่าที่ใส่ได้ และพก Potion + Bandage เต็มกระเป๋าก่อนเข้าเหมือง Moonbrook',
    keyHighlights: [
      'ข้ามสะพานสู่ Westfall คุยชาวไร่และขึ้น Sentinel Hill เปิด Flight Path (เตรียมทำห่วงโซ่ The Defias Brotherhood ต่อจาก Brotherhood of Thieves)',
      'ทำ Westfall Stew, Patrolling Westfall และเคลียร์ทุ่ง Goretusk / Harvest Watchers เพื่ออัป Lv 14–15 แบบลื่นไหล',
      'รวบรวมเบาะแส VanCleef ไล่ล่า Defias Messenger และเตรียมตัวจับปาร์ตี้ 5 คนลงดันเจี้ยน Deadmines ช่วงปลาย Lv 16+',
    ],
    missableOrWarning:
      'Defias Pillager รอบ Moonbrook ยิง Fireball แรงมาก! ใช้ Hammer of Justice (Lv 8) ขัดร่ายเวทและอย่าดึงเกิน 1–2 ตัวพร้อมกันเด็ดขาด',
  },
];
