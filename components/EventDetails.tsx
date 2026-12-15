import React, { useState } from 'react';
import TargetIcon from '@master/icons-react/native/20/soft/target';
import ZapIcon from '@master/icons-react/native/20/soft/zap';
import CrownIcon from '@master/icons-react/native/20/soft/crown';
import AwardIcon from '@master/icons-react/native/16/soft/award';
import UsersIcon from '@master/icons-react/native/20/soft/users';
import ArrowUpRightIcon from '@master/icons-react/native/16/soft/arrow-up-right';
import { ConcentricRipples, TkoBrandLogo } from './BrandMotifs';
import DivisionQuiz from './DivisionQuiz';
import { DIVISIONS, DivisionId } from '../data/eventData';
import { useLanguage } from '../contexts/LanguageContext';

interface EventDetailsProps {
  onApplyDivision: (division: DivisionId, targetSection: 'rules' | 'registration' | 'schedule') => void;
}

const DIVISION_DOT_COLORS: Record<DivisionId, string> = {
  novice: 'var(--tko-lemon)',
  beginner: 'var(--tko-lemon-deep)',
  advanced: 'var(--tko-amber)',
  challenge: 'var(--tko-foil)',
};

const EventDetails: React.FC<EventDetailsProps> = ({ onApplyDivision }) => {
  const { isEn } = useLanguage();
  const [activeAward, setActiveAward] = useState<string>('01');

  const categories = [
    {
      num: '01',
      title: isEn ? 'Speed Ladder' : '速度賽',
      en: 'SPEED',
      desc: isEn
        ? 'Test your accuracy and rhythm on fundamental tricks in a race against the clock.'
        : '考驗基礎招式的精準度與節奏，與時間競速的極限對決。',
      groups: isEn ? ['Novice', 'Beginner'] : ['新手組', '初階組'],
      icon: <ZapIcon className="icon" aria-hidden="true" />,
      boxClass: 'tko-icon-box--lemon',
    },
    {
      num: '02',
      title: isEn ? 'Designated 1v1' : '指定賽',
      en: 'DESIGNATED',
      desc: isEn
        ? 'Head-to-head 1v1 trick battles testing consistency and nerve under pressure.'
        : '1 對 1 指定招式對戰，考驗臨場穩定性與成功率。',
      groups: isEn
        ? ['Novice', 'Beginner', 'Advanced', 'Challenge']
        : ['新手組', '初階組', '進階組', '挑戰組'],
      icon: <TargetIcon className="icon" aria-hidden="true" />,
      boxClass: 'tko-icon-box--amber',
    },
    {
      num: '03',
      title: 'Freestyle',
      en: 'FREESTYLE BATTLE',
      desc: isEn
        ? 'The ultimate showcase of personal style, flow, difficulty, and originality.'
        : '個人風格、流暢度、難度與創意的極致展現。',
      groups: isEn ? ['Open', 'PRO'] : ['公開組', 'PRO組'],
      icon: <CrownIcon className="icon" aria-hidden="true" />,
      boxClass: 'tko-icon-box--paper',
    },
  ];

  const awards = [
    {
      num: '01',
      title: isEn ? 'Best Creativity' : '最佳創意獎',
      desc: isEn ? 'Wait—what trick was that?! Never seen it before!' : '剛剛那是什麼招？我怎麼沒看過！？',
      tip: isEn
        ? 'Focus: Original lines, unexpected finishes, and pure surprise.'
        : '評選焦點：原創路線、打破常規的收劍與視覺驚喜度。',
    },
    {
      num: '02',
      title: isEn ? 'Best Flow' : '最佳 FLOW 獎',
      desc: isEn ? 'Effortless transitions and buttery smooth rhythm.' : '做招不卡卡，動作最流暢。',
      tip: isEn
        ? 'Focus: Seamless trick connections, pacing, and non-stop momentum.'
        : '評選焦點：招式銜接節奏、呼吸感與零停頓的連貫性。',
    },
    {
      num: '03',
      title: isEn ? 'Best Banger' : '最佳大招獎',
      desc: isEn ? 'Who dropped the heaviest trick that blew the roof off?' : '誰成的大招嚇到你？',
      tip: isEn
        ? 'Focus: Jaw-dropping, high-difficulty highlight tricks.'
        : '評選焦點：全場尖叫指數最高的極限高難度爆點招。',
    },
    {
      num: '04',
      title: isEn ? 'Best Style' : '最佳風格獎',
      desc: isEn ? 'Unmistakable flair and stage presence in every move.' : '動作、招式散發出的獨有風格。',
      tip: isEn
        ? 'Focus: Personal movement aesthetics, musicality, and crowd energy.'
        : '評選焦點：個人肢體魅力、音樂契合度與舞台渲染力。',
    },
  ];

  return (
    <section
      id="details"
      className="tko-section tko-section--ivory paper-grain"
      style={{ overflow: 'hidden' }}
    >
      <div className="tko-container tko-section-inner">
        {/* Section Header */}
        <div className="tko-section-header">
          <div>
            <div className="tko-eyebrow">
              <span className="tko-eyebrow-text">01 / EVENT CATEGORIES</span>
              <span className="tko-eyebrow-rule" />
            </div>
            <h2 className="tko-section-title">
              {isEn ? 'Event Categories' : '活動內容'}
            </h2>
          </div>
          <p className="tko-section-lead">
            {isEn
              ? 'Featuring three signature competitive formats—whether you just picked up your first kendama or have years of battle experience, there is a stage for you.'
              : '本次賽事涵蓋三大競技項目，無論是剛踏入劍玉世界的新手，或是身經百戰的資深好手，都有屬於你的對戰舞台。'}
          </p>
        </div>

        {/* 3 Category Master UI Cards */}
        <div className="tko-grid-3">
          {categories.map((cat) => (
            <article key={cat.num} className="card tko-card tko-cat-card">
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1.5rem',
                  }}
                >
                  <span
                    className="tko-display"
                    style={{
                      fontWeight: 300,
                      fontSize: '1.875rem',
                      color: 'rgba(35, 31, 32, 0.35)',
                    }}
                  >
                    {cat.num}
                  </span>
                  <div className={`tko-icon-box ${cat.boxClass}`}>{cat.icon}</div>
                </div>

                <div
                  className="tko-mono"
                  style={{
                    fontSize: '0.6875rem',
                    fontWeight: 700,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'var(--tko-amber)',
                    marginBottom: '0.25rem',
                  }}
                >
                  {cat.en}
                </div>
                <h3
                  style={{
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    color: 'var(--tko-foil)',
                    marginBottom: '0.75rem',
                  }}
                >
                  {cat.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.95rem',
                    color: 'var(--tko-muted)',
                    lineHeight: 1.65,
                    marginBottom: '1.5rem',
                  }}
                >
                  {cat.desc}
                </p>
              </div>

              <div style={{ paddingTop: '1.25rem', borderTop: '1px solid rgba(35, 31, 32, 0.1)' }}>
                <div
                  className="tko-mono"
                  style={{
                    fontSize: '0.6875rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    color: 'var(--tko-muted)',
                    marginBottom: '0.625rem',
                  }}
                >
                  {isEn ? 'DIVISIONS' : '開放組別'}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
                  {cat.groups.map((g) => (
                    <span key={g} className="badge badge-sm tko-badge-ivory">
                      {g}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Freestyle Audience Choice Awards */}
        <div className="tko-awards-banner paper-shadow">
          <ConcentricRipples
            tone="on-lemon"
            style={{
              position: 'absolute',
              right: '-6rem',
              bottom: '-6rem',
              width: '520px',
              height: '520px',
            }}
          />

          <div className="tko-awards-grid">
            <div className="tko-awards-intro">
              <div>
                <div style={{ marginBottom: '1.5rem' }}>
                  <span className="badge badge-lg tko-badge-foil">
                    <AwardIcon className="icon" aria-hidden="true" />
                    <span>VOTE LIVE AT VENUE</span>
                  </span>
                </div>
                <h3
                  className="tko-heading"
                  style={{
                    fontSize: 'clamp(1.875rem, 3.5vw, 2.5rem)',
                    fontWeight: 800,
                    color: 'var(--tko-foil)',
                    lineHeight: 1.15,
                    marginBottom: '1rem',
                  }}
                >
                  Freestyle
                  <span style={{ display: 'block', color: 'var(--tko-amber-dark)' }}>
                    {isEn ? 'Audience Choice Awards' : '觀眾票選特別獎'}
                  </span>
                </h3>
                <p style={{ color: 'rgba(35, 31, 32, 0.85)', fontSize: '1rem', lineHeight: 1.65 }}>
                  {isEn
                    ? 'Beyond the official judges panel, the crowd’s hype is the heartbeat of TKO. Scan the venue QR code on event day to cast your vote for the players who move you most.'
                    : '除了專業裁判團的評分外，現場觀眾的喝采也是比賽不可或缺的靈魂。比賽當天掃描現場 QR Code，為最打動你的選手投下關鍵一票。'}
                </p>
              </div>

              <div
                style={{
                  marginTop: '2rem',
                  paddingTop: '1.5rem',
                  borderTop: '1px solid rgba(35, 31, 32, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <TkoBrandLogo style={{ width: '9rem', height: 'auto', color: 'rgba(35, 31, 32, 0.9)' }} />
                <span
                  className="tko-mono"
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--tko-amber-dark)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                  }}
                >
                  4 AWARDS <ArrowUpRightIcon className="icon" aria-hidden="true" />
                </span>
              </div>
            </div>

            <div className="tko-awards-cards">
              {awards.map((award) => {
                const isSelected = activeAward === award.num;
                return (
                  <button
                    key={award.num}
                    type="button"
                    onClick={() => setActiveAward(award.num)}
                    onMouseEnter={() => setActiveAward(award.num)}
                    className={`tko-award-tile ${isSelected ? 'tko-award-tile--active' : ''}`}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '0.75rem',
                      }}
                    >
                      <span
                        className="tko-display"
                        style={{
                          fontWeight: 300,
                          fontSize: '1.5rem',
                          color: isSelected ? 'var(--tko-lemon)' : 'var(--tko-amber-dark)',
                        }}
                      >
                        {award.num}
                      </span>
                      <span
                        style={{
                          width: '0.5rem',
                          height: '0.5rem',
                          borderRadius: '9999px',
                          background: isSelected ? 'var(--tko-lemon)' : 'var(--tko-foil)',
                        }}
                      />
                    </div>
                    <div>
                      <h4
                        style={{
                          fontSize: '1.125rem',
                          fontWeight: 700,
                          marginBottom: '0.375rem',
                          color: isSelected ? '#FFFFFF' : 'var(--tko-foil)',
                        }}
                      >
                        {award.title}
                      </h4>
                      <p
                        style={{
                          fontSize: '0.875rem',
                          lineHeight: 1.6,
                          color: isSelected ? 'rgba(247, 247, 245, 0.8)' : 'var(--tko-muted)',
                        }}
                      >
                        {award.desc}
                      </p>
                      <p
                        style={{
                          marginTop: '0.75rem',
                          paddingTop: '0.625rem',
                          borderTop: isSelected
                            ? '1px solid rgba(255, 255, 255, 0.15)'
                            : '1px solid rgba(35, 31, 32, 0.1)',
                          fontSize: '0.75rem',
                          lineHeight: 1.55,
                          color: isSelected ? 'var(--tko-lemon)' : 'var(--tko-amber-dark)',
                        }}
                      >
                        {award.tip}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Trust-Based Grouping Overview */}
        <div className="card tko-card tko-trust-box">
          <div className="tko-trust-grid">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <div className="tko-icon-box tko-icon-box--foil">
                  <UsersIcon className="icon" aria-hidden="true" />
                </div>
                <div>
                  <span
                    className="tko-mono"
                    style={{
                      fontSize: '0.6875rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.2em',
                      color: 'var(--tko-amber)',
                      display: 'block',
                    }}
                  >
                    TRUST SYSTEM
                  </span>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--tko-foil)' }}>
                    {isEn ? 'Honor-Based Divisions' : '分組信任制說明'}
                  </h3>
                </div>
              </div>
              <p style={{ color: 'var(--tko-muted)', fontSize: '0.95rem', lineHeight: 1.68 }}>
                {isEn
                  ? 'Divisions follow an honor-based trust system—please assess your skill level honestly. If organizers find a player’s level clearly above their entered division, a one-time notice will be given. Previous Top 3 finishers at South Kendama Open or Wild Play Open are asked to move up one tier.'
                  : '本賽事採「信任制」分組，請選手嚴肅並仔細評估自身實力。若經主辦認定實力明顯高於報名組別，將進行「一次性勸導」。曾於「南方劍」、「玩野大賽」各組別獲得前三名之選手，請優先考慮報名更高一級組別。'}
              </p>
            </div>

            <div className="tko-tier-grid">
              {DIVISIONS.map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => onApplyDivision(tier.id, 'rules')}
                  className="tko-tier-btn"
                >
                  <span
                    style={{
                      width: '0.625rem',
                      height: '0.625rem',
                      borderRadius: '9999px',
                      marginTop: '0.375rem',
                      flexShrink: 0,
                      background: DIVISION_DOT_COLORS[tier.id],
                      border: '1px solid rgba(35, 31, 32, 0.22)',
                    }}
                  />
                  <div style={{ flexGrow: 1 }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'baseline',
                        justifyContent: 'space-between',
                        gap: '0.5rem',
                        marginBottom: '0.25rem',
                      }}
                    >
                      <span style={{ fontWeight: 700, color: 'var(--tko-foil)', fontSize: '1rem' }}>
                        {isEn ? tier.nameEn : tier.name}
                      </span>
                      <span className="tko-mono" style={{ fontSize: '0.6875rem', color: 'var(--tko-muted)' }}>
                        {tier.level} →
                      </span>
                    </div>
                    <p style={{ fontSize: '0.875rem', color: 'var(--tko-muted)', lineHeight: 1.55 }}>
                      {isEn ? tier.shortDescEn : tier.shortDesc}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 15-Second Division Self-Check */}
        <DivisionQuiz onApplyDivision={onApplyDivision} />
      </div>
    </section>
  );
};

export default EventDetails;