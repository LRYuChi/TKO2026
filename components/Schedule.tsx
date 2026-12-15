import React, { useState, useEffect } from 'react';
import ClockIcon from '@master/icons-react/native/16/soft/clock';
import MapPinIcon from '@master/icons-react/native/16/soft/map-pin';
import CalendarCheckIcon from '@master/icons-react/native/16/soft/calendar-check';
import DownloadIcon from '@master/icons-react/native/16/soft/download';
import FilterIcon from '@master/icons-react/native/16/soft/filter';
import {
  DAY1_SCHEDULE,
  DAY2_SCHEDULE,
  DivisionId,
  SCHEDULE_ANNOUNCED,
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

  const hasSchedule =
    SCHEDULE_ANNOUNCED && (DAY1_SCHEDULE.length > 0 || DAY2_SCHEDULE.length > 0);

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
    (hasSchedule
      ? '&dates=20270327T020000Z/20270328T093000Z'
      : '&dates=20270327/20270329') +
    '&details=' +
    encodeURIComponent(
      hasSchedule
        ? isEn
          ? '2027 Taiwan Kendama Open (Speed Ladder, Designated 1v1, Freestyle Battle). Organizer: South Kendama | Co-Organizer: Central Kendama. https://southkendama.com/'
          : '2027 臺灣劍玉公開賽（速度賽、指定賽、Freestyle Battle）。主辦：South Kendama｜協辦：Central Kendama。官網：https://southkendama.com/'
        : isEn
          ? '2027 Taiwan Kendama Open — Save the Date! Detailed schedule to be announced soon. Organizer: South Kendama | Co-Organizer: Central Kendama. https://southkendama.com/'
          : '2027 臺灣劍玉公開賽（Save the Date）！詳細賽程時間待公佈，主辦：South Kendama｜協辦：Central Kendama。官網：https://southkendama.com/'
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
      hasSchedule ? 'DTSTART:20270327T020000Z' : 'DTSTART;VALUE=DATE:20270327',
      hasSchedule ? 'DTEND:20270327T091500Z' : 'DTEND;VALUE=DATE:20270328',
      isEn
        ? 'SUMMARY:2027 Taiwan Kendama Open — Day 1 Qualifiers'
        : 'SUMMARY:2027 TKO 臺灣劍玉公開賽 — Day 1 海選日',
      hasSchedule
        ? isEn
          ? 'DESCRIPTION:10:00 Player Check-In, Speed, Designated & Freestyle Qualifiers, plus venue mini-games.'
          : 'DESCRIPTION:10:00 選手報到，速度賽、指定賽、Freestyle 海選與現場趣味遊戲。'
        : isEn
          ? 'DESCRIPTION:Day 1 Qualifiers & Mini-Games. Detailed timetable to be announced soon.'
          : 'DESCRIPTION:Day 1 海選日與現場趣味活動，詳細時程待公佈。',
      'LOCATION:Kaohsiung, Taiwan',
      'END:VEVENT',
      'BEGIN:VEVENT',
      'UID:tko2027-day2@southkendama.com',
      hasSchedule ? 'DTSTART:20270328T023000Z' : 'DTSTART;VALUE=DATE:20270328',
      hasSchedule ? 'DTEND:20270328T093000Z' : 'DTEND;VALUE=DATE:20270329',
      isEn
        ? 'SUMMARY:2027 Taiwan Kendama Open — Day 2 Finals'
        : 'SUMMARY:2027 TKO 臺灣劍玉公開賽 — Day 2 決賽日',
      hasSchedule
        ? isEn
          ? 'DESCRIPTION:10:30 Finalists Check-In, Division Finals, Freestyle Top 16 Battles & Awards Ceremony.'
          : 'DESCRIPTION:10:30 決賽選手報到，各組總決賽、Freestyle 16 強對決與頒獎典禮。'
        : isEn
          ? 'DESCRIPTION:Day 2 Division Finals, Freestyle Battles & Awards Ceremony. Detailed timetable to be announced soon.'
          : 'DESCRIPTION:Day 2 各組總決賽、Freestyle 對決與頒獎典禮，詳細時程待公佈。',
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

  const getTagBadgeClass = (tag: ScheduleItem['tag']) => {
    switch (tag) {
      case '賽事':
        return 'tko-badge-lemon';
      case '遊戲':
        return 'tko-badge-amber';
      case '典禮':
        return 'tko-badge-foil';
      default:
        return 'tko-badge-ivory';
    }
  };

  const isItemMatched = (item: ScheduleItem) => {
    if (activeFilter === 'all') return true;
    return item.tracks.includes(activeFilter);
  };

  const renderTimeline = (items: ScheduleItem[], day: 1 | 2) => {
    if (!hasSchedule || items.length === 0) {
      return (
        <div style={{ padding: '1.75rem' }}>
          <div
            style={{
              background: 'var(--tko-ivory)',
              border: '1px dashed rgba(35, 31, 32, 0.22)',
              padding: '3rem 1.5rem',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.625rem',
            }}
          >
            <span className="badge tko-badge-foil">
              <ClockIcon className="icon" aria-hidden="true" />
              <span>{isEn ? 'TO BE ANNOUNCED' : 'COMING SOON · 待公佈'}</span>
            </span>
            <p
              style={{
                fontSize: '1.125rem',
                fontWeight: 700,
                color: 'var(--tko-foil)',
                marginTop: '0.375rem',
              }}
            >
              {day === 1
                ? isEn
                  ? 'Day 1 Timetable Coming Soon'
                  : 'Day 1 海選日行程待公佈'
                : isEn
                  ? 'Day 2 Timetable Coming Soon'
                  : 'Day 2 決賽日行程待公佈'}
            </p>
            <p
              style={{
                fontSize: '0.875rem',
                color: 'var(--tko-muted)',
                maxWidth: '24rem',
                lineHeight: 1.65,
              }}
            >
              {day === 1
                ? isEn
                  ? 'Check-in times, Speed, Designated & Freestyle qualifiers, and venue mini-games will be posted here soon.'
                  : '選手報到、速度賽／指定賽／Freestyle 海選與現場趣味活動詳細時段將於近期公佈。'
                : isEn
                  ? 'Finalists check-in, division finals, Freestyle battles, and awards ceremony schedule will be posted here soon.'
                  : '決賽報到、各組總決賽、Freestyle 對決與頒獎典禮詳細時段將於近期公佈。'}
            </p>
          </div>
        </div>
      );
    }

    const list = onlyShowMatched ? items.filter(isItemMatched) : items;
    return (
      <div>
        {list.map((item, idx) => {
          const matched = isItemMatched(item);
          const isHighlighted = activeFilter !== 'all' && matched;
          const isDimmed = activeFilter !== 'all' && !matched;
          return (
            <div
              key={`${item.time}-${idx}`}
              className={`tko-timeline-row ${
                isHighlighted
                  ? 'tko-timeline-row--highlight'
                  : isDimmed
                    ? 'tko-timeline-row--dim'
                    : ''
              }`}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '0.75rem 1.25rem' }}>
                <span
                  className="tko-mono"
                  style={{
                    fontSize: '0.875rem',
                    fontWeight: 700,
                    color: 'var(--tko-amber-dark)',
                    width: '9rem',
                    flexShrink: 0,
                    whiteSpace: 'nowrap',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.375rem',
                  }}
                >
                  <ClockIcon className="icon" style={{ color: 'var(--tko-amber)', opacity: 0.75 }} aria-hidden="true" />
                  {item.time}
                </span>
                <span
                  style={{
                    fontSize: '1.05rem',
                    color: 'var(--tko-foil)',
                    fontWeight: isHighlighted ? 700 : 500,
                  }}
                >
                  {isEn ? item.eventEn : item.event}
                </span>
              </div>
              <span
                className={`badge badge-sm ${getTagBadgeClass(item.tag)}`}
                style={{ alignSelf: 'flex-start', flexShrink: 0 }}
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
      className="tko-section tko-section--ivory paper-grain"
      style={{ overflow: 'hidden' }}
    >
      <div className="tko-container tko-section-inner">
        {/* Header with March 27/28 Date Lockup */}
        <div className="tko-section-header">
          <div>
            <div className="tko-eyebrow">
              <span className="tko-eyebrow-text">04 / EVENT SCHEDULE</span>
              <span className="tko-eyebrow-rule" />
            </div>
            <h2 className="tko-section-title">
              {isEn ? 'Event Schedule' : '活動賽程'}
            </h2>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem' }}>
            <div
              className="paper-shadow"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                background: 'var(--tko-lemon)',
                padding: '1rem 1.5rem',
                border: '1px solid rgba(35, 31, 32, 0.15)',
              }}
            >
              <span
                className="tko-display"
                style={{
                  fontWeight: 700,
                  fontSize: '3.75rem',
                  lineHeight: 0.78,
                  color: '#FFFFFF',
                  textShadow: '0 1px 2px rgba(35, 31, 32, 0.2)',
                  userSelect: 'none',
                }}
              >
                3
              </span>
              <div style={{ borderLeft: '1px solid rgba(216, 88, 20, 0.4)', paddingLeft: '1.25rem' }}>
                <div
                  className="tko-heading"
                  style={{
                    fontWeight: 700,
                    fontSize: '0.875rem',
                    letterSpacing: '0.18em',
                    color: 'var(--tko-amber-dark)',
                    textTransform: 'uppercase',
                  }}
                >
                  MARCH · 2027
                </div>
                <div
                  className="tko-display"
                  style={{
                    fontWeight: 700,
                    fontSize: '1.875rem',
                    color: 'var(--tko-amber-dark)',
                    lineHeight: 1,
                    marginTop: '0.25rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.375rem',
                  }}
                >
                  <span>27</span>
                  <span
                    style={{
                      display: 'inline-block',
                      width: '1.5px',
                      height: '1.75rem',
                      background: 'var(--tko-amber-dark)',
                      transform: 'rotate(28deg)',
                      marginInline: '2px',
                    }}
                  />
                  <span>28</span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: 'rgba(35, 31, 32, 0.85)',
                    marginTop: '0.375rem',
                  }}
                >
                  <MapPinIcon className="icon" style={{ color: 'var(--tko-amber-dark)' }} aria-hidden="true" />
                  <span>KAOHSIUNG, TAIWAN</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <a
                id="schedule-google-cal"
                href={googleCalendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
                style={{ textTransform: 'uppercase' }}
              >
                <CalendarCheckIcon className="icon" aria-hidden="true" />
                <span>{isEn ? 'Add to Google Cal' : '加入 Google 日曆'}</span>
              </a>
              <button
                id="schedule-download-ics"
                type="button"
                onClick={handleDownloadIcs}
                className="btn tko-btn-outline btn-sm"
                style={{ textTransform: 'uppercase' }}
              >
                <DownloadIcon className="icon" aria-hidden="true" />
                <span>{isEn ? 'Download .ics' : '下載 .ics 行事曆'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* My Schedule Division Filter Bar using Master UI Chips */}
        {hasSchedule && (
          <div className="card tko-card tko-schedule-filter-bar">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
              <span
                className="tko-mono"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.375rem',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'var(--tko-muted)',
                  marginRight: '0.25rem',
                }}
              >
                <FilterIcon className="icon" style={{ color: 'var(--tko-amber)' }} aria-hidden="true" />
                <span>{isEn ? 'HIGHLIGHT DIVISION:' : '我的組別高亮：'}</span>
              </span>
              {FILTER_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  id={`schedule-filter-${opt.id}`}
                  type="button"
                  aria-pressed={activeFilter === opt.id}
                  onClick={() => setActiveFilter(opt.id)}
                  className="chip chip-sm"
                >
                  {isEn ? opt.labelEn : opt.labelZh}
                </button>
              ))}
            </div>

            {activeFilter !== 'all' && (
              <label
                className="check"
                style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--tko-foil)', flexShrink: 0 }}
              >
                <input
                  type="checkbox"
                  className="checkbox"
                  checked={onlyShowMatched}
                  onChange={(e) => setOnlyShowMatched(e.target.checked)}
                />
                <span>{isEn ? 'Show matched only' : '只顯示我的時段'}</span>
              </label>
            )}
          </div>
        )}

        {/* Mobile Day Switcher using Master UI Segmented Control */}
        {hasSchedule && (
          <div className="tko-schedule-mobile-tabs">
            <div
              className="segmented"
              role="group"
              aria-label={isEn ? 'Select tournament day' : '切換賽程日期'}
              style={{ width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr' }}
            >
              <button
                id="schedule-day1-tab"
                type="button"
                aria-pressed={mobileDay === 1}
                onClick={() => setMobileDay(1)}
                className="segmented-item tko-seg-lemon"
              >
                DAY 01 · 03/27 (SAT)
              </button>
              <button
                id="schedule-day2-tab"
                type="button"
                aria-pressed={mobileDay === 2}
                onClick={() => setMobileDay(2)}
                className="segmented-item"
              >
                DAY 02 · 03/28 (SUN)
              </button>
            </div>
          </div>
        )}

        {/* Two-Day Timetable */}
        <div className="tko-grid-2-lg">
          {/* Day 1 Card */}
          <div
            className={`card tko-card ${hasSchedule && mobileDay !== 1 ? 'tko-schedule-day-hidden' : ''}`}
            style={{ overflow: 'hidden' }}
          >
            <div
              style={{
                background: 'var(--tko-lemon)',
                padding: '1.5rem 1.75rem',
                borderBottom: '1px solid rgba(35, 31, 32, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <span
                  className="tko-mono"
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--tko-amber-dark)',
                    display: 'block',
                  }}
                >
                  DAY 01 · QUALIFIERS
                </span>
                <h3 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--tko-foil)', marginTop: '0.25rem' }}>
                  {isEn ? 'Qualifiers Day' : '海選日'}
                </h3>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="tko-display" style={{ fontWeight: 700, fontSize: '1.875rem', color: 'var(--tko-foil)', lineHeight: 1 }}>
                  03/27
                </div>
                <div
                  className="tko-mono"
                  style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--tko-amber-dark)', marginTop: '0.25rem' }}
                >
                  SATURDAY
                </div>
              </div>
            </div>
            {renderTimeline(DAY1_SCHEDULE, 1)}
          </div>

          {/* Day 2 Card */}
          <div
            className={`card tko-card ${hasSchedule && mobileDay !== 2 ? 'tko-schedule-day-hidden' : ''}`}
            style={{ overflow: 'hidden' }}
          >
            <div
              className="foil-surface"
              style={{
                padding: '1.5rem 1.75rem',
                borderBottom: '1px solid var(--tko-foil)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <span
                  className="tko-mono"
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--tko-lemon)',
                    display: 'block',
                  }}
                >
                  DAY 02 · FINALS
                </span>
                <h3 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#FFFFFF', marginTop: '0.25rem' }}>
                  {isEn ? 'Finals Day' : '決賽日'}
                </h3>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="tko-display" style={{ fontWeight: 700, fontSize: '1.875rem', color: 'var(--tko-lemon)', lineHeight: 1 }}>
                  03/28
                </div>
                <div
                  className="tko-mono"
                  style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.12em', color: 'rgba(247, 247, 245, 0.7)', marginTop: '0.25rem' }}
                >
                  SUNDAY
                </div>
              </div>
            </div>
            {renderTimeline(DAY2_SCHEDULE, 2)}
          </div>
        </div>

        <p
          className="tko-mono"
          style={{
            marginTop: '2rem',
            textAlign: 'center',
            fontSize: '0.75rem',
            color: 'var(--tko-muted)',
            letterSpacing: '0.04em',
          }}
        >
          {hasSchedule
            ? isEn
              ? '* Schedule times are subject to minor adjustments based on live event pacing. Please listen for stage announcements.'
              : '* 實際賽程時間將依現場進度微調，請選手隨時留意大會廣播與現場公告。'
            : isEn
              ? '* The official 2027 schedule is to be announced. Save the date now—updated times will be posted here and on our social channels.'
              : '* 2027 正式活動賽程表待公佈，歡迎先加入行事曆預留時間，最新時程將同步更新於本頁與官方社群。'}
        </p>
      </div>
    </section>
  );
};

export default Schedule;