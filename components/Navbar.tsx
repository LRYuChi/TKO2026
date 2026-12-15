import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Globe } from 'lucide-react';
import { TkoBrandLogo, TkoHeaderLockup } from './BrandMotifs';
import { useLanguage } from '../contexts/LanguageContext';

const Navbar: React.FC = () => {
  const { lang, isEn, toggleLang } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const navLinks = [
    { zh: '活動內容', en: 'Categories', id: 'details' },
    { zh: '報名資訊', en: 'Register', id: 'registration' },
    { zh: '賽制規則', en: 'Rules', id: 'rules' },
    { zh: '活動賽程', en: 'Schedule', id: 'schedule' },
    { zh: '贊助廠商', en: 'Sponsors', id: 'sponsors' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-tko-ivory/95 backdrop-blur-md border-b border-tko-foil/10 py-3 shadow-[0_4px_24px_-12px_rgba(35,31,32,0.1)]'
          : 'bg-tko-ivory/75 backdrop-blur-sm border-b border-tko-foil/5 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center gap-3">
          {/* Authentic 2027 TKO Primary Brand Logo + Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 sm:gap-3.5 group focus:outline-none min-w-0 overflow-hidden"
            aria-label="2027 Taiwan Kendama Open Home"
          >
            <div className="flex items-center justify-center bg-tko-lemon px-2 sm:px-3 py-1.5 sm:py-2 border border-tko-foil/15 text-tko-foil group-hover:bg-tko-foil group-hover:text-tko-lemon transition-colors duration-200 shrink-0">
              <TkoBrandLogo className="h-3 sm:h-4 w-auto" />
            </div>
            <TkoHeaderLockup
              className="h-4 sm:h-7 w-auto max-w-[132px] sm:max-w-none shrink min-w-0"
              tone="light"
            />
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label={isEn ? 'Primary Navigation' : '主要導覽'}
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => scrollToSection(e, link.id)}
                className="group relative py-1 text-sm font-semibold tracking-wider text-tko-ink/80 hover:text-tko-foil transition-colors whitespace-nowrap"
              >
                <span>{isEn ? link.en : link.zh}</span>
                <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-tko-amber group-hover:w-full transition-all duration-200" />
              </a>
            ))}

            {/* Language Switcher Pill */}
            <button
              id="lang-toggle-btn"
              type="button"
              onClick={toggleLang}
              aria-label={isEn ? '切換為繁體中文' : 'Switch to English'}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-white border border-tko-foil/20 text-tko-foil font-mono text-xs font-bold tracking-wider hover:border-tko-foil hover:bg-tko-lemon/50 transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-tko-amber" />
              <span className={lang === 'zh' ? 'text-tko-foil' : 'text-tko-muted'}>繁中</span>
              <span className="text-tko-foil/30">/</span>
              <span className={lang === 'en' ? 'text-tko-foil' : 'text-tko-muted'}>EN</span>
            </button>

            <a
              id="nav-register-btn"
              href="#registration"
              onClick={(e) => scrollToSection(e, 'registration')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-tko-foil text-tko-ivory text-sm font-bold tracking-widest hover:bg-tko-lemon hover:text-tko-foil border border-tko-foil transition-colors duration-200 whitespace-nowrap"
            >
              <span>{isEn ? 'REGISTER' : '立即報名'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </nav>

          {/* Mobile Controls: Language Toggle + Menu Button */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              id="mobile-lang-toggle-btn"
              type="button"
              onClick={toggleLang}
              aria-label={isEn ? '切換為繁體中文' : 'Switch to English'}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-white border border-tko-foil/20 text-tko-foil font-mono text-[11px] font-bold tracking-wider hover:bg-tko-lemon/60 transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-tko-amber" />
              <span>{isEn ? '繁中' : 'EN'}</span>
            </button>

            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-tko-foil hover:bg-tko-lemon/50 transition-colors"
              aria-label={
                isOpen
                  ? isEn
                    ? 'Close menu'
                    : '關閉選單'
                  : isEn
                    ? 'Open menu'
                    : '開啟選單'
              }
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-tko-ivory border-t border-tko-foil/10 shadow-xl animate-fade-in">
          <div className="px-4 pt-3 pb-6 space-y-1">
            {navLinks.map((link, idx) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => scrollToSection(e, link.id)}
                className="flex items-center justify-between px-3 py-3.5 text-base font-semibold text-tko-ink hover:bg-tko-lemon/40 border-b border-tko-foil/10 last:border-0 transition-colors"
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono text-xs text-tko-amber">
                    0{idx + 1}
                  </span>
                  <span>{isEn ? link.en : link.zh}</span>
                </span>
                <span className="font-mono text-xs uppercase tracking-widest text-tko-muted">
                  {isEn ? link.zh : link.en}
                </span>
              </a>
            ))}
            <div className="pt-4">
              <a
                href="#registration"
                onClick={(e) => scrollToSection(e, 'registration')}
                className="flex items-center justify-center gap-2 w-full px-5 py-3.5 bg-tko-foil text-tko-lemon font-bold text-base tracking-widest hover:bg-tko-amber hover:text-white transition-colors"
              >
                <span>{isEn ? 'REGISTER NOW' : '立即報名 REGISTER'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;