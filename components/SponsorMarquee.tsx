import React from 'react';
import ArrowUpRightIcon from '@master/icons-react/native/16/soft/arrow-up-right';
import HandshakeIcon from '@master/icons-react/native/20/soft/handshake';
import SparklesIcon from '@master/icons-react/native/16/soft/sparkles';
import { SPONSORS_ROW_1, SPONSORS_ROW_2, SponsorItem } from '../data/eventData';
import { useLanguage } from '../contexts/LanguageContext';
import { TkoBrandLogo } from './BrandMotifs';

const SponsorCard: React.FC<{ sponsor: SponsorItem; isEn: boolean }> = ({ sponsor, isEn }) => {
  const subLabel = isEn ? sponsor.subLabelEn : sponsor.subLabelZh;

  const cardMod =
    sponsor.tier === 'host'
      ? 'tko-sponsor-card--host'
      : sponsor.tier === 'title'
        ? 'tko-sponsor-card--title'
        : 'tko-sponsor-card--partner';

  const badgeMod =
    sponsor.tier === 'host'
      ? 'tko-badge-lemon'
      : sponsor.tier === 'title'
        ? 'tko-badge-amber'
        : 'tko-badge-ivory';

  const content = (
    <div className={`tko-sponsor-card paper-shadow ${cardMod}`}>
      <div className="tko-sponsor-top">
        <span className={`badge badge-sm ${badgeMod}`} style={{ whiteSpace: 'nowrap' }}>
          {subLabel}
        </span>
        {sponsor.href ? (
          <ArrowUpRightIcon
            className="icon"
            style={{
              color: sponsor.tier === 'host' ? 'var(--tko-lemon)' : 'var(--tko-amber)',
              flexShrink: 0,
            }}
            aria-hidden="true"
          />
        ) : (
          <TkoBrandLogo
            style={{
              height: '0.625rem',
              width: 'auto',
              flexShrink: 0,
              color:
                sponsor.tier === 'host'
                  ? 'rgba(230, 238, 82, 0.7)'
                  : 'rgba(35, 31, 32, 0.2)',
            }}
          />
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
        {sponsor.logoUrl ? (
          <img
            src={sponsor.logoUrl}
            alt={sponsor.name}
            style={{ height: '2.5rem', maxWidth: '200px', objectFit: 'contain' }}
            loading="lazy"
          />
        ) : (
          <span
            className="tko-sponsor-name"
            style={{
              color: sponsor.isPlaceholder
                ? sponsor.tier === 'host'
                  ? 'rgba(255, 255, 255, 0.8)'
                  : 'rgba(35, 31, 32, 0.55)'
                : sponsor.tier === 'host'
                  ? 'var(--tko-lemon)'
                  : 'var(--tko-foil)',
            }}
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
        style={{ display: 'block', textDecoration: 'none' }}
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
    <section id="sponsors" className="tko-sponsors paper-grain">
      <div className="tko-container tko-section-inner">
        <div className="tko-sponsors-header">
          <div>
            <div className="tko-eyebrow">
              <span className="tko-eyebrow-text">OFFICIAL PARTNERS &amp; SPONSORS</span>
              <span className="tko-eyebrow-rule" />
            </div>
            <h2 className="tko-sponsors-title">
              {isEn ? 'Sponsors & Partners' : '贊助廠商'}
            </h2>
          </div>

          <p className="tko-section-lead" style={{ maxWidth: '28rem', fontSize: '0.975rem' }}>
            {isEn
              ? 'Powered by kendama brands, community crews, and partners supporting the 2027 Taiwan Kendama Open. Official sponsor lineup unveiling soon.'
              : '感謝支持 2027 臺灣劍玉公開賽的各大劍玉品牌與合作夥伴，本屆贊助廠商陣容將陸續揭曉。'}
          </p>
        </div>
      </div>

      {/* Dual-Track Counter-Scrolling Sponsor Marquee Show */}
      <div className="tko-sponsors-tracks">
        <div className="tko-sponsors-mask-left" />
        <div className="tko-sponsors-mask-right" />

        <div className="sponsor-track-wrap" style={{ overflow: 'hidden', paddingBlock: '4px' }}>
          <div className="animate-sponsor-marquee" style={{ alignItems: 'center' }}>
            {[0, 1].map((dup) => (
              <div key={dup} className="tko-sponsor-track-group">
                {SPONSORS_ROW_1.map((sponsor) => (
                  <SponsorCard key={`${dup}-${sponsor.id}`} sponsor={sponsor} isEn={isEn} />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="sponsor-track-wrap" style={{ overflow: 'hidden', paddingBlock: '4px' }}>
          <div className="animate-sponsor-marquee-reverse" style={{ alignItems: 'center' }}>
            {[0, 1].map((dup) => (
              <div key={dup} className="tko-sponsor-track-group">
                {SPONSORS_ROW_2.map((sponsor) => (
                  <SponsorCard key={`${dup}-${sponsor.id}`} sponsor={sponsor} isEn={isEn} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sponsor Inquiry Callout Bar */}
      <div className="tko-container tko-section-inner">
        <div className="tko-sponsor-inquiry paper-shadow">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
            <div className="tko-icon-box tko-icon-box--lemon">
              <HandshakeIcon className="icon" aria-hidden="true" />
            </div>
            <div>
              <div
                className="tko-mono"
                style={{
                  fontSize: '0.625rem',
                  fontWeight: 700,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--tko-amber-dark)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                }}
              >
                <SparklesIcon className="icon" style={{ ['--icon-size' as string]: '12px' }} aria-hidden="true" />
                <span>{isEn ? 'SPONSORSHIP INQUIRIES' : '2027 贊助合作募集中'}</span>
              </div>
              <p style={{ fontWeight: 700, color: 'var(--tko-foil)', marginTop: '0.125rem' }}>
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
            className="btn btn-primary btn-sm"
            style={{ flexShrink: 0, textTransform: 'uppercase', letterSpacing: '0.14em' }}
          >
            <span>{isEn ? 'Become a Sponsor' : '聯繫主辦團隊'}</span>
            <ArrowUpRightIcon className="icon" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default SponsorMarquee;
