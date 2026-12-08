import { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { NAV_ITEMS, SITE_BRAND } from '../data/content';
import type { Language } from '../utils/pilgrimage';

interface NavbarProps {
  language: Language;
  onToggleLanguage: (lang: Language) => void;
  activeSection: string;
}

export function Navbar({
  language,
  onToggleLanguage,
  activeSection,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#070B09]/92 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-black/75 via-black/35 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-6 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#F6F4EF] hover:text-[#D4A853] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] rounded"
        >
          {SITE_BRAND.englishName}
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label={language === 'si' ? 'ප්‍රධාන මෙනුව' : 'Primary Navigation'}
          className="hidden xl:flex items-center gap-5 text-[13px] font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] rounded ${
                  isActive
                    ? 'text-[#D4A853]'
                    : 'text-[#F6F4EF]/85 hover:text-[#F6F4EF]'
                }`}
              >
                <span>{item.label[language]}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#D4A853] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher & Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label={language === 'si' ? 'භාෂාව තෝරන්න' : 'Select language'}
            className="inline-flex items-center rounded-lg border border-white/15 bg-[#0E2920]/70 p-0.5"
          >
            <Globe
              aria-hidden="true"
              className="ml-2 mr-1 h-3.5 w-3.5 text-[#D4A853] hidden sm:block shrink-0"
            />
            <button
              type="button"
              onClick={() => onToggleLanguage('si')}
              aria-pressed={language === 'si'}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'si'
                  ? 'bg-[#D4A853] text-[#070B09] font-semibold'
                  : 'text-[#F6F4EF]/80 hover:text-[#F6F4EF]'
              }`}
            >
              සිංහල
            </button>
            <button
              type="button"
              onClick={() => onToggleLanguage('en')}
              aria-pressed={language === 'en'}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'en'
                  ? 'bg-[#D4A853] text-[#070B09] font-semibold'
                  : 'text-[#F6F4EF]/80 hover:text-[#F6F4EF]'
              }`}
            >
              English
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              mobileOpen
                ? language === 'si'
                  ? 'මෙනුව වසන්න'
                  : 'Close navigation menu'
                : language === 'si'
                  ? 'මෙනුව විවෘත කරන්න'
                  : 'Open navigation menu'
            }
            className="xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#0E2920]/80 text-[#F6F4EF] hover:border-[#D4A853]/50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`xl:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? 'max-h-[480px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <nav
          aria-label={language === 'si' ? 'ජංගම මෙනුව' : 'Mobile Navigation'}
          className="border-t border-white/10 bg-[#070B09]/98 px-5 py-4 grid grid-cols-2 gap-2"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`flex items-center min-h-[44px] px-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#0E2920] text-[#D4A853] border border-[#D4A853]/30'
                    : 'text-[#F6F4EF]/85 hover:bg-white/5 hover:text-[#F6F4EF]'
                }`}
              >
                {item.label[language]}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
