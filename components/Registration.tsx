import React from 'react';
import { Check, GraduationCap, Info } from 'lucide-react';
import { TkoBrandLogo } from './BrandMotifs';

const Registration: React.FC = () => {
  return (
    <section
      id="registration"
      className="py-24 md:py-28 bg-tko-paper paper-grain relative scroll-mt-20 border-y border-tko-foil/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 mb-16 border-b border-tko-foil/12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs font-bold tracking-[0.22em] text-tko-amber uppercase">
                02 / REGISTRATION
              </span>
              <span className="h-[1px] w-8 bg-tko-foil/20" />
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold text-tko-foil tracking-tight leading-none">
              報名資訊
            </h2>
          </div>
          <p className="text-tko-muted text-base sm:text-lg max-w-xl leading-relaxed">
            預計一月初開放 Google 表單線上報名。學生憑有效學生證報名並於現場簽到出示，即享專屬優惠折扣。
          </p>
        </div>

        {/* 3 Printed Event Pass Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 max-w-6xl mx-auto items-stretch">
          {/* Pass 01: Standard Entry (Ivory White Paper) */}
          <div className="bg-white border border-tko-foil/15 p-8 flex flex-col justify-between paper-shadow hover:-translate-y-1 transition-transform duration-300">
            <div>
              <div className="flex items-center justify-between gap-3 mb-6">
                <span className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-tko-muted">
                  PASS 01 · ENTRY LEVEL
                </span>
                <TkoBrandLogo className="h-3.5 w-auto text-tko-foil/40 shrink-0" />
              </div>

              <h3 className="text-2xl font-bold text-tko-foil mb-2">
                純報名比賽
              </h3>
              <div className="flex items-baseline gap-1.5 mb-1">
                <span className="font-mono text-sm font-bold text-tko-muted">
                  NT$
                </span>
                <span className="font-display font-bold text-5xl tracking-tight text-tko-foil">
                  1,500
                </span>
              </div>
              <p className="text-xs font-mono uppercase tracking-wider text-tko-muted mb-6">
                Standard Competitor Pass
              </p>

              <div className="ticket-divider mb-6" />

              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-tko-amber shrink-0 mt-0.5" />
                  <span className="text-tko-ink text-base">2027 正式參賽資格</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-tko-amber shrink-0 mt-0.5" />
                  <span className="text-tko-ink text-base">2027 主視覺活動貼紙</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-tko-amber shrink-0 mt-0.5" />
                  <span className="text-tko-ink text-base">精美周邊小物</span>
                </li>
              </ul>
            </div>

            <button
              id="register-btn-entry"
              type="button"
              disabled
              className="w-full py-4 bg-tko-ivory text-tko-foil border border-tko-foil/20 font-bold text-sm uppercase tracking-[0.18em] cursor-not-allowed opacity-85"
            >
              即將開放 · Coming Soon
            </button>
          </div>

          {/* Pass 02: Value Pack (Highlighted Sunlit Lemon Pass) */}
          <div className="bg-tko-lemon border-2 border-tko-foil p-8 flex flex-col justify-between relative lg:-translate-y-3 invitation-shadow">
            <div>
              <div className="flex items-center justify-between gap-2 mb-6">
                <span className="font-mono text-[11px] font-bold tracking-[0.14em] uppercase text-tko-amber-dark whitespace-nowrap">
                  PASS 02 · VALUE PACK
                </span>
                <span className="bg-tko-foil text-tko-lemon text-[10px] font-mono font-bold px-2.5 py-1 uppercase tracking-widest whitespace-nowrap shrink-0">
                  Most Popular
                </span>
              </div>

              <h3 className="text-2xl font-bold text-tko-foil mb-2">
                比賽 + 毛巾 / 衣服
              </h3>
              <div className="font-display font-bold text-5xl tracking-tight text-tko-foil mb-1">
                Coming Soon
              </div>
              <p className="text-xs font-mono uppercase tracking-wider text-tko-amber-dark mb-6">
                Price TBD · 售價即將公佈
              </p>

              <div className="ticket-divider mb-6" />

              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-tko-foil shrink-0 mt-0.5" />
                  <span className="text-tko-foil font-medium text-base">
                    包含所有基本方案內容
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-tko-foil shrink-0 mt-0.5" />
                  <span className="text-tko-foil font-medium text-base">
                    TKO 2027 限定運動毛巾
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-tko-foil shrink-0 mt-0.5" />
                  <span className="text-tko-foil font-medium text-base">
                    或 紀念 T-shirt（二擇一）
                  </span>
                </li>
              </ul>
            </div>

            <button
              id="register-btn-value"
              type="button"
              disabled
              className="w-full py-4 bg-tko-foil text-tko-lemon font-bold text-sm uppercase tracking-[0.18em] cursor-not-allowed"
            >
              即將開放 · Coming Soon
            </button>
          </div>

          {/* Pass 03: Full Gear (Black Foil Obsidian Pass) */}
          <div className="foil-surface text-tko-ivory border border-tko-foil p-8 flex flex-col justify-between paper-shadow hover:-translate-y-1 transition-transform duration-300">
            <div>
              <div className="flex items-center justify-between gap-3 mb-6">
                <span className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-tko-lemon">
                  PASS 03 · FULL GEAR
                </span>
                <TkoBrandLogo className="h-3.5 w-auto text-tko-lemon shrink-0" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-2">大全配</h3>
              <div className="font-display font-bold text-5xl tracking-tight text-tko-lemon mb-1">
                Coming Soon
              </div>
              <p className="text-xs font-mono uppercase tracking-wider text-tko-ivory/60 mb-6">
                Price TBD · 完整賽事收藏
              </p>

              <div className="ticket-divider-light mb-6" />

              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-tko-lemon shrink-0 mt-0.5" />
                  <span className="text-tko-ivory/90 text-base">
                    包含所有基本方案內容
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-tko-lemon shrink-0 mt-0.5" />
                  <span className="text-tko-ivory/90 text-base">
                    TKO 2027 限定運動毛巾
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-tko-lemon shrink-0 mt-0.5" />
                  <span className="text-tko-ivory/90 text-base">
                    TKO 2027 紀念 T-shirt
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-tko-amber shrink-0 mt-0.5" />
                  <span className="text-tko-ivory/90 text-base">
                    最完整的 2027 賽事紀念套組
                  </span>
                </li>
              </ul>
            </div>

            <button
              id="register-btn-full"
              type="button"
              disabled
              className="w-full py-4 bg-white/10 text-tko-ivory border border-white/15 font-bold text-sm uppercase tracking-[0.18em] cursor-not-allowed"
            >
              即將開放 · Coming Soon
            </button>
          </div>
        </div>

        {/* Student Discount Editorial Ticket Strip */}
        <div className="mt-14 max-w-4xl mx-auto bg-white border border-tko-foil/15 p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 paper-shadow">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 bg-tko-lemon border border-tko-foil/15 flex items-center justify-center shrink-0 text-tko-foil">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-tko-amber">
                STUDENT DISCOUNT · 學生專屬優惠
              </div>
              <p className="text-tko-ink text-base sm:text-lg font-medium mt-0.5">
                持有效學生證報名可折抵{' '}
                <span className="font-heading font-extrabold text-tko-amber-dark text-xl">
                  NT$500
                </span>
                <span className="text-tko-muted text-sm sm:text-base ml-1">
                  （比賽當天簽到時須出示學生證核驗）
                </span>
              </p>
            </div>
          </div>
          <span className="font-mono text-xs font-bold uppercase tracking-widest px-3 py-1.5 bg-tko-ivory border border-tko-foil/12 text-tko-foil shrink-0">
            -NT$500 OFF
          </span>
        </div>

        {/* Registration Footnotes */}
        <div className="mt-8 max-w-4xl mx-auto flex items-start gap-3 text-sm text-tko-muted px-2">
          <Info className="w-4 h-4 text-tko-amber shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            各組別報名須知：新手、初階、進階、挑戰組不可重複報名。Freestyle PRO 組如人數不足 8 位，則取消 PRO 組，並編列進公開組一起比賽。
          </p>
        </div>
      </div>
    </section>
  );
};

export default Registration;