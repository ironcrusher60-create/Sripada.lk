import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroWelcome } from './components/HeroWelcome';
import { AboutSection } from './components/AboutSection';
import { RoutesSection } from './components/RoutesSection';
import { GuideSection } from './components/GuideSection';
import { GallerySection } from './components/GallerySection';
import { VideoSection } from './components/VideoSection';
import { MapSection } from './components/MapSection';
import { ContactFooter } from './components/ContactFooter';
import { NAV_ITEMS } from './data/content';
import { resolveActiveSection, type Language } from './utils/pilgrimage';

export default function App() {
  const [language, setLanguage] = useState<Language>('si');
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedMapLocation, setSelectedMapLocation] = useState<string>('summit');

  const autoSkipped =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('autostart') === '1';

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const handleScroll = () => {
      const offsets = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        return {
          id: item.id,
          top: el ? el.offsetTop : Number.MAX_SAFE_INTEGER,
        };
      });
      setActiveSection(resolveActiveSection(offsets, window.scrollY));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#070B09] text-[#F6F4EF]">
        <Navbar
          language={language}
          onToggleLanguage={setLanguage}
          activeSection={activeSection}
        />

        <main>
          <HeroWelcome language={language} autoSkipped={autoSkipped} />
          <AboutSection language={language} />
          <RoutesSection
            language={language}
            onSelectMapLocation={setSelectedMapLocation}
          />
          <GuideSection language={language} />
          <GallerySection language={language} />
          <VideoSection language={language} />
          <MapSection
            language={language}
            selectedLocationId={selectedMapLocation}
            onSelectLocation={setSelectedMapLocation}
          />
        </main>

        <ContactFooter language={language} />
      </div>
    </MotionConfig>
  );
}
