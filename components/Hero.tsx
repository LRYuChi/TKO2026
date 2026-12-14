import React, { useState } from 'react';
import { ArrowRight, BookOpen, ChevronDown, Maximize2, Layers } from 'lucide-react';
import { StripedSunDiscs, TkoHeroLockup } from './BrandMotifs';
import cardFrontUrl from '../assets/tko-card-front.webp';
import cardInnerUrl from '../assets/tko-card-inner.webp';

const Hero: React.FC = () => {
  const [cardView, setCardView] = useState<'front' | 'inner'>('front');

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleCard = () => {
    setCardView((prev) => (prev === 'front' ? 'inner' : 'front'));
  };

  return (
    <section
      id="top"
      className="relative min-h-[760px] lg:min-h-[min(100vh,920px)] flex flex-col justify-between overflow-hidden bg-tko-ivory paper-grain pt-20"
    >
      {/* Authentic 2027 Background: Luminous Striped Concentric Discs from original AI artwork */}
      <div
        className="absolute top-0 right-0 left-0 h-[360px] sm:h-[460px] lg:h-[660px] pointer-events-none z-0 overflow-hidden opacity-65 sm:opacity-75 lg:opacity-85"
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
        {/* Soft fade into ivory paper */}
        <div className="absolute inset-x-0 bottom-0 h-44 lg:h-56 bg-gradient-to-t from-tko-ivory via-tko-ivory/85 to-transparent" />
      </div>

      {/* Main Editorial Hero Content */}
      <div className="relative z-10 flex-grow flex items-center">
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Column: Authentic 2027 Key Visual Wordmark & CTA */}
            <div className="lg:col-span-6 animate-fade-slide-up">
              {/* Invitation Eyebrow */}
              <div className="flex items-center gap-3 mb-6">
                <span className="font-heading font-bold text-sm md:text-base tracking-[0.26em] uppercase text-tko-amber">
                  YOU&apos;RE INVITED
                </span>
                <span className="h-[1px] w-10 bg-tko-foil/25" />
                <span className="font-mono text-xs tracking-widest text-tko-muted uppercase">
                  2027 臺灣劍玉公開賽
                </span>
              </div>

              {/* Authentic 2027 Bespoke Key Visual Lockup (Vector SVG straight from 2027TKO_給檔CS5.ai) */}
              <h1 className="mb-7">
                <span className="sr-only">2027 TAIWAN KENDAMA OPEN 臺灣劍玉公開賽</span>
                <TkoHeroLockup className="w-full max-w-[520px] h-auto drop-shadow-[0_1px_0_rgba(255,255,255,0.6)]" />
              </h1>

              {/* Editorial Invitation Subcopy */}
              <div className="mb-8 pb-8 border-b border-tko-foil/12">
                <div className="font-editorial font-light text-2xl sm:text-3xl tracking-[0.22em] text-tko-foil/80 uppercase mb-3">
                  COME JOIN US
                </div>
                <p className="text-tko-muted text-base md:text-lg leading-relaxed max-w-xl">
                  2027 年 3 月 27 日至 28 日，齊聚高雄。從速度賽、指定賽到 Freestyle Battle，邀請全台與海內外玩家共襄盛舉。
                </p>
              </div>

              {/* Primary & Secondary Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  id="hero-register-cta"
                  href="#registration"
                  onClick={(e) => scrollToSection(e, 'registration')}
                  className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-tko-foil text-tko-lemon font-bold text-base tracking-[0.16em] uppercase hover:bg-tko-amber hover:text-white transition-all duration-200 shadow-[0_10px_24px_-12px_rgba(35,31,32,0.45)]"
                >
                  <span>立即報名 Register</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>

                <a
                  id="hero-rules-cta"
                  href="#rules"
                  onClick={(e) => scrollToSection(e, 'rules')}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/90 backdrop-blur-sm border border-tko-foil/25 text-tko-foil font-bold text-base tracking-[0.16em] uppercase hover:border-tko-foil hover:bg-tko-lemon/50 transition-all duration-200"
                >
                  <span>查看賽制 Rules</span>
                </a>
              </div>
            </div>

            {/* Right Column: Authentic Interactive Physical Invitation Card (80x110mm folded / 80x200mm spread) */}
            <div className="lg:col-span-6 flex flex-col items-center lg:items-end">
              <div className="w-full max-w-[560px]">
                {/* Mode Switcher Pills */}
                <div className="flex items-center justify-between gap-3 mb-3.5">
                  <div className="inline-flex bg-white/90 border border-tko-foil/15 p-1 paper-shadow">
                    <button
                      id="invitation-view-front"
                      type="button"
                      onClick={() => setCardView('front')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono font-bold tracking-wider uppercase transition-colors ${
                        cardView === 'front'
                          ? 'bg-tko-foil text-tko-lemon'
                          : 'text-tko-muted hover:text-tko-foil'
                      }`}
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>封面 COVER · 110×80mm</span>
                    </button>
                    <button
                      id="invitation-view-inner"
                      type="button"
                      onClick={() => setCardView('inner')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono font-bold tracking-wider uppercase transition-colors ${
                        cardView === 'inner'
                          ? 'bg-tko-lemon text-tko-foil'
                          : 'text-tko-muted hover:text-tko-foil'
                      }`}
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>展開內頁 INNER · 200×80mm</span>
                    </button>
                  </div>
                </div>

                {/* Interactive Authentic Card Stage (both images pre-mounted for instant toggle) */}
                <div
                  id="flip-invitation-card"
                  role="button"
                  tabIndex={0}
                  onClick={toggleCard}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleCard();
                    }
                  }}
                  aria-label="點擊切換 2027 實體邀請卡封面與展開內頁"
                  className="group relative cursor-pointer focus:outline-none"
                >
                  <div
                    className={`relative mx-auto max-w-[460px] lg:ml-auto lg:mr-0 transition-all duration-500 animate-fade-in ${
                      cardView === 'front' ? 'block' : 'hidden'
                    }`}
                  >
                    {/* Soft paper stack depth behind folded invitation */}
                    <div className="absolute -inset-1 bg-tko-lemon/40 translate-x-2 translate-y-2 transition-transform duration-300 group-hover:translate-x-3 group-hover:translate-y-3" />
                    <div className="relative bg-white invitation-shadow overflow-hidden border border-tko-foil/10 transition-transform duration-300 group-hover:-translate-y-1">
                      <img
                        src={cardFrontUrl}
                        alt="2027 Taiwan Kendama Open 實體邀請卡封面（110×80mm 一摺成品）"
                        className="w-full h-auto block select-none"
                        draggable={false}
                      />
                      {/* Subtle hover prompt */}
                      <div className="absolute top-3 right-3 bg-tko-foil/90 text-tko-lemon px-2.5 py-1 text-[10px] font-mono font-bold tracking-widest uppercase inline-flex items-center gap-1.5 opacity-90 group-hover:bg-tko-amber group-hover:text-white transition-colors">
                        <Maximize2 className="w-3 h-3" />
                        <span>點擊展開內頁</span>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`relative w-full transition-all duration-500 animate-fade-in ${
                      cardView === 'inner' ? 'block' : 'hidden'
                    }`}
                  >
                    <div className="relative bg-tko-lemon invitation-shadow overflow-hidden border border-tko-foil/12 transition-transform duration-300 group-hover:-translate-y-1">
                      <img
                        src={cardInnerUrl}
                        alt="2027 Taiwan Kendama Open 實體邀請卡展開內頁（200×80mm 完整活動資訊）"
                        className="w-full h-auto block select-none"
                        draggable={false}
                      />
                      {/* Realistic center fold crease (壓一線一摺 at 110mm / 55%) */}
                      <div
                        className="absolute inset-y-0 left-[55%] w-[2px] pointer-events-none"
                        style={{
                          background:
                            'linear-gradient(90deg, rgba(35,31,32,0.14) 0%, rgba(255,255,255,0.45) 50%, rgba(35,31,32,0.06) 100%)',
                        }}
                      />
                      <div className="absolute top-2.5 right-2.5 bg-tko-foil/85 text-tko-lemon px-2.5 py-1 text-[10px] font-mono font-bold tracking-widest uppercase opacity-90 group-hover:bg-tko-amber group-hover:text-white transition-colors">
                        <span>點擊摺回封面</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Spec Caption echoing print colophon from 2027TKO_給檔CS5.ai */}
                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] font-mono text-tko-muted">
                  <span className="tracking-wider uppercase">
                    {cardView === 'front'
                      ? 'OUTER · 燙黑 + 合版印刷（美雪象牙紙 270g）'
                      : 'INNER SPREAD · 壓一線一摺完整展開'}
                  </span>
                  <button
                    type="button"
                    onClick={toggleCard}
                    className="font-bold tracking-wider text-tko-foil hover:text-tko-amber transition-colors"
                  >
                    {cardView === 'front' ? '展開內頁 →' : '← 摺回封面'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sunlit Lemon Key Info Strip */}
      <div className="relative z-10 bg-tko-lemon border-t border-tko-foil/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-tko-foil/15">
            <div className="py-5 pr-4 lg:px-6 first:lg:pl-0">
              <div className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-tko-amber-dark">
                DATE · 活動日期
              </div>
              <div className="font-heading font-bold text-lg sm:text-xl text-tko-foil tracking-wide mt-1">
                2027.03.27 — 03.28
              </div>
            </div>

            <div className="py-5 pl-4 lg:px-6">
              <div className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-tko-amber-dark">
                LOCATION · 地點
              </div>
              <div className="font-heading font-bold text-lg sm:text-xl text-tko-foil tracking-wide mt-1">
                KAOHSIUNG, TAIWAN 高雄
              </div>
            </div>

            <div className="py-5 pr-4 lg:px-6">
              <div className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-tko-amber-dark">
                ORGANIZER · 主辦單位
              </div>
              <div className="font-heading font-bold text-lg sm:text-xl text-tko-foil tracking-wide mt-1">
                SOUTH KENDAMA
              </div>
            </div>

            <div className="py-5 pl-4 lg:px-6 flex items-center justify-between">
              <div>
                <div className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-tko-amber-dark">
                  CO-ORGANIZER · 協辦單位
                </div>
                <div className="font-heading font-bold text-lg sm:text-xl text-tko-foil tracking-wide mt-1">
                  CENTRAL KENDAMA
                </div>
              </div>
              <a
                href="#details"
                onClick={(e) => scrollToSection(e, 'details')}
                className="hidden sm:flex w-10 h-10 items-center justify-center rounded-full border border-tko-foil/20 text-tko-foil hover:bg-tko-foil hover:text-tko-lemon transition-colors"
                aria-label="向下瀏覽活動內容"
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