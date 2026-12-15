import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Shield,
  Swords,
  Flame,
  Zap,
  Target,
  ChevronDown,
  User,
  Check,
  RotateCcw,
  RotateCw,
  Clock,
} from 'lucide-react';
import { ConcentricRipples, TkoBrandLogo } from './BrandMotifs';
import TrickDrawSimulator from './TrickDrawSimulator';
import {
  DESIGNATED_TRICKS,
  DivisionId,
  SPEED_TRICKS,
  TRICKS_ANNOUNCED,
  TrickDef,
} from '../data/eventData';
import { useLanguage } from '../contexts/LanguageContext';

interface RulesSectionProps {
  selectedDivision: DivisionId;
  onDivisionChange: (div: DivisionId) => void;
}

type TrickFilter = 'all' | 'qualifier' | 'finals' | 'todo';

const STORAGE_KEY = 'tko2027_mastered_tricks_v1';

const RulesSection: React.FC<RulesSectionProps> = ({
  selectedDivision,
  onDivisionChange,
}) => {
  const { isEn } = useLanguage();
  const [activeTab, setActiveTab] = useState<'novice' | 'advanced'>(
    selectedDivision === 'advanced' || selectedDivision === 'challenge'
      ? 'advanced'
      : 'novice'
  );
  const [trickFilter, setTrickFilter] = useState<TrickFilter>('all');
  const [masteredIds, setMasteredIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [freestyleVisible, setFreestyleVisible] = useState(false);
  const [flippedJudges, setFlippedJudges] = useState<Record<number, boolean>>({});
  const freestyleRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setActiveTab(
      selectedDivision === 'advanced' || selectedDivision === 'challenge'
        ? 'advanced'
        : 'novice'
    );
  }, [selectedDivision]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(masteredIds));
    } catch {
      // Ignore storage errors
    }
  }, [masteredIds]);

  useEffect(() => {
    const el = freestyleRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setFreestyleVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setFreestyleVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggleMastered = (id: string) => {
    setMasteredIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetProgress = () => {
    setMasteredIds([]);
  };

  const toggleJudgeFlip = (judgeNum: number) => {
    setFlippedJudges((prev) => ({ ...prev, [judgeNum]: !prev[judgeNum] }));
  };

  const tabs: Array<{ id: 'novice' | 'advanced'; labelZh: string; labelEn: string; sub: string }> = [
    { id: 'novice', labelZh: '新手 / 初階組', labelEn: 'Novice & Beginner', sub: 'LV.01 – LV.02' },
    { id: 'advanced', labelZh: '進階 / 挑戰組', labelEn: 'Advanced & Challenge', sub: 'LV.03 – LV.04' },
  ];

  const generalRules = isEn
    ? [
        'Do not touch the tama, ken, or adjust the string with your non-dominant hand.',
        'For balance tricks, your dominant hand may not touch the balanced piece (no touching ken on Lighthouse/Lunar; no touching tama on Bird/Underbird).',
        'Insta finishes are allowed.',
        'Any rule violation results in an immediate fail for that attempt.',
        'Tricks ending in a spike allow any clean spike finish unless specified.',
        'Downspike / Tenchusatsu: the spike must clearly point downward, subject to judges’ call.',
      ]
    : [
        '不得用非慣用手碰觸球或劍及調整線。',
        '平衡招式慣用手不得碰手（燈台月面不碰劍；鶯極意不碰球）。',
        '可使用 Insta 收劍技巧。',
        '若被判定違規，該招式失敗。',
        '結尾若為「收劍」招式，不限制收劍方式。',
        '天中殺：劍尖必須明顯朝下，依裁判判決為主。',
      ];

  const judgeCards = [
    {
      num: 1,
      focus: isEn ? 'CREATIVITY' : 'CREATIVITY · 創意評審視角',
      note: isEn
        ? 'Evaluates original trick lines, unexpected transitions, and personal signature style. Judge lineup announcing soon.'
        : '關注原創線路、出人意表的收劍邏輯與個人招式識別度，名單即將揭曉。',
    },
    {
      num: 2,
      focus: isEn ? 'FLOW' : 'FLOW · 流暢度評審視角',
      note: isEn
        ? 'Focuses on pacing across 45s / 60s rounds, minimal drops, and effortless rhythmic transitions.'
        : '重視 45 秒／60 秒整段節奏掌控、低失誤率與動作之間的自然銜接。',
    },
    {
      num: 3,
      focus: isEn ? 'DIFFICULTY' : 'DIFFICULTY · 難度評審視角',
      note: isEn
        ? 'Measures technical combo depth, balance precision, and clutch execution under finals pressure.'
        : '評量高難度連招成功率、平衡控制精度與決賽關鍵時刻的抗壓表現。',
    },
  ];

  const freestyleCriteria = [
    {
      pct: '30%',
      en: 'CREATIVITY',
      title: isEn ? 'Creativity' : '創意',
      desc: isEn
        ? 'Originality and freshness of tricks, breaking conventions with surprising lines.'
        : '招式的獨創性與新穎程度，打破既定框架的驚喜路線。',
      targetWidth: '30%',
      color: 'text-tko-lemon',
      barColor: 'bg-tko-lemon',
    },
    {
      pct: '40%',
      en: 'FLOW',
      title: isEn ? 'Flow' : '流暢度',
      desc: isEn
        ? 'Smoothness of transitions, musical timing, and consistency with minimal drops.'
        : '動作連接的順暢度、音樂節奏契合感與失誤率控制。',
      targetWidth: '40%',
      color: 'text-white',
      barColor: 'bg-white',
    },
    {
      pct: '30%',
      en: 'DIFFICULTY',
      title: isEn ? 'Difficulty' : '難度',
      desc: isEn
        ? 'Technical mastery, combo depth, and complexity of highlight tricks.'
        : '招式的技術含量、連招深度與關鍵動作的複雜程度。',
      targetWidth: '30%',
      color: 'text-tko-amber',
      barColor: 'bg-tko-amber',
    },
  ];

  return (
    <div id="rules" className="scroll-mt-20">
      {/* ================= SECTION 1: Standard Rules & Trick Lists ================= */}
      <section className="py-24 md:py-28 bg-tko-ivory paper-grain relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 mb-12 border-b border-tko-foil/12">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="font-mono text-xs font-bold tracking-[0.22em] text-tko-amber uppercase">
                  03 / RULES &amp; FORMAT
                </span>
                <span className="h-[1px] w-8 bg-tko-foil/20" />
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold text-tko-foil tracking-tight leading-none">
                {isEn ? 'Rules & Format' : '賽制規則'}
              </h2>
            </div>
            <p className="text-tko-muted text-base sm:text-lg max-w-xl leading-relaxed">
              {TRICKS_ANNOUNCED ? (
                isEn ? (
                  <>
                    Tap any trick to track your practice progress on this device. Tricks marked{' '}
                    <span className="font-bold text-tko-amber-dark">▲</span> are added during Finals.
                  </>
                ) : (
                  <>
                    點擊任一招式即可打勾紀錄備戰進度（自動儲存在你的裝置），標註{' '}
                    <span className="font-bold text-tko-amber-dark">▲</span>{' '}
                    之招式將於決賽階段加入。
                  </>
                )
              ) : isEn ? (
                <>
                  Review the general tournament rules and division formats below. Official 2027 Speed &amp; Designated trick lists are{' '}
                  <span className="font-mono font-bold text-tko-amber-dark">COMING SOON</span>.
                </>
              ) : (
                <>
                  請參賽選手先詳閱全賽事通用規範與各組別賽制流程，2027 正式速度賽與指定賽招式表將於近期公佈（
                  <span className="font-mono font-bold text-tko-amber-dark">COMING SOON</span>
                  ）。
                </>
              )}
            </p>
          </div>

          {/* General Rules Box */}
          <div className="bg-white border border-tko-foil/15 p-7 sm:p-10 mb-10 paper-shadow relative overflow-hidden">
            <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-tko-lemon" />
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-tko-foil text-tko-lemon flex items-center justify-center shrink-0">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-tko-amber block">
                  GENERAL RULES
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-tko-foil">
                  {isEn ? 'Tournament-Wide Rules' : '全賽事通用規範'}
                </h3>
              </div>
            </div>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
              {generalRules.map((rule, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3.5 text-base sm:text-lg text-tko-ink leading-relaxed"
                >
                  <span className="font-mono text-xs font-bold text-tko-amber-dark bg-tko-lemon/70 px-2 py-0.5 mt-1 shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Designated Battle Draw Simulator / Coming Soon Banner */}
          <TrickDrawSimulator
            selectedDivision={selectedDivision}
            onDivisionChange={onDivisionChange}
          />

          {/* Category Tabs + Practice Filter Bar */}
          <div className="flex flex-col items-center gap-5 mb-10">
            <div
              className="inline-grid grid-cols-1 sm:grid-cols-2 w-full max-w-2xl bg-white border border-tko-foil/15 p-1.5 gap-1.5 paper-shadow"
              role="tablist"
              aria-label={isEn ? 'Switch division rules' : '組別賽制切換'}
            >
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`rules-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-6 py-4 text-left sm:text-center transition-all duration-200 ${
                      isActive
                        ? 'bg-tko-foil text-tko-lemon shadow-sm'
                        : 'bg-transparent text-tko-muted hover:bg-tko-ivory hover:text-tko-foil'
                    }`}
                  >
                    <span
                      className={`block font-mono text-[10px] tracking-[0.18em] uppercase mb-0.5 ${
                        isActive ? 'text-tko-lemon/80' : 'text-tko-muted'
                      }`}
                    >
                      {isEn ? tab.sub : tab.labelEn}
                    </span>
                    <span className="block text-base sm:text-lg font-bold tracking-wide">
                      {isEn ? tab.labelEn : tab.labelZh}
                    </span>
                  </button>
                );
              })}
            </div>

            {TRICKS_ANNOUNCED && (
              <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
                <span className="font-mono uppercase tracking-wider text-tko-muted mr-1">
                  {isEn ? 'Filter:' : '練招篩選：'}
                </span>
                {(
                  [
                    { id: 'all', labelZh: '全部招式', labelEn: 'All' },
                    { id: 'qualifier', labelZh: '僅看海選', labelEn: 'Qualifiers' },
                    { id: 'finals', labelZh: '僅看決賽 ▲', labelEn: 'Finals ▲' },
                    { id: 'todo', labelZh: '尚未練穩', labelEn: 'To Practice' },
                  ] as Array<{ id: TrickFilter; labelZh: string; labelEn: string }>
                ).map((f) => (
                  <button
                    key={f.id}
                    id={`trick-filter-${f.id}`}
                    type="button"
                    onClick={() => setTrickFilter(f.id)}
                    className={`px-3 py-1.5 font-bold border transition-colors ${
                      trickFilter === f.id
                        ? 'bg-tko-lemon text-tko-foil border-tko-foil'
                        : 'bg-white text-tko-muted border-tko-foil/15 hover:border-tko-foil/40 hover:text-tko-foil'
                    }`}
                  >
                    {isEn ? f.labelEn : f.labelZh}
                  </button>
                ))}
                {masteredIds.length > 0 && (
                  <button
                    type="button"
                    onClick={resetProgress}
                    className="inline-flex items-center gap-1 px-3 py-1.5 font-mono text-tko-muted hover:text-tko-amber-dark transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>
                      {isEn
                        ? `Clear (${masteredIds.length})`
                        : `清除打勾 (${masteredIds.length})`}
                    </span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Tab Content Area */}
          <div
            role="tabpanel"
            aria-labelledby={`rules-tab-${activeTab}`}
            className="animate-fade-in min-h-[400px]"
            key={activeTab}
          >
            {activeTab === 'novice' && (
              <NoviceRules
                isEn={isEn}
                masteredIds={masteredIds}
                filter={trickFilter}
                onToggle={toggleMastered}
              />
            )}
            {activeTab === 'advanced' && (
              <AdvancedRules
                isEn={isEn}
                masteredIds={masteredIds}
                filter={trickFilter}
                onToggle={toggleMastered}
              />
            )}
          </div>
        </div>
      </section>

      {/* ================= SECTION 2: Freestyle & Judges ================= */}
      <section
        ref={freestyleRef}
        className="foil-surface text-tko-ivory py-24 md:py-28 relative overflow-hidden border-t-4 border-tko-lemon"
      >
        <ConcentricRipples
          tone="on-dark"
          className="absolute -right-32 -top-24 w-[620px] h-[620px]"
        />
        <ConcentricRipples
          tone="on-dark"
          className="absolute -left-48 bottom-0 w-[480px] h-[480px] opacity-60"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Freestyle Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 mb-14 border-b border-white/12">
            <div className="flex items-start sm:items-center gap-5">
              <div className="bg-tko-lemon text-tko-foil p-4 shrink-0">
                <Flame className="w-8 h-8" />
              </div>
              <div>
                <span className="font-mono text-xs font-bold tracking-[0.22em] uppercase text-tko-lemon block mb-1">
                  {isEn ? 'FREESTYLE ARENA · OPEN / PRO' : 'FREESTYLE ARENA · 公開組 / PRO 組'}
                </span>
                <h3 className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold uppercase tracking-tight text-white leading-none">
                  Freestyle <span className="text-tko-lemon">BATTLE</span>
                </h3>
              </div>
            </div>
            <p className="text-tko-ivory/70 text-base max-w-md leading-relaxed">
              {isEn
                ? 'Showcase your style in a 60-second qualifier round. Top 16 advance to 1v1 stage battles decided directly by a three-judge flag vote.'
                : '60 秒海選展現個人完整風格，前 16 強進入 1v1 現場對決，由三位資深評審舉旗直接定勝負。'}
            </p>
          </div>

          {/* Scroll-Animated Scoring Criteria */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {freestyleCriteria.map((item) => (
              <div
                key={item.en}
                className="bg-white/[0.04] border border-white/12 p-8 hover:border-tko-lemon/50 hover:bg-white/[0.06] transition-all duration-300"
              >
                <div className="flex items-baseline justify-between mb-4">
                  <span
                    className={`font-display font-bold text-6xl tracking-tight ${item.color}`}
                  >
                    {item.pct}
                  </span>
                  <span className="font-mono text-xs tracking-[0.2em] uppercase text-white/50">
                    {item.en}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-white/10 mb-5 overflow-hidden">
                  <div
                    className={`h-full ${item.barColor} transition-all duration-1000 ease-out`}
                    style={{ width: freestyleVisible ? item.targetWidth : '0%' }}
                  />
                </div>
                <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                <p className="text-sm text-tko-ivory/65 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Qualifiers & Finals Format */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            <div className="bg-white/[0.03] border border-white/10 p-8 sm:p-10">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-2.5 h-2.5 bg-tko-lemon" />
                <h4 className="font-heading font-bold text-2xl text-white uppercase tracking-wide">
                  {isEn ? 'Qualifiers' : '海選階段 · Qualifiers'}
                </h4>
              </div>
              <ul className="space-y-4 text-base sm:text-lg text-tko-ivory/80">
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs text-tko-lemon mt-1.5">01</span>
                  <span>
                    {isEn ? (
                      <>
                        <strong className="text-white">60-second</strong> solo freestyle run per player.
                      </>
                    ) : (
                      <>
                        每人 <strong className="text-white">60 秒</strong> Freestyle。
                      </>
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs text-tko-lemon mt-1.5">02</span>
                  <span>
                    {isEn
                      ? 'Players perform in order and are scored by three judges.'
                      : '依序上台，三位裁判綜合評分。'}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs text-tko-lemon mt-1.5">03</span>
                  <span>
                    {isEn
                      ? 'Top 16 highest scores advance to the Finals bracket.'
                      : '取總分最高前 16 名晉級決賽。'}
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-white/[0.03] border border-white/10 p-8 sm:p-10">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-2.5 h-2.5 bg-tko-amber" />
                <h4 className="font-heading font-bold text-2xl text-white uppercase tracking-wide">
                  {isEn ? 'Finals' : '決賽階段 · Finals'}
                </h4>
              </div>
              <ul className="space-y-4 text-base sm:text-lg text-tko-ivory/80">
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs text-tko-amber mt-1.5">01</span>
                  <span>
                    {isEn
                      ? 'Top 16 1v1 matchups are decided by random draw.'
                      : '16 強採抽籤決定 1v1 對戰組合。'}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs text-tko-amber mt-1.5">02</span>
                  <span>
                    {isEn ? (
                      <>
                        <strong className="text-white">Two rounds</strong> per player,{' '}
                        <strong className="text-white">45 seconds</strong> each.
                      </>
                    ) : (
                      <>
                        雙方各進行 <strong className="text-white">兩輪</strong>，每輪{' '}
                        <strong className="text-white">45 秒</strong>。
                      </>
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs text-tko-amber mt-1.5">03</span>
                  <span>
                    {isEn
                      ? 'Stage is split into Blue and Orange battle corners.'
                      : '場地分藍色與橘色對戰區。'}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs text-tko-amber mt-1.5">04</span>
                  <span>
                    {isEn
                      ? 'Judges evaluate overall performance and raise flags to decide the winner.'
                      : '裁判綜合評分，舉旗直接判定優勝者。'}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Judges Teaser Cards */}
          <div className="border-t border-white/12 pt-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <span className="font-mono text-xs tracking-[0.22em] uppercase text-tko-lemon block mb-2">
                  OFFICIAL PANEL
                </span>
                <h3 className="text-3xl sm:text-4xl font-heading font-bold text-white uppercase tracking-wide">
                  Judges{' '}
                  {!isEn && <span className="text-tko-lemon">裁判陣容</span>}
                </h3>
              </div>
              <p className="text-tko-ivory/65 text-sm sm:text-base">
                {isEn
                  ? 'Judged by three seasoned kendama players. Official lineup announcing soon.'
                  : '由三位資深劍玉玩家擔任評審，官方評審陣容即將揭曉。'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-7">
              {judgeCards.map((judge) => {
                const isFlipped = Boolean(flippedJudges[judge.num]);
                return (
                  <div
                    key={judge.num}
                    onClick={() => toggleJudgeFlip(judge.num)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleJudgeFlip(judge.num);
                      }
                    }}
                    aria-label={
                      isEn
                        ? `Flip card to preview Judge 0${judge.num}`
                        : `翻轉查看 Judge 0${judge.num} 資訊`
                    }
                    className="perspective-1200 cursor-pointer group focus:outline-none"
                  >
                    <div
                      className={`relative aspect-[4/5] w-full card-3d-inner ${
                        isFlipped ? 'is-flipped' : ''
                      }`}
                    >
                      {/* Front Face */}
                      <div className="absolute inset-0 card-face bg-white/[0.03] border border-white/12 group-hover:border-tko-lemon/50 flex flex-col justify-between overflow-hidden transition-colors">
                        <div className="flex-grow relative flex flex-col items-center justify-center p-6">
                          <div className="absolute top-4 left-4 font-mono text-xs tracking-[0.2em] text-tko-lemon/80">
                            JUDGE 0{judge.num}
                          </div>
                          <div className="absolute top-4 right-4 text-white/20">
                            <TkoBrandLogo className="h-3.5 w-auto" />
                          </div>

                          <div className="w-20 h-20 rounded-full border border-white/15 bg-white/[0.04] flex items-center justify-center mb-5 group-hover:border-tko-lemon/60 group-hover:scale-105 transition-all duration-300">
                            <User className="w-9 h-9 text-white/45 group-hover:text-tko-lemon transition-colors" />
                          </div>
                          <span className="font-heading font-bold text-xl uppercase tracking-[0.18em] text-white/85 group-hover:text-tko-lemon transition-colors">
                            Coming Soon
                          </span>
                          <span className="font-mono text-[11px] tracking-widest uppercase text-white/40 mt-1">
                            2027 TKO Judge
                          </span>
                        </div>
                        <div className="px-5 py-4 border-t border-white/10 bg-white/[0.02] flex items-center justify-between">
                          <span className="font-mono text-xs text-white/50">
                            {isEn ? 'Judging Focus' : '查看評審視角'}
                          </span>
                          <RotateCw className="w-3.5 h-3.5 text-tko-lemon/75" />
                        </div>
                      </div>

                      {/* Back Face */}
                      <div className="absolute inset-0 card-face card-face-back bg-tko-lemon text-tko-foil border border-tko-lemon p-6 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between mb-6">
                            <span className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-tko-amber-dark">
                              JUDGE 0{judge.num} · REVEAL SOON
                            </span>
                            <TkoBrandLogo className="h-3.5 w-auto text-tko-foil" />
                          </div>
                          <h4 className="font-heading font-extrabold text-2xl tracking-wide uppercase mb-3">
                            {judge.focus}
                          </h4>
                          <p className="text-sm sm:text-base text-tko-foil/85 leading-relaxed">
                            {judge.note}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-tko-foil/15 flex items-center justify-between text-xs font-mono font-bold">
                          <span>{isEn ? '2027 Lineup Coming Soon' : '2027 名單即將公開'}</span>
                          <span className="inline-flex items-center gap-1 text-tko-amber-dark">
                            <RotateCw className="w-3.5 h-3.5" />
                            <span>{isEn ? 'Back' : '返回'}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/* --- Helper Components --- */

const VideoEmbed = ({ videoId, title }: { videoId?: string; title: string }) => (
  <div className="mb-6 overflow-hidden border border-tko-foil/20 bg-tko-foil relative group">
    <div className="aspect-video w-full relative">
      {videoId ? (
        <iframe
          className="w-full h-full"
          src={`https://www.youtube.com/embed/${videoId}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center foil-surface text-tko-ivory/60 flex-col gap-2.5 p-4">
          <div className="w-12 h-12 rounded-full border border-tko-lemon/40 flex items-center justify-center text-tko-lemon group-hover:bg-tko-lemon group-hover:text-tko-foil transition-colors">
            <Play size={18} className="ml-0.5" />
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-tko-ivory/60">
            Video Coming Soon
          </span>
        </div>
      )}
    </div>
    <div className="bg-tko-lemon text-tko-foil text-[11px] font-bold px-3 py-1 absolute top-0 left-0 tracking-wider border-b border-r border-tko-foil/15">
      {title}
    </div>
  </div>
);

interface TrickChecklistProps {
  isEn: boolean;
  tricks: TrickDef[];
  masteredIds: string[];
  filter: TrickFilter;
  onToggle: (id: string) => void;
  numbered?: boolean;
}

const TrickChecklist: React.FC<TrickChecklistProps> = ({
  isEn,
  tricks,
  masteredIds,
  filter,
  onToggle,
  numbered = true,
}) => {
  if (!TRICKS_ANNOUNCED || tricks.length === 0) {
    return (
      <div className="py-10 px-5 text-center bg-tko-ivory border border-dashed border-tko-foil/20 flex flex-col items-center justify-center gap-2.5">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-tko-foil text-tko-lemon font-mono text-[11px] font-bold tracking-[0.2em] uppercase">
          <Clock className="w-3.5 h-3.5" />
          <span>COMING SOON</span>
        </span>
        <p className="text-sm font-bold text-tko-foil mt-1">
          {isEn ? '2027 Official Trick List Coming Soon' : '2027 正式招式表即將公佈'}
        </p>
        <p className="text-xs text-tko-muted">
          {isEn
            ? 'Check back soon for the full trick list & practice tracker'
            : '公佈後將同步開放招式清單與練招打勾進度'}
        </p>
      </div>
    );
  }

  const masteredCount = tricks.filter((t) => masteredIds.includes(t.id)).length;
  const pct = Math.round((masteredCount / Math.max(1, tricks.length)) * 100);

  const visibleTricks = tricks.filter((t) => {
    if (filter === 'qualifier') return !t.isFinal;
    if (filter === 'finals') return Boolean(t.isFinal);
    if (filter === 'todo') return !masteredIds.includes(t.id);
    return true;
  });

  return (
    <div>
      <div className="mb-3">
        <div className="flex items-center justify-between font-mono text-[11px] mb-1.5">
          <span className="text-tko-muted">
            {isEn ? 'Progress ' : '備戰進度 '}
            <strong className="text-tko-foil">{masteredCount}</strong> / {tricks.length}
          </span>
          <span className="font-bold text-tko-amber-dark">{pct}% READY</span>
        </div>
        <div className="w-full h-1.5 bg-tko-foil/10 overflow-hidden">
          <div
            className="h-full bg-tko-amber transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {visibleTricks.length === 0 ? (
        <div className="py-6 text-center text-sm font-mono text-tko-muted bg-tko-ivory/50 border border-dashed border-tko-foil/15">
          {filter === 'todo'
            ? isEn
              ? 'All tricks mastered in this list!'
              : '這組全部招式都已經練穩啦！太強了！'
            : isEn
              ? 'No tricks match this filter'
              : '此篩選條件下無招式'}
        </div>
      ) : (
        <ul className="list-none">
          {visibleTricks.map((trick) => {
            const origIndex = tricks.findIndex((item) => item.id === trick.id) + 1;
            const isMastered = masteredIds.includes(trick.id);
            return (
              <li
                key={trick.id}
                className="border-b border-tko-foil/8 last:border-0"
              >
                <button
                  type="button"
                  onClick={() => onToggle(trick.id)}
                  className={`w-full py-2.5 px-2 -mx-2 text-left flex items-start justify-between gap-3 transition-colors hover:bg-tko-lemon/25 ${
                    isMastered ? 'bg-tko-lemon/15' : ''
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      className={`mt-1 w-4 h-4 flex items-center justify-center border shrink-0 transition-colors ${
                        isMastered
                          ? 'bg-tko-foil text-tko-lemon border-tko-foil'
                          : 'bg-white border-tko-foil/30'
                      }`}
                    >
                      {isMastered && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                    {numbered && (
                      <span className="font-mono text-xs text-tko-muted mt-0.5 w-5 shrink-0">
                        {String(origIndex).padStart(2, '0')}
                      </span>
                    )}
                    <span
                      className={`text-base leading-relaxed transition-colors ${
                        isMastered
                          ? 'line-through text-tko-muted'
                          : trick.isFinal
                            ? 'text-tko-amber-dark font-semibold'
                            : 'text-tko-ink font-medium'
                      }`}
                    >
                      {isEn ? trick.textEn ?? trick.text : trick.text}
                    </span>
                  </div>
                  {trick.isFinal && (
                    <span className="shrink-0 font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-tko-amber/12 text-tko-amber-dark border border-tko-amber/25">
                      ▲ FINALS
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

interface RulesGroupProps {
  isEn: boolean;
  masteredIds: string[];
  filter: TrickFilter;
  onToggle: (id: string) => void;
}

const NoviceRules: React.FC<RulesGroupProps> = ({ isEn, masteredIds, filter, onToggle }) => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
    {/* Speed Rules */}
    <div className="bg-white p-7 sm:p-10 border border-tko-foil/15 paper-shadow">
      <div className="flex items-center justify-between gap-4 pb-6 mb-7 border-b border-tko-foil/12">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-tko-lemon text-tko-foil flex items-center justify-center shrink-0">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-tko-amber block">
              SPEED
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-tko-foil">
              {isEn ? 'Speed Ladder' : '速度賽'}
            </h3>
          </div>
        </div>
        <span className="font-mono text-xs bg-tko-ivory border border-tko-foil/15 px-3 py-1.5 text-tko-ink font-semibold">
          {isEn ? 'Top 3 + Fastest Time' : '前三名 + 最速獎'}
        </span>
      </div>

      <div className="space-y-4 text-base text-tko-muted mb-8 bg-tko-ivory p-5 border-l-4 border-tko-lemon">
        <p className="leading-relaxed">
          <strong className="text-tko-foil">{isEn ? 'Qualifiers: ' : '海選：'}</strong>
          {isEn
            ? 'Required reps per trick are drawn live. Complete the trick ladder in order within 2 minutes. The 5 fastest finishers advance.'
            : '抽出「每招需成功次數」，選手依序做招，限時 2 分鐘。取用時最短前五名。'}
        </p>
        <p className="leading-relaxed">
          <strong className="text-tko-foil">{isEn ? 'Finals: ' : '決賽：'}</strong>
          {isEn
            ? 'The ▲ Finals trick is added at the end. Top 5 race on stage, with the fastest 2 advancing to a back-to-back championship race.'
            : '加入「▲ 符號招式」為最後一招。五強上台競速，前兩名進冠亞。冠亞背對背競速。'}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div>
          <VideoEmbed title={isEn ? 'Novice Speed Demo' : '新手速度賽示範'} videoId="" />
          <h4 className="font-bold text-tko-foil text-base pb-2 mb-3 border-b-2 border-tko-lemon">
            {isEn ? 'Novice Tricks' : '新手組招式'}
          </h4>
          <TrickChecklist
            isEn={isEn}
            tricks={SPEED_TRICKS.novice}
            masteredIds={masteredIds}
            filter={filter}
            onToggle={onToggle}
          />
        </div>

        <div>
          <VideoEmbed title={isEn ? 'Beginner Speed Demo' : '初階速度賽示範'} videoId="" />
          <h4 className="font-bold text-tko-foil text-base pb-2 mb-3 border-b-2 border-tko-lemon">
            {isEn ? 'Beginner Tricks' : '初階組招式'}
          </h4>
          <TrickChecklist
            isEn={isEn}
            tricks={SPEED_TRICKS.beginner}
            masteredIds={masteredIds}
            filter={filter}
            onToggle={onToggle}
          />
        </div>
      </div>
    </div>

    {/* Designated Rules */}
    <div className="bg-white p-7 sm:p-10 border border-tko-foil/15 paper-shadow">
      <div className="flex items-center justify-between gap-4 pb-6 mb-7 border-b border-tko-foil/12">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-tko-amber text-white flex items-center justify-center shrink-0">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-tko-amber block">
              DESIGNATED
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-tko-foil">
              {isEn ? 'Designated 1v1' : '指定賽'}
            </h3>
          </div>
        </div>
        <span className="font-mono text-xs bg-tko-ivory border border-tko-foil/15 px-3 py-1.5 text-tko-ink font-semibold">
          {isEn ? '1v1 Bracket' : '1v1 樹狀對戰'}
        </span>
      </div>

      <div className="space-y-4 text-base text-tko-muted mb-8 bg-tko-ivory p-5 border-l-4 border-tko-amber">
        <p className="leading-relaxed">
          <strong className="text-tko-foil">{isEn ? 'Format: ' : '規則：'}</strong>
          {isEn
            ? 'Spin the kendama for turn order. Player A picks a trick and gets 3 tries. If A lands and B misses, A scores 1 pt; if both land or both miss, Player B picks next. First to 3 points wins.'
            : '轉劍玉決定先後。流程為：A 選招，A 進行（3 次機會），若 A 成功且 B 失敗則 A 得 1 分；皆成功或皆失敗則輪換 B 選招。先得 3 分者勝出。'}
        </p>
        <p className="leading-relaxed">
          <strong className="text-tko-foil">{isEn ? 'Finals: ' : '決賽：'}</strong>
          {isEn
            ? '▲ Finals tricks are added to the pool. Championship match is first to 5 points.'
            : '加入「▲ 符號」招式（新手 10 招 / 初階 12 招）。冠亞賽先得 5 分勝。'}
        </p>
      </div>

      <details className="bg-tko-ivory/70 p-6 border border-tko-foil/12 group" open>
        <summary className="font-bold flex justify-between items-center text-tko-foil cursor-pointer select-none text-base tracking-wide">
          <span>{isEn ? 'Designated Trick Lists' : '指定賽招式列表'}</span>
          <ChevronDown className="w-5 h-5 text-tko-amber group-open:rotate-180 transition-transform" />
        </summary>
        <div className="mt-6 pt-6 border-t border-tko-foil/12 grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <VideoEmbed title={isEn ? 'Novice Designated Demo' : '新手指定賽示範'} videoId="" />
            <h4 className="font-bold text-tko-foil text-base pb-2 mb-3 border-b-2 border-tko-amber">
              {isEn ? 'Novice' : '新手組'}
            </h4>
            <TrickChecklist
              isEn={isEn}
              tricks={DESIGNATED_TRICKS.novice}
              masteredIds={masteredIds}
              filter={filter}
              onToggle={onToggle}
              numbered={false}
            />
          </div>

          <div>
            <VideoEmbed title={isEn ? 'Beginner Designated Demo' : '初階指定賽示範'} videoId="" />
            <h4 className="font-bold text-tko-foil text-base pb-2 mb-3 border-b-2 border-tko-amber">
              {isEn ? 'Beginner' : '初階組'}
            </h4>
            <TrickChecklist
              isEn={isEn}
              tricks={DESIGNATED_TRICKS.beginner}
              masteredIds={masteredIds}
              filter={filter}
              onToggle={onToggle}
              numbered={false}
            />
          </div>
        </div>
      </details>
    </div>
  </div>
);

const AdvancedRules: React.FC<RulesGroupProps> = ({ isEn, masteredIds, filter, onToggle }) => (
  <div className="bg-white p-7 sm:p-10 lg:p-12 border border-tko-foil/15 paper-shadow">
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-8 border-b border-tko-foil/12">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-tko-foil text-tko-lemon flex items-center justify-center shrink-0">
          <Swords className="w-6 h-6" />
        </div>
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-tko-amber block">
            ADVANCED &amp; CHALLENGE
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold text-tko-foil">
            {isEn ? 'Advanced & Challenge Designated 1v1' : '進階 / 挑戰組 指定賽'}
          </h3>
        </div>
      </div>
      <span className="font-mono text-xs bg-tko-lemon px-3.5 py-2 text-tko-foil font-bold uppercase tracking-wider self-start sm:self-auto">
        {TRICKS_ANNOUNCED ? '13 Tricks Each · 5 pts Final' : '5 pts Final · COMING SOON'}
      </span>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
      <div className="bg-tko-ivory p-6 border border-tko-foil/10">
        <h4 className="font-bold text-tko-foil text-lg mb-3">
          {isEn ? 'Match Format' : '賽制流程'}
        </h4>
        <p className="text-tko-muted text-base leading-relaxed">
          {isEn
            ? '1v1 head-to-head battles with multiple brackets running simultaneously during qualifiers. Spin kendama for order; first player draws a trick from the official pool. 3-try format—first to 3 points wins. If tied after all tricks are drawn, reshuffle the pool for sudden-death 1 point.'
            : '1 對 1 對戰，海選多組同時進行。轉劍玉決定先後，優先者從主辦方指定招式中抽一招。規則同初階組：三次機會，先成功者得分，先得 3 分勝出。若招式抽完平手，全部重抽，先得 1 分勝。'}
        </p>
      </div>
      <div className="bg-tko-lemon/45 p-6 border border-tko-foil/15">
        <h4 className="font-bold text-tko-foil text-lg mb-3">
          {isEn ? 'Finals Stage' : '決賽階段（Finals）'}
        </h4>
        <p className="text-tko-ink text-base leading-relaxed mb-2">
          {isEn ? (
            <>
              Includes <strong className="text-tko-amber-dark">▲ Finals tricks</strong> added into the draw pool.
            </>
          ) : (
            <>
              需加入 <strong className="text-tko-amber-dark">▲ 符號招式</strong>（進階共 13 招 / 挑戰共 13 招）。
            </>
          )}
        </p>
        <p className="text-tko-ink text-base leading-relaxed">
          {isEn ? (
            <>
              Championship match is first to{' '}
              <strong className="font-heading text-2xl text-tko-amber-dark mx-1">5 pts</strong>{' '}
              to take the crown.
            </>
          ) : (
            <>
              冠亞軍決賽賽制為先獲得{' '}
              <strong className="font-heading text-2xl text-tko-amber-dark mx-1">5 分</strong>{' '}
              勝出。
            </>
          )}
        </p>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
      {/* Advanced */}
      <div className="bg-tko-ivory/60 p-6 sm:p-7 border border-tko-foil/12">
        <VideoEmbed title={isEn ? 'Advanced Designated Demo' : '進階指定賽示範'} videoId="" />
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-tko-foil/15">
          <span className="font-bold text-tko-foil text-lg">
            {isEn ? 'Advanced Division' : '進階組 Advanced'}
          </span>
          <span className="font-mono text-xs text-tko-amber-dark font-bold">
            {TRICKS_ANNOUNCED ? '10 + 3 FINALS' : 'COMING SOON'}
          </span>
        </div>
        <TrickChecklist
          isEn={isEn}
          tricks={DESIGNATED_TRICKS.advanced}
          masteredIds={masteredIds}
          filter={filter}
          onToggle={onToggle}
        />
      </div>

      {/* Challenge */}
      <div className="bg-tko-ivory/60 p-6 sm:p-7 border border-tko-foil/12">
        <VideoEmbed title={isEn ? 'Challenge Designated Demo' : '挑戰組指定賽示範'} videoId="" />
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-tko-foil/15">
          <span className="font-bold text-tko-foil text-lg">
            {isEn ? 'Challenge Division' : '挑戰組 Challenge'}
          </span>
          <span className="font-mono text-xs text-tko-amber-dark font-bold">
            {TRICKS_ANNOUNCED ? '10 + 3 FINALS' : 'COMING SOON'}
          </span>
        </div>
        <TrickChecklist
          isEn={isEn}
          tricks={DESIGNATED_TRICKS.challenge}
          masteredIds={masteredIds}
          filter={filter}
          onToggle={onToggle}
        />
      </div>
    </div>
  </div>
);

export default RulesSection;