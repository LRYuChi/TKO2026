import React, { useState, useEffect } from 'react';
import ArrowRightIcon from '@master/icons-react/native/16/soft/arrow-right';
import BookOpenIcon from '@master/icons-react/native/16/soft/book-open';
import ChevronDownIcon from '@master/icons-react/native/20/soft/chevron-down';
import MaximizeIcon from '@master/icons-react/native/16/soft/maximize';
import LayersIcon from '@master/icons-react/native/16/soft/layers';
import SparklesIcon from '@master/icons-react/native/16/soft/sparkles';
import { StripedSunDiscs, TkoHeroLockup, TkoBrandLogo } from './BrandMotifs';
import { useLanguage } from '../contexts/LanguageContext';
import cardFrontUrl from '../assets/tko-card-front.webp';
import cardInnerUrl from '../assets/tko-card-inner.webp';

// Event kickoff: March 27, 2027 10:00 AM Taiwan Time (UTC+8)
const EVENT_START_MS = new Date('2027-03-27T10:00:00+08:00').getTime();

function getCountdownParts() {
  const diff = Math.max(0, EVENT_START_MS - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

const Hero: React.FC = () => {
  const { isEn } = useLanguage();
  const [cardView, setCardView] = useState<'front' | 'inner'>('front');
  const [countdown, setCountdown] = useState(getCountdownParts);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, glareX: 50, glareY: 50, active: false });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdownParts());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleCard = () => {
    setCardView((prev) => (prev === 'front' ? 'inner' : 'front'));
    setTilt({ rx: 0, ry: 0, glareX: 50, glareY: 50, active: false });
  };

  const handleCardPointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 10;
    const rx = (0.5 - py) * 8;
    setTilt({
      rx,
      ry,
      glareX: px * 100,
      glareY: py * 100,
      active: true,
    });
  };

  const handleCardPointerLeave = () => {
    setTilt({ rx: 0, ry: 0, glareX: 50, glareY: 50, active: false });
  };

  const marqueeItems = [
    '2027 TAIWAN KENDAMA OPEN',
    'MARCH 27–28 · KAOHSIUNG',
    'SPEED · DESIGNATED · FREESTYLE',
    'SOUTH KENDAMA × CENTRAL KENDAMA',
  ];

  const countdownUnits = [
    { value: String(countdown.days).padStart(2, '0'), label: isEn ? 'DAYS' : 'DAYS 天' },
    { value: String(countdown.hours).padStart(2, '0'), label: isEn ? 'HRS' : 'HRS 時' },
    { value: String(countdown.minutes).padStart(2, '0'), label: isEn ? 'MIN' : 'MIN 分' },
    { value: String(countdown.seconds).padStart(2, '0'), label: isEn ? 'SEC' : 'SEC 秒' },
  ];

  return (
    <section id="top" className="tko-hero paper-grain">
      {/* Background: Luminous Striped Concentric Discs */}
      <div className="tko-hero-bg">
        <div className="tko-hero-bg-inner">
          <StripedSunDiscs idPrefix="hero-bg-discs" className="tko-hero-bg-discs" />
        </div>
        <div className="tko-hero-bg-fade" />
      </div>

      {/* Main Hero Content */}
      <div className="tko-hero-main">
        <div className="tko-container">
          <div className="tko-hero-grid">
            {/* Left Column */}
            <div className="tko-hero-left animate-fade-slide-up">
              <div className="tko-hero-eyebrow">
                <span className="tko-hero-invited">YOU&apos;RE INVITED</span>
                <span
                  style={{
                    height: '1px',
                    width: '2.5rem',
                    background: 'rgba(35, 31, 32, 0.25)',
                  }}
                />
                <span
                  className="tko-mono"
                  style={{
                    fontSize: '0.75rem',
                    letterSpacing: '0.1em',
                    color: 'var(--tko-muted)',
                    textTransform: 'uppercase',
                  }}
                >
                  {isEn ? 'KAOHSIUNG, TAIWAN' : '2027 臺灣劍玉公開賽'}
                </span>
              </div>

              <h1 className="tko-hero-lockup-wrap">
                <span className="sr-only">
                  {isEn ? '2027 Taiwan Kendama Open' : '2027 TAIWAN KENDAMA OPEN 臺灣劍玉公開賽'}
                </span>
                <TkoHeroLockup className="tko-hero-lockup" />
              </h1>

              <div>
                <div className="tko-hero-join">COME JOIN US</div>
                <p className="tko-hero-desc">
                  {isEn
                    ? 'Join us in Kaohsiung on March 27–28, 2027. From Speed Ladder and Designated 1v1 to Freestyle Battle, players from Taiwan and around the world are invited to compete.'
                    : '2027 年 3 月 27 日至 28 日，齊聚高雄。從速度賽、指定賽到 Freestyle Battle，邀請全台與海內外玩家共襄盛舉。'}
                </p>
              </div>

              {/* Live Event Countdown */}
              <div id="hero-countdown" className="tko-countdown-box paper-shadow">
                <div className="tko-countdown-top">
                  <span className="tko-countdown-label">
                    <span className="tko-pulse-dot animate-pulse-dot" />
                    {isEn ? 'COUNTDOWN TO KAOHSIUNG' : 'COUNTDOWN TO KAOHSIUNG · 距離開賽倒數'}
                  </span>
                  <span style={{ color: 'var(--tko-muted)' }}>2027.03.27</span>
                </div>
                <div className="tko-countdown-grid">
                  {countdownUnits.map((unit) => (
                    <div key={unit.label} className="tko-countdown-cell">
                      <div className="tko-countdown-num">{unit.value}</div>
                      <div className="tko-countdown-unit">{unit.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Primary & Secondary Master UI CTAs */}
              <div className="tko-hero-actions">
                <a
                  id="hero-register-cta"
                  href="#registration"
                  onClick={(e) => scrollToSection(e, 'registration')}
                  className="btn btn-primary btn-lg tko-hero-cta-btn"
                >
                  <span>{isEn ? 'Register & Story Pass' : '立即報名 & 做限動卡'}</span>
                  <ArrowRightIcon className="icon" aria-hidden="true" />
                </a>

                <a
                  id="hero-quiz-cta"
                  href="#division-quiz"
                  onClick={(e) => scrollToSection(e, 'division-quiz')}
                  className="btn tko-btn-outline btn-lg tko-hero-cta-btn"
                >
                  <SparklesIcon
                    className="icon"
                    style={{ color: 'var(--tko-amber)' }}
                    aria-hidden="true"
                  />
                  <span>{isEn ? 'Find My Division' : '15 秒測分組'}</span>
                </a>
              </div>
            </div>

            {/* Right Column: Official Invitation Card */}
            <div className="tko-hero-right">
              <div className="tko-card-showcase">
                {/* Master UI Segmented Control */}
                <div style={{ marginBottom: '0.875rem' }}>
                  <div
                    className="segmented segmented-sm paper-shadow"
                    role="group"
                    aria-label={isEn ? 'Invitation card view' : '邀請卡檢視切換'}
                  >
                    <button
                      id="invitation-view-front"
                      type="button"
                      aria-pressed={cardView === 'front'}
                      onClick={() => setCardView('front')}
                      className="segmented-item"
                    >
                      <LayersIcon className="icon" aria-hidden="true" />
                      <span>{isEn ? 'COVER' : '封面 COVER'}</span>
                    </button>
                    <button
                      id="invitation-view-inner"
                      type="button"
                      aria-pressed={cardView === 'inner'}
                      onClick={() => setCardView('inner')}
                      className="segmented-item tko-seg-lemon"
                    >
                      <BookOpenIcon className="icon" aria-hidden="true" />
                      <span>{isEn ? 'INSIDE' : '內頁 INSIDE'}</span>
                    </button>
                  </div>
                </div>

                {/* Interactive Invitation Card */}
                <div
                  id="flip-invitation-card"
                  role="button"
                  tabIndex={0}
                  onClick={toggleCard}
                  onMouseMove={handleCardPointerMove}
                  onMouseLeave={handleCardPointerLeave}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleCard();
                    }
                  }}
                  aria-label={
                    isEn
                      ? 'Toggle 2027 Taiwan Kendama Open official invitation cover and inside'
                      : '切換 2027 臺灣劍玉公開賽邀請卡封面與內頁'
                  }
                  className="origami-stage"
                  style={{ position: 'relative' }}
                >
                  <div
                    className="origami-card tko-card-front-wrap animate-fade-in"
                    style={{
                      display: cardView === 'front' ? 'block' : 'none',
                      transform: tilt.active
                        ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
                        : undefined,
                    }}
                  >
                    <div className="tko-card-offset-plate" />
                    <div className="tko-card-frame invitation-shadow">
                      <img
                        src={cardFrontUrl}
                        alt={
                          isEn
                            ? '2027 Taiwan Kendama Open Official Invitation Cover'
                            : '2027 臺灣劍玉公開賽官方邀請卡封面'
                        }
                        className="tko-card-img"
                        draggable={false}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          pointerEvents: 'none',
                          transition: 'opacity 300ms ease',
                          opacity: tilt.active ? 0.35 : 0,
                          background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.75) 0%, rgba(230,238,82,0.18) 38%, transparent 70%)`,
                        }}
                      />
                      <div className="tko-card-open-pill">
                        <MaximizeIcon className="icon" style={{ ['--icon-size' as string]: '12px' }} aria-hidden="true" />
                        <span>{isEn ? 'OPEN INVITATION' : '點擊展開內頁'}</span>
                      </div>
                    </div>
                  </div>

                  <div
                    className="origami-card animate-trick-pop"
                    style={{
                      position: 'relative',
                      width: '100%',
                      display: cardView === 'inner' ? 'block' : 'none',
                      transform: tilt.active
                        ? `rotateX(${tilt.rx * 0.6}deg) rotateY(${tilt.ry * 0.6}deg) translateY(-3px)`
                        : undefined,
                    }}
                  >
                    <div className="tko-card-frame tko-card-frame--inner invitation-shadow">
                      <img
                        src={cardInnerUrl}
                        alt={
                          isEn
                            ? '2027 Taiwan Kendama Open Official Invitation Inside'
                            : '2027 臺灣劍玉公開賽官方邀請卡內頁'
                        }
                        className="tko-card-img"
                        draggable={false}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          insetBlock: 0,
                          left: '55%',
                          width: '2px',
                          pointerEvents: 'none',
                          background:
                            'linear-gradient(90deg, rgba(35,31,32,0.14) 0%, rgba(255,255,255,0.45) 50%, rgba(35,31,32,0.06) 100%)',
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          pointerEvents: 'none',
                          transition: 'opacity 300ms ease',
                          opacity: tilt.active ? 0.25 : 0,
                          background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.65) 0%, transparent 60%)`,
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Clean Action Caption */}
                <div className="tko-card-caption">
                  <span style={{ letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    {isEn ? '2027 OFFICIAL INVITATION' : '2027 官方邀請卡'}
                  </span>
                  <button
                    type="button"
                    onClick={toggleCard}
                    className="btn btn-quiet btn-xs"
                    style={{ color: 'var(--tko-foil)' }}
                  >
                    {cardView === 'front'
                      ? isEn
                        ? 'Open Inside →'
                        : '展開內頁 →'
                      : isEn
                        ? '← Back to Cover'
                        : '← 返回封面'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Kinetic TKO Marquee Ribbon */}
      <div className="tko-hero-ribbon">
        <div className="animate-tko-marquee" style={{ alignItems: 'center' }}>
          {[0, 1].map((dup) => (
            <div key={dup} className="tko-hero-ribbon-track">
              {marqueeItems.map((item) => (
                <div key={`${dup}-${item}`} className="tko-hero-ribbon-item">
                  <span>{item}</span>
                  <TkoBrandLogo style={{ height: '0.75rem', width: 'auto', opacity: 0.75, flexShrink: 0 }} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Sunlit Lemon Key Info Strip */}
      <div className="tko-info-strip">
        <div className="tko-container">
          <div className="tko-info-strip-grid">
            <div className="tko-info-cell">
              <div className="tko-info-label">{isEn ? 'DATE' : 'DATE · 活動日期'}</div>
              <div className="tko-info-value">2027.03.27 — 03.28</div>
            </div>

            <div className="tko-info-cell">
              <div className="tko-info-label">{isEn ? 'LOCATION' : 'LOCATION · 地點'}</div>
              <div className="tko-info-value">
                {isEn ? 'KAOHSIUNG, TAIWAN' : 'KAOHSIUNG, TAIWAN 高雄'}
              </div>
            </div>

            <div className="tko-info-cell">
              <div className="tko-info-label">{isEn ? 'ORGANIZER' : 'ORGANIZER · 主辦單位'}</div>
              <div className="tko-info-value">SOUTH KENDAMA</div>
            </div>

            <div className="tko-info-cell tko-info-cell--action">
              <div>
                <div className="tko-info-label">
                  {isEn ? 'CO-ORGANIZER' : 'CO-ORGANIZER · 協辦單位'}
                </div>
                <div className="tko-info-value">CENTRAL KENDAMA</div>
              </div>
              <a
                href="#sponsors"
                onClick={(e) => scrollToSection(e, 'sponsors')}
                className="btn btn-quiet btn-square"
                style={{
                  borderRadius: '9999px',
                  border: '1px solid rgba(35, 31, 32, 0.22)',
                  color: 'var(--tko-foil)',
                }}
                aria-label={isEn ? 'Scroll to sponsors and event details' : '向下瀏覽贊助廠商與活動內容'}
              >
                <ChevronDownIcon className="icon" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;