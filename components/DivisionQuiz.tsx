import React, { useState } from 'react';
import {
  Compass,
  Check,
  RotateCcw,
  ArrowRight,
  Sparkles,
  Trophy,
  Calendar,
} from 'lucide-react';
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
    <div
      id="division-quiz"
      className="bg-white border border-tko-foil/15 paper-shadow overflow-hidden"
    >
      {/* Top Header Bar */}
      <div className="bg-tko-foil text-tko-ivory px-6 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-tko-lemon text-tko-foil flex items-center justify-center shrink-0">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <span className="font-mono text-[10px] font-bold tracking-[0.22em] text-tko-lemon uppercase block">
              {isEn ? 'DIVISION CHECK' : 'DIVISION CHECK · 分組自測'}
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-white leading-tight">
              {isEn
                ? 'Not sure which division fits you? Find out in 3 quick questions'
                : '不確定該報哪一組？3 題測出你的推薦組別'}
            </h3>
          </div>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center gap-2 font-mono text-xs">
          {[1, 2, 3].map((s) => (
            <span
              key={s}
              className={`px-2.5 py-1 border transition-colors ${
                step === s
                  ? 'bg-tko-lemon text-tko-foil border-tko-lemon font-bold'
                  : step > s
                    ? 'bg-white/15 text-tko-lemon border-white/20'
                    : 'text-white/45 border-white/15'
              }`}
            >
              0{s}
            </span>
          ))}
        </div>
      </div>

      {/* Quiz Body */}
      <div className="p-6 sm:p-8">
        {step === 1 && (
          <div className="animate-fade-in">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-tko-amber-dark mb-2">
              STEP 01 / 03 · EXPERIENCE
            </p>
            <h4 className="text-xl font-bold text-tko-foil mb-5">
              {isEn
                ? 'How long have you been playing kendama?'
                : '你接觸／練習劍玉大約多久了？'}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {EXPERIENCE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  id={`quiz-exp-${opt.id}`}
                  type="button"
                  onClick={() => {
                    setExperience(opt.id);
                    setStep(2);
                  }}
                  className={`text-left p-5 border transition-all duration-200 group ${
                    experience === opt.id
                      ? 'bg-tko-lemon border-tko-foil'
                      : 'bg-tko-ivory/70 border-tko-foil/12 hover:border-tko-foil hover:bg-tko-lemon/30'
                  }`}
                >
                  <div className="text-lg font-bold text-tko-foil mb-1 flex items-center justify-between">
                    <span>{isEn ? opt.labelEn : opt.label}</span>
                    <ArrowRight className="w-4 h-4 text-tko-amber opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <p className="text-sm text-tko-muted">{isEn ? opt.subEn : opt.sub}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade-in">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-tko-amber-dark">
                {isEn
                  ? 'STEP 02 / 03 · SKILL CHECK (MULTI-SELECT)'
                  : 'STEP 02 / 03 · TRICK CHECK (可複選)'}
              </p>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-xs font-mono text-tko-muted hover:text-tko-foil underline"
              >
                {isEn ? '← Back' : '← 回上一題'}
              </button>
            </div>
            <h4 className="text-xl font-bold text-tko-foil mb-2">
              {isEn
                ? 'Select the skill milestones you land consistently (50%+ rate)'
                : '勾選你目前「穩定 5 成以上成功率」的代表招式'}
            </h4>
            <p className="text-sm text-tko-muted mb-5">
              {isEn
                ? 'Still working on these? Leave unchecked and continue.'
                : '若都還在練習中可直接不勾選並按下一步。'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
              {BENCHMARK_TRICKS.map((trick) => {
                const isSelected = checkedTricks.includes(trick.id);
                return (
                  <button
                    key={trick.id}
                    id={`quiz-trick-${trick.id}`}
                    type="button"
                    onClick={() => toggleTrick(trick.id)}
                    className={`p-4 border text-left flex items-center gap-3 transition-all ${
                      isSelected
                        ? 'bg-tko-foil text-tko-lemon border-tko-foil'
                        : 'bg-tko-ivory/70 text-tko-ink border-tko-foil/12 hover:border-tko-foil/50'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 flex items-center justify-center border shrink-0 ${
                        isSelected
                          ? 'bg-tko-lemon text-tko-foil border-tko-lemon'
                          : 'bg-white border-tko-foil/30'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </span>
                    <span className="text-sm font-semibold leading-snug">
                      {isEn ? trick.labelEn : trick.label}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="flex justify-end">
              <button
                id="quiz-step2-next"
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-tko-foil text-tko-lemon font-bold text-sm tracking-wider uppercase hover:bg-tko-amber hover:text-white transition-colors"
              >
                <span>{isEn ? 'Next' : '下一步'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="animate-fade-in">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-tko-amber-dark">
                STEP 03 / 03 · TOURNAMENT HISTORY
              </p>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="text-xs font-mono text-tko-muted hover:text-tko-foil underline"
              >
                {isEn ? '← Back' : '← 回上一題'}
              </button>
            </div>
            <h4 className="text-xl font-bold text-tko-foil mb-5">
              {isEn
                ? 'Have you placed Top 3 in any division at South Kendama Open or Wild Play Open?'
                : '你是否曾在「南方劍」或「玩野大賽」各組別獲得前三名？'}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                id="quiz-podium-no"
                type="button"
                onClick={() => {
                  setHasPodium(false);
                  setStep(4);
                }}
                className="p-5 border border-tko-foil/15 bg-tko-ivory/70 hover:bg-tko-lemon/35 hover:border-tko-foil text-left transition-all"
              >
                <div className="text-lg font-bold text-tko-foil mb-1">
                  {isEn ? 'No Top 3 finish yet' : '尚未拿過前三名'}
                </div>
                <p className="text-sm text-tko-muted">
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
                className="p-5 border border-tko-foil/15 bg-tko-ivory/70 hover:bg-tko-lemon/35 hover:border-tko-foil text-left transition-all"
              >
                <div className="text-lg font-bold text-tko-foil mb-1 flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-tko-amber" />
                  <span>
                    {isEn ? 'Yes, Top 3 Podium Finisher' : '曾獲南方劍 / 玩野大賽前三名'}
                  </span>
                </div>
                <p className="text-sm text-tko-muted">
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
            <div className="bg-tko-lemon/45 border-2 border-tko-foil p-6 sm:p-7">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 bg-tko-foil text-tko-lemon px-3 py-1 text-[11px] font-mono font-bold tracking-[0.2em] uppercase mb-3">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>
                      {isEn ? 'RECOMMENDED DIVISION' : 'RECOMMENDED DIVISION · 推薦組別'}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="text-3xl sm:text-4xl font-heading font-extrabold text-tko-foil">
                      {isEn ? divisionMeta.nameEn : divisionMeta.name}
                    </span>
                    <span className="font-mono text-sm font-bold text-tko-amber-dark uppercase tracking-widest">
                      {divisionMeta.level} · {divisionMeta.en}
                    </span>
                  </div>
                  <p className="text-tko-ink text-sm sm:text-base leading-relaxed max-w-2xl mb-3">
                    {result.reason}
                  </p>
                  {result.podiumBump && (
                    <p className="text-xs font-semibold text-tko-amber-dark bg-white/80 inline-block px-3 py-1.5 border border-tko-amber/30 mb-3">
                      {isEn
                        ? `* Per trust-system rules for past Top 3 finishers, your recommendation has been upgraded to ${divisionMeta.nameEn}.`
                        : `* 依分組信任制規範：曾獲南方劍／玩野大賽前三名，已為你升級推薦至 ${divisionMeta.name}。`}
                    </p>
                  )}
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-tko-muted">
                      {isEn ? 'ELIGIBLE EVENTS:' : '可報名項目：'}
                    </span>
                    {(isEn ? divisionMeta.eventsEn : divisionMeta.events).map((ev) => (
                      <span
                        key={ev}
                        className="px-2.5 py-0.5 bg-white border border-tko-foil/15 text-xs font-bold text-tko-foil"
                      >
                        {ev}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 shrink-0 lg:w-64">
                  <button
                    id="quiz-go-rules"
                    type="button"
                    onClick={() => onApplyDivision(result.division, 'rules')}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-tko-foil text-tko-lemon font-bold text-sm tracking-wider hover:bg-tko-amber hover:text-white transition-colors"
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
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    id="quiz-go-story"
                    type="button"
                    onClick={() => onApplyDivision(result.division, 'registration')}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white border border-tko-foil/25 text-tko-foil font-bold text-sm hover:bg-tko-foil hover:text-tko-lemon transition-colors"
                  >
                    <span>
                      {isEn ? 'Create My IG Story Pass' : '製作此組 IG 參賽預覽卡'}
                    </span>
                  </button>
                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="button"
                      onClick={() => onApplyDivision(result.division, 'schedule')}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-tko-foil/80 hover:text-tko-amber-dark"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{isEn ? 'View Schedule' : '查看此組賽程'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={resetQuiz}
                      className="inline-flex items-center gap-1 text-xs font-mono text-tko-muted hover:text-tko-foil"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>{isEn ? 'Retake' : '重新測試'}</span>
                    </button>
                  </div>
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
