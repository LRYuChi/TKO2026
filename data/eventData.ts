export type DivisionId = 'novice' | 'beginner' | 'advanced' | 'challenge';

export interface TrickDef {
  id: string;
  text: string;
  textEn?: string;
  isFinal?: boolean;
}

export interface DivisionMeta {
  id: DivisionId;
  level: string;
  name: string;
  nameEn: string;
  en: string;
  shortDesc: string;
  shortDescEn: string;
  events: string[];
  eventsEn: string[];
  accent: string;
  rulesTab: 'novice' | 'advanced';
}

export const DIVISIONS: DivisionMeta[] = [
  {
    id: 'novice',
    level: 'LV.01',
    name: '新手組',
    nameEn: 'Novice',
    en: 'NOVICE',
    shortDesc: '練劍未滿一年，基本招建立中。',
    shortDescEn: 'Under 1 year of playing, building solid fundamentals.',
    events: ['速度賽', '指定賽'],
    eventsEn: ['Speed Ladder', 'Designated 1v1'],
    accent: 'bg-tko-lemon',
    rulesTab: 'novice',
  },
  {
    id: 'beginner',
    level: 'LV.02',
    name: '初階組',
    nameEn: 'Beginner',
    en: 'BEGINNER',
    shortDesc: '穩定基本招，偶爾嘗試連招。',
    shortDescEn: 'Consistent basics and starting to connect combos.',
    events: ['速度賽', '指定賽'],
    eventsEn: ['Speed Ladder', 'Designated 1v1'],
    accent: 'bg-tko-lemon-deep',
    rulesTab: 'novice',
  },
  {
    id: 'advanced',
    level: 'LV.03',
    name: '進階組',
    nameEn: 'Advanced',
    en: 'ADVANCED',
    shortDesc: '穩定連招，擁有中高難度招式。',
    shortDescEn: 'Consistent combos with intermediate-to-advanced tricks.',
    events: ['指定賽', 'Freestyle 公開組'],
    eventsEn: ['Designated 1v1', 'Freestyle Open'],
    accent: 'bg-tko-amber',
    rulesTab: 'advanced',
  },
  {
    id: 'challenge',
    level: 'LV.04',
    name: '挑戰組',
    nameEn: 'Challenge',
    en: 'CHALLENGE',
    shortDesc: '具高難度連招與創意招式，有比賽經驗。',
    shortDescEn: 'High-difficulty combos, creative lines, and tournament experience.',
    events: ['指定賽', 'Freestyle 公開組 / PRO 組'],
    eventsEn: ['Designated 1v1', 'Freestyle Open / PRO'],
    accent: 'bg-tko-foil',
    rulesTab: 'advanced',
  },
];

/**
 * 2027 正式招式表尚未公佈：維持 false 以顯示 COMING SOON，
 * 待正式公佈後填入下方陣列並改為 true 即可自動啟用練招清單與模擬抽招機。
 */
export const TRICKS_ANNOUNCED = false;

export const SPEED_TRICKS: Record<'novice' | 'beginner', TrickDef[]> = {
  novice: [],
  beginner: [],
};

export const DESIGNATED_TRICKS: Record<DivisionId, TrickDef[]> = {
  novice: [],
  beginner: [],
  advanced: [],
  challenge: [],
};

export type ScheduleFilterId =
  | 'all'
  | 'novice'
  | 'beginner'
  | 'advanced'
  | 'challenge'
  | 'freestyle'
  | 'game';

export interface ScheduleItem {
  time: string;
  event: string;
  eventEn: string;
  tag: '報到' | '賽事' | '遊戲' | '典禮';
  tagEn: 'Check-In' | 'Comp' | 'Game' | 'Ceremony';
  tracks: ScheduleFilterId[];
}

export const DAY1_SCHEDULE: ScheduleItem[] = [
  {
    time: '10:00 - 11:00',
    event: '選手報到',
    eventEn: 'Player Check-In',
    tag: '報到',
    tagEn: 'Check-In',
    tracks: ['all', 'novice', 'beginner', 'advanced', 'challenge', 'freestyle'],
  },
  {
    time: '11:00 - 11:05',
    event: '比賽開幕',
    eventEn: 'Opening Ceremony',
    tag: '典禮',
    tagEn: 'Ceremony',
    tracks: ['all', 'novice', 'beginner', 'advanced', 'challenge', 'freestyle'],
  },
  {
    time: '11:05 - 11:20',
    event: '新手組速度賽海選（取五強）',
    eventEn: 'Novice Speed Qualifiers (Top 5)',
    tag: '賽事',
    tagEn: 'Comp',
    tracks: ['novice'],
  },
  {
    time: '11:20 - 11:40',
    event: '初階組速度賽海選（取五強）',
    eventEn: 'Beginner Speed Qualifiers (Top 5)',
    tag: '賽事',
    tagEn: 'Comp',
    tracks: ['beginner'],
  },
  {
    time: '11:40 - 12:30',
    event: '中遊戲：劍玉大風吹',
    eventEn: 'Mini-Game: Kendama Musical Chairs',
    tag: '遊戲',
    tagEn: 'Game',
    tracks: ['game'],
  },
  {
    time: '13:00 - 13:20',
    event: '新手組指定賽海選（取四強）',
    eventEn: 'Novice Designated Qualifiers (Top 4)',
    tag: '賽事',
    tagEn: 'Comp',
    tracks: ['novice'],
  },
  {
    time: '13:20 - 13:50',
    event: '初階組指定賽海選（取四強）',
    eventEn: 'Beginner Designated Qualifiers (Top 4)',
    tag: '賽事',
    tagEn: 'Comp',
    tracks: ['beginner'],
  },
  {
    time: '13:50 - 14:30',
    event: '進階組指定賽海選（取八強）',
    eventEn: 'Advanced Designated Qualifiers (Top 8)',
    tag: '賽事',
    tagEn: 'Comp',
    tracks: ['advanced'],
  },
  {
    time: '14:30 - 15:10',
    event: '挑戰組指定賽海選（取八強）',
    eventEn: 'Challenge Designated Qualifiers (Top 8)',
    tag: '賽事',
    tagEn: 'Comp',
    tracks: ['challenge'],
  },
  {
    time: '15:10 - 15:30',
    event: '中遊戲：123 木頭人',
    eventEn: 'Mini-Game: Red Light, Green Light',
    tag: '遊戲',
    tagEn: 'Game',
    tracks: ['game'],
  },
  {
    time: '15:40 - 17:00',
    event: 'Freestyle 海選（取十六強）',
    eventEn: 'Freestyle Qualifiers (Top 16)',
    tag: '賽事',
    tagEn: 'Comp',
    tracks: ['freestyle'],
  },
  {
    time: '17:00 - 17:15',
    event: '小遊戲：劍玉猜猜',
    eventEn: 'Mini-Game: Kendama Guess',
    tag: '遊戲',
    tagEn: 'Game',
    tracks: ['game'],
  },
];

export const DAY2_SCHEDULE: ScheduleItem[] = [
  {
    time: '10:30 - 11:00',
    event: '決賽選手報到',
    eventEn: 'Finalists Check-In',
    tag: '報到',
    tagEn: 'Check-In',
    tracks: ['all', 'novice', 'beginner', 'advanced', 'challenge', 'freestyle'],
  },
  {
    time: '11:00 - 11:20',
    event: '新手組速度賽決賽',
    eventEn: 'Novice Speed Finals',
    tag: '賽事',
    tagEn: 'Comp',
    tracks: ['novice'],
  },
  {
    time: '11:20 - 12:00',
    event: '初階組速度賽決賽',
    eventEn: 'Beginner Speed Finals',
    tag: '賽事',
    tagEn: 'Comp',
    tracks: ['beginner'],
  },
  {
    time: '12:00 - 12:20',
    event: '中遊戲：比手畫腳',
    eventEn: 'Mini-Game: Kendama Charades',
    tag: '遊戲',
    tagEn: 'Game',
    tracks: ['game'],
  },
  {
    time: '13:00 - 13:15',
    event: '新手組指定賽決賽',
    eventEn: 'Novice Designated Finals',
    tag: '賽事',
    tagEn: 'Comp',
    tracks: ['novice'],
  },
  {
    time: '13:15 - 13:30',
    event: '初階組指定賽決賽',
    eventEn: 'Beginner Designated Finals',
    tag: '賽事',
    tagEn: 'Comp',
    tracks: ['beginner'],
  },
  {
    time: '13:30 - 14:10',
    event: '進階組指定賽決賽',
    eventEn: 'Advanced Designated Finals',
    tag: '賽事',
    tagEn: 'Comp',
    tracks: ['advanced'],
  },
  {
    time: '14:10 - 15:00',
    event: '挑戰組指定賽決賽',
    eventEn: 'Challenge Designated Finals',
    tag: '賽事',
    tagEn: 'Comp',
    tracks: ['challenge'],
  },
  {
    time: '15:00 - 15:20',
    event: '中遊戲：兩人三腳蠟燭爭霸',
    eventEn: 'Mini-Game: Three-Legged Candlestick',
    tag: '遊戲',
    tagEn: 'Game',
    tracks: ['game'],
  },
  {
    time: '15:30 - 17:00',
    event: 'Freestyle 決賽',
    eventEn: 'Freestyle Finals',
    tag: '賽事',
    tagEn: 'Comp',
    tracks: ['freestyle'],
  },
  {
    time: '17:00 - 17:20',
    event: '小遊戲：跳劍地球做到贏',
    eventEn: 'Mini-Game: Jumping Stick / Earth Turn Knockout',
    tag: '遊戲',
    tagEn: 'Game',
    tracks: ['game'],
  },
  {
    time: '17:20 - 17:30',
    event: '頒獎 / 大合照',
    eventEn: 'Awards Ceremony & Group Photo',
    tag: '典禮',
    tagEn: 'Ceremony',
    tracks: ['all', 'novice', 'beginner', 'advanced', 'challenge', 'freestyle', 'game'],
  },
];

export interface PassOption {
  id: 'entry' | 'value' | 'full';
  code: string;
  tierEn: string;
  name: string;
  nameEn: string;
  basePrice: number | null; // null = Coming Soon / TBD
  subtitle: string;
  subtitleEn: string;
  highlight?: boolean;
  dark?: boolean;
  perks: string[];
  perksEn: string[];
}

export const PASS_OPTIONS: PassOption[] = [
  {
    id: 'entry',
    code: 'PASS 01',
    tierEn: 'ENTRY LEVEL',
    name: '純報名比賽',
    nameEn: 'Competitor Entry',
    basePrice: 1500,
    subtitle: 'Standard Competitor Pass',
    subtitleEn: 'Standard Competitor Pass',
    perks: ['2027 正式參賽資格', '2027 主視覺活動貼紙', '精美周邊小物'],
    perksEn: ['Official 2027 Tournament Entry', '2027 Official Event Stickers', 'Event Welcome Goods'],
  },
  {
    id: 'value',
    code: 'PASS 02',
    tierEn: 'VALUE PACK',
    name: '比賽 + 毛巾 / 衣服',
    nameEn: 'Entry + Towel or Tee',
    basePrice: null,
    subtitle: 'Price TBD · 售價即將公佈',
    subtitleEn: 'Price TBD · Announcement Coming Soon',
    highlight: true,
    perks: ['包含所有基本方案內容', 'TKO 2027 限定運動毛巾', '或 紀念 T-shirt（二擇一）'],
    perksEn: ['All Entry Pass Benefits', 'TKO 2027 Limited Sport Towel', 'or Official Event T-Shirt (Pick One)'],
  },
  {
    id: 'full',
    code: 'PASS 03',
    tierEn: 'FULL GEAR',
    name: '大全配',
    nameEn: 'Full Collector Pack',
    basePrice: null,
    subtitle: 'Price TBD · 完整賽事收藏',
    subtitleEn: 'Price TBD · Complete 2027 Collector Set',
    dark: true,
    perks: [
      '包含所有基本方案內容',
      'TKO 2027 限定運動毛巾',
      'TKO 2027 紀念 T-shirt',
      '2027 TKO 限量紀念劍玉',
    ],
    perksEn: [
      'All Entry Pass Benefits',
      'TKO 2027 Limited Sport Towel',
      'TKO 2027 Official Event T-Shirt',
      '2027 TKO Limited Edition Kendama',
    ],
  },
];

export interface SponsorItem {
  id: string;
  name: string;
  subLabelZh: string;
  subLabelEn: string;
  tier: 'host' | 'title' | 'partner';
  /** 未來有正式贊助商 Logo 圖檔時，直接填入圖片路徑即可自動顯示圖片 */
  logoUrl?: string;
  href?: string;
  isPlaceholder?: boolean;
}

/**
 * 2027 TKO 贊助廠商跑馬燈清單
 * 日後新增贊助廠商：直接在此陣列填入 name、subLabel、logoUrl 與 href 即可自動加入雙軌跑馬燈。
 */
export const SPONSORS_ROW_1: SponsorItem[] = [
  {
    id: 'south-kendama',
    name: 'SOUTH KENDAMA',
    subLabelZh: '主辦單位 · 南方劍客',
    subLabelEn: 'OFFICIAL ORGANIZER',
    tier: 'host',
    href: 'https://southkendama.com/',
  },
  {
    id: 'central-kendama',
    name: 'CENTRAL KENDAMA',
    subLabelZh: '協辦單位 · 中部劍玉',
    subLabelEn: 'CO-ORGANIZER',
    tier: 'host',
  },
  {
    id: 'sponsor-slot-01',
    name: 'OFFICIAL SPONSOR 01',
    subLabelZh: '2027 官方贊助',
    subLabelEn: '2027 SPONSOR',
    tier: 'title',
    isPlaceholder: true,
  },
  {
    id: 'sponsor-slot-02',
    name: 'OFFICIAL SPONSOR 02',
    subLabelZh: '2027 官方贊助',
    subLabelEn: '2027 SPONSOR',
    tier: 'title',
    isPlaceholder: true,
  },
  {
    id: 'sponsor-slot-03',
    name: 'OFFICIAL SPONSOR 03',
    subLabelZh: '2027 官方贊助',
    subLabelEn: '2027 SPONSOR',
    tier: 'title',
    isPlaceholder: true,
  },
];

export const SPONSORS_ROW_2: SponsorItem[] = [
  {
    id: 'partner-slot-01',
    name: 'KENDAMA PARTNER 01',
    subLabelZh: '協力品牌 · 陸續公佈',
    subLabelEn: 'BRAND PARTNER',
    tier: 'partner',
    isPlaceholder: true,
  },
  {
    id: 'partner-slot-02',
    name: 'KENDAMA PARTNER 02',
    subLabelZh: '協力品牌 · 陸續公佈',
    subLabelEn: 'BRAND PARTNER',
    tier: 'partner',
    isPlaceholder: true,
  },
  {
    id: 'partner-slot-03',
    name: 'MEDIA & COMMUNITY',
    subLabelZh: '社群合作夥伴',
    subLabelEn: 'COMMUNITY PARTNER',
    tier: 'partner',
    isPlaceholder: true,
  },
  {
    id: 'partner-slot-04',
    name: 'VENUE & GEAR PARTNER',
    subLabelZh: '硬體與裝備贊助',
    subLabelEn: 'GEAR PARTNER',
    tier: 'partner',
    isPlaceholder: true,
  },
  {
    id: 'partner-slot-05',
    name: 'PRIZE SPONSOR',
    subLabelZh: '獎項贊助夥伴',
    subLabelEn: 'PRIZE SPONSOR',
    tier: 'partner',
    isPlaceholder: true,
  },
];
