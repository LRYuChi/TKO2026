import React from 'react';
import { ArrowUpRight, Handshake, Sparkles } from 'lucide-react';
import { SPONSORS_ROW_1, SPONSORS_ROW_2, SponsorItem } from '../data/eventData';
import { useLanguage } from '../contexts/LanguageContext';
import { TkoBrandLogo } from './BrandMotifs';

const SponsorCard: React.FC<{ sponsor: SponsorItem; isEn: boolean }> = ({ sponsor, isEn }) => {
  const subLabel = isEn ? sponsor.subLabelEn : sponsor.subLabelZh;

  const cardSurface =
    sponsor.tier === 'host'
      ? 'bg-tko-foil text-white border-tko-foil hover:border-tko-lemon'
      : sponsor.tier === 'title'
        ? 'bg-white text-tko-foil border-tko-foil/15 hover:border-tko-amber'
        : 'bg-tko-ivory text-tko-foil border-tko-foil/12 hover:border-tko-foil';

  const badgeStyle =
    sponsor.tier === 'host'
      ? 'bg-tko-lemon text-tko-foil'
      : sponsor.tier === 'title'
        ? 'bg-tko-amber/12 text-tko-amber-dark'
        : 'bg-tko-paper text-tko-muted';

  const content = (
    <div
      className={`group w-[260px] sm:w-[300px] h-[124px] px-6 py-5 border flex flex-col justify-between transition-all duration-300 shrink-0 select-none paper-shadow hover:-translate-y-0.5 ${cardSurface}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={`px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.12em] uppercase whitespace-nowrap ${badgeStyle}`}
        >
          {subLabel}
        </span>
        {sponsor.href ? (
          <ArrowUpRight
            className={`w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
              sponsor.tier === 'host' ? 'text-tko-lemon' : 'text-tko-amber'
            }`}
          />
        ) : (
          <TkoBrandLogo
            className={`h-2.5 w-auto shrink-0 ${
              sponsor.tier === 'host' ? 'text-tko-lemon/70' : 'text-tko-foil/20'
            }`}
          />
        )}
      </div>

      <div className="flex items-center justify-between gap-3">
        {sponsor.logoUrl ? (
          <img
            src={sponsor.logoUrl}
            alt={sponsor.name}
            className="h-10 max-w-[200px] object-contain"
            loading="lazy"
          />
        ) : (
          <span
            className={`font-heading font-extrabold text-xl sm:text-2xl tracking-[0.06em] uppercase truncate ${
              sponsor.isPlaceholder
                ? sponsor.tier === 'host'
                  ? 'text-white/80'
                  : 'text-tko-foil/55'
                : sponsor.tier === 'host'
                  ? 'text-tko-lemon'
                  : 'text-tko-foil'
            }`}
          >
            {sponsor.name}
          </span>
        )}
      </div>
    </div>
  );

  if (sponsor.href) {
    return (
      <a
        href={sponsor.href}
        target="_blank"
        rel="noopener noreferrer"
        className="block focus:outline-none"
        aria-label={sponsor.name}
      >
        {content}
      </a>
    );
  }

  return content;
};

const SponsorMarquee: React.FC = () => {
  const { isEn } = useLanguage();

  return (
    <section
      id="sponsors"
      className="py-14 md:py-16 bg-tko-paper paper-grain relative overflow-hidden border-b border-tko-foil/12 scroll-mt-20"
    >
      {/* Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-9">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-7 border-b border-tko-foil/12">
          <div>
            <div className="flex items-center gap-3 mb-2.5">
              <span className="font-mono text-xs font-bold tracking-[0.22em] text-tko-amber uppercase">
                OFFICIAL PARTNERS &amp; SPONSORS
              </span>
              <span className="h-[1px] w-8 bg-tko-foil/20" />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-tko-foil tracking-tight leading-none">
              {isEn ? 'Sponsors & Partners' : '贊助廠商'}
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <p className="text-tko-muted text-sm sm:text-base max-w-md leading-relaxed">
              {isEn
                ? 'Powered by kendama brands, community crews, and partners supporting the 2027 Taiwan Kendama Open. Official sponsor lineup unveiling soon.'
                : '感謝支持 2027 臺灣劍玉公開賽的各大劍玉品牌與合作夥伴，本屆贊助廠商陣容將陸續揭曉。'}
            </p>
          </div>
        </div>
      </div>

      {/* Dual-Track Counter-Scrolling Sponsor Marquee Show */}
      <div className="relative z-10 space-y-5">
        {/* Left & Right Soft Edge Masks */}
        <div
          className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-24 z-20"
          style={{
            background: 'linear-gradient(to right, #EFEFE9 0%, rgba(239,239,233,0) 100%)',
          }}
        />
        <div
          className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-24 z-20"
          style={{
            background: 'linear-gradient(to left, #EFEFE9 0%, rgba(239,239,233,0) 100%)',
          }}
        />

        {/* Row 1 — Scrolling Left */}
        <div className="sponsor-track-wrap overflow-hidden py-1">
          <div className="animate-sponsor-marquee items-center gap-5">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-5 shrink-0 pr-5">
                {SPONSORS_ROW_1.map((sponsor) => (
                  <SponsorCard key={`${dup}-${sponsor.id}`} sponsor={sponsor} isEn={isEn} />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 — Scrolling Right */}
        <div className="sponsor-track-wrap overflow-hidden py-1">
          <div className="animate-sponsor-marquee-reverse items-center gap-5">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-5 shrink-0 pr-5">
                {SPONSORS_ROW_2.map((sponsor) => (
                  <SponsorCard key={`${dup}-${sponsor.id}`} sponsor={sponsor} isEn={isEn} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sponsor Inquiry Callout Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mt-12">
        <div className="bg-white border border-tko-foil/15 px-6 sm:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 paper-shadow">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 bg-tko-lemon text-tko-foil flex items-center justify-center shrink-0">
              <Handshake className="w-5 h-5" />
            </div>
            <div>
              <div className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-tko-amber-dark flex items-center gap-1.5">
                <Sparkles className="w-3 h-3" />
                <span>{isEn ? 'SPONSORSHIP INQUIRIES' : '2027 贊助合作募集中'}</span>
              </div>
              <p className="text-sm sm:text-base font-bold text-tko-foil mt-0.5">
                {isEn
                  ? 'Interested in sponsoring 2027 TKO? Partner with Taiwan’s biggest kendama open.'
                  : '歡迎品牌與單位洽詢 2027 TKO 贊助與獎項合作，一同推動台灣劍玉文化。'}
              </p>
            </div>
          </div>

          <a
            id="sponsor-inquiry-cta"
            href="https://southkendama.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-tko-foil text-tko-lemon text-xs font-bold tracking-[0.14em] uppercase hover:bg-tko-amber hover:text-white transition-colors shrink-0"
          >
            <span>{isEn ? 'Become a Sponsor' : '聯繫主辦團隊'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default SponsorMarquee;
