import React, { useState } from 'react';
import { ArrowRight, MapPin, RotateCw, ChevronDown } from 'lucide-react';
import {
  KendamaMarkIcon,
  KineticSwooshMark,
  StripedSunDiscs,
  ConcentricRipples,
} from './BrandMotifs';

const Hero: React.FC = () => {
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="top"
      className="relative min-h-[760px] lg:min-h-[min(100vh,920px)] flex flex-col justify-between overflow-hidden bg-tko-ivory paper-grain pt-20"
    >
      {/* Signature 2027 Background: Concentric Striped Sun Discs radiating from top */}
      <div className="absolute top-0 left-0 right-0 h-[280px] sm:h-[380px] lg:h-[620px] pointer-events-none z-0 overflow-hidden opacity-35 sm:opacity-55 lg:opacity-80">
        <div className="w-full max-w-[1160px] mx-auto h-full translate-x-0 lg:translate-x-[12%]">
          <StripedSunDiscs idPrefix="hero-bg-discs" className="w-full h-full" />
        </div>
        {/* Soft fade into ivory paper */}
        <div className="absolute inset-x-0 bottom-0 h-36 lg:h-44 bg-gradient-to-t from-tko-ivory via-tko-ivory/80 to-transparent" />
      </div>

      {/* Main Editorial Hero Content */}
      <div className="relative z-10 flex-grow flex items-center">
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Column: 2027 Editorial Typography & CTA */}
            <div className="lg:col-span-7 animate-fade-slide-up">
              {/* Invitation Eyebrow */}
              <div className="flex items-center gap-3 mb-6">
                <span className="font-heading font-bold text-sm md:text-base tracking-[0.26em] uppercase text-tko-amber-dark">
                  YOU&apos;RE INVITED
                </span>
                <span className="h-[1px] w-10 bg-tko-foil/25" />
                <span className="font-mono text-xs tracking-widest text-tko-muted uppercase">
                  2027 臺灣劍玉公開賽
                </span>
              </div>

              {/* Monumental 2027 Title Lockup matching the flyer's thin 2027 + heavy foil TAIWAN + amber KENDAMA OPEN */}
              <h1 className="mb-6">
                <span className="block font-display font-extralight text-6xl sm:text-7xl md:text-8xl tracking-[-0.02em] leading-[0.88] text-tko-foil">
                  2027
                </span>
                <span className="block font-heading font-extrabold text-6xl sm:text-7xl md:text-[5.75rem] tracking-[-0.03em] leading-[0.9] text-tko-foil foil-text-sheen mt-1">
                  TAIWAN
                </span>
                <span className="block font-heading font-bold text-4xl sm:text-5xl md:text-6xl tracking-[0.04em] leading-[1.02] text-tko-amber mt-1">
                  KENDAMA OPEN
                </span>
              </h1>

              {/* Editorial Invitation Subcopy */}
              <div className="mb-8 pb-8 border-b border-tko-foil/12">
                <div className="font-editorial font-light text-2xl sm:text-3xl tracking-[0.22em] text-tko-foil/80 uppercase mb-3">
                  COME JOIN US
                </div>
                <p className="text-tko-muted text-base md:text-lg leading-relaxed max-w-xl">
                  2027 年 3 月 27 日至 28 日，齊聚高雄。從速度賽、指定賽、Ken Game 到 Freestyle Battle，邀請全台與海內外玩家共襄盛舉。
                </p>
              </div>

              {/* Primary & Secondary Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  id="hero-register-cta"
                  href="#registration"
                  onClick={(e) => scrollToSection(e, 'registration')}
                  className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-tko-foil text-tko-lemon font-bold text-base tracking-[0.16em] uppercase hover:bg-tko-amber hover:text-white transition-all duration-200 shadow-[0_10px_24px_-12px_rgba(17,17,14,0.45)]"
                >
                  <span>立即報名 Register</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>

                <a
                  id="hero-rules-cta"
                  href="#rules"
                  onClick={(e) => scrollToSection(e, 'rules')}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/85 backdrop-blur-sm border border-tko-foil/25 text-tko-foil font-bold text-base tracking-[0.16em] uppercase hover:border-tko-foil hover:bg-tko-lemon/40 transition-all duration-200"
                >
                  <span>查看賽制 Rules</span>
                </a>
              </div>
            </div>

            {/* Right Column: Interactive Physical Invitation Card Replica (80x110mm ratio) */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
              <div className="w-full max-w-[330px] sm:max-w-[360px]">
                {/* Interactive 3D Card Container */}
                <div
                  className="perspective-1200 cursor-pointer group"
                  onClick={() => setIsCardFlipped((prev) => !prev)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setIsCardFlipped((prev) => !prev);
                    }
                  }}
                  aria-label="點擊翻轉查看 2027 實體邀請卡正面與內頁"
                >
                  <div
                    className={`relative w-full aspect-[80/114] card-3d-inner ${
                      isCardFlipped ? 'is-flipped' : ''
                    }`}
                  >
                    {/* ================= FRONT COVER (正面 燙黑) ================= */}
                    <div className="absolute inset-0 card-face bg-white invitation-shadow overflow-hidden flex flex-col justify-between">
                      {/* Upper Ivory & Striped Sun Discs Area */}
                      <div className="relative flex-grow overflow-hidden bg-tko-ivory">
                        {/* Layered Striped Sun Discs */}
                        <div className="absolute inset-x-0 top-0 h-[86%] pointer-events-none">
                          <StripedSunDiscs
                            idPrefix="card-front-discs"
                            compact
                            className="w-full h-full"
                          />
                        </div>

                        {/* Vertical Left-Aligned Foil Wordmark exactly like IMG_4443 */}
                        <div className="relative z-10 h-full flex flex-col justify-end p-5 pb-6">
                          <div className="flex flex-col items-start">
                            {/* Ultra-thin horizontal 2027 sitting right above vertical TAIWAN */}
                            <span className="font-display font-extralight text-[42px] leading-[0.82] tracking-[-0.03em] text-tko-foil ml-0.5 mb-2">
                              2027
                            </span>
                            <div className="flex items-start gap-1">
                              <span className="writing-vertical-rl font-heading font-bold text-[19px] tracking-[0.05em] leading-none text-tko-amber pt-0.5">
                                KENDAMA OPEN
                              </span>
                              <span className="writing-vertical-rl font-heading font-extrabold text-[44px] tracking-[-0.02em] leading-[0.88] text-tko-foil">
                                TAIWAN
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Bottom Lemon Yellow Invitation Strip */}
                      <div className="relative bg-tko-lemon px-4 pt-3 pb-3.5 overflow-hidden border-t border-tko-foil/5">
                        {/* Top-right geometric Kendama mark */}
                        <div className="flex justify-end mb-0.5">
                          <KendamaMarkIcon className="h-3 w-auto text-tko-foil" />
                        </div>

                        {/* Sweeping White Kinetic Swoosh + Amber YOU'RE INVITED */}
                        <div className="relative flex items-end justify-between gap-2">
                          <KineticSwooshMark className="w-36 h-9 text-white/95 -ml-2 -mb-1 shrink-0" />
                          <span className="relative z-10 font-heading font-bold text-lg sm:text-xl tracking-[0.04em] text-tko-amber leading-none whitespace-nowrap">
                            YOU&apos;RE INVITED
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* ================= INNER SPREAD (內面 活動邀請資訊) ================= */}
                    <div className="absolute inset-0 card-face card-face-back bg-tko-lemon invitation-shadow overflow-hidden p-5 sm:p-6 flex flex-col justify-between">
                      {/* Soft Concentric Glowing Ripples */}
                      <ConcentricRipples
                        tone="on-lemon"
                        className="absolute -right-24 top-1/2 -translate-y-1/2 w-[380px] h-[380px] animate-ripple-breath"
                      />

                      {/* Subtle Print Fold Line (壓線) */}
                      <div className="absolute inset-x-0 top-1/2 h-[1px] bg-tko-foil/10 pointer-events-none" />

                      {/* Top Row: Left icon + Right vertical title */}
                      <div className="relative z-10 flex justify-between items-start">
                        <div className="flex flex-col gap-3">
                          <KendamaMarkIcon className="h-3.5 w-auto text-tko-foil" />
                          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-tko-amber-dark font-bold">
                            OFFICIAL INVITATION
                          </span>
                        </div>

                        <div className="flex items-start gap-1.5">
                          <div className="flex flex-col items-end">
                            <span className="writing-vertical-rl font-heading font-bold text-sm tracking-[0.08em] text-tko-amber leading-none">
                              KENDAMA OPEN
                            </span>
                            <span className="writing-vertical-rl text-[11px] font-bold tracking-[0.18em] text-tko-foil/80 mt-1.5">
                              2027 臺灣劍玉公開賽
                            </span>
                          </div>
                          <span className="writing-vertical-rl font-heading font-extrabold text-4xl tracking-[-0.02em] leading-[0.85] text-tko-foil">
                            TAIWAN
                          </span>
                        </div>
                      </div>

                      {/* Middle: COME JOIN US + KAOHSIUNG */}
                      <div className="relative z-10 my-2">
                        <div className="font-editorial font-light text-2xl sm:text-3xl tracking-[0.16em] text-white leading-tight">
                          COME JOIN US
                        </div>
                        <div className="flex items-center gap-2 mt-2 text-tko-amber-dark">
                          <MapPin className="w-4 h-4 shrink-0" />
                          <span className="font-heading font-bold text-sm tracking-[0.18em] uppercase">
                            KAOHSIUNG · TAIWAN
                          </span>
                        </div>
                      </div>

                      {/* Bottom Row: Organizers + Big 3 / MARCH 27/28 + Black Kinetic Swoosh */}
                      <div className="relative z-10 flex items-end justify-between gap-3 pt-4 border-t border-tko-amber/25">
                        <div className="space-y-3">
                          <div className="text-[10px] font-heading font-bold tracking-[0.14em] uppercase text-tko-amber-dark leading-snug">
                            <div>ORGANIZER</div>
                            <div className="text-tko-foil text-xs">SOUTH KENDAMA</div>
                            <div className="mt-1.5">CO-ORGANIZER</div>
                            <div className="text-tko-foil text-xs">CENTRAL KENDAMA</div>
                          </div>

                          {/* Giant White 3 + Amber MARCH 27/28 */}
                          <div className="flex items-center gap-2 pt-1">
                            <span className="font-display font-bold text-6xl leading-[0.78] text-white select-none">
                              3
                            </span>
                            <div className="flex flex-col leading-none">
                              <span className="font-heading font-bold text-sm tracking-[0.12em] text-tko-amber-dark uppercase">
                                MARCH
                              </span>
                              <span className="font-display font-bold text-2xl text-tko-foil tracking-tight mt-0.5">
                                27 / 28
                              </span>
                            </div>
                          </div>
                        </div>

                        <KineticSwooshMark
                          orientation="vertical"
                          className="h-28 w-auto text-tko-foil shrink-0"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Flip Card Helper Control */}
                <div className="mt-4 flex items-center justify-between px-1">
                  <span className="font-mono text-[11px] tracking-widest uppercase text-tko-muted">
                    {isCardFlipped ? 'INNER · 活動內頁' : 'COVER · 正面燙黑'}
                  </span>
                  <button
                    id="flip-invitation-card"
                    type="button"
                    onClick={() => setIsCardFlipped((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-tko-foil hover:text-tko-amber transition-colors"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>{isCardFlipped ? '翻回封面' : '翻閱邀請卡'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sunlit Lemon Key Info Strip (Directly echoing the front card's bottom yellow band) */}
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