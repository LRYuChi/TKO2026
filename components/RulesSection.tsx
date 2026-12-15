import React, { useState, useEffect, useRef } from 'react';
import PlayIcon from '@master/icons-react/native/20/soft/play';
import ShieldIcon from '@master/icons-react/native/20/soft/shield';
import TrophyIcon from '@master/icons-react/native/24/soft/trophy';
import CrownIcon from '@master/icons-react/native/24/soft/crown';
import ZapIcon from '@master/icons-react/native/24/soft/zap';
import TargetIcon from '@master/icons-react/native/24/soft/target';
import ChevronDownIcon from '@master/icons-react/native/16/soft/chevron-down';
import UserIcon from '@master/icons-react/native/24/soft/user';
import CheckIcon from '@master/icons-react/native/16/soft/check';
import RotateLeftIcon from '@master/icons-react/native/16/soft/rotate-left';
import RotateRightIcon from '@master/icons-react/native/16/soft/rotate-right';
import ClockIcon from '@master/icons-react/native/16/soft/clock';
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
      color: 'var(--tko-lemon)',
    },
    {
      pct: '40%',
      en: 'FLOW',
      title: isEn ? 'Flow' : '流暢度',
      desc: isEn
        ? 'Smoothness of transitions, musical timing, and consistency with minimal drops.'
        : '動作連接的順暢度、音樂節奏契合感與失誤率控制。',
      targetWidth: '40%',
      color: '#FFFFFF',
    },
    {
      pct: '30%',
      en: 'DIFFICULTY',
      title: isEn ? 'Difficulty' : '難度',
      desc: isEn
        ? 'Technical mastery, combo depth, and complexity of highlight tricks.'
        : '招式的技術含量、連招深度與關鍵動作的複雜程度。',
      targetWidth: '30%',
      color: 'var(--tko-amber)',
    },
  ];

  return (
    <div id="rules" style={{ scrollMarginTop: '5rem' }}>
      {/* ================= SECTION 1: Standard Rules & Trick Lists ================= */}
      <section className="tko-section tko-section--ivory paper-grain">
        <div className="tko-container tko-section-inner">
          {/* Header */}
          <div className="tko-section-header">
            <div>
              <div className="tko-eyebrow">
                <span className="tko-eyebrow-text">03 / RULES &amp; FORMAT</span>
                <span className="tko-eyebrow-rule" />
              </div>
              <h2 className="tko-section-title">
                {isEn ? 'Rules & Format' : '賽制規則'}
              </h2>
            </div>
            <p className="tko-section-lead">
              {TRICKS_ANNOUNCED ? (
                isEn ? (
                  <>
                    Tap any trick to track your practice progress on this device. Tricks marked{' '}
                    <span style={{ fontWeight: 700, color: 'var(--tko-amber-dark)' }}>▲</span> are added during Finals.
                  </>
                ) : (
                  <>
                    點擊任一招式即可打勾紀錄備戰進度（自動儲存在你的裝置），標註{' '}
                    <span style={{ fontWeight: 700, color: 'var(--tko-amber-dark)' }}>▲</span>{' '}
                    之招式將於決賽階段加入。
                  </>
                )
              ) : isEn ? (
                <>
                  Review the general tournament rules and division formats below. Official 2027 Speed &amp; Designated trick lists are{' '}
                  <span className="tko-mono" style={{ fontWeight: 700, color: 'var(--tko-amber-dark)' }}>
                    COMING SOON
                  </span>.
                </>
              ) : (
                <>
                  請參賽選手先詳閱全賽事通用規範與各組別賽制流程，2027 正式速度賽與指定賽招式表將於近期公佈（
                  <span className="tko-mono" style={{ fontWeight: 700, color: 'var(--tko-amber-dark)' }}>
                    COMING SOON
                  </span>
                  ）。
                </>
              )}
            </p>
          </div>

          {/* General Rules Box */}
          <div className="card tko-card tko-general-rules">
            <div className="tko-general-rules-accent" />
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div className="tko-icon-box tko-icon-box--foil">
                <ShieldIcon className="icon" aria-hidden="true" />
              </div>
              <div>
                <span
                  className="tko-mono"
                  style={{
                    fontSize: '0.6875rem',
                    fontWeight: 700,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--tko-amber)',
                    display: 'block',
                  }}
                >
                  GENERAL RULES
                </span>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--tko-foil)' }}>
                  {isEn ? 'Tournament-Wide Rules' : '全賽事通用規範'}
                </h3>
              </div>
            </div>

            <ul className="tko-grid-2" style={{ gap: '1rem 2.5rem' }}>
              {generalRules.map((rule, idx) => (
                <li
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.875rem',
                    fontSize: '1.05rem',
                    color: 'var(--tko-ink)',
                    lineHeight: 1.6,
                  }}
                >
                  <span
                    className="badge badge-sm tko-badge-lemon"
                    style={{ marginTop: '0.2rem', flexShrink: 0, color: 'var(--tko-amber-dark)' }}
                  >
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
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem', marginBottom: '2.5rem' }}>
            <div
              className="tko-rules-tablist paper-shadow"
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
                    className="tko-rules-tab"
                  >
                    <span
                      className="tko-mono"
                      style={{
                        display: 'block',
                        fontSize: '0.625rem',
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        marginBottom: '0.125rem',
                        opacity: isActive ? 0.85 : 0.7,
                      }}
                    >
                      {isEn ? tab.sub : tab.labelEn}
                    </span>
                    <span style={{ display: 'block', fontSize: '1.0625rem', fontWeight: 700, letterSpacing: '0.03em' }}>
                      {isEn ? tab.labelEn : tab.labelZh}
                    </span>
                  </button>
                );
              })}
            </div>

            {TRICKS_ANNOUNCED && (
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                <span className="tko-mono" style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--tko-muted)' }}>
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
                    aria-pressed={trickFilter === f.id}
                    onClick={() => setTrickFilter(f.id)}
                    className="chip chip-sm"
                  >
                    {isEn ? f.labelEn : f.labelZh}
                  </button>
                ))}
                {masteredIds.length > 0 && (
                  <button
                    type="button"
                    onClick={resetProgress}
                    className="btn btn-quiet btn-xs tko-mono"
                  >
                    <RotateLeftIcon className="icon" aria-hidden="true" />
                    <span>
                      {isEn ? `Clear (${masteredIds.length})` : `清除打勾 (${masteredIds.length})`}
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
            className="animate-fade-in"
            style={{ minHeight: '400px' }}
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
      <section ref={freestyleRef} data-theme="dark" className="foil-surface tko-freestyle-arena">
        <ConcentricRipples
          tone="on-dark"
          style={{ position: 'absolute', right: '-8rem', top: '-6rem', width: '620px', height: '620px' }}
        />
        <ConcentricRipples
          tone="on-dark"
          style={{ position: 'absolute', left: '-12rem', bottom: 0, width: '480px', height: '480px', opacity: 0.6 }}
        />

        <div className="tko-container tko-section-inner">
          {/* Freestyle Header */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '1.5rem',
              paddingBottom: '3rem',
              marginBottom: '3.5rem',
              borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              <div
                style={{
                  background: 'var(--tko-lemon)',
                  color: 'var(--tko-foil)',
                  padding: '1rem',
                  flexShrink: 0,
                }}
              >
                <CrownIcon className="icon" style={{ ['--icon-size' as string]: '2rem' }} aria-hidden="true" />
              </div>
              <div>
                <span
                  className="tko-mono"
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    letterSpacing: '0.22em',
                    textTransform: 'uppercase',
                    color: 'var(--tko-lemon)',
                    display: 'block',
                    marginBottom: '0.25rem',
                  }}
                >
                  {isEn ? 'FREESTYLE ARENA · OPEN / PRO' : 'FREESTYLE ARENA · 公開組 / PRO 組'}
                </span>
                <h3
                  className="tko-heading"
                  style={{
                    fontSize: 'clamp(2.25rem, 5vw, 3.75rem)',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    color: '#FFFFFF',
                    lineHeight: 1,
                  }}
                >
                  Freestyle <span style={{ color: 'var(--tko-lemon)' }}>BATTLE</span>
                </h3>
              </div>
            </div>
            <p style={{ color: 'rgba(247, 247, 245, 0.7)', fontSize: '1rem', maxWidth: '28rem', lineHeight: 1.65 }}>
              {isEn
                ? 'Showcase your style in a 60-second qualifier round. Top 16 advance to 1v1 stage battles decided directly by a three-judge flag vote.'
                : '60 秒海選展現個人完整風格，前 16 強進入 1v1 現場對決，由三位資深評審舉旗直接定勝負。'}
            </p>
          </div>

          {/* Scroll-Animated Scoring Criteria */}
          <div className="tko-grid-3" style={{ marginBottom: '4rem' }}>
            {freestyleCriteria.map((item) => (
              <div
                key={item.en}
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  padding: '2rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <span className="tko-display" style={{ fontWeight: 700, fontSize: '3.75rem', lineHeight: 1, color: item.color }}>
                    {item.pct}
                  </span>
                  <span className="tko-mono" style={{ fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)' }}>
                    {item.en}
                  </span>
                </div>
                <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', marginBottom: '1.25rem', overflow: 'hidden' }}>
                  <div
                    style={{
                      height: '100%',
                      background: item.color,
                      width: freestyleVisible ? item.targetWidth : '0%',
                      transition: 'width 1000ms ease-out',
                    }}
                  />
                </div>
                <h4 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '0.5rem' }}>
                  {item.title}
                </h4>
                <p style={{ fontSize: '0.875rem', color: 'rgba(247, 247, 245, 0.65)', lineHeight: 1.65 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Qualifiers & Finals Format */}
          <div className="tko-grid-2" style={{ gap: '2rem', marginBottom: '5rem' }}>
            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '2rem 2.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <span style={{ width: '0.625rem', height: '0.625rem', background: 'var(--tko-lemon)' }} />
                <h4 className="tko-heading" style={{ fontWeight: 700, fontSize: '1.5rem', color: '#FFFFFF', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  {isEn ? 'Qualifiers' : '海選階段 · Qualifiers'}
                </h4>
              </div>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '1.05rem', color: 'rgba(247, 247, 245, 0.8)' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <span className="tko-mono" style={{ fontSize: '0.75rem', color: 'var(--tko-lemon)', marginTop: '0.3rem' }}>01</span>
                  <span>
                    {isEn ? (
                      <>
                        <strong style={{ color: '#FFFFFF' }}>60-second</strong> solo freestyle run per player.
                      </>
                    ) : (
                      <>
                        每人 <strong style={{ color: '#FFFFFF' }}>60 秒</strong> Freestyle。
                      </>
                    )}
                  </span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <span className="tko-mono" style={{ fontSize: '0.75rem', color: 'var(--tko-lemon)', marginTop: '0.3rem' }}>02</span>
                  <span>
                    {isEn ? 'Players perform in order and are scored by three judges.' : '依序上台，三位裁判綜合評分。'}
                  </span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <span className="tko-mono" style={{ fontSize: '0.75rem', color: 'var(--tko-lemon)', marginTop: '0.3rem' }}>03</span>
                  <span>
                    {isEn ? 'Top 16 highest scores advance to the Finals bracket.' : '取總分最高前 16 名晉級決賽。'}
                  </span>
                </li>
              </ul>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '2rem 2.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <span style={{ width: '0.625rem', height: '0.625rem', background: 'var(--tko-amber)' }} />
                <h4 className="tko-heading" style={{ fontWeight: 700, fontSize: '1.5rem', color: '#FFFFFF', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  {isEn ? 'Finals' : '決賽階段 · Finals'}
                </h4>
              </div>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '1.05rem', color: 'rgba(247, 247, 245, 0.8)' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <span className="tko-mono" style={{ fontSize: '0.75rem', color: 'var(--tko-amber)', marginTop: '0.3rem' }}>01</span>
                  <span>
                    {isEn ? 'Top 16 1v1 matchups are decided by random draw.' : '16 強採抽籤決定 1v1 對戰組合。'}
                  </span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <span className="tko-mono" style={{ fontSize: '0.75rem', color: 'var(--tko-amber)', marginTop: '0.3rem' }}>02</span>
                  <span>
                    {isEn ? (
                      <>
                        <strong style={{ color: '#FFFFFF' }}>Two rounds</strong> per player,{' '}
                        <strong style={{ color: '#FFFFFF' }}>45 seconds</strong> each.
                      </>
                    ) : (
                      <>
                        雙方各進行 <strong style={{ color: '#FFFFFF' }}>兩輪</strong>，每輪{' '}
                        <strong style={{ color: '#FFFFFF' }}>45 秒</strong>。
                      </>
                    )}
                  </span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <span className="tko-mono" style={{ fontSize: '0.75rem', color: 'var(--tko-amber)', marginTop: '0.3rem' }}>03</span>
                  <span>
                    {isEn ? 'Stage is split into Blue and Orange battle corners.' : '場地分藍色與橘色對戰區。'}
                  </span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <span className="tko-mono" style={{ fontSize: '0.75rem', color: 'var(--tko-amber)', marginTop: '0.3rem' }}>04</span>
                  <span>
                    {isEn ? 'Judges evaluate overall performance and raise flags to decide the winner.' : '裁判綜合評分，舉旗直接判定優勝者。'}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Judges Teaser Cards */}
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: '4rem' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: '1rem',
                marginBottom: '3rem',
              }}
            >
              <div>
                <span
                  className="tko-mono"
                  style={{ fontSize: '0.75rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--tko-lemon)', display: 'block', marginBottom: '0.5rem' }}
                >
                  OFFICIAL PANEL
                </span>
                <h3 className="tko-heading" style={{ fontSize: '2.25rem', fontWeight: 700, color: '#FFFFFF', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Judges {!isEn && <span style={{ color: 'var(--tko-lemon)' }}>裁判陣容</span>}
                </h3>
              </div>
              <p style={{ color: 'rgba(247, 247, 245, 0.65)', fontSize: '0.95rem' }}>
                {isEn
                  ? 'Judged by three seasoned kendama players. Official lineup announcing soon.'
                  : '由三位資深劍玉玩家擔任評審，官方評審陣容即將揭曉。'}
              </p>
            </div>

            <div className="tko-grid-3" style={{ gap: '1.75rem' }}>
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
                      isEn ? `Flip card to preview Judge 0${judge.num}` : `翻轉查看 Judge 0${judge.num} 資訊`
                    }
                    className="perspective-1200"
                    style={{ cursor: 'pointer' }}
                  >
                    <div className={`tko-judge-card tko-flip-inner ${isFlipped ? 'is-flipped' : ''}`}>
                      {/* Front Face */}
                      <div
                        className="tko-flip-face tko-judge-face"
                        style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.12)' }}
                      >
                        <div style={{ flexGrow: 1, position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
                          <div className="tko-mono" style={{ position: 'absolute', top: '1rem', left: '1rem', fontSize: '0.75rem', letterSpacing: '0.2em', color: 'rgba(230,238,82,0.85)' }}>
                            JUDGE 0{judge.num}
                          </div>
                          <div style={{ position: 'absolute', top: '1rem', right: '1rem', color: 'rgba(255,255,255,0.2)' }}>
                            <TkoBrandLogo style={{ height: '0.875rem', width: 'auto' }} />
                          </div>

                          <div
                            style={{
                              width: '5rem',
                              height: '5rem',
                              borderRadius: '9999px',
                              border: '1px solid rgba(255,255,255,0.16)',
                              background: 'rgba(255,255,255,0.04)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              marginBottom: '1.25rem',
                              color: 'rgba(255,255,255,0.5)',
                            }}
                          >
                            <UserIcon className="icon" style={{ ['--icon-size' as string]: '2rem' }} aria-hidden="true" />
                          </div>
                          <span className="tko-heading" style={{ fontWeight: 700, fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.18em', color: 'rgba(255,255,255,0.88)' }}>
                            Coming Soon
                          </span>
                          <span className="tko-mono" style={{ fontSize: '0.6875rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.42)', marginTop: '0.25rem' }}>
                            2027 TKO Judge
                          </span>
                        </div>
                        <div
                          style={{
                            padding: '1rem 1.25rem',
                            borderTop: '1px solid rgba(255,255,255,0.1)',
                            background: 'rgba(255,255,255,0.02)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                          }}
                        >
                          <span className="tko-mono" style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.55)' }}>
                            {isEn ? 'Judging Focus' : '查看評審視角'}
                          </span>
                          <RotateRightIcon className="icon" style={{ color: 'rgba(230,238,82,0.8)' }} aria-hidden="true" />
                        </div>
                      </div>

                      {/* Back Face */}
                      <div
                        className="tko-flip-face tko-flip-back tko-judge-face"
                        style={{
                          background: 'var(--tko-lemon)',
                          color: 'var(--tko-foil)',
                          border: '1px solid var(--tko-lemon)',
                          padding: '1.5rem',
                        }}
                      >
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                            <span className="tko-mono" style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--tko-amber-dark)' }}>
                              JUDGE 0{judge.num} · REVEAL SOON
                            </span>
                            <TkoBrandLogo style={{ height: '0.875rem', width: 'auto', color: 'var(--tko-foil)' }} />
                          </div>
                          <h4 className="tko-heading" style={{ fontWeight: 800, fontSize: '1.5rem', letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                            {judge.focus}
                          </h4>
                          <p style={{ fontSize: '0.95rem', color: 'rgba(35,31,32,0.85)', lineHeight: 1.65 }}>
                            {judge.note}
                          </p>
                        </div>

                        <div
                          className="tko-mono"
                          style={{
                            paddingTop: '1rem',
                            borderTop: '1px solid rgba(35,31,32,0.15)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                          }}
                        >
                          <span>{isEn ? '2027 Lineup Coming Soon' : '2027 名單即將公開'}</span>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: 'var(--tko-amber-dark)' }}>
                            <RotateRightIcon className="icon" aria-hidden="true" />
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
  <div
    style={{
      marginBottom: '1.5rem',
      overflow: 'hidden',
      border: '1px solid rgba(35,31,32,0.2)',
      background: 'var(--tko-foil)',
      position: 'relative',
    }}
  >
    <div style={{ aspectRatio: '16 / 9', width: '100%', position: 'relative' }}>
      {videoId ? (
        <iframe
          style={{ width: '100%', height: '100%', border: 0 }}
          src={`https://www.youtube.com/embed/${videoId}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <div
          className="foil-surface"
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.625rem',
            padding: '1rem',
            color: 'rgba(247,247,245,0.6)',
          }}
        >
          <div
            style={{
              width: '3rem',
              height: '3rem',
              borderRadius: '9999px',
              border: '1px solid rgba(230,238,82,0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--tko-lemon)',
            }}
          >
            <PlayIcon className="icon" aria-hidden="true" />
          </div>
          <span className="tko-mono" style={{ fontSize: '0.6875rem', textTransform: 'uppercase', letterSpacing: '0.2em' }}>
            Video Coming Soon
          </span>
        </div>
      )}
    </div>
    <div
      style={{
        background: 'var(--tko-lemon)',
        color: 'var(--tko-foil)',
        fontSize: '0.6875rem',
        fontWeight: 700,
        padding: '0.25rem 0.75rem',
        position: 'absolute',
        top: 0,
        left: 0,
        letterSpacing: '0.06em',
        borderBottom: '1px solid rgba(35,31,32,0.15)',
        borderRight: '1px solid rgba(35,31,32,0.15)',
      }}
    >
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
      <div
        style={{
          padding: '2.5rem 1.25rem',
          textAlign: 'center',
          background: 'var(--tko-ivory)',
          border: '1px dashed rgba(35,31,32,0.22)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.625rem',
        }}
      >
        <span className="badge tko-badge-foil">
          <ClockIcon className="icon" aria-hidden="true" />
          <span>COMING SOON</span>
        </span>
        <p style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--tko-foil)', marginTop: '0.25rem' }}>
          {isEn ? '2027 Official Trick List Coming Soon' : '2027 正式招式表即將公佈'}
        </p>
        <p style={{ fontSize: '0.75rem', color: 'var(--tko-muted)' }}>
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
      <div style={{ marginBottom: '0.75rem' }}>
        <div className="tko-mono" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.6875rem', marginBottom: '0.375rem' }}>
          <span style={{ color: 'var(--tko-muted)' }}>
            {isEn ? 'Progress ' : '備戰進度 '}
            <strong style={{ color: 'var(--tko-foil)' }}>{masteredCount}</strong> / {tricks.length}
          </span>
          <span style={{ fontWeight: 700, color: 'var(--tko-amber-dark)' }}>{pct}% READY</span>
        </div>
        <progress className="progress tko-progress" value={masteredCount} max={Math.max(1, tricks.length)}>
          {pct}%
        </progress>
      </div>

      {visibleTricks.length === 0 ? (
        <div
          className="tko-mono"
          style={{
            padding: '1.5rem',
            textAlign: 'center',
            fontSize: '0.875rem',
            color: 'var(--tko-muted)',
            background: 'rgba(247,247,245,0.6)',
            border: '1px dashed rgba(35,31,32,0.18)',
          }}
        >
          {filter === 'todo'
            ? isEn
              ? 'All tricks mastered in this list!'
              : '這組全部招式都已經練穩啦！太強了！'
            : isEn
              ? 'No tricks match this filter'
              : '此篩選條件下無招式'}
        </div>
      ) : (
        <ul>
          {visibleTricks.map((trick) => {
            const origIndex = tricks.findIndex((item) => item.id === trick.id) + 1;
            const isMastered = masteredIds.includes(trick.id);
            return (
              <li key={trick.id} style={{ borderBottom: '1px solid rgba(35,31,32,0.08)' }}>
                <button
                  type="button"
                  onClick={() => onToggle(trick.id)}
                  style={{
                    width: '100%',
                    padding: '0.625rem 0.5rem',
                    textAlign: 'left',
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    background: isMastered ? 'rgba(230,238,82,0.18)' : 'transparent',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.625rem' }}>
                    <span
                      style={{
                        marginTop: '0.2rem',
                        width: '1rem',
                        height: '1rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid',
                        flexShrink: 0,
                        background: isMastered ? 'var(--tko-foil)' : '#FFFFFF',
                        color: isMastered ? 'var(--tko-lemon)' : 'transparent',
                        borderColor: isMastered ? 'var(--tko-foil)' : 'rgba(35,31,32,0.3)',
                      }}
                    >
                      {isMastered && <CheckIcon className="icon" style={{ ['--icon-size' as string]: '12px' }} aria-hidden="true" />}
                    </span>
                    {numbered && (
                      <span className="tko-mono" style={{ fontSize: '0.75rem', color: 'var(--tko-muted)', marginTop: '0.15rem', width: '1.25rem', flexShrink: 0 }}>
                        {String(origIndex).padStart(2, '0')}
                      </span>
                    )}
                    <span
                      style={{
                        fontSize: '1rem',
                        lineHeight: 1.55,
                        textDecoration: isMastered ? 'line-through' : 'none',
                        color: isMastered
                          ? 'var(--tko-muted)'
                          : trick.isFinal
                            ? 'var(--tko-amber-dark)'
                            : 'var(--tko-ink)',
                        fontWeight: trick.isFinal ? 600 : 500,
                      }}
                    >
                      {isEn ? trick.textEn ?? trick.text : trick.text}
                    </span>
                  </div>
                  {trick.isFinal && (
                    <span className="badge badge-sm tko-badge-amber" style={{ flexShrink: 0 }}>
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
  <div className="tko-grid-2-lg">
    {/* Speed Rules */}
    <div className="card tko-card" style={{ padding: '2rem' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          paddingBottom: '1.5rem',
          marginBottom: '1.75rem',
          borderBottom: '1px solid rgba(35,31,32,0.12)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="tko-icon-box tko-icon-box--lg tko-icon-box--lemon">
            <ZapIcon className="icon" aria-hidden="true" />
          </div>
          <div>
            <span className="tko-mono" style={{ fontSize: '0.6875rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--tko-amber)', display: 'block' }}>
              SPEED
            </span>
            <h3 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--tko-foil)' }}>
              {isEn ? 'Speed Ladder' : '速度賽'}
            </h3>
          </div>
        </div>
        <span className="badge tko-badge-ivory">{isEn ? 'Top 3 + Fastest Time' : '前三名 + 最速獎'}</span>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          fontSize: '1rem',
          color: 'var(--tko-muted)',
          marginBottom: '2rem',
          background: 'var(--tko-ivory)',
          padding: '1.25rem',
          borderLeft: '4px solid var(--tko-lemon)',
        }}
      >
        <p style={{ lineHeight: 1.65 }}>
          <strong style={{ color: 'var(--tko-foil)' }}>{isEn ? 'Qualifiers: ' : '海選：'}</strong>
          {isEn
            ? 'Required reps per trick are drawn live. Complete the trick ladder in order within 2 minutes. The 5 fastest finishers advance.'
            : '抽出「每招需成功次數」，選手依序做招，限時 2 分鐘。取用時最短前五名。'}
        </p>
        <p style={{ lineHeight: 1.65 }}>
          <strong style={{ color: 'var(--tko-foil)' }}>{isEn ? 'Finals: ' : '決賽：'}</strong>
          {isEn
            ? 'The ▲ Finals trick is added at the end. Top 5 race on stage, with the fastest 2 advancing to a back-to-back championship race.'
            : '加入「▲ 符號招式」為最後一招。五強上台競速，前兩名進冠亞。冠亞背對背競速。'}
        </p>
      </div>

      <div className="tko-grid-2" style={{ gap: '2rem' }}>
        <div>
          <VideoEmbed title={isEn ? 'Novice Speed Demo' : '新手速度賽示範'} videoId="" />
          <h4 style={{ fontWeight: 700, color: 'var(--tko-foil)', paddingBottom: '0.5rem', marginBottom: '0.75rem', borderBottom: '2px solid var(--tko-lemon)' }}>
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
          <h4 style={{ fontWeight: 700, color: 'var(--tko-foil)', paddingBottom: '0.5rem', marginBottom: '0.75rem', borderBottom: '2px solid var(--tko-lemon)' }}>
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
    <div className="card tko-card" style={{ padding: '2rem' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          paddingBottom: '1.5rem',
          marginBottom: '1.75rem',
          borderBottom: '1px solid rgba(35,31,32,0.12)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="tko-icon-box tko-icon-box--lg tko-icon-box--amber">
            <TargetIcon className="icon" aria-hidden="true" />
          </div>
          <div>
            <span className="tko-mono" style={{ fontSize: '0.6875rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--tko-amber)', display: 'block' }}>
              DESIGNATED
            </span>
            <h3 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--tko-foil)' }}>
              {isEn ? 'Designated 1v1' : '指定賽'}
            </h3>
          </div>
        </div>
        <span className="badge tko-badge-ivory">{isEn ? '1v1 Bracket' : '1v1 樹狀對戰'}</span>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          fontSize: '1rem',
          color: 'var(--tko-muted)',
          marginBottom: '2rem',
          background: 'var(--tko-ivory)',
          padding: '1.25rem',
          borderLeft: '4px solid var(--tko-amber)',
        }}
      >
        <p style={{ lineHeight: 1.65 }}>
          <strong style={{ color: 'var(--tko-foil)' }}>{isEn ? 'Format: ' : '規則：'}</strong>
          {isEn
            ? 'Spin the kendama for turn order. Player A picks a trick and gets 3 tries. If A lands and B misses, A scores 1 pt; if both land or both miss, Player B picks next. First to 3 points wins.'
            : '轉劍玉決定先後。流程為：A 選招，A 進行（3 次機會），若 A 成功且 B 失敗則 A 得 1 分；皆成功或皆失敗則輪換 B 選招。先得 3 分者勝出。'}
        </p>
        <p style={{ lineHeight: 1.65 }}>
          <strong style={{ color: 'var(--tko-foil)' }}>{isEn ? 'Finals: ' : '決賽：'}</strong>
          {isEn
            ? '▲ Finals tricks are added to the pool. Championship match is first to 5 points.'
            : '加入「▲ 符號」招式（新手 10 招 / 初階 12 招）。冠亞賽先得 5 分勝。'}
        </p>
      </div>

      {/* Master UI Native Accordion */}
      <div className="accordion">
        <details className="accordion-item" open>
          <summary className="accordion-trigger">
            <span>{isEn ? 'Designated Trick Lists' : '指定賽招式列表'}</span>
            <ChevronDownIcon className="icon accordion-chevron" aria-hidden="true" />
          </summary>
          <div className="accordion-content">
            <div
              className="tko-grid-2"
              style={{ paddingTop: '1.25rem', borderTop: '1px solid rgba(35,31,32,0.12)', gap: '2rem' }}
            >
              <div>
                <VideoEmbed title={isEn ? 'Novice Designated Demo' : '新手指定賽示範'} videoId="" />
                <h4 style={{ fontWeight: 700, color: 'var(--tko-foil)', paddingBottom: '0.5rem', marginBottom: '0.75rem', borderBottom: '2px solid var(--tko-amber)' }}>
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
                <h4 style={{ fontWeight: 700, color: 'var(--tko-foil)', paddingBottom: '0.5rem', marginBottom: '0.75rem', borderBottom: '2px solid var(--tko-amber)' }}>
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
          </div>
        </details>
      </div>
    </div>
  </div>
);

const AdvancedRules: React.FC<RulesGroupProps> = ({ isEn, masteredIds, filter, onToggle }) => (
  <div className="card tko-card" style={{ padding: '2.25rem' }}>
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        paddingBottom: '2rem',
        marginBottom: '2rem',
        borderBottom: '1px solid rgba(35,31,32,0.12)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div className="tko-icon-box tko-icon-box--lg tko-icon-box--foil">
          <TrophyIcon className="icon" aria-hidden="true" />
        </div>
        <div>
          <span className="tko-mono" style={{ fontSize: '0.6875rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--tko-amber)', display: 'block' }}>
            ADVANCED &amp; CHALLENGE
          </span>
          <h3 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--tko-foil)' }}>
            {isEn ? 'Advanced & Challenge Designated 1v1' : '進階 / 挑戰組 指定賽'}
          </h3>
        </div>
      </div>
      <span className="badge badge-lg tko-badge-lemon">
        {TRICKS_ANNOUNCED ? '13 Tricks Each · 5 pts Final' : '5 pts Final · COMING SOON'}
      </span>
    </div>

    <div className="tko-grid-2-lg" style={{ marginBottom: '2.5rem', gap: '1.5rem' }}>
      <div style={{ background: 'var(--tko-ivory)', padding: '1.5rem', border: '1px solid rgba(35,31,32,0.1)' }}>
        <h4 style={{ fontWeight: 700, color: 'var(--tko-foil)', fontSize: '1.125rem', marginBottom: '0.75rem' }}>
          {isEn ? 'Match Format' : '賽制流程'}
        </h4>
        <p style={{ color: 'var(--tko-muted)', fontSize: '1rem', lineHeight: 1.65 }}>
          {isEn
            ? '1v1 head-to-head battles with multiple brackets running simultaneously during qualifiers. Spin kendama for order; first player draws a trick from the official pool. 3-try format—first to 3 points wins. If tied after all tricks are drawn, reshuffle the pool for sudden-death 1 point.'
            : '1 對 1 對戰，海選多組同時進行。轉劍玉決定先後，優先者從主辦方指定招式中抽一招。規則同初階組：三次機會，先成功者得分，先得 3 分勝出。若招式抽完平手，全部重抽，先得 1 分勝。'}
        </p>
      </div>
      <div style={{ background: 'rgba(230,238,82,0.45)', padding: '1.5rem', border: '1px solid rgba(35,31,32,0.15)' }}>
        <h4 style={{ fontWeight: 700, color: 'var(--tko-foil)', fontSize: '1.125rem', marginBottom: '0.75rem' }}>
          {isEn ? 'Finals Stage' : '決賽階段（Finals）'}
        </h4>
        <p style={{ color: 'var(--tko-ink)', fontSize: '1rem', lineHeight: 1.65, marginBottom: '0.5rem' }}>
          {isEn ? (
            <>
              Includes <strong style={{ color: 'var(--tko-amber-dark)' }}>▲ Finals tricks</strong> added into the draw pool.
            </>
          ) : (
            <>
              需加入 <strong style={{ color: 'var(--tko-amber-dark)' }}>▲ 符號招式</strong>（進階共 13 招 / 挑戰共 13 招）。
            </>
          )}
        </p>
        <p style={{ color: 'var(--tko-ink)', fontSize: '1rem', lineHeight: 1.65 }}>
          {isEn ? (
            <>
              Championship match is first to{' '}
              <strong className="tko-heading" style={{ fontSize: '1.5rem', color: 'var(--tko-amber-dark)', marginInline: '0.25rem' }}>
                5 pts
              </strong>{' '}
              to take the crown.
            </>
          ) : (
            <>
              冠亞軍決賽賽制為先獲得{' '}
              <strong className="tko-heading" style={{ fontSize: '1.5rem', color: 'var(--tko-amber-dark)', marginInline: '0.25rem' }}>
                5 分
              </strong>{' '}
              勝出。
            </>
          )}
        </p>
      </div>
    </div>

    <div className="tko-grid-2-lg" style={{ paddingTop: '1rem' }}>
      <div style={{ background: 'rgba(247,247,245,0.6)', padding: '1.75rem', border: '1px solid rgba(35,31,32,0.12)' }}>
        <VideoEmbed title={isEn ? 'Advanced Designated Demo' : '進階指定賽示範'} videoId="" />
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1rem',
            paddingBottom: '0.75rem',
            borderBottom: '1px solid rgba(35,31,32,0.15)',
          }}
        >
          <span style={{ fontWeight: 700, color: 'var(--tko-foil)', fontSize: '1.125rem' }}>
            {isEn ? 'Advanced Division' : '進階組 Advanced'}
          </span>
          <span className="tko-mono" style={{ fontSize: '0.75rem', color: 'var(--tko-amber-dark)', fontWeight: 700 }}>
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

      <div style={{ background: 'rgba(247,247,245,0.6)', padding: '1.75rem', border: '1px solid rgba(35,31,32,0.12)' }}>
        <VideoEmbed title={isEn ? 'Challenge Designated Demo' : '挑戰組指定賽示範'} videoId="" />
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1rem',
            paddingBottom: '0.75rem',
            borderBottom: '1px solid rgba(35,31,32,0.15)',
          }}
        >
          <span style={{ fontWeight: 700, color: 'var(--tko-foil)', fontSize: '1.125rem' }}>
            {isEn ? 'Challenge Division' : '挑戰組 Challenge'}
          </span>
          <span className="tko-mono" style={{ fontSize: '0.75rem', color: 'var(--tko-amber-dark)', fontWeight: 700 }}>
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