import React, { useState } from 'react';
import CheckIcon from '@master/icons-react/native/16/soft/check';
import GraduationCapIcon from '@master/icons-react/native/24/soft/graduation-cap';
import InfoCircleIcon from '@master/icons-react/native/16/soft/info-circle';
import { TkoBrandLogo } from './BrandMotifs';
import StoryCardGenerator from './StoryCardGenerator';
import { DivisionId, PASS_OPTIONS, PassOption } from '../data/eventData';
import { useLanguage } from '../contexts/LanguageContext';

interface RegistrationProps {
  selectedDivision: DivisionId;
}

const STUDENT_DISCOUNT = 500;

const Registration: React.FC<RegistrationProps> = ({ selectedDivision }) => {
  const { isEn } = useLanguage();
  const [selectedPassId, setSelectedPassId] = useState<PassOption['id']>('entry');
  const [isStudent, setIsStudent] = useState(false);

  const selectedPass = PASS_OPTIONS.find((p) => p.id === selectedPassId) ?? PASS_OPTIONS[0];
  const computedPrice =
    selectedPass.basePrice !== null
      ? Math.max(0, selectedPass.basePrice - (isStudent ? STUDENT_DISCOUNT : 0))
      : null;

  return (
    <section id="registration" className="tko-section tko-section--paper paper-grain">
      <div className="tko-container tko-section-inner">
        {/* Section Header */}
        <div className="tko-section-header">
          <div>
            <div className="tko-eyebrow">
              <span className="tko-eyebrow-text">02 / REGISTRATION</span>
              <span className="tko-eyebrow-rule" />
            </div>
            <h2 className="tko-section-title">
              {isEn ? 'Registration' : '報名資訊'}
            </h2>
          </div>
          <p className="tko-section-lead">
            {isEn
              ? 'Online registration opens in early January. Select a pass tier and toggle student status to preview your fee and create your official IG Story Pass.'
              : '預計一月初開放線上報名。點選下方方案並切換學生身份，立即試算費用並生成你的專屬 IG 限動參賽預覽卡！'}
          </p>
        </div>

        {/* Student Discount Native Master UI Switch + Live Fee Estimator Bar */}
        <div className="card tko-card tko-estimator-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div className="tko-icon-box tko-icon-box--lg tko-icon-box--lemon">
              <GraduationCapIcon className="icon" aria-hidden="true" />
            </div>
            <div>
              <div
                className="tko-mono"
                style={{
                  fontSize: '0.6875rem',
                  fontWeight: 700,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--tko-amber)',
                }}
              >
                {isEn ? 'STUDENT DISCOUNT' : 'STUDENT DISCOUNT · 學生專屬優惠'}
              </div>
              <p style={{ color: 'var(--tko-ink)', fontSize: '0.975rem', fontWeight: 500, marginTop: '0.125rem' }}>
                {isEn ? (
                  <>
                    Present a valid student ID at venue check-in for{' '}
                    <strong style={{ color: 'var(--tko-amber-dark)' }}>NT$500 OFF</strong> any pass
                  </>
                ) : (
                  <>
                    持有效學生證現場簽到核驗，所有方案現折{' '}
                    <strong style={{ color: 'var(--tko-amber-dark)' }}>NT$500</strong>
                  </>
                )}
              </p>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <label
              className="check"
              style={{
                padding: '0.5rem 0.875rem',
                border: '1px solid rgba(35, 31, 32, 0.18)',
                background: isStudent ? 'var(--tko-lemon)' : 'var(--tko-ivory)',
                fontWeight: 700,
                fontSize: '0.875rem',
                color: 'var(--tko-foil)',
              }}
            >
              <input
                id="student-discount-toggle"
                type="checkbox"
                role="switch"
                className="switch"
                checked={isStudent}
                onChange={(e) => setIsStudent(e.target.checked)}
              />
              <span>
                {isStudent
                  ? isEn
                    ? 'Student Discount (-NT$500)'
                    : '已套用學生折抵 (-NT$500)'
                  : isEn
                    ? 'Valid Student ID'
                    : '我有有效學生證'}
              </span>
            </label>

            <div className="tko-mono" style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.625rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--tko-muted)' }}>
                {isEn ? `Selected: ${selectedPass.nameEn}` : `已選：${selectedPass.name}`}
              </div>
              <div style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--tko-foil)' }}>
                {computedPrice !== null ? (
                  <>
                    {isStudent && (
                      <span style={{ textDecoration: 'line-through', color: 'var(--tko-muted)', fontSize: '0.875rem', marginRight: '0.5rem' }}>
                        NT${selectedPass.basePrice?.toLocaleString()}
                      </span>
                    )}
                    <span style={{ color: 'var(--tko-amber-dark)' }}>
                      NT${computedPrice.toLocaleString()}
                    </span>
                  </>
                ) : (
                  <span style={{ color: 'var(--tko-amber-dark)' }}>
                    TBD{' '}
                    {isStudent ? (isEn ? '(-NT$500 Student)' : '(學生再折 $500)') : ''}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 3 Event Pass Cards */}
        <div className="tko-passes-grid">
          {PASS_OPTIONS.map((pass) => {
            const isSelected = selectedPassId === pass.id;
            const cardPrice =
              pass.basePrice !== null
                ? Math.max(0, pass.basePrice - (isStudent ? STUDENT_DISCOUNT : 0))
                : null;
            const passName = isEn ? pass.nameEn : pass.name;
            const passSubtitle = isEn ? pass.subtitleEn : pass.subtitle;
            const passPerks = isEn ? pass.perksEn : pass.perks;

            const cardClasses = [
              'tko-pass-card',
              pass.highlight ? 'tko-pass-card--highlight invitation-shadow' : 'paper-shadow',
              pass.dark ? 'foil-surface tko-pass-card--dark' : '',
              isSelected ? 'tko-pass-card--selected' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <div
                key={pass.id}
                data-theme={pass.dark ? 'dark' : 'light'}
                onClick={() => setSelectedPassId(pass.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedPassId(pass.id);
                  }
                }}
                className={cardClasses}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      marginBottom: '1.5rem',
                    }}
                  >
                    <span
                      className="tko-mono"
                      style={{
                        fontSize: '0.6875rem',
                        fontWeight: 700,
                        letterSpacing: '0.16em',
                        textTransform: 'uppercase',
                        whiteSpace: 'nowrap',
                        color: pass.highlight
                          ? 'var(--tko-amber-dark)'
                          : pass.dark
                            ? 'var(--tko-lemon)'
                            : 'var(--tko-muted)',
                      }}
                    >
                      {pass.code} · {pass.tierEn}
                    </span>

                    {pass.highlight ? (
                      <span className="badge badge-sm tko-badge-foil">Most Popular</span>
                    ) : (
                      <TkoBrandLogo
                        style={{
                          height: '0.875rem',
                          width: 'auto',
                          flexShrink: 0,
                          color: pass.dark ? 'var(--tko-lemon)' : 'rgba(35, 31, 32, 0.4)',
                        }}
                      />
                    )}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      marginBottom: '0.5rem',
                    }}
                  >
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: pass.dark ? '#FFFFFF' : 'var(--tko-foil)' }}>
                      {passName}
                    </h3>
                    {isSelected && (
                      <span className={`badge badge-sm ${pass.dark ? 'tko-badge-lemon' : 'tko-badge-foil'}`}>
                        SELECTED
                      </span>
                    )}
                  </div>

                  {cardPrice !== null ? (
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '0.25rem' }}>
                      <span
                        className="tko-mono"
                        style={{
                          fontSize: '0.875rem',
                          fontWeight: 700,
                          color: pass.dark ? 'rgba(255,255,255,0.6)' : 'var(--tko-muted)',
                        }}
                      >
                        NT$
                      </span>
                      <span
                        className="tko-display"
                        style={{
                          fontWeight: 700,
                          fontSize: '3rem',
                          lineHeight: 1.05,
                          color: pass.dark ? 'var(--tko-lemon)' : 'var(--tko-foil)',
                        }}
                      >
                        {cardPrice.toLocaleString()}
                      </span>
                      {isStudent && pass.basePrice !== null && (
                        <span
                          className="tko-mono"
                          style={{ fontSize: '0.875rem', textDecoration: 'line-through', color: 'var(--tko-muted)' }}
                        >
                          NT${pass.basePrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                  ) : (
                    <div
                      className="tko-display"
                      style={{
                        fontWeight: 700,
                        fontSize: '3rem',
                        lineHeight: 1.05,
                        marginBottom: '0.25rem',
                        color: pass.dark ? 'var(--tko-lemon)' : 'var(--tko-foil)',
                      }}
                    >
                      Coming Soon
                    </div>
                  )}

                  <p
                    className="tko-mono"
                    style={{
                      fontSize: '0.75rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      marginBottom: '1.5rem',
                      color: pass.highlight
                        ? 'var(--tko-amber-dark)'
                        : pass.dark
                          ? 'rgba(247, 247, 245, 0.6)'
                          : 'var(--tko-muted)',
                    }}
                  >
                    {isStudent && cardPrice === null
                      ? isEn
                        ? `${passSubtitle} (-NT$500 Student)`
                        : `${passSubtitle}（學生再折 NT$500）`
                      : passSubtitle}
                  </p>

                  <div
                    className={pass.dark ? 'tko-dashed-divider-light' : 'tko-dashed-divider'}
                    style={{ marginBottom: '1.5rem' }}
                  />

                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                    {passPerks.map((perk) => (
                      <li key={perk} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                        <CheckIcon
                          className="icon"
                          style={{
                            marginTop: '0.2rem',
                            flexShrink: 0,
                            color: pass.highlight
                              ? 'var(--tko-foil)'
                              : pass.dark
                                ? 'var(--tko-lemon)'
                                : 'var(--tko-amber)',
                          }}
                          aria-hidden="true"
                        />
                        <span
                          style={{
                            fontSize: '1rem',
                            color: pass.highlight
                              ? 'var(--tko-foil)'
                              : pass.dark
                                ? 'rgba(247, 247, 245, 0.9)'
                                : 'var(--tko-ink)',
                            fontWeight: pass.highlight ? 500 : 400,
                          }}
                        >
                          {perk}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  id={`register-btn-${pass.id}`}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPassId(pass.id);
                    const builder = document.getElementById('story-card-builder');
                    if (builder) builder.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                  className={`btn btn-lg ${pass.highlight || pass.dark ? 'btn-primary' : 'tko-btn-outline'}`}
                  style={{ width: '100%', justifyContent: 'center', textTransform: 'uppercase', letterSpacing: '0.14em' }}
                >
                  {isSelected
                    ? isEn
                      ? 'Selected · Build Story Pass ↓'
                      : '已選擇 · 製作參賽卡 ↓'
                    : isEn
                      ? 'Select This Pass'
                      : '選擇此方案'}
                </button>
              </div>
            );
          })}
        </div>

        {/* 9:16 IG Story Pass Generator */}
        <StoryCardGenerator
          selectedDivision={selectedDivision}
          selectedPassName={isEn ? selectedPass.nameEn : selectedPass.name}
          isStudent={isStudent}
        />

        {/* Registration Footnotes using Master UI Alert */}
        <div
          className="alert tko-footnote-alert"
          style={{ maxWidth: '56rem', margin: '2rem auto 0' }}
        >
          <InfoCircleIcon
            className="icon alert-icon"
            style={{ color: 'var(--tko-amber)' }}
            aria-hidden="true"
          />
          <div className="alert-body">
            <p className="alert-description" style={{ fontSize: '0.875rem', lineHeight: 1.65 }}>
              {isEn
                ? 'Registration Notes: Players may only enter one tier among Novice, Beginner, Advanced, and Challenge. If Freestyle PRO has fewer than 8 entrants, PRO will be merged into Freestyle Open. Official online registration opens in early January.'
                : '各組別報名須知：新手、初階、進階、挑戰組不可重複報名。Freestyle PRO 組如人數不足 8 位，則取消 PRO 組，並編列進公開組一起比賽。正式線上報名預計一月初於本頁開放。'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Registration;