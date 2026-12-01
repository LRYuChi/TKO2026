import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { KendamaMarkIcon } from './BrandMotifs';

const Navbar: React.FC = () => {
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
    { name: '活動內容', en: 'Categories', id: 'details' },
    { name: '報名資訊', en: 'Register', id: 'registration' },
    { name: '賽制規則', en: 'Rules', id: 'rules' },
    { name: '活動賽程', en: 'Schedule', id: 'schedule' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-tko-ivory/95 backdrop-blur-md border-b border-tko-foil/10 py-3 shadow-[0_4px_24px_-12px_rgba(17,17,14,0.1)]'
          : 'bg-tko-ivory/70 backdrop-blur-sm border-b border-tko-foil/5 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* 2027 Brand Lockup */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3.5 group focus:outline-none"
            aria-label="2027 Taiwan Kendama Open Home"
          >
            <div className="flex items-center justify-center bg-tko-lemon px-2.5 py-2 border border-tko-foil/15 group-hover:bg-tko-foil group-hover:text-tko-lemon transition-colors duration-200">
              <KendamaMarkIcon className="h-4 w-auto" />
            </div>

            <div className="flex items-baseline gap-2">
              <span className="font-display font-extralight text-2xl sm:text-3xl tracking-tight text-tko-foil leading-none">
                2027
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-heading font-extrabold text-lg sm:text-xl tracking-tight text-tko-foil">
                  TAIWAN{' '}
                  <span className="text-tko-amber">KENDAMA OPEN</span>
                </span>
                <span className="text-[10px] font-medium tracking-[0.22em] text-tko-muted mt-0.5">
                  臺灣劍玉公開賽 · KAOHSIUNG
                </span>
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="主要導覽">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => scrollToSection(e, link.id)}
                className="group relative py-1 text-sm font-semibold tracking-wider text-tko-ink/80 hover:text-tko-foil transition-colors"
              >
                <span>{link.name}</span>
                <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-tko-amber group-hover:w-full transition-all duration-200" />
              </a>
            ))}

            <a
              id="nav-register-btn"
              href="#registration"
              onClick={(e) => scrollToSection(e, 'registration')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-tko-foil text-tko-ivory text-sm font-bold tracking-widest hover:bg-tko-lemon hover:text-tko-foil border border-tko-foil transition-colors duration-200"
            >
              <span>立即報名</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            id="mobile-menu-toggle"
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-tko-foil hover:bg-tko-lemon/50 transition-colors"
            aria-label={isOpen ? '關閉選單' : '開啟選單'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-tko-ivory border-t border-tko-foil/10 shadow-xl animate-fade-in">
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
                  <span>{link.name}</span>
                </span>
                <span className="font-mono text-xs uppercase tracking-widest text-tko-muted">
                  {link.en}
                </span>
              </a>
            ))}
            <div className="pt-4">
              <a
                href="#registration"
                onClick={(e) => scrollToSection(e, 'registration')}
                className="flex items-center justify-center gap-2 w-full px-5 py-3.5 bg-tko-foil text-tko-lemon font-bold text-base tracking-widest hover:bg-tko-amber hover:text-white transition-colors"
              >
                <span>立即報名 REGISTER</span>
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