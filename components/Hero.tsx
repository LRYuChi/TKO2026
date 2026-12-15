import React, { useState, useEffect } from 'react';
import { ArrowRight, BookOpen, ChevronDown, Maximize2, Layers, Sparkles } from 'lucide-react';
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
    <section
      id="top"
      className="relative min-h-[780px] lg:min-h-[min(100vh,960px)] flex flex-col justify-between overflow-hidden bg-tko-ivory paper-grain pt-20"
    >
      {/* Background: Luminous Striped Concentric Discs */}
      <div
        className="absolute top-0 right-0 left-0 h-[360px] sm:h-[460px] lg:h-[680px] pointer-events-none z-0 overflow-hidden opacity-65 sm:opacity-75 lg:opacity-85"
        style={{
          WebkitMaskImage:
            'linear-gradient(to left, rgba(0,0,0,1) 38%, rgba(0,0,0,0.45) 68%, rgba(0,0,0,0) 94%)',
          maskImage:
            'linear-gradient(to left, rgba(0,0,0,1) 38%, rgba(0,0,0,0.45) 68%, rgba(0,0,0,0) 94%)',
        }}
      >
        <div className="w-full h-full flex justify-end">
          <StripedSunDiscs
            idPrefix="hero-bg-discs"
            className="w-full lg:w-[88%] max-w-[1440px] h-full object-cover object-top"
          />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-44 lg:h-56 bg-gradient-to-t from-tko-ivory via-tko-ivory/85 to-transparent" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 flex-grow flex items-center">
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Column: Wordmark, Live Countdown & CTAs */}
            <div className="lg:col-span-6 animate-fade-slide-up">
              <div className="flex items-center gap-3 mb-5">
                <span className="font-heading font-bold text-sm md:text-base tracking-[0.26em] uppercase text-tko-amber">
                  YOU&apos;RE INVITED
                </span>
                <span className="h-[1px] w-10 bg-tko-foil/25" />
                <span className="font-mono text-xs tracking-widest text-tko-muted uppercase">
                  {isEn ? 'KAOHSIUNG, TAIWAN' : '2027 臺灣劍玉公開賽'}
                </span>
              </div>

              {/* Official 2027 Key Visual Lockup */}
              <h1 className="mb-6">
                <span className="sr-only">
                  {isEn ? '2027 Taiwan Kendama Open' : '2027 TAIWAN KENDAMA OPEN 臺灣劍玉公開賽'}
                </span>
                <TkoHeroLockup className="w-full max-w-[520px] h-auto drop-shadow-[0_1px_0_rgba(255,255,255,0.6)]" />
              </h1>

              {/* Subcopy */}
              <div className="mb-6">
                <div className="font-editorial font-light text-2xl sm:text-3xl tracking-[0.22em] text-tko-foil/80 uppercase mb-2.5">
                  COME JOIN US
                </div>
                <p className="text-tko-muted text-base md:text-lg leading-relaxed max-w-xl">
                  {isEn
                    ? 'Join us in Kaohsiung on March 27–28, 2027. From Speed Ladder and Designated 1v1 to Freestyle Battle, players from Taiwan and around the world are invited to compete.'
                    : '2027 年 3 月 27 日至 28 日，齊聚高雄。從速度賽、指定賽到 Freestyle Battle，邀請全台與海內外玩家共襄盛舉。'}
                </p>
              </div>

              {/* Live Event Countdown Strip */}
              <div
                id="hero-countdown"
                className="mb-7 bg-white/85 backdrop-blur-sm border border-tko-foil/15 p-4 sm:p-5 paper-shadow max-w-xl"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[10px] font-bold tracking-[0.22em] uppercase text-tko-amber-dark flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-tko-amber animate-pulse" />
                    {isEn ? 'COUNTDOWN TO KAOHSIUNG' : 'COUNTDOWN TO KAOHSIUNG · 距離開賽倒數'}
                  </span>
                  <span className="font-mono text-[10px] text-tko-muted uppercase">
                    2027.03.27
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2 sm:gap-3">
                  {countdownUnits.map((unit) => (
                    <div
                      key={unit.label}
                      className="bg-tko-ivory border border-tko-foil/10 py-2.5 px-2 text-center"
                    >
                      <div className="font-display font-bold text-3xl sm:text-4xl text-tko-foil leading-none tracking-tight">
                        {unit.value}
                      </div>
                      <div className="font-mono text-[10px] font-bold tracking-wider text-tko-muted mt-1.5">
                        {unit.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Primary & Secondary Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <a
                  id="hero-register-cta"
                  href="#registration"
                  onClick={(e) => scrollToSection(e, 'registration')}
                  className="group inline-flex items-center justify-center gap-3 px-7 py-4 bg-tko-foil text-tko-lemon font-bold text-base tracking-[0.14em] uppercase hover:bg-tko-amber hover:text-white transition-all duration-200 shadow-[0_10px_24px_-12px_rgba(35,31,32,0.45)]"
                >
                  <span>{isEn ? 'Register & Story Pass' : '立即報名 & 做限動卡'}</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>

                <a
                  id="hero-quiz-cta"
                  href="#division-quiz"
                  onClick={(e) => scrollToSection(e, 'division-quiz')}
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white/90 backdrop-blur-sm border border-tko-foil/25 text-tko-foil font-bold text-base tracking-[0.1em] hover:border-tko-foil hover:bg-tko-lemon/50 transition-all duration-200"
                >
                  <Sparkles className="w-4 h-4 text-tko-amber" />
                  <span>{isEn ? 'Find My Division' : '15 秒測分組'}</span>
                </a>
              </div>
            </div>

            {/* Right Column: Official Invitation Card Preview */}
            <div className="lg:col-span-6 flex flex-col items-center lg:items-end">
              <div className="w-full max-w-[560px]">
                {/* Mode Switcher Pills */}
                <div className="flex items-center justify-between gap-3 mb-3.5">
                  <div className="inline-flex bg-white/90 border border-tko-foil/15 p-1 paper-shadow">
                    <button
                      id="invitation-view-front"
                      type="button"
                      onClick={() => setCardView('front')}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[11px] font-mono font-bold tracking-wider uppercase transition-colors ${
                        cardView === 'front'
                          ? 'bg-tko-foil text-tko-lemon'
                          : 'text-tko-muted hover:text-tko-foil'
                      }`}
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>{isEn ? 'COVER' : '封面 COVER'}</span>
                    </button>
                    <button
                      id="invitation-view-inner"
                      type="button"
                      onClick={() => setCardView('inner')}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[11px] font-mono font-bold tracking-wider uppercase transition-colors ${
                        cardView === 'inner'
                          ? 'bg-tko-lemon text-tko-foil'
                          : 'text-tko-muted hover:text-tko-foil'
                      }`}
                    >
                      <BookOpen className="w-3.5 h-3.5" />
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
                  className="origami-stage group relative cursor-pointer focus:outline-none"
                >
                  <div
                    className={`origami-card relative mx-auto max-w-[330px] sm:max-w-[360px] lg:ml-auto lg:mr-0 animate-fade-in ${
                      cardView === 'front' ? 'block' : 'hidden'
                    }`}
                    style={{
                      transform: tilt.active
                        ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
                        : undefined,
                    }}
                  >
                    <div className="absolute -inset-1 bg-tko-lemon/45 translate-x-2.5 translate-y-2.5 transition-transform duration-300 group-hover:translate-x-3.5 group-hover:translate-y-3.5" />
                    <div className="relative bg-white invitation-shadow overflow-hidden border border-tko-foil/10">
                      <img
                        src={cardFrontUrl}
                        alt={
                          isEn
                            ? '2027 Taiwan Kendama Open Official Invitation Cover'
                            : '2027 臺灣劍玉公開賽官方邀請卡封面'
                        }
                        className="w-full h-auto block select-none"
                        draggable={false}
                      />
                      <div
                        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                        style={{
                          opacity: tilt.active ? 0.35 : 0,
                          background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.75) 0%, rgba(230,238,82,0.18) 38%, transparent 70%)`,
                        }}
                      />
                      <div className="absolute top-3 right-3 bg-tko-foil/90 text-tko-lemon px-2.5 py-1 text-[10px] font-mono font-bold tracking-widest uppercase inline-flex items-center gap-1.5 opacity-95 group-hover:bg-tko-amber group-hover:text-white transition-colors">
                        <Maximize2 className="w-3 h-3" />
                        <span>{isEn ? 'OPEN INVITATION' : '點擊展開內頁'}</span>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`origami-card relative w-full animate-trick-pop ${
                      cardView === 'inner' ? 'block' : 'hidden'
                    }`}
                    style={{
                      transform: tilt.active
                        ? `rotateX(${tilt.rx * 0.6}deg) rotateY(${tilt.ry * 0.6}deg) translateY(-3px)`
                        : undefined,
                    }}
                  >
                    <div className="relative bg-tko-lemon invitation-shadow overflow-hidden border border-tko-foil/12">
                      <img
                        src={cardInnerUrl}
                        alt={
                          isEn
                            ? '2027 Taiwan Kendama Open Official Invitation Inside'
                            : '2027 臺灣劍玉公開賽官方邀請卡內頁'
                        }
                        className="w-full h-auto block select-none"
                        draggable={false}
                      />
                      <div
                        className="absolute inset-y-0 left-[55%] w-[2px] pointer-events-none"
                        style={{
                          background:
                            'linear-gradient(90deg, rgba(35,31,32,0.14) 0%, rgba(255,255,255,0.45) 50%, rgba(35,31,32,0.06) 100%)',
                        }}
                      />
                      <div
                        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                        style={{
                          opacity: tilt.active ? 0.25 : 0,
                          background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.65) 0%, transparent 60%)`,
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Clean Action Caption (no print-spec commentary) */}
                <div className="mt-3.5 flex items-center justify-between gap-2 px-1 text-[11px] font-mono text-tko-muted">
                  <span className="tracking-wider uppercase">
                    {isEn ? '2027 OFFICIAL INVITATION' : '2027 官方邀請卡'}
                  </span>
                  <button
                    type="button"
                    onClick={toggleCard}
                    className="font-bold tracking-wider text-tko-foil hover:text-tko-amber transition-colors"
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
      <div className="relative z-10 bg-tko-foil text-tko-lemon py-2.5 overflow-hidden border-t border-tko-foil">
        <div className="animate-tko-marquee items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {marqueeItems.map((item) => (
                <div
                  key={`${dup}-${item}`}
                  className="inline-flex items-center gap-6 px-6 font-mono text-xs font-bold tracking-[0.22em] uppercase whitespace-nowrap"
                >
                  <span>{item}</span>
                  <TkoBrandLogo className="h-3 w-auto text-tko-lemon/75 shrink-0" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Sunlit Lemon Key Info Strip */}
      <div className="relative z-10 bg-tko-lemon border-t border-tko-foil/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-tko-foil/15">
            <div className="py-5 pr-4 lg:px-6 first:lg:pl-0">
              <div className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-tko-amber-dark">
                {isEn ? 'DATE' : 'DATE · 活動日期'}
              </div>
              <div className="font-heading font-bold text-lg sm:text-xl text-tko-foil tracking-wide mt-1">
                2027.03.27 — 03.28
              </div>
            </div>

            <div className="py-5 pl-4 lg:px-6">
              <div className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-tko-amber-dark">
                {isEn ? 'LOCATION' : 'LOCATION · 地點'}
              </div>
              <div className="font-heading font-bold text-lg sm:text-xl text-tko-foil tracking-wide mt-1">
                {isEn ? 'KAOHSIUNG, TAIWAN' : 'KAOHSIUNG, TAIWAN 高雄'}
              </div>
            </div>

            <div className="py-5 pr-4 lg:px-6">
              <div className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-tko-amber-dark">
                {isEn ? 'ORGANIZER' : 'ORGANIZER · 主辦單位'}
              </div>
              <div className="font-heading font-bold text-lg sm:text-xl text-tko-foil tracking-wide mt-1">
                SOUTH KENDAMA
              </div>
            </div>

            <div className="py-5 pl-4 lg:px-6 flex items-center justify-between">
              <div>
                <div className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-tko-amber-dark">
                  {isEn ? 'CO-ORGANIZER' : 'CO-ORGANIZER · 協辦單位'}
                </div>
                <div className="font-heading font-bold text-lg sm:text-xl text-tko-foil tracking-wide mt-1">
                  CENTRAL KENDAMA
                </div>
              </div>
              <a
                href="#sponsors"
                onClick={(e) => scrollToSection(e, 'sponsors')}
                className="hidden sm:flex w-10 h-10 items-center justify-center rounded-full border border-tko-foil/20 text-tko-foil hover:bg-tko-foil hover:text-tko-lemon transition-colors"
                aria-label={isEn ? 'Scroll to sponsors and event details' : '向下瀏覽贊助廠商與活動內容'}
              >
                <ChevronDown className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;