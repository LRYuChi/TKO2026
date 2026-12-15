import React from 'react';
import { Facebook, Instagram, Mail, ArrowUp, ShoppingBag, ArrowUpRight } from 'lucide-react';
import { TkoBrandLogo, TkoHeaderLockup } from './BrandMotifs';
import { useLanguage } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
  const { isEn } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="foil-surface text-tko-ivory relative overflow-hidden">
      {/* South Kendama Official Gear Cross-Promo Band */}
      <div className="bg-tko-ivory text-tko-foil border-t border-tko-foil/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 bg-tko-foil text-tko-lemon flex items-center justify-center shrink-0">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <span className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-tko-amber-dark block">
                {isEn ? 'GEAR UP FOR KAOHSIUNG' : 'GEAR UP FOR KAOHSIUNG · 賽前備戰裝備'}
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-tko-foil">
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
            className="inline-flex items-center gap-2 px-6 py-3 bg-tko-foil text-tko-lemon font-bold text-sm tracking-wider uppercase hover:bg-tko-amber hover:text-white transition-colors shrink-0"
          >
            <span>{isEn ? 'Visit South Kendama Shop' : '逛逛南方劍客商店'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Signature 2027 Sunlit Lemon Top Band */}
      <div className="bg-tko-lemon text-tko-foil py-5 border-y border-tko-foil/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <TkoBrandLogo className="w-28 h-auto text-tko-foil shrink-0" />
            <span className="font-heading font-bold text-lg sm:text-xl tracking-[0.14em] text-tko-amber-dark uppercase">
              YOU&apos;RE INVITED · COME JOIN US IN KAOHSIUNG
            </span>
          </div>
          <span className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-tko-foil">
            2027.03.27 — 03.28
          </span>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex flex-wrap items-center gap-3.5 mb-5">
              <div className="bg-tko-lemon text-tko-foil px-3 py-2 shrink-0">
                <TkoBrandLogo className="h-4 w-auto" />
              </div>
              <TkoHeaderLockup className="h-7 sm:h-8 w-auto" tone="dark" />
            </div>
            <p className="text-sm text-tko-ivory/65 leading-relaxed max-w-sm">
              {isEn
                ? 'Official tournament page for the 2027 Taiwan Kendama Open. Bringing together kendama players from across Taiwan and around the world in Kaohsiung.'
                : '2027 臺灣劍玉公開賽官方活動頁面。凝聚台灣與國際劍玉社群，邀請所有熱愛劍玉的玩家在高雄見面。'}
            </p>
          </div>

          {/* Organizers Column */}
          <div className="md:col-span-4 space-y-4">
            <div>
              <div className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-tko-lemon mb-1">
                {isEn ? 'ORGANIZER' : 'ORGANIZER · 主辦單位'}
              </div>
              <div className="font-heading font-bold text-lg tracking-wider text-white">
                SOUTH KENDAMA
              </div>
            </div>
            <div>
              <div className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-tko-amber mb-1">
                {isEn ? 'CO-ORGANIZER' : 'CO-ORGANIZER · 協辦單位'}
              </div>
              <div className="font-heading font-bold text-lg tracking-wider text-white">
                CENTRAL KENDAMA
              </div>
            </div>
          </div>

          {/* Connect & Back to Top */}
          <div className="md:col-span-3 flex flex-col justify-between md:items-end gap-6">
            <div>
              <div className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-white/50 mb-3 md:text-right">
                FOLLOW US
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="#"
                  aria-label="Instagram"
                  className="w-10 h-10 border border-white/15 flex items-center justify-center text-white/75 hover:bg-tko-lemon hover:text-tko-foil hover:border-tko-lemon transition-colors"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="#"
                  aria-label="Facebook"
                  className="w-10 h-10 border border-white/15 flex items-center justify-center text-white/75 hover:bg-tko-lemon hover:text-tko-foil hover:border-tko-lemon transition-colors"
                >
                  <Facebook size={18} />
                </a>
                <a
                  href="#"
                  aria-label="Email"
                  className="w-10 h-10 border border-white/15 flex items-center justify-center text-white/75 hover:bg-tko-amber hover:text-white hover:border-tko-amber transition-colors"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>

            <button
              id="back-to-top-btn"
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white/60 hover:text-tko-lemon transition-colors self-start md:self-end"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-white/45">
          <p>&copy; 2027 Taiwan Kendama Open. All rights reserved.</p>
          <p className="tracking-widest uppercase">
            KAOHSIUNG, TAIWAN · MARCH 27–28, 2027
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;