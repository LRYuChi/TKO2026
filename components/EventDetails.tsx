import React from 'react';
import { Target, Zap, Crown, Flame, Award, Users, ArrowUpRight } from 'lucide-react';
import { ConcentricRipples, KineticSwooshMark } from './BrandMotifs';

const EventDetails: React.FC = () => {
  const categories = [
    {
      num: '01',
      title: '速度賽',
      en: 'SPEED',
      desc: '考驗基礎招式的精準度與節奏，與時間競速的極限對決。',
      groups: ['新手組', '初階組'],
      icon: <Zap className="w-5 h-5" />,
      badgeBg: 'bg-tko-lemon text-tko-foil',
    },
    {
      num: '02',
      title: '指定賽',
      en: 'DESIGNATED',
      desc: '1 對 1 指定招式對戰，考驗臨場穩定性與成功率。',
      groups: ['新手組', '初階組', '進階組', '挑戰組'],
      icon: <Target className="w-5 h-5" />,
      badgeBg: 'bg-tko-amber text-white',
    },
    {
      num: '03',
      title: 'Ken Game',
      en: 'OPEN BATTLE',
      desc: '策略、心理戰與招式庫深度的正面較量。',
      groups: ['公開賽'],
      icon: <Crown className="w-5 h-5" />,
      badgeBg: 'bg-tko-foil text-tko-lemon',
    },
    {
      num: '04',
      title: 'Freestyle',
      en: 'FREESTYLE BATTLE',
      desc: '個人風格、流暢度、難度與創意的極致展現。',
      groups: ['公開組', 'PRO組'],
      icon: <Flame className="w-5 h-5" />,
      badgeBg: 'bg-tko-paper text-tko-foil border border-tko-foil/15',
    },
  ];

  const awards = [
    { num: '01', title: '最佳創意獎', desc: '剛剛那是什麼招？我怎麼沒看過！？' },
    { num: '02', title: '最佳 FLOW 獎', desc: '做招不卡卡，動作最流暢。' },
    { num: '03', title: '最佳大招獎', desc: '誰成的大招嚇到你？' },
    { num: '04', title: '最佳風格獎', desc: '動作、招式散發出的獨有風格。' },
  ];

  const skillTiers = [
    {
      level: 'LV.01',
      name: '新手組',
      desc: '練劍未滿一年，基本招建立中。',
      accent: 'bg-tko-lemon',
    },
    {
      level: 'LV.02',
      name: '初階組',
      desc: '穩定基本招，偶爾嘗試連招。',
      accent: 'bg-tko-lemon-deep',
    },
    {
      level: 'LV.03',
      name: '進階組',
      desc: '穩定連招，擁有中高難度招式。',
      accent: 'bg-tko-amber',
    },
    {
      level: 'LV.04',
      name: '挑戰組',
      desc: '具高難度連招與創意招式，有比賽經驗。',
      accent: 'bg-tko-foil',
    },
  ];

  return (
    <section
      id="details"
      className="py-24 md:py-28 bg-tko-ivory paper-grain relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header — Editorial Print Index */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 mb-14 border-b border-tko-foil/12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs font-bold tracking-[0.22em] text-tko-amber uppercase">
                01 / EVENT CATEGORIES
              </span>
              <span className="h-[1px] w-8 bg-tko-foil/20" />
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold text-tko-foil tracking-tight leading-none">
              活動內容
            </h2>
          </div>
          <p className="text-tko-muted text-base sm:text-lg max-w-xl leading-relaxed">
            本次賽事涵蓋四大競技項目，無論是剛踏入劍玉世界的新手，或是身經百戰的資深好手，都有屬於你的對戰舞台。
          </p>
        </div>

        {/* 4 Category Editorial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {categories.map((cat) => (
            <article
              key={cat.num}
              className="group bg-white border border-tko-foil/12 p-7 flex flex-col justify-between paper-shadow hover:-translate-y-1 hover:border-tko-foil/40 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-display font-light text-3xl text-tko-foil/35 group-hover:text-tko-amber transition-colors">
                    {cat.num}
                  </span>
                  <div
                    className={`w-11 h-11 flex items-center justify-center ${cat.badgeBg} transition-transform duration-300 group-hover:scale-105`}
                  >
                    {cat.icon}
                  </div>
                </div>

                <div className="font-mono text-[11px] font-bold tracking-[0.18em] uppercase text-tko-amber mb-1">
                  {cat.en}
                </div>
                <h3 className="text-2xl font-bold text-tko-foil mb-3 tracking-tight">
                  {cat.title}
                </h3>
                <p className="text-sm sm:text-base text-tko-muted leading-relaxed mb-6">
                  {cat.desc}
                </p>
              </div>

              <div className="pt-5 border-t border-tko-foil/10">
                <div className="text-[11px] font-mono uppercase tracking-widest text-tko-muted mb-2.5">
                  開放組別
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.groups.map((g) => (
                    <span
                      key={g}
                      className="px-2.5 py-1 bg-tko-ivory text-tko-ink text-xs font-semibold border border-tko-foil/12"
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Freestyle Audience Choice Awards — Sunlit Lemon 2027 Feature Spread */}
        <div className="relative bg-tko-lemon border border-tko-foil/15 overflow-hidden mb-16 paper-shadow">
          {/* Inner Spread Concentric Glowing Ripples */}
          <ConcentricRipples
            tone="on-lemon"
            className="absolute -right-24 -bottom-24 w-[520px] h-[520px] opacity-85"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
            {/* Left Feature Column */}
            <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-tko-foil/15">
              <div>
                <div className="inline-flex items-center gap-2 bg-tko-foil text-tko-lemon px-3 py-1.5 text-xs font-mono font-bold tracking-[0.2em] uppercase mb-6">
                  <Award className="w-4 h-4" />
                  <span>VOTE LIVE AT VENUE</span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-heading font-extrabold text-tko-foil leading-tight mb-4">
                  Freestyle
                  <span className="block text-tko-amber-dark">觀眾票選特別獎</span>
                </h3>
                <p className="text-tko-ink/85 text-base leading-relaxed">
                  除了專業裁判團的評分外，現場觀眾的喝采也是比賽不可或缺的靈魂。比賽當天掃描現場 QR Code，為最打動你的選手投下關鍵一票。
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-tko-foil/15 flex items-center justify-between">
                <KineticSwooshMark className="w-32 h-8 text-white/90" />
                <span className="font-mono text-xs font-bold tracking-widest uppercase text-tko-amber-dark flex items-center gap-1">
                  4 AWARDS <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            {/* Right 2x2 Award Cards */}
            <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {awards.map((award) => (
                <div
                  key={award.num}
                  className="bg-white/80 backdrop-blur-sm border border-tko-foil/12 p-6 flex flex-col justify-between hover:bg-white transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-display font-light text-2xl text-tko-amber-dark">
                      {award.num}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-tko-foil" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-tko-foil mb-1.5">
                      {award.title}
                    </h4>
                    <p className="text-sm text-tko-muted leading-relaxed">
                      {award.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Trust-Based Grouping Notice — Clean Editorial Guide */}
        <div className="bg-white border border-tko-foil/15 p-8 sm:p-10 paper-shadow">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-tko-foil text-tko-lemon flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-tko-amber block">
                    TRUST SYSTEM
                  </span>
                  <h3 className="text-2xl font-bold text-tko-foil">分組信任制說明</h3>
                </div>
              </div>
              <p className="text-tko-muted text-sm sm:text-base leading-relaxed">
                本賽事採「信任制」分組，請選手嚴肅並仔細評估自身實力。若經主辦認定實力明顯高於報名組別，將進行「一次性勸導」。曾於「南方劍」、「玩野大賽」各組別獲得前三名之選手，請優先考慮報名更高一級組別。
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skillTiers.map((tier) => (
                <div
                  key={tier.level}
                  className="bg-tko-ivory border border-tko-foil/10 p-4 flex items-start gap-3.5"
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${tier.accent} border border-tko-foil/20`}
                  />
                  <div>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="font-bold text-tko-foil text-base">
                        {tier.name}
                      </span>
                      <span className="font-mono text-[11px] text-tko-muted">
                        {tier.level}
                      </span>
                    </div>
                    <p className="text-sm text-tko-muted leading-relaxed">
                      {tier.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventDetails;