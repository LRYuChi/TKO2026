import React, { useState, useEffect } from 'react';
import { Clock, MapPin, CalendarPlus, Download, Filter } from 'lucide-react';
import {
  DAY1_SCHEDULE,
  DAY2_SCHEDULE,
  DivisionId,
  ScheduleFilterId,
  ScheduleItem,
} from '../data/eventData';
import { useLanguage } from '../contexts/LanguageContext';

interface ScheduleProps {
  externalFilter?: DivisionId | null;
}

const FILTER_OPTIONS: Array<{ id: ScheduleFilterId; labelZh: string; labelEn: string }> = [
  { id: 'all', labelZh: '全部賽程', labelEn: 'All Events' },
  { id: 'novice', labelZh: '新手組', labelEn: 'Novice' },
  { id: 'beginner', labelZh: '初階組', labelEn: 'Beginner' },
  { id: 'advanced', labelZh: '進階組', labelEn: 'Advanced' },
  { id: 'challenge', labelZh: '挑戰組', labelEn: 'Challenge' },
  { id: 'freestyle', labelZh: 'Freestyle', labelEn: 'Freestyle' },
  { id: 'game', labelZh: '現場趣味遊戲', labelEn: 'Mini-Games' },
];

const Schedule: React.FC<ScheduleProps> = ({ externalFilter }) => {
  const { isEn } = useLanguage();
  const [mobileDay, setMobileDay] = useState<1 | 2>(1);
  const [activeFilter, setActiveFilter] = useState<ScheduleFilterId>('all');
  const [onlyShowMatched, setOnlyShowMatched] = useState(false);

  useEffect(() => {
    if (externalFilter) {
      setActiveFilter(externalFilter);
    }
  }, [externalFilter]);

  const googleCalendarUrl =
    'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    '&text=' +
    encodeURIComponent(
      isEn
        ? '2027 Taiwan Kendama Open (TKO) — Kaohsiung'
        : '2027 TKO 臺灣劍玉公開賽 | Taiwan Kendama Open'
    ) +
    '&dates=20270327T020000Z/20270328T093000Z' +
    '&details=' +
    encodeURIComponent(
      isEn
        ? '2027 Taiwan Kendama Open (Speed Ladder, Designated 1v1, Freestyle Battle). Organizer: South Kendama | Co-Organizer: Central Kendama. https://southkendama.com/'
        : '2027 臺灣劍玉公開賽（速度賽、指定賽、Freestyle Battle）。主辦：South Kendama｜協辦：Central Kendama。官網：https://southkendama.com/'
    ) +
    '&location=' +
    encodeURIComponent('Kaohsiung, Taiwan');

  const handleDownloadIcs = () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//South Kendama//2027 Taiwan Kendama Open//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      'UID:tko2027-day1@southkendama.com',
      'DTSTART:20270327T020000Z',
      'DTEND:20270327T091500Z',
      isEn
        ? 'SUMMARY:2027 Taiwan Kendama Open — Day 1 Qualifiers'
        : 'SUMMARY:2027 TKO 臺灣劍玉公開賽 — Day 1 海選日',
      isEn
        ? 'DESCRIPTION:10:00 Player Check-In, Speed, Designated & Freestyle Qualifiers, plus venue mini-games.'
        : 'DESCRIPTION:10:00 選手報到，速度賽、指定賽、Freestyle 海選與現場趣味遊戲。',
      'LOCATION:Kaohsiung, Taiwan',
      'END:VEVENT',
      'BEGIN:VEVENT',
      'UID:tko2027-day2@southkendama.com',
      'DTSTART:20270328T023000Z',
      'DTEND:20270328T093000Z',
      isEn
        ? 'SUMMARY:2027 Taiwan Kendama Open — Day 2 Finals'
        : 'SUMMARY:2027 TKO 臺灣劍玉公開賽 — Day 2 決賽日',
      isEn
        ? 'DESCRIPTION:10:30 Finalists Check-In, Division Finals, Freestyle Top 16 Battles & Awards Ceremony.'
        : 'DESCRIPTION:10:30 決賽選手報到，各組總決賽、Freestyle 16 強對決與頒獎典禮。',
      'LOCATION:Kaohsiung, Taiwan',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'TKO-2027-Kaohsiung.ics';
    a.click();
    URL.revokeObjectURL(url);
  };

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

  const isItemMatched = (item: ScheduleItem) => {
    if (activeFilter === 'all') return true;
    return item.tracks.includes(activeFilter);
  };

  const renderTimeline = (items: ScheduleItem[]) => {
    const list = onlyShowMatched ? items.filter(isItemMatched) : items;
    return (
      <div className="divide-y divide-tko-foil/10">
        {list.map((item, idx) => {
          const matched = isItemMatched(item);
          const isHighlighted = activeFilter !== 'all' && matched;
          const isDimmed = activeFilter !== 'all' && !matched;
          return (
            <div
              key={`${item.time}-${idx}`}
              className={`group py-4 px-6 sm:px-7 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 transition-all duration-200 ${
                isHighlighted
                  ? 'bg-tko-lemon/30 border-l-4 border-l-tko-amber'
                  : isDimmed
                    ? 'opacity-35 hover:opacity-75'
                    : 'hover:bg-tko-ivory/80'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5">
                <span className="font-mono text-sm font-bold text-tko-amber-dark w-36 shrink-0 whitespace-nowrap flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-tko-amber opacity-70 shrink-0" />
                  {item.time}
                </span>
                <span
                  className={`text-base sm:text-lg text-tko-foil group-hover:translate-x-0.5 transition-transform ${
                    isHighlighted ? 'font-bold' : 'font-medium'
                  }`}
                >
                  {isEn ? item.eventEn : item.event}
                </span>
              </div>
              <span
                className={`self-start sm:self-auto shrink-0 font-mono text-[11px] font-bold px-2.5 py-0.5 border ${getTagStyle(
                  item.tag
                )}`}
              >
                {isEn ? item.tagEn : item.tag}
              </span>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <section
      id="schedule"
      className="py-24 md:py-28 bg-tko-ivory paper-grain relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header with March 27/28 Date Lockup */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 mb-10 border-b border-tko-foil/12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs font-bold tracking-[0.22em] text-tko-amber uppercase">
                04 / EVENT SCHEDULE
              </span>
              <span className="h-[1px] w-8 bg-tko-foil/20" />
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold text-tko-foil tracking-tight leading-none">
              {isEn ? 'Event Schedule' : '活動賽程'}
            </h2>
          </div>

          {/* Date Signature Badge + Calendar Export Actions */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex items-center gap-4 bg-tko-lemon px-6 py-4 border border-tko-foil/15 paper-shadow">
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

            <div className="flex sm:flex-col gap-2">
              <a
                id="schedule-google-cal"
                href={googleCalendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-tko-foil text-tko-lemon font-bold text-xs tracking-wider uppercase hover:bg-tko-amber hover:text-white transition-colors"
              >
                <CalendarPlus className="w-4 h-4" />
                <span>{isEn ? 'Add to Google Cal' : '加入 Google 日曆'}</span>
              </a>
              <button
                id="schedule-download-ics"
                type="button"
                onClick={handleDownloadIcs}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-tko-foil/20 text-tko-foil font-bold text-xs tracking-wider uppercase hover:border-tko-foil hover:bg-tko-lemon/40 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>{isEn ? 'Download .ics' : '下載 .ics 行事曆'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* My Schedule Division Filter Bar */}
        <div className="mb-8 bg-white border border-tko-foil/12 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 paper-shadow">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-tko-muted mr-1">
              <Filter className="w-3.5 h-3.5 text-tko-amber" />
              <span>{isEn ? 'HIGHLIGHT DIVISION:' : '我的組別高亮：'}</span>
            </span>
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                id={`schedule-filter-${opt.id}`}
                type="button"
                onClick={() => setActiveFilter(opt.id)}
                className={`px-3 py-1.5 text-xs font-bold border transition-colors ${
                  activeFilter === opt.id
                    ? 'bg-tko-foil text-tko-lemon border-tko-foil'
                    : 'bg-tko-ivory text-tko-ink border-tko-foil/12 hover:border-tko-foil'
                }`}
              >
                {isEn ? opt.labelEn : opt.labelZh}
              </button>
            ))}
          </div>

          {activeFilter !== 'all' && (
            <label className="inline-flex items-center gap-2 text-xs font-bold text-tko-foil cursor-pointer select-none shrink-0">
              <input
                type="checkbox"
                checked={onlyShowMatched}
                onChange={(e) => setOnlyShowMatched(e.target.checked)}
                className="accent-tko-amber w-3.5 h-3.5"
              />
              <span>{isEn ? 'Show matched only' : '只顯示我的時段'}</span>
            </label>
          )}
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

        {/* Two-Day Timetable */}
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
                  {isEn ? 'Qualifiers Day' : '海選日'}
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
            {renderTimeline(DAY1_SCHEDULE)}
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
                  {isEn ? 'Finals Day' : '決賽日'}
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
            {renderTimeline(DAY2_SCHEDULE)}
          </div>
        </div>

        <p className="mt-8 text-center font-mono text-xs text-tko-muted tracking-wide">
          {isEn
            ? '* Schedule times are subject to minor adjustments based on live event pacing. Please listen for stage announcements.'
            : '* 實際賽程時間將依現場進度微調，請選手隨時留意大會廣播與現場公告。'}
        </p>
      </div>
    </section>
  );
};

export default Schedule;