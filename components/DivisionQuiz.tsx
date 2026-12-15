import React, { useState } from 'react';
import CompassIcon from '@master/icons-react/native/20/soft/compass';
import RotateLeftIcon from '@master/icons-react/native/16/soft/rotate-left';
import ArrowRightIcon from '@master/icons-react/native/16/soft/arrow-right';
import SparklesIcon from '@master/icons-react/native/16/soft/sparkles';
import TrophyIcon from '@master/icons-react/native/16/soft/trophy';
import CalendarIcon from '@master/icons-react/native/16/soft/calendar';
import { DIVISIONS, DivisionId, TRICKS_ANNOUNCED } from '../data/eventData';
import { useLanguage } from '../contexts/LanguageContext';

interface DivisionQuizProps {
  onApplyDivision: (division: DivisionId, targetSection: 'rules' | 'registration' | 'schedule') => void;
}

const EXPERIENCE_OPTIONS = [
  {
    id: 'lt1',
    label: '未滿 1 年',
    labelEn: 'Under 1 Year',
    sub: '剛入坑或基本招建立中',
    subEn: 'Just started or building fundamentals',
    score: 0,
  },
  {
    id: '1to2',
    label: '1 – 2 年',
    labelEn: '1 – 2 Years',
    sub: '基本招穩定，開始練連招',
    subEn: 'Solid basics and starting combos',
    score: 1,
  },
  {
    id: '2plus',
    label: '2 年以上',
    labelEn: '2+ Years',
    sub: '有豐富連招與實戰經驗',
    subEn: 'Strong combos and tournament experience',
    score: 2,
  },
] as const;

const BENCHMARK_TRICKS = [
  {
    id: 't1',
    label: '基礎皿技 / 止劍 / 飛行機',
    labelEn: 'Basic Cups / Spike / Airplane',
    tier: 0,
  },
  {
    id: 't2',
    label: '基本平衡招（燈台 / 月面）',
    labelEn: 'Basic Balance (Lighthouse / Lunar)',
    tier: 1,
  },
  {
    id: 't3',
    label: '一迴旋收劍 / 基礎轉劍收',
    labelEn: 'Whirlwind / Basic Ken Flip',
    tier: 1,
  },
  {
    id: 't4',
    label: '穩定中高難度連招與平衡銜接',
    labelEn: 'Consistent Intermediate Combos & Balance Transitions',
    tier: 2,
  },
  {
    id: 't5',
    label: '進階平衡招（鶯 / 極意 / 多圈旋轉）',
    labelEn: 'Advanced Stalls (Bird / Underbird / Multi-Flips)',
    tier: 2,
  },
  {
    id: 't6',
    label: '高階連招（Juggle / Tap / 複雜 Combo）',
    labelEn: 'Advanced Combos (Juggles / Taps / Tech Lines)',
    tier: 3,
  },
] as const;

const DivisionQuiz: React.FC<DivisionQuizProps> = ({ onApplyDivision }) => {
  const { isEn } = useLanguage();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [experience, setExperience] = useState<'lt1' | '1to2' | '2plus' | null>(null);
  const [checkedTricks, setCheckedTricks] = useState<string[]>([]);
  const [hasPodium, setHasPodium] = useState<boolean | null>(null);

  const toggleTrick = (id: string) => {
    setCheckedTricks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const computeRecommendation = (): {
    division: DivisionId;
    podiumBump: boolean;
    reason: string;
  } => {
    const selectedMeta = BENCHMARK_TRICKS.filter((t) => checkedTricks.includes(t.id));
    const maxTier = selectedMeta.reduce((acc, t) => Math.max(acc, t.tier), 0);
    const tier2Count = selectedMeta.filter((t) => t.tier >= 2).length;
    const tier1Count = selectedMeta.filter((t) => t.tier >= 1).length;

    let baseIdx = 0;
    if (maxTier === 3 || (tier2Count >= 2 && experience === '2plus')) {
      baseIdx = 3;
    } else if (maxTier === 2 || (tier1Count >= 2 && experience === '2plus')) {
      baseIdx = 2;
    } else if (tier1Count >= 1 || experience === '1to2') {
      baseIdx = 1;
    } else {
      baseIdx = 0;
    }

    const podiumBump = Boolean(hasPodium && baseIdx < 3);
    const finalIdx = podiumBump ? Math.min(3, baseIdx + 1) : baseIdx;
    const order: DivisionId[] = ['novice', 'beginner', 'advanced', 'challenge'];
    const division = order[finalIdx];

    const reasonsZh: Record<DivisionId, string> = {
      novice: '從基本招穩定度與練劍資歷來看，最適合從新手組速度賽與指定賽出發，享受第一場大型賽事節奏！',
      beginner: '你的基本招與單一平衡招已有把握，初階組的速度賽＋指定賽既有挑戰性又不會壓力過大。',
      advanced: '你已具備中高難度連招能力，進階組 1v1 指定賽能遇到旗鼓相當的對手，同時也能加報 Freestyle 公開組！',
      challenge: '你的招式庫深度與實戰經驗已達高階水準，挑戰組指定賽與 Freestyle 舞台絕對是你的主場！',
    };

    const reasonsEn: Record<DivisionId, string> = {
      novice: 'Based on your experience and fundamentals, Novice Speed & Designated is the ideal starting stage to enjoy your first big tournament!',
      beginner: 'You have consistent fundamentals and core balance tricks—Beginner Speed & Designated offers the right level of competition.',
      advanced: 'With solid intermediate-to-advanced combos, Advanced Designated 1v1 will give you great matchups—and you can also enter Freestyle Open!',
      challenge: 'Your trick depth and stage experience are ready for the top bracket—Challenge Designated and Freestyle are your arena!',
    };

    return {
      division,
      podiumBump,
      reason: isEn ? reasonsEn[division] : reasonsZh[division],
    };
  };

  const resetQuiz = () => {
    setStep(1);
    setExperience(null);
    setCheckedTricks([]);
    setHasPodium(null);
  };

  const result = step === 4 ? computeRecommendation() : null;
  const divisionMeta = result
    ? DIVISIONS.find((d) => d.id === result.division)!
    : null;

  return (
    <div id="division-quiz" className="card tko-card" style={{ overflow: 'hidden' }}>
      {/* Top Header Bar */}
      <div className="tko-quiz-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div className="tko-icon-box tko-icon-box--lemon" style={{ width: '2.25rem', height: '2.25rem' }}>
            <CompassIcon className="icon" aria-hidden="true" />
          </div>
          <div>
            <span
              className="tko-mono"
              style={{
                fontSize: '0.625rem',
                fontWeight: 700,
                letterSpacing: '0.22em',
                color: 'var(--tko-lemon)',
                textTransform: 'uppercase',
                display: 'block',
              }}
            >
              {isEn ? 'DIVISION CHECK' : 'DIVISION CHECK · 分組自測'}
            </span>
            <h3 style={{ fontSize: '1.1875rem', fontWeight: 700, color: '#FFFFFF', lineHeight: 1.25 }}>
              {isEn
                ? 'Not sure which division fits you? Find out in 3 quick questions'
                : '不確定該報哪一組？3 題測出你的推薦組別'}
            </h3>
          </div>
        </div>

        {/* Step Indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {[1, 2, 3].map((s) => (
            <span
              key={s}
              className="badge badge-sm"
              style={
                step === s
                  ? { background: 'var(--tko-lemon)', color: 'var(--tko-foil)', border: '1px solid var(--tko-lemon)' }
                  : step > s
                    ? { background: 'rgba(255,255,255,0.15)', color: 'var(--tko-lemon)', border: '1px solid rgba(255,255,255,0.2)' }
                    : { background: 'transparent', color: 'rgba(255,255,255,0.45)', border: '1px solid rgba(255,255,255,0.15)' }
              }
            >
              0{s}
            </span>
          ))}
        </div>
      </div>

      {/* Quiz Body */}
      <div className="tko-quiz-body">
        {step === 1 && (
          <div className="animate-fade-in">
            <p
              className="tko-mono"
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.18em',
                color: 'var(--tko-amber-dark)',
                marginBottom: '0.5rem',
              }}
            >
              STEP 01 / 03 · EXPERIENCE
            </p>
            <h4 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--tko-foil)', marginBottom: '1.25rem' }}>
              {isEn
                ? 'How long have you been playing kendama?'
                : '你接觸／練習劍玉大約多久了？'}
            </h4>
            <div className="tko-grid-3" style={{ gap: '1rem' }}>
              {EXPERIENCE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  id={`quiz-exp-${opt.id}`}
                  type="button"
                  onClick={() => {
                    setExperience(opt.id);
                    setStep(2);
                  }}
                  className="tko-tier-btn"
                  style={{
                    flexDirection: 'column',
                    padding: '1.25rem',
                    background: experience === opt.id ? 'var(--tko-lemon)' : undefined,
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      fontSize: '1.125rem',
                      fontWeight: 700,
                      color: 'var(--tko-foil)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <span>{isEn ? opt.labelEn : opt.label}</span>
                    <ArrowRightIcon className="icon" style={{ color: 'var(--tko-amber)' }} aria-hidden="true" />
                  </div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--tko-muted)' }}>
                    {isEn ? opt.subEn : opt.sub}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade-in">
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
                marginBottom: '0.5rem',
              }}
            >
              <p
                className="tko-mono"
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.18em',
                  color: 'var(--tko-amber-dark)',
                }}
              >
                {isEn
                  ? 'STEP 02 / 03 · SKILL CHECK (MULTI-SELECT)'
                  : 'STEP 02 / 03 · TRICK CHECK (可複選)'}
              </p>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="btn btn-quiet btn-xs tko-mono"
              >
                {isEn ? '← Back' : '← 回上一題'}
              </button>
            </div>
            <h4 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--tko-foil)', marginBottom: '0.5rem' }}>
              {isEn
                ? 'Select the skill milestones you land consistently (50%+ rate)'
                : '勾選你目前「穩定 5 成以上成功率」的代表招式'}
            </h4>
            <p style={{ fontSize: '0.875rem', color: 'var(--tko-muted)', marginBottom: '1.25rem' }}>
              {isEn
                ? 'Still working on these? Leave unchecked and continue.'
                : '若都還在練習中可直接不勾選並按下一步。'}
            </p>
            <div
              role="group"
              aria-label={isEn ? 'Skill milestones' : '技能檢核'}
              className="tko-grid-3"
              style={{ gap: '0.75rem', marginBottom: '1.5rem' }}
            >
              {BENCHMARK_TRICKS.map((trick) => {
                const isSelected = checkedTricks.includes(trick.id);
                return (
                  <label
                    key={trick.id}
                    id={`quiz-trick-${trick.id}`}
                    className="chip chip-lg"
                    style={{
                      padding: '0.875rem 1rem',
                      height: 'auto',
                      justifyContent: 'flex-start',
                      lineHeight: 1.4,
                    }}
                  >
                    <input
                      type="checkbox"
                      className="chip-input"
                      checked={isSelected}
                      onChange={() => toggleTrick(trick.id)}
                    />
                    <span>{isEn ? trick.labelEn : trick.label}</span>
                  </label>
                );
              })}
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                id="quiz-step2-next"
                type="button"
                onClick={() => setStep(3)}
                className="btn btn-primary"
              >
                <span>{isEn ? 'Next' : '下一步'}</span>
                <ArrowRightIcon className="icon" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="animate-fade-in">
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
                marginBottom: '0.5rem',
              }}
            >
              <p
                className="tko-mono"
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.18em',
                  color: 'var(--tko-amber-dark)',
                }}
              >
                STEP 03 / 03 · TOURNAMENT HISTORY
              </p>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="btn btn-quiet btn-xs tko-mono"
              >
                {isEn ? '← Back' : '← 回上一題'}
              </button>
            </div>
            <h4 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--tko-foil)', marginBottom: '1.25rem' }}>
              {isEn
                ? 'Have you placed Top 3 in any division at South Kendama Open or Wild Play Open?'
                : '你是否曾在「南方劍」或「玩野大賽」各組別獲得前三名？'}
            </h4>
            <div className="tko-grid-2" style={{ gap: '1rem' }}>
              <button
                id="quiz-podium-no"
                type="button"
                onClick={() => {
                  setHasPodium(false);
                  setStep(4);
                }}
                className="tko-tier-btn"
                style={{ flexDirection: 'column', padding: '1.25rem' }}
              >
                <div style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--tko-foil)' }}>
                  {isEn ? 'No Top 3 finish yet' : '尚未拿過前三名'}
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--tko-muted)' }}>
                  {isEn
                    ? 'Recommend based on your current skill and experience'
                    : '依照目前招式與經驗推薦最適合組別'}
                </p>
              </button>
              <button
                id="quiz-podium-yes"
                type="button"
                onClick={() => {
                  setHasPodium(true);
                  setStep(4);
                }}
                className="tko-tier-btn"
                style={{ flexDirection: 'column', padding: '1.25rem' }}
              >
                <div
                  style={{
                    fontSize: '1.125rem',
                    fontWeight: 700,
                    color: 'var(--tko-foil)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                  }}
                >
                  <TrophyIcon className="icon" style={{ color: 'var(--tko-amber)' }} aria-hidden="true" />
                  <span>
                    {isEn ? 'Yes, Top 3 Podium Finisher' : '曾獲南方劍 / 玩野大賽前三名'}
                  </span>
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--tko-muted)' }}>
                  {isEn
                    ? 'Per trust-system guidelines, we recommend stepping up one division'
                    : '依信任制規範，系統將自動建議往上一級組別挑戰'}
                </p>
              </button>
            </div>
          </div>
        )}

        {step === 4 && result && divisionMeta && (
          <div className="animate-trick-pop">
            <div className="tko-quiz-result-box">
              <div>
                <div style={{ marginBottom: '0.75rem' }}>
                  <span className="badge tko-badge-foil">
                    <SparklesIcon className="icon" aria-hidden="true" />
                    <span>{isEn ? 'RECOMMENDED DIVISION' : 'RECOMMENDED DIVISION · 推薦組別'}</span>
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', marginBottom: '0.5rem' }}>
                  <span
                    className="tko-heading"
                    style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--tko-foil)' }}
                  >
                    {isEn ? divisionMeta.nameEn : divisionMeta.name}
                  </span>
                  <span
                    className="tko-mono"
                    style={{
                      fontSize: '0.875rem',
                      fontWeight: 700,
                      color: 'var(--tko-amber-dark)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                    }}
                  >
                    {divisionMeta.level} · {divisionMeta.en}
                  </span>
                </div>
                <p style={{ color: 'var(--tko-ink)', fontSize: '0.975rem', lineHeight: 1.6, maxWidth: '42rem', marginBottom: '0.75rem' }}>
                  {result.reason}
                </p>
                {result.podiumBump && (
                  <p
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      color: 'var(--tko-amber-dark)',
                      background: 'rgba(255, 255, 255, 0.85)',
                      display: 'inline-block',
                      padding: '0.375rem 0.75rem',
                      border: '1px solid rgba(244, 112, 38, 0.3)',
                      marginBottom: '0.75rem',
                    }}
                  >
                    {isEn
                      ? `* Per trust-system rules for past Top 3 finishers, your recommendation has been upgraded to ${divisionMeta.nameEn}.`
                      : `* 依分組信任制規範：曾獲南方劍／玩野大賽前三名，已為你升級推薦至 ${divisionMeta.name}。`}
                  </p>
                )}
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
                  <span className="tko-mono" style={{ fontSize: '0.6875rem', textTransform: 'uppercase', color: 'var(--tko-muted)' }}>
                    {isEn ? 'ELIGIBLE EVENTS:' : '可報名項目：'}
                  </span>
                  {(isEn ? divisionMeta.eventsEn : divisionMeta.events).map((ev) => (
                    <span key={ev} className="badge badge-sm" style={{ background: '#FFFFFF', color: 'var(--tko-foil)', border: '1px solid rgba(35,31,32,0.15)' }}>
                      {ev}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem', flexShrink: 0, minWidth: '16rem' }}>
                <button
                  id="quiz-go-rules"
                  type="button"
                  onClick={() => onApplyDivision(result.division, 'rules')}
                  className="btn btn-primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <span>
                    {TRICKS_ANNOUNCED
                      ? isEn
                        ? 'View Tricks & Draw Simulator'
                        : '前往練招清單 & 抽招機'
                      : isEn
                        ? 'View Division Rules'
                        : '查看此組賽制規則'}
                  </span>
                  <ArrowRightIcon className="icon" aria-hidden="true" />
                </button>
                <button
                  id="quiz-go-story"
                  type="button"
                  onClick={() => onApplyDivision(result.division, 'registration')}
                  className="btn tko-btn-outline"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <span>{isEn ? 'Create My IG Story Pass' : '製作此組 IG 參賽預覽卡'}</span>
                </button>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.25rem' }}>
                  <button
                    type="button"
                    onClick={() => onApplyDivision(result.division, 'schedule')}
                    className="btn btn-quiet btn-xs"
                  >
                    <CalendarIcon className="icon" aria-hidden="true" />
                    <span>{isEn ? 'View Schedule' : '查看此組賽程'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="btn btn-quiet btn-xs tko-mono"
                  >
                    <RotateLeftIcon className="icon" aria-hidden="true" />
                    <span>{isEn ? 'Retake' : '重新測試'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DivisionQuiz;
