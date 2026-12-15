import React, { useState } from 'react';
import { Check, GraduationCap, Info } from 'lucide-react';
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
    <section
      id="registration"
      className="py-24 md:py-28 bg-tko-paper paper-grain relative scroll-mt-20 border-y border-tko-foil/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 mb-12 border-b border-tko-foil/12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs font-bold tracking-[0.22em] text-tko-amber uppercase">
                02 / REGISTRATION
              </span>
              <span className="h-[1px] w-8 bg-tko-foil/20" />
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold text-tko-foil tracking-tight leading-none">
              {isEn ? 'Registration' : '報名資訊'}
            </h2>
          </div>
          <p className="text-tko-muted text-base sm:text-lg max-w-xl leading-relaxed">
            {isEn
              ? 'Online registration opens in early January. Select a pass tier and toggle student status to preview your fee and create your official IG Story Pass.'
              : '預計一月初開放線上報名。點選下方方案並切換學生身份，立即試算費用並生成你的專屬 IG 限動參賽預覽卡！'}
          </p>
        </div>

        {/* Student Discount Toggle + Live Fee Estimator Bar */}
        <div className="mb-12 max-w-6xl mx-auto bg-white border border-tko-foil/15 p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 paper-shadow">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-tko-lemon border border-tko-foil/15 flex items-center justify-center shrink-0 text-tko-foil">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-tko-amber">
                {isEn ? 'STUDENT DISCOUNT' : 'STUDENT DISCOUNT · 學生專屬優惠'}
              </div>
              <p className="text-tko-ink text-sm sm:text-base font-medium mt-0.5">
                {isEn ? (
                  <>
                    Present a valid student ID at venue check-in for{' '}
                    <strong className="text-tko-amber-dark">NT$500 OFF</strong> any pass
                  </>
                ) : (
                  <>
                    持有效學生證現場簽到核驗，所有方案現折{' '}
                    <strong className="text-tko-amber-dark">NT$500</strong>
                  </>
                )}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 w-full md:w-auto justify-between md:justify-end">
            <button
              id="student-discount-toggle"
              type="button"
              role="switch"
              aria-checked={isStudent}
              onClick={() => setIsStudent((prev) => !prev)}
              className={`inline-flex items-center gap-3 px-4 py-2.5 border font-bold text-sm transition-all ${
                isStudent
                  ? 'bg-tko-foil text-tko-lemon border-tko-foil'
                  : 'bg-tko-ivory text-tko-foil border-tko-foil/20 hover:border-tko-foil'
              }`}
            >
              <span
                className={`w-9 h-5 rounded-full relative transition-colors ${
                  isStudent ? 'bg-tko-lemon' : 'bg-tko-foil/20'
                }`}
              >
                <span
                  className={`absolute top-0.5 w-4 h-4 rounded-full transition-all ${
                    isStudent ? 'right-0.5 bg-tko-foil' : 'left-0.5 bg-white'
                  }`}
                />
              </span>
              <span>
                {isStudent
                  ? isEn
                    ? 'Student Discount Applied (-NT$500)'
                    : '已套用學生折抵 (-NT$500)'
                  : isEn
                    ? 'I Have a Valid Student ID'
                    : '我有有效學生證'}
              </span>
            </button>

            <div className="text-right font-mono">
              <div className="text-[10px] uppercase tracking-widest text-tko-muted">
                {isEn ? `Selected: ${selectedPass.nameEn}` : `已選：${selectedPass.name}`}
              </div>
              <div className="text-lg font-bold text-tko-foil">
                {computedPrice !== null ? (
                  <>
                    {isStudent && (
                      <span className="line-through text-tko-muted text-sm mr-2">
                        NT${selectedPass.basePrice?.toLocaleString()}
                      </span>
                    )}
                    <span className="text-tko-amber-dark">
                      NT${computedPrice.toLocaleString()}
                    </span>
                  </>
                ) : (
                  <span className="text-tko-amber-dark">
                    TBD{' '}
                    {isStudent
                      ? isEn
                        ? '(-NT$500 Student)'
                        : '(學生再折 $500)'
                      : ''}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 3 Event Pass Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 max-w-6xl mx-auto items-stretch">
          {PASS_OPTIONS.map((pass) => {
            const isSelected = selectedPassId === pass.id;
            const cardPrice =
              pass.basePrice !== null
                ? Math.max(0, pass.basePrice - (isStudent ? STUDENT_DISCOUNT : 0))
                : null;
            const passName = isEn ? pass.nameEn : pass.name;
            const passSubtitle = isEn ? pass.subtitleEn : pass.subtitle;
            const passPerks = isEn ? pass.perksEn : pass.perks;

            const containerClass = pass.highlight
              ? `bg-tko-lemon border-2 ${
                  isSelected ? 'border-tko-foil ring-4 ring-tko-amber/35' : 'border-tko-foil'
                } p-8 flex flex-col justify-between relative lg:-translate-y-3 invitation-shadow`
              : pass.dark
                ? `foil-surface text-tko-ivory border-2 ${
                    isSelected ? 'border-tko-lemon ring-4 ring-tko-lemon/30' : 'border-tko-foil'
                  } p-8 flex flex-col justify-between paper-shadow hover:-translate-y-1 transition-all duration-300`
                : `bg-white border-2 ${
                    isSelected ? 'border-tko-foil ring-4 ring-tko-lemon/60' : 'border-tko-foil/15'
                  } p-8 flex flex-col justify-between paper-shadow hover:-translate-y-1 transition-all duration-300`;

            return (
              <div
                key={pass.id}
                onClick={() => setSelectedPassId(pass.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedPassId(pass.id);
                  }
                }}
                className={`${containerClass} cursor-pointer text-left`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <span
                      className={`font-mono text-[11px] font-bold tracking-[0.16em] uppercase whitespace-nowrap ${
                        pass.highlight
                          ? 'text-tko-amber-dark'
                          : pass.dark
                            ? 'text-tko-lemon'
                            : 'text-tko-muted'
                      }`}
                    >
                      {pass.code} · {pass.tierEn}
                    </span>

                    {pass.highlight ? (
                      <span className="bg-tko-foil text-tko-lemon text-[10px] font-mono font-bold px-2.5 py-1 uppercase tracking-widest whitespace-nowrap shrink-0">
                        Most Popular
                      </span>
                    ) : (
                      <TkoBrandLogo
                        className={`h-3.5 w-auto shrink-0 ${
                          pass.dark ? 'text-tko-lemon' : 'text-tko-foil/40'
                        }`}
                      />
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3
                      className={`text-2xl font-bold ${
                        pass.dark ? 'text-white' : 'text-tko-foil'
                      }`}
                    >
                      {passName}
                    </h3>
                    {isSelected && (
                      <span
                        className={`font-mono text-[10px] font-bold px-2 py-0.5 uppercase tracking-wider shrink-0 ${
                          pass.dark
                            ? 'bg-tko-lemon text-tko-foil'
                            : 'bg-tko-foil text-tko-lemon'
                        }`}
                      >
                        SELECTED
                      </span>
                    )}
                  </div>

                  {cardPrice !== null ? (
                    <div className="flex items-baseline gap-2 mb-1">
                      <span
                        className={`font-mono text-sm font-bold ${
                          pass.dark ? 'text-white/60' : 'text-tko-muted'
                        }`}
                      >
                        NT$
                      </span>
                      <span
                        className={`font-display font-bold text-5xl tracking-tight ${
                          pass.dark ? 'text-tko-lemon' : 'text-tko-foil'
                        }`}
                      >
                        {cardPrice.toLocaleString()}
                      </span>
                      {isStudent && pass.basePrice !== null && (
                        <span className="font-mono text-sm line-through text-tko-muted">
                          NT${pass.basePrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                  ) : (
                    <div
                      className={`font-display font-bold text-5xl tracking-tight mb-1 ${
                        pass.dark ? 'text-tko-lemon' : 'text-tko-foil'
                      }`}
                    >
                      Coming Soon
                    </div>
                  )}

                  <p
                    className={`text-xs font-mono uppercase tracking-wider mb-6 ${
                      pass.highlight
                        ? 'text-tko-amber-dark'
                        : pass.dark
                          ? 'text-tko-ivory/60'
                          : 'text-tko-muted'
                    }`}
                  >
                    {isStudent && cardPrice === null
                      ? isEn
                        ? `${passSubtitle} (-NT$500 Student)`
                        : `${passSubtitle}（學生再折 NT$500）`
                      : passSubtitle}
                  </p>

                  <div className={`${pass.dark ? 'ticket-divider-light' : 'ticket-divider'} mb-6`} />

                  <ul className="space-y-4 mb-8">
                    {passPerks.map((perk) => (
                      <li key={perk} className="flex items-start gap-3">
                        <Check
                          className={`w-5 h-5 shrink-0 mt-0.5 ${
                            pass.highlight
                              ? 'text-tko-foil'
                              : pass.dark
                                ? 'text-tko-lemon'
                                : 'text-tko-amber'
                          }`}
                        />
                        <span
                          className={`text-base ${
                            pass.highlight
                              ? 'text-tko-foil font-medium'
                              : pass.dark
                                ? 'text-tko-ivory/90'
                                : 'text-tko-ink'
                          }`}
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
                  className={`w-full py-4 font-bold text-sm uppercase tracking-[0.16em] transition-colors ${
                    pass.highlight
                      ? 'bg-tko-foil text-tko-lemon hover:bg-tko-amber hover:text-white'
                      : pass.dark
                        ? 'bg-tko-lemon text-tko-foil hover:bg-tko-amber hover:text-white'
                        : 'bg-tko-ivory text-tko-foil border border-tko-foil/25 hover:bg-tko-foil hover:text-tko-lemon'
                  }`}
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

        {/* Registration Footnotes */}
        <div className="mt-8 max-w-4xl mx-auto flex items-start gap-3 text-sm text-tko-muted px-2">
          <Info className="w-4 h-4 text-tko-amber shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            {isEn
              ? 'Registration Notes: Players may only enter one tier among Novice, Beginner, Advanced, and Challenge. If Freestyle PRO has fewer than 8 entrants, PRO will be merged into Freestyle Open. Official online registration opens in early January.'
              : '各組別報名須知：新手、初階、進階、挑戰組不可重複報名。Freestyle PRO 組如人數不足 8 位，則取消 PRO 組，並編列進公開組一起比賽。正式線上報名預計一月初於本頁開放。'}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Registration;