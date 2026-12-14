export type DivisionId = 'novice' | 'beginner' | 'advanced' | 'challenge';

export interface TrickDef {
  id: string;
  text: string;
  isFinal?: boolean;
}

export interface DivisionMeta {
  id: DivisionId;
  level: string;
  name: string;
  en: string;
  shortDesc: string;
  events: string[];
  accent: string;
  rulesTab: 'novice' | 'advanced';
}

export const DIVISIONS: DivisionMeta[] = [
  {
    id: 'novice',
    level: 'LV.01',
    name: '新手組',
    en: 'NOVICE',
    shortDesc: '練劍未滿一年，基本招建立中。',
    events: ['速度賽', '指定賽'],
    accent: 'bg-tko-lemon',
    rulesTab: 'novice',
  },
  {
    id: 'beginner',
    level: 'LV.02',
    name: '初階組',
    en: 'BEGINNER',
    shortDesc: '穩定基本招，偶爾嘗試連招。',
    events: ['速度賽', '指定賽'],
    accent: 'bg-tko-lemon-deep',
    rulesTab: 'novice',
  },
  {
    id: 'advanced',
    level: 'LV.03',
    name: '進階組',
    en: 'ADVANCED',
    shortDesc: '穩定連招，擁有中高難度招式。',
    events: ['指定賽', 'Freestyle 公開組'],
    accent: 'bg-tko-amber',
    rulesTab: 'advanced',
  },
  {
    id: 'challenge',
    level: 'LV.04',
    name: '挑戰組',
    en: 'CHALLENGE',
    shortDesc: '具高難度連招與創意招式，有比賽經驗。',
    events: ['指定賽', 'Freestyle 公開組 / PRO 組'],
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
  tag: '報到' | '賽事' | '遊戲' | '典禮';
  tracks: ScheduleFilterId[];
}

export const DAY1_SCHEDULE: ScheduleItem[] = [
  { time: '10:00 - 11:00', event: '選手報到', tag: '報到', tracks: ['all', 'novice', 'beginner', 'advanced', 'challenge', 'freestyle'] },
  { time: '11:00 - 11:05', event: '比賽開幕', tag: '典禮', tracks: ['all', 'novice', 'beginner', 'advanced', 'challenge', 'freestyle'] },
  { time: '11:05 - 11:20', event: '新手組速度賽海選（取五強）', tag: '賽事', tracks: ['novice'] },
  { time: '11:20 - 11:40', event: '初階組速度賽海選（取五強）', tag: '賽事', tracks: ['beginner'] },
  { time: '11:40 - 12:30', event: '中遊戲：劍玉大風吹', tag: '遊戲', tracks: ['game'] },
  { time: '13:00 - 13:20', event: '新手組指定賽海選（取四強）', tag: '賽事', tracks: ['novice'] },
  { time: '13:20 - 13:50', event: '初階組指定賽海選（取四強）', tag: '賽事', tracks: ['beginner'] },
  { time: '13:50 - 14:30', event: '進階組指定賽海選（取八強）', tag: '賽事', tracks: ['advanced'] },
  { time: '14:30 - 15:10', event: '挑戰組指定賽海選（取八強）', tag: '賽事', tracks: ['challenge'] },
  { time: '15:10 - 15:30', event: '中遊戲：123 木頭人', tag: '遊戲', tracks: ['game'] },
  { time: '15:40 - 17:00', event: 'Freestyle 海選（取十六強）', tag: '賽事', tracks: ['freestyle'] },
  { time: '17:00 - 17:15', event: '小遊戲：劍玉猜猜', tag: '遊戲', tracks: ['game'] },
];

export const DAY2_SCHEDULE: ScheduleItem[] = [
  { time: '10:30 - 11:00', event: '決賽選手報到', tag: '報到', tracks: ['all', 'novice', 'beginner', 'advanced', 'challenge', 'freestyle'] },
  { time: '11:00 - 11:20', event: '新手組速度賽決賽', tag: '賽事', tracks: ['novice'] },
  { time: '11:20 - 12:00', event: '初階組速度賽決賽', tag: '賽事', tracks: ['beginner'] },
  { time: '12:00 - 12:20', event: '中遊戲：比手畫腳', tag: '遊戲', tracks: ['game'] },
  { time: '13:00 - 13:15', event: '新手組指定賽決賽', tag: '賽事', tracks: ['novice'] },
  { time: '13:15 - 13:30', event: '初階組指定賽決賽', tag: '賽事', tracks: ['beginner'] },
  { time: '13:30 - 14:10', event: '進階組指定賽決賽', tag: '賽事', tracks: ['advanced'] },
  { time: '14:10 - 15:00', event: '挑戰組指定賽決賽', tag: '賽事', tracks: ['challenge'] },
  { time: '15:00 - 15:20', event: '中遊戲：兩人三腳蠟燭爭霸', tag: '遊戲', tracks: ['game'] },
  { time: '15:30 - 17:00', event: 'Freestyle 決賽', tag: '賽事', tracks: ['freestyle'] },
  { time: '17:00 - 17:20', event: '小遊戲：跳劍地球做到贏', tag: '遊戲', tracks: ['game'] },
  { time: '17:20 - 17:30', event: '頒獎 / 大合照', tag: '典禮', tracks: ['all', 'novice', 'beginner', 'advanced', 'challenge', 'freestyle', 'game'] },
];

export interface PassOption {
  id: 'entry' | 'value' | 'full';
  code: string;
  tierEn: string;
  name: string;
  basePrice: number | null; // null = Coming Soon / TBD
  subtitle: string;
  highlight?: boolean;
  dark?: boolean;
  perks: string[];
}

export const PASS_OPTIONS: PassOption[] = [
  {
    id: 'entry',
    code: 'PASS 01',
    tierEn: 'ENTRY LEVEL',
    name: '純報名比賽',
    basePrice: 1500,
    subtitle: 'Standard Competitor Pass',
    perks: ['2027 正式參賽資格', '2027 主視覺活動貼紙', '精美周邊小物'],
  },
  {
    id: 'value',
    code: 'PASS 02',
    tierEn: 'VALUE PACK',
    name: '比賽 + 毛巾 / 衣服',
    basePrice: null,
    subtitle: 'Price TBD · 售價即將公佈',
    highlight: true,
    perks: ['包含所有基本方案內容', 'TKO 2027 限定運動毛巾', '或 紀念 T-shirt（二擇一）'],
  },
  {
    id: 'full',
    code: 'PASS 03',
    tierEn: 'FULL GEAR',
    name: '大全配',
    basePrice: null,
    subtitle: 'Price TBD · 完整賽事收藏',
    dark: true,
    perks: [
      '包含所有基本方案內容',
      'TKO 2027 限定運動毛巾',
      'TKO 2027 紀念 T-shirt',
      '最完整的 2027 賽事紀念套組',
    ],
  },
];
