import React, { useState } from 'react';
import { Clock, MapPin } from 'lucide-react';

interface ScheduleItem {
  time: string;
  event: string;
  tag: '報到' | '賽事' | '遊戲' | '典禮';
}

const Schedule: React.FC = () => {
  const [mobileDay, setMobileDay] = useState<1 | 2>(1);

  const day1: ScheduleItem[] = [
    { time: '10:00 - 11:00', event: '選手報到', tag: '報到' },
    { time: '11:00 - 11:05', event: '比賽開幕', tag: '典禮' },
    { time: '11:05 - 11:20', event: '新手組速度賽海選（取五強）', tag: '賽事' },
    { time: '11:20 - 11:40', event: '初階組速度賽海選（取五強）', tag: '賽事' },
    { time: '11:40 - 12:30', event: '中遊戲：劍玉大風吹', tag: '遊戲' },
    { time: '13:00 - 13:20', event: '新手組指定賽海選（取四強）', tag: '賽事' },
    { time: '13:20 - 13:50', event: '初階組指定賽海選（取四強）', tag: '賽事' },
    { time: '13:50 - 14:30', event: '進階組指定賽海選（取八強）', tag: '賽事' },
    { time: '14:30 - 15:10', event: '挑戰組指定賽海選（取八強）', tag: '賽事' },
    { time: '15:10 - 15:30', event: '中遊戲：123 木頭人', tag: '遊戲' },
    { time: '15:40 - 17:00', event: 'Freestyle 海選（取十六強）', tag: '賽事' },
    { time: '17:00 - 17:15', event: '小遊戲：劍玉猜猜', tag: '遊戲' },
  ];

  const day2: ScheduleItem[] = [
    { time: '10:30 - 11:00', event: '決賽選手報到', tag: '報到' },
    { time: '11:00 - 11:20', event: '新手組速度賽決賽', tag: '賽事' },
    { time: '11:20 - 12:00', event: '初階組速度賽決賽', tag: '賽事' },
    { time: '12:00 - 12:20', event: '中遊戲：比手畫腳', tag: '遊戲' },
    { time: '13:00 - 13:15', event: '新手組指定賽決賽', tag: '賽事' },
    { time: '13:15 - 13:30', event: '初階組指定賽決賽', tag: '賽事' },
    { time: '13:30 - 14:10', event: '進階組指定賽決賽', tag: '賽事' },
    { time: '14:10 - 15:00', event: '挑戰組指定賽決賽', tag: '賽事' },
    { time: '15:00 - 15:20', event: '中遊戲：兩人三腳蠟燭爭霸', tag: '遊戲' },
    { time: '15:30 - 17:00', event: 'Freestyle 決賽', tag: '賽事' },
    { time: '17:00 - 17:20', event: '小遊戲：跳劍地球做到贏', tag: '遊戲' },
    { time: '17:20 - 17:30', event: '頒獎 / 大合照', tag: '典禮' },
  ];

  const getTagStyle = (tag: ScheduleItem['tag']) => {
    switch (tag) {
      case '賽事':
        return 'bg-tko-lemon text-tko-foil border-tko-foil/15';
      case '遊戲':
        return 'bg-tko-amber/12 text-tko-amber-dark border-tko-amber/25';
      case '典禮':
        return 'bg-tko-foil text-tko-lemon border-tko-foil';
      default:
        return 'bg-tko-ivory text-tko-muted border-tko-foil/15';
    }
  };

  const renderTimeline = (items: ScheduleItem[]) => (
    <div className="divide-y divide-tko-foil/10">
      {items.map((item, idx) => (
        <div
          key={idx}
          className="group py-4 px-6 sm:px-7 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 hover:bg-tko-ivory/80 transition-colors"
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5">
            <span className="font-mono text-sm font-bold text-tko-amber-dark w-36 shrink-0 whitespace-nowrap flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-tko-amber opacity-70 shrink-0" />
              {item.time}
            </span>
            <span className="text-base sm:text-lg font-medium text-tko-foil group-hover:translate-x-0.5 transition-transform">
              {item.event}
            </span>
          </div>
          <span
            className={`self-start sm:self-auto shrink-0 font-mono text-[11px] font-bold px-2.5 py-0.5 border ${getTagStyle(
              item.tag
            )}`}
          >
            {item.tag}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <section
      id="schedule"
      className="py-24 md:py-28 bg-tko-ivory paper-grain relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header with 2027 March 27/28 Flyer Date Lockup */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 mb-12 border-b border-tko-foil/12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs font-bold tracking-[0.22em] text-tko-amber uppercase">
                04 / EVENT SCHEDULE
              </span>
              <span className="h-[1px] w-8 bg-tko-foil/20" />
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold text-tko-foil tracking-tight leading-none">
              活動賽程
            </h2>
          </div>

          {/* 2027 Invitation Date Signature Badge (3 / MARCH 27/28 matching AI inner spread) */}
          <div className="flex items-center gap-4 bg-tko-lemon px-6 py-4 border border-tko-foil/15 self-start lg:self-auto paper-shadow">
            <span className="font-display font-bold text-6xl leading-[0.78] text-white drop-shadow-[0_1px_2px_rgba(35,31,32,0.2)] select-none">
              3
            </span>
            <div className="border-l border-tko-amber-dark/40 pl-5">
              <div className="font-heading font-bold text-sm tracking-[0.18em] text-tko-amber-dark uppercase">
                MARCH · 2027
              </div>
              <div className="font-display font-bold text-3xl text-tko-amber-dark leading-none mt-1 flex items-center gap-1.5">
                <span>27</span>
                <span className="inline-block w-[1.5px] h-7 bg-tko-amber-dark rotate-[28deg] mx-0.5" />
                <span>28</span>
              </div>
              <div className="flex items-center gap-1 text-xs font-semibold text-tko-foil/85 mt-1.5">
                <MapPin className="w-3.5 h-3.5 text-tko-amber-dark" />
                <span>KAOHSIUNG, TAIWAN</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Day Switcher */}
        <div className="grid grid-cols-2 gap-2 mb-8 lg:hidden">
          <button
            id="schedule-day1-tab"
            type="button"
            onClick={() => setMobileDay(1)}
            className={`py-3.5 px-4 font-bold text-sm tracking-wider border transition-colors ${
              mobileDay === 1
                ? 'bg-tko-lemon text-tko-foil border-tko-foil'
                : 'bg-white text-tko-muted border-tko-foil/15'
            }`}
          >
            DAY 01 · 03/27 (SAT)
          </button>
          <button
            id="schedule-day2-tab"
            type="button"
            onClick={() => setMobileDay(2)}
            className={`py-3.5 px-4 font-bold text-sm tracking-wider border transition-colors ${
              mobileDay === 2
                ? 'bg-tko-foil text-tko-lemon border-tko-foil'
                : 'bg-white text-tko-muted border-tko-foil/15'
            }`}
          >
            DAY 02 · 03/28 (SUN)
          </button>
        </div>

        {/* Two-Day Editorial Timetable */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Day 1 Card */}
          <div
            className={`bg-white border border-tko-foil/15 paper-shadow overflow-hidden ${
              mobileDay === 1 ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="bg-tko-lemon px-6 sm:px-7 py-6 border-b border-tko-foil/15 flex items-center justify-between">
              <div>
                <span className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-tko-amber-dark block">
                  DAY 01 · QUALIFIERS
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-tko-foil mt-1">
                  海選日
                </h3>
              </div>
              <div className="text-right">
                <div className="font-display font-bold text-3xl text-tko-foil leading-none">
                  03/27
                </div>
                <div className="font-mono text-xs font-bold tracking-widest text-tko-amber-dark mt-1">
                  SATURDAY
                </div>
              </div>
            </div>
            {renderTimeline(day1)}
          </div>

          {/* Day 2 Card */}
          <div
            className={`bg-white border border-tko-foil/15 paper-shadow overflow-hidden ${
              mobileDay === 2 ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="foil-surface px-6 sm:px-7 py-6 border-b border-tko-foil flex items-center justify-between">
              <div>
                <span className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-tko-lemon block">
                  DAY 02 · FINALS
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                  決賽日
                </h3>
              </div>
              <div className="text-right">
                <div className="font-display font-bold text-3xl text-tko-lemon leading-none">
                  03/28
                </div>
                <div className="font-mono text-xs font-bold tracking-widest text-tko-ivory/70 mt-1">
                  SUNDAY
                </div>
              </div>
            </div>
            {renderTimeline(day2)}
          </div>
        </div>

        <p className="mt-8 text-center font-mono text-xs text-tko-muted tracking-wide">
          * 實際賽程時間將依現場進度微調，請選手隨時留意大會廣播與現場公告。
        </p>
      </div>
    </section>
  );
};

export default Schedule;