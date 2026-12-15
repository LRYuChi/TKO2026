import React, { useState } from 'react';
import { Target, Zap, Flame, Award, Users, ArrowUpRight } from 'lucide-react';
import { ConcentricRipples, TkoBrandLogo } from './BrandMotifs';
import DivisionQuiz from './DivisionQuiz';
import { DIVISIONS, DivisionId } from '../data/eventData';
import { useLanguage } from '../contexts/LanguageContext';

interface EventDetailsProps {
  onApplyDivision: (division: DivisionId, targetSection: 'rules' | 'registration' | 'schedule') => void;
}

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
      icon: <Zap className="w-5 h-5" />,
      badgeBg: 'bg-tko-lemon text-tko-foil',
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
      icon: <Target className="w-5 h-5" />,
      badgeBg: 'bg-tko-amber text-white',
    },
    {
      num: '03',
      title: 'Freestyle',
      en: 'FREESTYLE BATTLE',
      desc: isEn
        ? 'The ultimate showcase of personal style, flow, difficulty, and originality.'
        : '個人風格、流暢度、難度與創意的極致展現。',
      groups: isEn ? ['Open', 'PRO'] : ['公開組', 'PRO組'],
      icon: <Flame className="w-5 h-5" />,
      badgeBg: 'bg-tko-paper text-tko-foil border border-tko-foil/15',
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
      className="py-24 md:py-28 bg-tko-ivory paper-grain relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 mb-14 border-b border-tko-foil/12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs font-bold tracking-[0.22em] text-tko-amber uppercase">
                01 / EVENT CATEGORIES
              </span>
              <span className="h-[1px] w-8 bg-tko-foil/20" />
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold text-tko-foil tracking-tight leading-none">
              {isEn ? 'Event Categories' : '活動內容'}
            </h2>
          </div>
          <p className="text-tko-muted text-base sm:text-lg max-w-xl leading-relaxed">
            {isEn
              ? 'Featuring three signature competitive formats—whether you just picked up your first kendama or have years of battle experience, there is a stage for you.'
              : '本次賽事涵蓋三大競技項目，無論是剛踏入劍玉世界的新手，或是身經百戰的資深好手，都有屬於你的對戰舞台。'}
          </p>
        </div>

        {/* 3 Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {categories.map((cat) => (
            <article
              key={cat.num}
              className="group bg-white border border-tko-foil/12 p-7 flex flex-col justify-between paper-shadow hover:-translate-y-1.5 hover:border-tko-foil/45 transition-all duration-300"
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
                  {isEn ? 'DIVISIONS' : '開放組別'}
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

        {/* Freestyle Audience Choice Awards */}
        <div className="relative bg-tko-lemon border border-tko-foil/15 overflow-hidden mb-16 paper-shadow">
          <ConcentricRipples
            tone="on-lemon"
            className="absolute -right-24 -bottom-24 w-[520px] h-[520px] opacity-85"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-tko-foil/15">
              <div>
                <div className="inline-flex items-center gap-2 bg-tko-foil text-tko-lemon px-3 py-1.5 text-xs font-mono font-bold tracking-[0.2em] uppercase mb-6">
                  <Award className="w-4 h-4" />
                  <span>VOTE LIVE AT VENUE</span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-heading font-extrabold text-tko-foil leading-tight mb-4">
                  Freestyle
                  <span className="block text-tko-amber-dark">
                    {isEn ? 'Audience Choice Awards' : '觀眾票選特別獎'}
                  </span>
                </h3>
                <p className="text-tko-ink/85 text-base leading-relaxed">
                  {isEn
                    ? 'Beyond the official judges panel, the crowd’s hype is the heartbeat of TKO. Scan the venue QR code on event day to cast your vote for the players who move you most.'
                    : '除了專業裁判團的評分外，現場觀眾的喝采也是比賽不可或缺的靈魂。比賽當天掃描現場 QR Code，為最打動你的選手投下關鍵一票。'}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-tko-foil/15 flex items-center justify-between">
                <TkoBrandLogo className="w-36 h-auto text-tko-foil/90" />
                <span className="font-mono text-xs font-bold tracking-widest uppercase text-tko-amber-dark flex items-center gap-1">
                  4 AWARDS <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {awards.map((award) => {
                const isSelected = activeAward === award.num;
                return (
                  <button
                    key={award.num}
                    type="button"
                    onClick={() => setActiveAward(award.num)}
                    onMouseEnter={() => setActiveAward(award.num)}
                    className={`text-left border p-6 flex flex-col justify-between transition-all duration-200 ${
                      isSelected
                        ? 'bg-tko-foil text-tko-ivory border-tko-foil -translate-y-1 shadow-lg'
                        : 'bg-white/85 backdrop-blur-sm border-tko-foil/12 text-tko-foil hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`font-display font-light text-2xl ${
                          isSelected ? 'text-tko-lemon' : 'text-tko-amber-dark'
                        }`}
                      >
                        {award.num}
                      </span>
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isSelected ? 'bg-tko-lemon' : 'bg-tko-foil'
                        }`}
                      />
                    </div>
                    <div>
                      <h4
                        className={`text-lg font-bold mb-1.5 ${
                          isSelected ? 'text-white' : 'text-tko-foil'
                        }`}
                      >
                        {award.title}
                      </h4>
                      <p
                        className={`text-sm leading-relaxed ${
                          isSelected ? 'text-tko-ivory/80' : 'text-tko-muted'
                        }`}
                      >
                        {award.desc}
                      </p>
                      <p
                        className={`mt-3 pt-2.5 border-t text-xs leading-relaxed transition-colors ${
                          isSelected
                            ? 'border-white/15 text-tko-lemon'
                            : 'border-tko-foil/10 text-tko-amber-dark/80'
                        }`}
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
        <div className="bg-white border border-tko-foil/15 p-8 sm:p-10 paper-shadow mb-8">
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
                  <h3 className="text-2xl font-bold text-tko-foil">
                    {isEn ? 'Honor-Based Divisions' : '分組信任制說明'}
                  </h3>
                </div>
              </div>
              <p className="text-tko-muted text-sm sm:text-base leading-relaxed">
                {isEn
                  ? 'Divisions follow an honor-based trust system—please assess your skill level honestly. If organizers find a player’s level clearly above their entered division, a one-time notice will be given. Previous Top 3 finishers at South Kendama Open or Wild Play Open are asked to move up one tier.'
                  : '本賽事採「信任制」分組，請選手嚴肅並仔細評估自身實力。若經主辦認定實力明顯高於報名組別，將進行「一次性勸導」。曾於「南方劍」、「玩野大賽」各組別獲得前三名之選手，請優先考慮報名更高一級組別。'}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DIVISIONS.map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => onApplyDivision(tier.id, 'rules')}
                  className="text-left bg-tko-ivory border border-tko-foil/10 hover:border-tko-foil hover:bg-tko-lemon/25 p-4 flex items-start gap-3.5 transition-all group"
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${tier.accent} border border-tko-foil/20`}
                  />
                  <div className="flex-grow">
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <span className="font-bold text-tko-foil text-base group-hover:text-tko-amber-dark transition-colors">
                        {isEn ? tier.nameEn : tier.name}
                      </span>
                      <span className="font-mono text-[11px] text-tko-muted">
                        {tier.level} →
                      </span>
                    </div>
                    <p className="text-sm text-tko-muted leading-relaxed">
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