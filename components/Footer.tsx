import React from 'react';
import BrandFacebookIcon from '@master/icons-react/native/20/soft/brand-facebook';
import BrandInstagramIcon from '@master/icons-react/native/20/soft/brand-instagram';
import MailIcon from '@master/icons-react/native/20/soft/mail';
import ArrowUpIcon from '@master/icons-react/native/16/soft/arrow-up';
import ShoppingBagIcon from '@master/icons-react/native/20/soft/shopping-bag';
import ArrowUpRightIcon from '@master/icons-react/native/16/soft/arrow-up-right';
import { TkoBrandLogo, TkoHeaderLockup } from './BrandMotifs';
import { useLanguage } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
  const { isEn } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="foil-surface" style={{ color: 'var(--tko-ivory)', position: 'relative', overflow: 'hidden' }}>
      {/* South Kendama Official Gear Cross-Promo Band */}
      <div className="tko-footer-shop">
        <div className="tko-container">
          <div className="tko-footer-shop-row">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div className="tko-icon-box tko-icon-box--lg tko-icon-box--foil">
                <ShoppingBagIcon className="icon" aria-hidden="true" />
              </div>
              <div>
                <span
                  className="tko-mono"
                  style={{
                    fontSize: '0.6875rem',
                    fontWeight: 700,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--tko-amber-dark)',
                    display: 'block',
                  }}
                >
                  {isEn ? 'GEAR UP FOR KAOHSIUNG' : 'GEAR UP FOR KAOHSIUNG · 賽前備戰裝備'}
                </span>
                <h3 style={{ fontSize: '1.1875rem', fontWeight: 700, color: 'var(--tko-foil)' }}>
                  {isEn
                    ? 'Shop Competition Kendamas & Official TKO Gear at South Kendama'
                    : '前往 South Kendama 南方劍客官方選物店挑選競技劍玉與 TKO 周邊'}
                </h3>
              </div>
            </div>

            <a
              id="footer-southkendama-shop"
              href="https://southkendama.com/shop/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ flexShrink: 0, textTransform: 'uppercase' }}
            >
              <span>{isEn ? 'Visit South Kendama Shop' : '逛逛南方劍客商店'}</span>
              <ArrowUpRightIcon className="icon" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Signature 2027 Sunlit Lemon Top Band */}
      <div className="tko-footer-lemon-band">
        <div
          className="tko-container"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <TkoBrandLogo style={{ width: '7rem', height: 'auto', color: 'var(--tko-foil)', flexShrink: 0 }} />
            <span
              className="tko-heading"
              style={{
                fontWeight: 700,
                fontSize: '1.2rem',
                letterSpacing: '0.14em',
                color: 'var(--tko-amber-dark)',
                textTransform: 'uppercase',
              }}
            >
              YOU&apos;RE INVITED · COME JOIN US IN KAOHSIUNG
            </span>
          </div>
          <span
            className="tko-mono"
            style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--tko-foil)',
            }}
          >
            2027.03.27 — 03.28
          </span>
        </div>
      </div>

      {/* Main Dark Foil Colophon */}
      <div className="tko-container" data-theme="dark" style={{ paddingBlock: '4rem' }}>
        <div className="tko-footer-colophon">
          {/* Brand Column */}
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.875rem', marginBottom: '1.25rem' }}>
              <div
                style={{
                  background: 'var(--tko-lemon)',
                  color: 'var(--tko-foil)',
                  padding: '0.5rem 0.75rem',
                  flexShrink: 0,
                }}
              >
                <TkoBrandLogo style={{ height: '1rem', width: 'auto' }} />
              </div>
              <TkoHeaderLockup style={{ height: '1.85rem', width: 'auto' }} tone="dark" />
            </div>
            <p style={{ fontSize: '0.875rem', color: 'rgba(247, 247, 245, 0.65)', lineHeight: 1.65, maxWidth: '24rem' }}>
              {isEn
                ? 'Official tournament page for the 2027 Taiwan Kendama Open. Bringing together kendama players from across Taiwan and around the world in Kaohsiung.'
                : '2027 臺灣劍玉公開賽官方活動頁面。凝聚台灣與國際劍玉社群，邀請所有熱愛劍玉的玩家在高雄見面。'}
            </p>
          </div>

          {/* Organizers Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <div
                className="tko-mono"
                style={{
                  fontSize: '0.6875rem',
                  fontWeight: 700,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--tko-lemon)',
                  marginBottom: '0.25rem',
                }}
              >
                {isEn ? 'ORGANIZER' : 'ORGANIZER · 主辦單位'}
              </div>
              <div className="tko-heading" style={{ fontWeight: 700, fontSize: '1.125rem', letterSpacing: '0.06em', color: '#FFFFFF' }}>
                SOUTH KENDAMA
              </div>
            </div>
            <div>
              <div
                className="tko-mono"
                style={{
                  fontSize: '0.6875rem',
                  fontWeight: 700,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--tko-amber)',
                  marginBottom: '0.25rem',
                }}
              >
                {isEn ? 'CO-ORGANIZER' : 'CO-ORGANIZER · 協辦單位'}
              </div>
              <div className="tko-heading" style={{ fontWeight: 700, fontSize: '1.125rem', letterSpacing: '0.06em', color: '#FFFFFF' }}>
                CENTRAL KENDAMA
              </div>
            </div>
          </div>

          {/* Connect & Back to Top */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.5rem' }}>
            <div>
              <div
                className="tko-mono"
                style={{
                  fontSize: '0.6875rem',
                  fontWeight: 700,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'rgba(255, 255, 255, 0.5)',
                  marginBottom: '0.75rem',
                }}
              >
                FOLLOW US
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <a href="#" aria-label="Instagram" className="btn tko-btn-outline btn-square">
                  <BrandInstagramIcon className="icon" aria-hidden="true" />
                </a>
                <a href="#" aria-label="Facebook" className="btn tko-btn-outline btn-square">
                  <BrandFacebookIcon className="icon" aria-hidden="true" />
                </a>
                <a href="#" aria-label="Email" className="btn tko-btn-outline btn-square">
                  <MailIcon className="icon" aria-hidden="true" />
                </a>
              </div>
            </div>

            <button
              id="back-to-top-btn"
              type="button"
              onClick={scrollToTop}
              className="btn btn-quiet btn-sm"
              style={{
                alignSelf: 'flex-start',
                fontFamily: 'var(--font-tko-mono)',
                letterSpacing: '0.18em',
                color: 'rgba(255, 255, 255, 0.65)',
              }}
            >
              <span>BACK TO TOP</span>
              <ArrowUpIcon className="icon" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div
          className="tko-mono"
          style={{
            paddingTop: '2rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            fontSize: '0.75rem',
            color: 'rgba(255, 255, 255, 0.45)',
          }}
        >
          <p>&copy; 2027 Taiwan Kendama Open. All rights reserved.</p>
          <form method="post" action="/api/gate">
            <input type="hidden" name="action" value="logout" />
            <button type="submit" className="btn btn-quiet" id="lock-site" style={{ color: 'var(--tko-lemon)' }}>
              {isEn ? 'Sign out of preview' : '登出預覽'}
            </button>
          </form>
          <p style={{ letterSpacing: '0.14em', textTransform: 'uppercase' }}>
            KAOHSIUNG, TAIWAN · MARCH 27–28, 2027
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;