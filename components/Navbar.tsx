import React, { useState, useEffect } from 'react';
import MenuIcon from '@master/icons-react/native/20/soft/menu';
import XIcon from '@master/icons-react/native/20/soft/x';
import ArrowUpRightIcon from '@master/icons-react/native/16/soft/arrow-up-right';
import GlobeIcon from '@master/icons-react/native/16/soft/globe';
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
    { zh: '贊助廠商', en: 'Sponsors', id: 'sponsors' },
    { zh: '活動內容', en: 'Categories', id: 'details' },
    { zh: '報名資訊', en: 'Register', id: 'registration' },
    { zh: '賽制規則', en: 'Rules', id: 'rules' },
    { zh: '活動賽程', en: 'Schedule', id: 'schedule' },
  ];

  return (
    <header className={`tko-navbar ${isScrolled ? 'tko-navbar--scrolled' : ''}`}>
      <div className="tko-container">
        <div className="tko-navbar-row">
          {/* Authentic 2027 TKO Primary Brand Logo + Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="tko-brand-link"
            aria-label="2027 Taiwan Kendama Open Home"
          >
            <div className="tko-brand-mark-box">
              <TkoBrandLogo className="tko-brand-logo-sm" />
            </div>
            <TkoHeaderLockup className="tko-header-lockup" tone="light" />
          </a>

          {/* Desktop Navigation */}
          <nav
            className="tko-nav-desktop"
            aria-label={isEn ? 'Primary Navigation' : '主要導覽'}
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => scrollToSection(e, link.id)}
                className="tko-nav-link"
              >
                {isEn ? link.en : link.zh}
              </a>
            ))}

            {/* Master UI Language Switcher Button */}
            <button
              id="lang-toggle-btn"
              type="button"
              onClick={toggleLang}
              aria-label={isEn ? '切換為繁體中文' : 'Switch to English'}
              className="btn btn-sm tko-btn-outline tko-lang-btn"
            >
              <GlobeIcon className="icon" style={{ color: 'var(--tko-amber)' }} aria-hidden="true" />
              <span className={lang === 'zh' ? '' : 'tko-lang-muted'}>繁中</span>
              <span className="tko-lang-sep">/</span>
              <span className={lang === 'en' ? '' : 'tko-lang-muted'}>EN</span>
            </button>

            <a
              id="nav-register-btn"
              href="#registration"
              onClick={(e) => scrollToSection(e, 'registration')}
              className="btn btn-primary"
              style={{ letterSpacing: '0.12em' }}
            >
              <span>{isEn ? 'REGISTER' : '立即報名'}</span>
              <ArrowUpRightIcon className="icon" aria-hidden="true" />
            </a>
          </nav>

          {/* Mobile Controls: Language Toggle + Menu Button */}
          <div className="tko-nav-mobile-controls">
            <button
              id="mobile-lang-toggle-btn"
              type="button"
              onClick={toggleLang}
              aria-label={isEn ? '切換為繁體中文' : 'Switch to English'}
              className="btn btn-sm tko-btn-outline tko-lang-btn"
            >
              <GlobeIcon className="icon" style={{ color: 'var(--tko-amber)' }} aria-hidden="true" />
              <span>{isEn ? '繁中' : 'EN'}</span>
            </button>

            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="btn btn-quiet btn-square"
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
              {isOpen ? (
                <XIcon className="icon" aria-hidden="true" />
              ) : (
                <MenuIcon className="icon" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="tko-mobile-drawer animate-fade-in">
          <div className="tko-mobile-drawer-inner">
            {navLinks.map((link, idx) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => scrollToSection(e, link.id)}
                className="tko-mobile-nav-link"
              >
                <span className="tko-mobile-nav-left">
                  <span className="tko-mobile-nav-num">0{idx + 1}</span>
                  <span>{isEn ? link.en : link.zh}</span>
                </span>
                <span className="tko-mobile-nav-sub">
                  {isEn ? link.zh : link.en}
                </span>
              </a>
            ))}
            <div style={{ paddingTop: '1rem' }}>
              <a
                href="#registration"
                onClick={(e) => scrollToSection(e, 'registration')}
                className="btn btn-primary btn-lg"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <span>{isEn ? 'REGISTER NOW' : '立即報名 REGISTER'}</span>
                <ArrowUpRightIcon className="icon" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;