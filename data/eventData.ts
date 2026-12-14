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

export const SPEED_TRICKS: Record<'novice' | 'beginner', TrickDef[]> = {
  novice: [
    { id: 'sp-nov-1', text: '簡單止劍 - 螺旋丸' },
    { id: 'sp-nov-2', text: '蠟燭' },
    { id: 'sp-nov-3', text: '簡單大皿 - 棒球接中皿' },
    { id: 'sp-nov-4', text: '止劍', isFinal: true },
  ],
  beginner: [
    { id: 'sp-beg-1', text: '天地二段' },
    { id: 'sp-beg-2', text: '直拉月面 - 收劍' },
    { id: 'sp-beg-3', text: '大鶯 - 收劍' },
    { id: 'sp-beg-4', text: '簡單止劍 - 逆地球', isFinal: true },
  ],
};

export const DESIGNATED_TRICKS: Record<DivisionId, TrickDef[]> = {
  novice: [
    { id: 'des-nov-1', text: '非慣用手殺手中皿' },
    { id: 'des-nov-2', text: '飛行機' },
    { id: 'des-nov-3', text: '止劍' },
    { id: 'des-nov-4', text: '大皿 - 膝蓋大皿' },
    { id: 'des-nov-5', text: '空中飛人' },
    { id: 'des-nov-6', text: '簡單止劍 - 螺旋丸止劍' },
    { id: 'des-nov-7', text: '簡單大鶯 - 收劍' },
    { id: 'des-nov-8', text: '（止劍狀態）抽線接劍' },
    { id: 'des-nov-9', text: '重力機快手止劍' },
    { id: 'des-nov-10', text: '招財貓收劍' },
    { id: 'des-nov-11', text: '天中殺', isFinal: true },
  ],
  beginner: [
    { id: 'des-beg-1', text: '歐洲一周' },
    { id: 'des-beg-2', text: '月面 - 一迴旋收' },
    { id: 'des-beg-3', text: '大皿 - 茶壺 - 收劍' },
    { id: 'des-beg-4', text: '飛行機 - 中皿 - 天中殺' },
    { id: 'des-beg-5', text: '小鶯 - 地球收' },
    { id: 'des-beg-6', text: '小指止劍 - 收劍' },
    { id: 'des-beg-7', text: '大皿撈金魚 - 收劍' },
    { id: 'des-beg-8', text: '燈台 - 抓劍收' },
    { id: 'des-beg-9', text: '殺手手勢皿一周（免收）', isFinal: true },
    { id: 'des-beg-10', text: '竹馬 - 收劍', isFinal: true },
    { id: 'des-beg-11', text: '逆飛行球 - 地球', isFinal: true },
  ],
  advanced: [
    { id: 'des-adv-1', text: '非慣用手重力機快手止劍' },
    { id: 'des-adv-2', text: '歐洲鶯' },
    { id: 'des-adv-3', text: '兩圈跳劍殺快手' },
    { id: 'des-adv-4', text: '圓月殺法放燈 - 收劍' },
    { id: 'des-adv-5', text: '竹馬渡玉 - 一迴旋收' },
    { id: 'des-adv-6', text: '逆一迴旋月面 - 月上月 - 逆一迴旋收' },
    { id: 'des-adv-7', text: '殺手中皿極意 - 收劍' },
    { id: 'des-adv-8', text: '丹麥一周' },
    { id: 'des-adv-9', text: '飛行球 - 兩圈離轉地球' },
    { id: 'des-adv-10', text: '拋接二迴旋燈台 - 1.5 Cush in' },
    { id: 'des-adv-11', text: '飛行機 - tap 逆一迴旋in - 一迴旋Cush in', isFinal: true },
    { id: 'des-adv-12', text: '蠟燭 - 離轉蠟燭 - 止劍', isFinal: true },
    { id: 'des-adv-13', text: '轉劍轉劍止劍', isFinal: true },
  ],
  challenge: [
    { id: 'des-cha-1', text: '飛行機 - 三圈跳劍' },
    { id: 'des-cha-2', text: '逆月面 - 3TAP一迴旋逆月 - 止劍' },
    { id: 'des-cha-3', text: '拉二迴旋轉劍兩圈拋一迴旋飛行機' },
    { id: 'des-cha-4', text: '非慣用手飛行球 - 離轉地球' },
    { id: 'des-cha-5', text: '逆 juggle ghost juggle 正 juggle 止劍' },
    { id: 'des-cha-6', text: '中皿極意 - 太陽極意 - 大鶯 - 小鶯 - 收劍' },
    { id: 'des-cha-7', text: '直拉夢幻小竹馬 - 夢幻馬上馬 - 抓劍收' },
    { id: 'des-cha-8', text: '直拉 tap 正一迴旋飛行機 - 0.5 tap 正一迴旋 in' },
    { id: 'des-cha-9', text: '一迴旋重力機 - 一迴旋重力機快手止劍' },
    { id: 'des-cha-10', text: '一迴旋燈台 - 逆燈上燈 insta juggle 燈台 insta 逆一迴旋收' },
    { id: 'des-cha-11', text: '轉劍 juggle 轉劍止劍', isFinal: true },
    { id: 'des-cha-12', text: '離轉兩圈 juggle 2tap juggle 止劍', isFinal: true },
    { id: 'des-cha-13', text: '月面 - 月上月 1 2 3 - 收劍', isFinal: true },
  ],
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
