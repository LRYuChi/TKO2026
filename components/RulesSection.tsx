import React, { useState } from 'react';
import {
  Play,
  AlertCircle,
  Shield,
  Swords,
  Crown,
  Flame,
  Zap,
  Target,
  ChevronDown,
  User,
} from 'lucide-react';
import { ConcentricRipples, KendamaMarkIcon } from './BrandMotifs';

const RulesSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'novice' | 'advanced' | 'ken'>('novice');

  const tabs: Array<{ id: 'novice' | 'advanced' | 'ken'; label: string; en: string }> = [
    { id: 'novice', label: '新手 / 初階組', en: 'Novice & Beginner' },
    { id: 'advanced', label: '進階 / 挑戰組', en: 'Advanced & Challenge' },
    { id: 'ken', label: 'Ken Game', en: 'Open Battle' },
  ];

  const generalRules = [
    '不得用非慣用手碰觸球或劍及調整線。',
    '平衡招式慣用手不得碰手（燈台月面不碰劍；鶯極意不碰球）。',
    '可使用 Insta 收劍技巧。',
    '若被判定違規，該招式失敗。',
    '結尾若為「收劍」招式，不限制收劍方式。',
    '天中殺：劍尖必須明顯朝下，依裁判判決為主。',
  ];

  return (
    <div id="rules" className="scroll-mt-20">
      {/* ================= SECTION 1: Standard Rules (Mineral Paper Light Mode) ================= */}
      <section className="py-24 md:py-28 bg-tko-ivory paper-grain relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 mb-14 border-b border-tko-foil/12">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="font-mono text-xs font-bold tracking-[0.22em] text-tko-amber uppercase">
                  03 / RULES &amp; FORMAT
                </span>
                <span className="h-[1px] w-8 bg-tko-foil/20" />
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold text-tko-foil tracking-tight leading-none">
                賽制與規則
              </h2>
            </div>
            <p className="text-tko-muted text-base sm:text-lg max-w-xl leading-relaxed">
              請參賽選手詳閱通用規範與各組別指定招式表，標註{' '}
              <span className="font-bold text-tko-amber-dark">▲</span>{' '}
              之招式將於決賽階段加入。
            </p>
          </div>

          {/* General Rules Box */}
          <div className="bg-white border border-tko-foil/15 p-7 sm:p-10 mb-14 paper-shadow relative overflow-hidden">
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
                  全賽事通用規範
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

          {/* Architectural Category Tabs */}
          <div className="flex justify-center mb-12">
            <div
              className="inline-grid grid-cols-1 sm:grid-cols-3 w-full max-w-3xl bg-white border border-tko-foil/15 p-1.5 gap-1.5 paper-shadow"
              role="tablist"
              aria-label="組別賽制切換"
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
                      {tab.en}
                    </span>
                    <span className="block text-base sm:text-lg font-bold tracking-wide">
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Content Area */}
          <div className="animate-fade-in min-h-[400px]" key={activeTab}>
            {activeTab === 'novice' && <NoviceRules />}
            {activeTab === 'advanced' && <AdvancedRules />}
            {activeTab === 'ken' && <KenGameRules />}
          </div>
        </div>
      </section>

      {/* ================= SECTION 2: Freestyle & Judges (Black Foil Obsidian Section) ================= */}
      <section className="foil-surface text-tko-ivory py-24 md:py-28 relative overflow-hidden border-t-4 border-tko-lemon">
        {/* Subtle Glowing Lemon Ripples in Obsidian */}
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
                  BLACK FOIL ARENA · 公開組 / PRO 組
                </span>
                <h3 className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold uppercase tracking-tight text-white leading-none">
                  Freestyle <span className="text-tko-lemon">BATTLE</span>
                </h3>
              </div>
            </div>
            <p className="text-tko-ivory/70 text-base max-w-md leading-relaxed">
              60 秒海選展現個人完整風格，前 16 強進入 1v1 現場對決，由三位資深評審舉旗直接定勝負。
            </p>
          </div>

          {/* Scoring Criteria */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {[
              {
                pct: '30%',
                en: 'CREATIVITY',
                zh: '創意',
                desc: '招式的獨創性與新穎程度。',
                barWidth: 'w-[30%]',
                color: 'text-tko-lemon',
                barColor: 'bg-tko-lemon',
              },
              {
                pct: '40%',
                en: 'FLOW',
                zh: '流暢度',
                desc: '動作連接的順暢度與失誤率控制。',
                barWidth: 'w-[40%]',
                color: 'text-white',
                barColor: 'bg-white',
              },
              {
                pct: '30%',
                en: 'DIFFICULTY',
                zh: '難度',
                desc: '招式的技術含量與複雜程度。',
                barWidth: 'w-[30%]',
                color: 'text-tko-amber',
                barColor: 'bg-tko-amber',
              },
            ].map((item) => (
              <div
                key={item.en}
                className="bg-white/[0.04] border border-white/12 p-8 hover:border-tko-lemon/50 transition-colors"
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
                <div className="w-full h-1 bg-white/10 mb-5 overflow-hidden">
                  <div className={`h-full ${item.barWidth} ${item.barColor}`} />
                </div>
                <h4 className="text-xl font-bold text-white mb-2">
                  {item.zh}
                </h4>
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
                  海選階段 · Qualifiers
                </h4>
              </div>
              <ul className="space-y-4 text-base sm:text-lg text-tko-ivory/80">
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs text-tko-lemon mt-1.5">01</span>
                  <span>
                    每人 <strong className="text-white">60 秒</strong> Freestyle。
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs text-tko-lemon mt-1.5">02</span>
                  <span>依序上台，三位裁判綜合評分。</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs text-tko-lemon mt-1.5">03</span>
                  <span>取總分最高前 16 名晉級決賽。</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/[0.03] border border-white/10 p-8 sm:p-10">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-2.5 h-2.5 bg-tko-amber" />
                <h4 className="font-heading font-bold text-2xl text-white uppercase tracking-wide">
                  決賽階段 · Finals
                </h4>
              </div>
              <ul className="space-y-4 text-base sm:text-lg text-tko-ivory/80">
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs text-tko-amber mt-1.5">01</span>
                  <span>16 強採抽籤決定 1v1 對戰組合。</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs text-tko-amber mt-1.5">02</span>
                  <span>
                    雙方各進行 <strong className="text-white">兩輪</strong>，每輪{' '}
                    <strong className="text-white">45 秒</strong>。
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs text-tko-amber mt-1.5">03</span>
                  <span>場地分藍色與橘色對戰區。</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono text-xs text-tko-amber mt-1.5">04</span>
                  <span>裁判綜合評分，舉旗直接判定優勝者。</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Judges Section */}
          <div className="border-t border-white/12 pt-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <span className="font-mono text-xs tracking-[0.22em] uppercase text-tko-lemon block mb-2">
                  OFFICIAL PANEL
                </span>
                <h3 className="text-3xl sm:text-4xl font-heading font-bold text-white uppercase tracking-wide">
                  Judges <span className="text-tko-lemon">裁判陣容</span>
                </h3>
              </div>
              <p className="text-tko-ivory/65 text-sm sm:text-base">
                由三位資深劍玉玩家擔任評審，2027 評審名單即將公佈。
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-7">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="group bg-white/[0.03] border border-white/12 hover:border-tko-lemon/50 transition-all duration-300 overflow-hidden"
                >
                  <div className="aspect-[4/5] relative flex flex-col items-center justify-center p-6 overflow-hidden">
                    <div className="absolute top-4 left-4 font-mono text-xs tracking-[0.2em] text-tko-lemon/80">
                      JUDGE 0{i}
                    </div>
                    <div className="absolute top-4 right-4 text-white/15">
                      <KendamaMarkIcon className="h-3.5 w-auto" />
                    </div>

                    <div className="w-20 h-20 rounded-full border border-white/15 bg-white/[0.04] flex items-center justify-center mb-5 group-hover:border-tko-lemon/60 group-hover:scale-105 transition-all duration-300">
                      <User className="w-9 h-9 text-white/45 group-hover:text-tko-lemon transition-colors" />
                    </div>
                    <span className="font-heading font-bold text-xl uppercase tracking-[0.18em] text-white/80 group-hover:text-tko-lemon transition-colors">
                      Coming Soon
                    </span>
                    <span className="font-mono text-[11px] tracking-widest uppercase text-white/40 mt-1">
                      2027 TKO Judge
                    </span>
                  </div>
                  <div className="px-5 py-4 border-t border-white/10 bg-white/[0.02] flex items-center justify-between">
                    <span className="font-mono text-xs text-white/50">
                      TO BE ANNOUNCED
                    </span>
                    <span className="w-2 h-2 rounded-full bg-tko-lemon/60" />
                  </div>
                </div>
              ))}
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

const TrickItem = ({
  text,
  index,
  isFinal = false,
}: {
  text: string;
  index?: number;
  isFinal?: boolean;
}) => (
  <li
    className={`flex items-start justify-between gap-3 py-2 border-b border-tko-foil/8 last:border-0 text-base leading-relaxed ${
      isFinal ? 'text-tko-amber-dark font-semibold' : 'text-tko-ink font-medium'
    }`}
  >
    <div className="flex items-start gap-2.5">
      {index !== undefined ? (
        <span className="font-mono text-xs text-tko-muted mt-1 w-5 shrink-0">
          {String(index).padStart(2, '0')}
        </span>
      ) : (
        <span
          className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${
            isFinal ? 'bg-tko-amber' : 'bg-tko-foil/40'
          }`}
        />
      )}
      <span>{text}</span>
    </div>
    {isFinal && (
      <span className="shrink-0 font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-tko-amber/12 text-tko-amber-dark border border-tko-amber/25">
        ▲ FINALS
      </span>
    )}
  </li>
);

const NoviceRules = () => (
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
              速度賽
            </h3>
          </div>
        </div>
        <span className="font-mono text-xs bg-tko-ivory border border-tko-foil/15 px-3 py-1.5 text-tko-ink font-semibold">
          前三名 + 最速獎
        </span>
      </div>

      <div className="space-y-4 text-base text-tko-muted mb-8 bg-tko-ivory p-5 border-l-4 border-tko-lemon">
        <p className="leading-relaxed">
          <strong className="text-tko-foil">海選：</strong>
          抽出「每招需成功次數」，選手依序做招，限時 2 分鐘。取用時最短前五名。
        </p>
        <p className="leading-relaxed">
          <strong className="text-tko-foil">決賽：</strong>
          加入「▲ 符號招式」為最後一招。五強上台競速，前兩名進冠亞。冠亞背對背競速。
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div>
          <VideoEmbed title="新手速度賽示範" videoId="" />
          <h4 className="font-bold text-tko-foil text-base pb-2 mb-3 border-b-2 border-tko-lemon">
            新手組招式
          </h4>
          <ul className="list-none">
            <TrickItem index={1} text="簡單止劍 - 螺旋丸" />
            <TrickItem index={2} text="蠟燭" />
            <TrickItem index={3} text="簡單大皿 - 棒球接中皿" />
            <TrickItem index={4} text="止劍" isFinal />
          </ul>
        </div>

        <div>
          <VideoEmbed title="初階速度賽示範" videoId="" />
          <h4 className="font-bold text-tko-foil text-base pb-2 mb-3 border-b-2 border-tko-lemon">
            初階組招式
          </h4>
          <ul className="list-none">
            <TrickItem index={1} text="天地二段" />
            <TrickItem index={2} text="直拉月面 - 收劍" />
            <TrickItem index={3} text="大鶯 - 收劍" />
            <TrickItem index={4} text="簡單止劍 - 逆地球" isFinal />
          </ul>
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
              指定賽
            </h3>
          </div>
        </div>
        <span className="font-mono text-xs bg-tko-ivory border border-tko-foil/15 px-3 py-1.5 text-tko-ink font-semibold">
          1v1 樹狀對戰
        </span>
      </div>

      <div className="space-y-4 text-base text-tko-muted mb-8 bg-tko-ivory p-5 border-l-4 border-tko-amber">
        <p className="leading-relaxed">
          <strong className="text-tko-foil">規則：</strong>
          轉劍玉決定先後。流程為：A 選招，A 進行（3 次機會），若 A 成功且 B 失敗則 A 得 1 分；皆成功或皆失敗則輪換 B 選招。先得 3 分者勝出。
        </p>
        <p className="leading-relaxed">
          <strong className="text-tko-foil">決賽：</strong>
          加入「▲ 符號」招式（新手 10 招 / 初階 12 招）。冠亞賽先得 5 分勝。
        </p>
      </div>

      <details
        className="bg-tko-ivory/70 p-6 border border-tko-foil/12 group"
        open
      >
        <summary className="font-bold flex justify-between items-center text-tko-foil cursor-pointer select-none text-base tracking-wide">
          <span>指定賽招式列表（點擊收合）</span>
          <ChevronDown className="w-5 h-5 text-tko-amber group-open:rotate-180 transition-transform" />
        </summary>
        <div className="mt-6 pt-6 border-t border-tko-foil/12 grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <VideoEmbed title="新手指定賽示範" videoId="" />
            <h4 className="font-bold text-tko-foil text-base pb-2 mb-3 border-b-2 border-tko-amber">
              新手組
            </h4>
            <ul className="list-none">
              <TrickItem text="非慣用手殺手中皿" />
              <TrickItem text="飛行機" />
              <TrickItem text="止劍" />
              <TrickItem text="大皿 - 膝蓋大皿" />
              <TrickItem text="空中飛人" />
              <TrickItem text="簡單止劍 - 螺旋丸止劍" />
              <TrickItem text="簡單大鶯 - 收劍" />
              <TrickItem text="（止劍狀態）抽線接劍" />
              <TrickItem text="重力機快手止劍" />
              <TrickItem text="招財貓收劍" />
              <TrickItem text="天中殺" isFinal />
            </ul>
          </div>

          <div>
            <VideoEmbed title="初階指定賽示範" videoId="" />
            <h4 className="font-bold text-tko-foil text-base pb-2 mb-3 border-b-2 border-tko-amber">
              初階組
            </h4>
            <ul className="list-none">
              <TrickItem text="歐洲一周" />
              <TrickItem text="月面 - 一迴旋收" />
              <TrickItem text="大皿 - 茶壺 - 收劍" />
              <TrickItem text="飛行機 - 中皿 - 天中殺" />
              <TrickItem text="小鶯 - 地球收" />
              <TrickItem text="小指止劍 - 收劍" />
              <TrickItem text="大皿撈金魚 - 收劍" />
              <TrickItem text="燈台 - 抓劍收" />
              <TrickItem text="殺手手勢皿一周（免收）" isFinal />
              <TrickItem text="竹馬 - 收劍" isFinal />
              <TrickItem text="逆飛行球 - 地球" isFinal />
            </ul>
          </div>
        </div>
      </details>
    </div>
  </div>
);

const AdvancedRules = () => (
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
            進階 / 挑戰組 指定賽
          </h3>
        </div>
      </div>
      <span className="font-mono text-xs bg-tko-lemon px-3.5 py-2 text-tko-foil font-bold uppercase tracking-wider self-start sm:self-auto">
        13 Tricks Each · 5 pts Final
      </span>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
      <div className="bg-tko-ivory p-6 border border-tko-foil/10">
        <h4 className="font-bold text-tko-foil text-lg mb-3">賽制流程</h4>
        <p className="text-tko-muted text-base leading-relaxed">
          1 對 1 對戰，海選多組同時進行。轉劍玉決定先後，優先者從主辦方指定招式中抽一招。規則同初階組：三次機會，先成功者得分，先得 3 分勝出。若招式抽完平手，全部重抽，先得 1 分勝。
        </p>
      </div>
      <div className="bg-tko-lemon/45 p-6 border border-tko-foil/15">
        <h4 className="font-bold text-tko-foil text-lg mb-3">
          決賽階段（Finals）
        </h4>
        <p className="text-tko-ink text-base leading-relaxed mb-2">
          需加入 <strong className="text-tko-amber-dark">▲ 符號招式</strong>（進階共 13 招 / 挑戰共 13 招）。
        </p>
        <p className="text-tko-ink text-base leading-relaxed">
          冠亞軍決賽賽制為先獲得{' '}
          <strong className="font-heading text-2xl text-tko-amber-dark mx-1">
            5 分
          </strong>{' '}
          勝出。
        </p>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
      {/* Advanced */}
      <div className="bg-tko-ivory/60 p-6 sm:p-7 border border-tko-foil/12">
        <VideoEmbed title="進階指定賽示範" videoId="" />
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-tko-foil/15">
          <span className="font-bold text-tko-foil text-lg">進階組 Advanced</span>
          <span className="font-mono text-xs text-tko-amber-dark font-bold">
            10 + 3 FINALS
          </span>
        </div>
        <ul className="list-none">
          <TrickItem index={1} text="非慣用手重力機快手止劍" />
          <TrickItem index={2} text="歐洲鶯" />
          <TrickItem index={3} text="兩圈跳劍殺快手" />
          <TrickItem index={4} text="圓月殺法放燈 - 收劍" />
          <TrickItem index={5} text="竹馬渡玉 - 一迴旋收" />
          <TrickItem index={6} text="逆一迴旋月面 - 月上月 - 逆一迴旋收" />
          <TrickItem index={7} text="殺手中皿極意 - 收劍" />
          <TrickItem index={8} text="丹麥一周" />
          <TrickItem index={9} text="飛行球 - 兩圈離轉地球" />
          <TrickItem index={10} text="拋接二迴旋燈台 - 1.5 Cush in" />
          <TrickItem index={11} text="飛行機 - tap 逆一迴旋in - 一迴旋Cush in" isFinal />
          <TrickItem index={12} text="蠟燭 - 離轉蠟燭 - 止劍" isFinal />
          <TrickItem index={13} text="轉劍轉劍止劍" isFinal />
        </ul>
      </div>

      {/* Challenge */}
      <div className="bg-tko-ivory/60 p-6 sm:p-7 border border-tko-foil/12">
        <VideoEmbed title="挑戰組指定賽示範" videoId="" />
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-tko-foil/15">
          <span className="font-bold text-tko-foil text-lg">挑戰組 Challenge</span>
          <span className="font-mono text-xs text-tko-amber-dark font-bold">
            10 + 3 FINALS
          </span>
        </div>
        <ul className="list-none">
          <TrickItem index={1} text="飛行機 - 三圈跳劍" />
          <TrickItem index={2} text="逆月面 - 3TAP一迴旋逆月 - 止劍" />
          <TrickItem index={3} text="拉二迴旋轉劍兩圈拋一迴旋飛行機" />
          <TrickItem index={4} text="非慣用手飛行球 - 離轉地球" />
          <TrickItem index={5} text="逆 juggle ghost juggle 正 juggle 止劍" />
          <TrickItem index={6} text="中皿極意 - 太陽極意 - 大鶯 - 小鶯 - 收劍" />
          <TrickItem index={7} text="直拉夢幻小竹馬 - 夢幻馬上馬 - 抓劍收" />
          <TrickItem index={8} text="直拉 tap 正一迴旋飛行機 - 0.5 tap 正一迴旋 in" />
          <TrickItem index={9} text="一迴旋重力機 - 一迴旋重力機快手止劍" />
          <TrickItem index={10} text="一迴旋燈台 - 逆燈上燈 insta juggle 燈台 insta 逆一迴旋收" />
          <TrickItem index={11} text="轉劍 juggle 轉劍止劍" isFinal />
          <TrickItem index={12} text="離轉兩圈 juggle 2tap juggle 止劍" isFinal />
          <TrickItem index={13} text="月面 - 月上月 1 2 3 - 收劍" isFinal />
        </ul>
      </div>
    </div>
  </div>
);

const KenGameRules = () => (
  <div className="max-w-5xl mx-auto bg-white p-8 sm:p-12 border border-tko-foil/15 paper-shadow">
    <div className="flex items-center gap-4 pb-8 mb-8 border-b border-tko-foil/12">
      <div className="w-12 h-12 bg-tko-foil text-tko-lemon flex items-center justify-center shrink-0">
        <Crown className="w-6 h-6" />
      </div>
      <div>
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-tko-amber block">
          OPEN TOURNAMENT
        </span>
        <h3 className="text-2xl sm:text-3xl font-bold text-tko-foil">
          Ken Game 公開賽
        </h3>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
      <div>
        <h4 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-tko-muted pb-3 mb-5 border-b border-tko-foil/12">
          BASIC FORMAT · 基本規則
        </h4>
        <ul className="space-y-4 text-base sm:text-lg text-tko-ink">
          <li className="flex gap-3">
            <span className="font-mono text-xs font-bold text-tko-amber-dark uppercase w-16 shrink-0 pt-1">
              FORMAT
            </span>
            <span>1 v 1 樹狀圖對戰。</span>
          </li>
          <li className="flex gap-3">
            <span className="font-mono text-xs font-bold text-tko-amber-dark uppercase w-16 shrink-0 pt-1">
              START
            </span>
            <span>轉劍玉決定誰先出招。</span>
          </li>
          <li className="flex gap-3">
            <span className="font-mono text-xs font-bold text-tko-amber-dark uppercase w-16 shrink-0 pt-1">
              ATT/DEF
            </span>
            <span>每人有一次出招機會、兩次跟招機會。</span>
          </li>
        </ul>

        <div className="mt-6 p-4 bg-tko-lemon/50 border border-tko-foil/15 font-bold text-tko-foil text-lg">
          先拿到 &ldquo;K&rdquo;、&ldquo;E&rdquo;、&ldquo;N&rdquo; 三個字母的選手落敗。
        </div>
      </div>

      <div className="bg-tko-ivory p-7 border-l-4 border-tko-amber">
        <h4 className="font-heading font-bold text-tko-amber-dark mb-4 flex items-center gap-2.5 uppercase tracking-wider text-xl">
          <AlertCircle className="w-6 h-6" />
          <span>Prove it! Rule</span>
        </h4>
        <p className="text-base text-tko-ink leading-relaxed mb-4">
          當 A 賽點時，B 兩次跟招皆失敗，B 可選擇喊{' '}
          <strong className="text-tko-foil">&ldquo;Prove it!&rdquo;</strong>（限一次）或做第三次。
        </p>
        <p className="text-base text-tko-muted leading-relaxed">
          若喊 &ldquo;Prove it!&rdquo;，A 須重做該招。A 成功則贏；A 失敗則無人失分，換 B 出招。
        </p>
      </div>
    </div>
  </div>
);

export default RulesSection;