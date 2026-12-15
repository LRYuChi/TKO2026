import React, { useState, useEffect, useRef } from 'react';
import { Dices, RotateCcw, CheckCircle2, XCircle, Flame, Clock } from 'lucide-react';
import {
  DESIGNATED_TRICKS,
  DIVISIONS,
  DivisionId,
  TRICKS_ANNOUNCED,
  TrickDef,
} from '../data/eventData';
import { useLanguage } from '../contexts/LanguageContext';

interface TrickDrawSimulatorProps {
  selectedDivision: DivisionId;
  onDivisionChange: (div: DivisionId) => void;
}

const TrickDrawSimulator: React.FC<TrickDrawSimulatorProps> = ({
  selectedDivision,
  onDivisionChange,
}) => {
  const { isEn } = useLanguage();
  const [includeFinals, setIncludeFinals] = useState(false);
  const [drawnIds, setDrawnIds] = useState<string[]>([]);
  const [currentTrick, setCurrentTrick] = useState<TrickDef | null>(null);
  const [isShuffling, setIsShuffling] = useState(false);
  const [displayTrickText, setDisplayTrickText] = useState<string>('');
  const [attempts, setAttempts] = useState<Array<'hit' | 'miss' | null>>([null, null, null]);
  const [score, setScore] = useState(0);
  const [rounds, setRounds] = useState(0);
  const shuffleTimerRef = useRef<number | null>(null);

  const pool = DESIGNATED_TRICKS[selectedDivision].filter(
    (t) => includeFinals || !t.isFinal
  );
  const remaining = pool.filter((t) => !drawnIds.includes(t.id));

  const idlePrompt = isEn
    ? 'Press "Draw Trick" to simulate a 1v1 stage draw'
    : '按下「抽一招練習」模擬 1v1 現場抽招';

  useEffect(() => {
    setDrawnIds([]);
    setCurrentTrick(null);
    setAttempts([null, null, null]);
    setDisplayTrickText('');
    if (shuffleTimerRef.current) {
      window.clearInterval(shuffleTimerRef.current);
      shuffleTimerRef.current = null;
    }
    setIsShuffling(false);
  }, [selectedDivision, includeFinals]);

  useEffect(() => {
    return () => {
      if (shuffleTimerRef.current) {
        window.clearInterval(shuffleTimerRef.current);
      }
    };
  }, []);

  if (!TRICKS_ANNOUNCED || pool.length === 0) {
    return (
      <div className="bg-tko-foil text-tko-ivory border-2 border-tko-foil p-6 sm:p-8 mb-14 paper-shadow relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 bg-tko-lemon text-tko-foil flex items-center justify-center shrink-0">
              <Dices className="w-6 h-6" />
            </div>
            <div>
              <span className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-tko-lemon block">
                {isEn
                  ? 'DESIGNATED DRAW SIMULATOR'
                  : 'DESIGNATED DRAW SIMULATOR · 互動練招與抽招機'}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white mt-0.5">
                {isEn ? '2027 Official Trick Lists Coming Soon' : '2027 指定招式表即將公佈'}
              </h3>
              <p className="text-sm text-tko-ivory/70 mt-1">
                {isEn
                  ? 'Once the official 2027 trick lists drop, the practice checklist and 1v1 random draw simulator will unlock right here.'
                  : '待 2027 正式招式公佈後，將同步解鎖「互動練招打勾進度表」與「1v1 指定賽模擬抽招機」。'}
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-2 self-start sm:self-center shrink-0 px-4 py-2 bg-tko-lemon text-tko-foil font-mono text-xs font-bold tracking-[0.2em] uppercase">
            <Clock className="w-3.5 h-3.5" />
            <span>COMING SOON</span>
          </span>
        </div>
      </div>
    );
  }

  const getTrickLabel = (trick: TrickDef) => (isEn ? trick.textEn ?? trick.text : trick.text);

  const drawTrick = () => {
    if (isShuffling || pool.length === 0) return;
    const activePool = remaining.length > 0 ? remaining : pool;
    const isAutoReset = remaining.length === 0;
    const picked = activePool[Math.floor(Math.random() * activePool.length)];

    setIsShuffling(true);
    setAttempts([null, null, null]);
    let ticks = 0;

    shuffleTimerRef.current = window.setInterval(() => {
      const randomPreview = pool[Math.floor(Math.random() * pool.length)];
      setDisplayTrickText(getTrickLabel(randomPreview));
      ticks += 1;
      if (ticks >= 10) {
        if (shuffleTimerRef.current) {
          window.clearInterval(shuffleTimerRef.current);
          shuffleTimerRef.current = null;
        }
        setCurrentTrick(picked);
        setDisplayTrickText(getTrickLabel(picked));
        setDrawnIds(isAutoReset ? [picked.id] : [...drawnIds, picked.id]);
        setIsShuffling(false);
      }
    }, 55);
  };

  const recordAttempt = (outcome: 'hit' | 'miss') => {
    if (!currentTrick || isShuffling) return;
    const nextIdx = attempts.findIndex((a) => a === null);
    if (nextIdx === -1 || attempts.includes('hit')) return;

    const updated = [...attempts];
    updated[nextIdx] = outcome;
    setAttempts(updated);

    if (outcome === 'hit') {
      setScore((s) => s + 1);
      setRounds((r) => r + 1);
    } else if (nextIdx === 2) {
      setRounds((r) => r + 1);
    }
  };

  const resetSession = () => {
    setDrawnIds([]);
    setCurrentTrick(null);
    setAttempts([null, null, null]);
    setScore(0);
    setRounds(0);
    setDisplayTrickText('');
  };

  const roundFinished = attempts.includes('hit') || attempts.every((a) => a !== null);
  const currentDivisionMeta = DIVISIONS.find((d) => d.id === selectedDivision)!;

  return (
    <div className="bg-tko-foil text-tko-ivory border-2 border-tko-foil p-6 sm:p-8 mb-14 paper-shadow relative overflow-hidden">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 mb-6 border-b border-white/12">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-11 h-11 bg-tko-lemon text-tko-foil flex items-center justify-center shrink-0">
            <Dices className="w-6 h-6" />
          </div>
          <div>
            <span className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-tko-lemon block">
              {isEn ? 'DESIGNATED DRAW SIMULATOR' : 'DESIGNATED DRAW SIMULATOR · 模擬抽招機'}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              {isEn ? '1v1 Battle Trick Drawer (3-Try Format)' : '指定賽現場抽籤練習器（3 次機會制）'}
            </h3>
          </div>
        </div>

        {/* Division Selector Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {DIVISIONS.map((div) => (
            <button
              key={div.id}
              id={`draw-div-${div.id}`}
              type="button"
              onClick={() => onDivisionChange(div.id)}
              className={`px-3 py-1.5 text-xs font-bold tracking-wider transition-colors border ${
                selectedDivision === div.id
                  ? 'bg-tko-lemon text-tko-foil border-tko-lemon'
                  : 'bg-white/5 text-tko-ivory/75 border-white/15 hover:border-tko-lemon/50 hover:text-white'
              }`}
            >
              {isEn ? div.nameEn : div.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Drawn Trick Display Box */}
        <div className="lg:col-span-8 bg-white/[0.05] border border-white/15 p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2 font-mono text-xs text-tko-lemon">
              <span>{isEn ? currentDivisionMeta.nameEn : currentDivisionMeta.name}</span>
              <span className="text-white/30">|</span>
              <span className="text-white/70">
                {isEn
                  ? `${remaining.length} / ${pool.length} tricks left`
                  : `招式池剩餘 ${remaining.length} / ${pool.length} 招`}
              </span>
            </div>
            <label className="inline-flex items-center gap-2 text-xs text-tko-ivory/80 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={includeFinals}
                onChange={(e) => setIncludeFinals(e.target.checked)}
                className="accent-tko-lemon w-3.5 h-3.5"
              />
              <span>{isEn ? 'Include ▲ Finals Tricks' : '加入決賽 ▲ 招式'}</span>
            </label>
          </div>

          <div
            key={currentTrick?.id ?? 'idle'}
            className={`min-h-[76px] flex items-center justify-between gap-4 py-2 ${
              !isShuffling && currentTrick ? 'animate-trick-pop' : ''
            }`}
          >
            <div
              className={`text-2xl sm:text-3xl font-bold leading-snug ${
                currentTrick
                  ? currentTrick.isFinal
                    ? 'text-tko-amber'
                    : 'text-white'
                  : 'text-white/50 text-lg sm:text-xl font-medium'
              }`}
            >
              {displayTrickText || idlePrompt}
            </div>
            {currentTrick?.isFinal && !isShuffling && (
              <span className="shrink-0 font-mono text-[11px] font-bold px-2.5 py-1 bg-tko-amber text-white uppercase">
                ▲ FINALS
              </span>
            )}
          </div>

          {/* 3-Attempt Tracker */}
          <div className="mt-5 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-white/55">
                {isEn ? 'ATTEMPTS (3 TRIES)' : 'ATTEMPTS · 3次機會'}
              </span>
              <div className="flex items-center gap-1.5">
                {attempts.map((a, idx) => (
                  <span
                    key={idx}
                    className={`w-7 h-7 flex items-center justify-center font-mono text-xs font-bold border ${
                      a === 'hit'
                        ? 'bg-tko-lemon text-tko-foil border-tko-lemon'
                        : a === 'miss'
                          ? 'bg-tko-amber/25 text-tko-amber border-tko-amber/60'
                          : 'bg-white/5 text-white/40 border-white/20'
                    }`}
                  >
                    {a === 'hit' ? '✓' : a === 'miss' ? '×' : idx + 1}
                  </span>
                ))}
              </div>
            </div>

            {currentTrick && !isShuffling && (
              <div className="flex items-center gap-2">
                <button
                  id="draw-attempt-hit"
                  type="button"
                  disabled={roundFinished}
                  onClick={() => recordAttempt('hit')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-tko-lemon text-tko-foil font-bold text-xs tracking-wider disabled:opacity-40 hover:bg-white transition-colors"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Laced +1' : '成招 +1'}</span>
                </button>
                <button
                  id="draw-attempt-miss"
                  type="button"
                  disabled={roundFinished}
                  onClick={() => recordAttempt('miss')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white/10 text-white border border-white/20 font-bold text-xs tracking-wider disabled:opacity-40 hover:bg-tko-amber hover:border-tko-amber transition-colors"
                >
                  <XCircle className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Miss' : '失誤'}</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Action & Score Column */}
        <div className="lg:col-span-4 flex flex-col gap-3">
          <button
            id="draw-trick-btn"
            type="button"
            onClick={drawTrick}
            disabled={isShuffling}
            className="w-full py-4 px-6 bg-tko-lemon text-tko-foil font-heading font-extrabold text-lg tracking-[0.14em] uppercase hover:bg-tko-amber hover:text-white transition-colors flex items-center justify-center gap-2.5 disabled:opacity-75"
          >
            <Dices className={`w-5 h-5 ${isShuffling ? 'animate-spin' : ''}`} />
            <span>
              {isShuffling
                ? isEn
                  ? 'Drawing...'
                  : '抽招中...'
                : isEn
                  ? 'Draw Trick'
                  : '抽一招練習 DRAW'}
            </span>
          </button>

          <div className="bg-white/[0.04] border border-white/12 px-5 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-tko-amber" />
              <span className="font-mono text-xs text-white/70">
                {isEn ? 'Session Score' : '本次練習戰績'}
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-display font-bold text-2xl text-tko-lemon">
                {score}
              </span>
              <span className="font-mono text-xs text-white/50">
                / {rounds} {isEn ? 'rds' : '輪'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={resetSession}
            className="inline-flex items-center justify-center gap-1.5 text-xs font-mono text-white/55 hover:text-tko-lemon transition-colors py-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{isEn ? 'Reset Pool & Score' : '重設抽招池與戰績'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TrickDrawSimulator;
