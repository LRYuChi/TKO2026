import React, { useState, useEffect, useRef } from 'react';
import DiceIcon from '@master/icons-react/native/24/soft/dice';
import RotateLeftIcon from '@master/icons-react/native/16/soft/rotate-left';
import CheckCircleIcon from '@master/icons-react/native/16/soft/check-circle';
import XCircleIcon from '@master/icons-react/native/16/soft/x-circle';
import CrownIcon from '@master/icons-react/native/16/soft/crown';
import ClockIcon from '@master/icons-react/native/16/soft/clock';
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
      <div
        data-theme="dark"
        className="paper-shadow"
        style={{
          background: 'var(--tko-foil)',
          color: 'var(--tko-ivory)',
          border: '2px solid var(--tko-foil)',
          padding: '1.75rem 2rem',
          marginBottom: '3.5rem',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.25rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div className="tko-icon-box tko-icon-box--lg tko-icon-box--lemon">
              <DiceIcon className="icon" aria-hidden="true" />
            </div>
            <div>
              <span
                className="tko-mono"
                style={{
                  fontSize: '0.6875rem',
                  fontWeight: 700,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--tko-lemon)',
                  display: 'block',
                }}
              >
                {isEn
                  ? 'DESIGNATED DRAW SIMULATOR'
                  : 'DESIGNATED DRAW SIMULATOR · 互動練招與抽招機'}
              </span>
              <h3 style={{ fontSize: '1.375rem', fontWeight: 700, color: '#FFFFFF', marginTop: '0.125rem' }}>
                {isEn ? '2027 Official Trick Lists Coming Soon' : '2027 指定招式表即將公佈'}
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'rgba(247, 247, 245, 0.7)', marginTop: '0.25rem' }}>
                {isEn
                  ? 'Once the official 2027 trick lists drop, the practice checklist and 1v1 random draw simulator will unlock right here.'
                  : '待 2027 正式招式公佈後，將同步解鎖「互動練招打勾進度表」與「1v1 指定賽模擬抽招機」。'}
              </p>
            </div>
          </div>

          <span className="badge badge-lg tko-badge-lemon">
            <ClockIcon className="icon" aria-hidden="true" />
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
    <div
      data-theme="dark"
      className="paper-shadow"
      style={{
        background: 'var(--tko-foil)',
        color: 'var(--tko-ivory)',
        border: '2px solid var(--tko-foil)',
        padding: '1.75rem 2rem',
        marginBottom: '3.5rem',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.25rem',
          paddingBottom: '1.5rem',
          marginBottom: '1.5rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
          <div className="tko-icon-box tko-icon-box--lemon">
            <DiceIcon className="icon" aria-hidden="true" />
          </div>
          <div>
            <span
              className="tko-mono"
              style={{
                fontSize: '0.6875rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--tko-lemon)',
                display: 'block',
              }}
            >
              {isEn ? 'DESIGNATED DRAW SIMULATOR' : 'DESIGNATED DRAW SIMULATOR · 模擬抽招機'}
            </span>
            <h3 style={{ fontSize: '1.375rem', fontWeight: 700, color: '#FFFFFF' }}>
              {isEn ? '1v1 Battle Trick Drawer (3-Try Format)' : '指定賽現場抽籤練習器（3 次機會制）'}
            </h3>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
          {DIVISIONS.map((div) => (
            <button
              key={div.id}
              id={`draw-div-${div.id}`}
              type="button"
              onClick={() => onDivisionChange(div.id)}
              className={`btn btn-sm ${selectedDivision === div.id ? 'btn-primary' : 'tko-btn-outline'}`}
            >
              {isEn ? div.nameEn : div.name}
            </button>
          ))}
        </div>
      </div>

      <div className="tko-grid-2-lg" style={{ alignItems: 'center' }}>
        <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.15)', padding: '1.5rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '1rem' }}>
            <div className="tko-mono" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--tko-lemon)' }}>
              <span>{isEn ? currentDivisionMeta.nameEn : currentDivisionMeta.name}</span>
              <span style={{ opacity: 0.35 }}>|</span>
              <span style={{ color: 'rgba(255,255,255,0.72)' }}>
                {isEn
                  ? `${remaining.length} / ${pool.length} tricks left`
                  : `招式池剩餘 ${remaining.length} / ${pool.length} 招`}
              </span>
            </div>
            <label className="check" style={{ fontSize: '0.75rem', color: 'rgba(247,247,245,0.8)' }}>
              <input
                type="checkbox"
                className="checkbox"
                checked={includeFinals}
                onChange={(e) => setIncludeFinals(e.target.checked)}
              />
              <span>{isEn ? 'Include ▲ Finals Tricks' : '加入決賽 ▲ 招式'}</span>
            </label>
          </div>

          <div
            key={currentTrick?.id ?? 'idle'}
            className={!isShuffling && currentTrick ? 'animate-trick-pop' : ''}
            style={{ minHeight: '76px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', paddingBlock: '0.5rem' }}
          >
            <div
              style={{
                fontSize: currentTrick ? '1.75rem' : '1.125rem',
                fontWeight: currentTrick ? 700 : 500,
                color: currentTrick
                  ? currentTrick.isFinal
                    ? 'var(--tko-amber)'
                    : '#FFFFFF'
                  : 'rgba(255,255,255,0.5)',
              }}
            >
              {displayTrickText || idlePrompt}
            </div>
            {currentTrick?.isFinal && !isShuffling && (
              <span className="badge badge-sm" style={{ background: 'var(--tko-amber)', color: '#FFFFFF' }}>
                ▲ FINALS
              </span>
            )}
          </div>

          <div
            style={{
              marginTop: '1.25rem',
              paddingTop: '1.25rem',
              borderTop: '1px solid rgba(255,255,255,0.1)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
              <span className="tko-mono" style={{ fontSize: '0.6875rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)' }}>
                {isEn ? 'ATTEMPTS (3 TRIES)' : 'ATTEMPTS · 3次機會'}
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                {attempts.map((a, idx) => (
                  <span
                    key={idx}
                    className="tko-mono"
                    style={{
                      width: '1.75rem',
                      height: '1.75rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      border: '1px solid',
                      background:
                        a === 'hit'
                          ? 'var(--tko-lemon)'
                          : a === 'miss'
                            ? 'rgba(244,112,38,0.25)'
                            : 'rgba(255,255,255,0.05)',
                      color:
                        a === 'hit'
                          ? 'var(--tko-foil)'
                          : a === 'miss'
                            ? 'var(--tko-amber)'
                            : 'rgba(255,255,255,0.4)',
                      borderColor:
                        a === 'hit'
                          ? 'var(--tko-lemon)'
                          : a === 'miss'
                            ? 'rgba(244,112,38,0.6)'
                            : 'rgba(255,255,255,0.2)',
                    }}
                  >
                    {a === 'hit' ? '✓' : a === 'miss' ? '×' : idx + 1}
                  </span>
                ))}
              </div>
            </div>

            {currentTrick && !isShuffling && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <button
                  id="draw-attempt-hit"
                  type="button"
                  disabled={roundFinished}
                  onClick={() => recordAttempt('hit')}
                  className="btn btn-primary btn-sm"
                >
                  <CheckCircleIcon className="icon" aria-hidden="true" />
                  <span>{isEn ? 'Laced +1' : '成招 +1'}</span>
                </button>
                <button
                  id="draw-attempt-miss"
                  type="button"
                  disabled={roundFinished}
                  onClick={() => recordAttempt('miss')}
                  className="btn tko-btn-outline btn-sm"
                >
                  <XCircleIcon className="icon" aria-hidden="true" />
                  <span>{isEn ? 'Miss' : '失誤'}</span>
                </button>
              </div>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <button
            id="draw-trick-btn"
            type="button"
            onClick={drawTrick}
            disabled={isShuffling}
            className="btn btn-primary btn-lg tko-heading"
            style={{ width: '100%', justifyContent: 'center', fontSize: '1.125rem', letterSpacing: '0.14em', textTransform: 'uppercase' }}
          >
            <DiceIcon className={`icon ${isShuffling ? 'animate-spin' : ''}`} aria-hidden="true" />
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

          <div
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.12)',
              padding: '0.875rem 1.25rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CrownIcon className="icon" style={{ color: 'var(--tko-amber)' }} aria-hidden="true" />
              <span className="tko-mono" style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.72)' }}>
                {isEn ? 'Session Score' : '本次練習戰績'}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
              <span className="tko-display" style={{ fontWeight: 700, fontSize: '1.5rem', color: 'var(--tko-lemon)' }}>
                {score}
              </span>
              <span className="tko-mono" style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>
                / {rounds} {isEn ? 'rds' : '輪'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={resetSession}
            className="btn btn-quiet btn-xs tko-mono"
            style={{ justifyContent: 'center', color: 'rgba(255,255,255,0.6)' }}
          >
            <RotateLeftIcon className="icon" aria-hidden="true" />
            <span>{isEn ? 'Reset Pool & Score' : '重設抽招池與戰績'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TrickDrawSimulator;
