import React, { useState } from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EventDetails from './components/EventDetails';
import Registration from './components/Registration';
import RulesSection from './components/RulesSection';
import Schedule from './components/Schedule';
import SponsorMarquee from './components/SponsorMarquee';
import Footer from './components/Footer';
import { DivisionId } from './data/eventData';

function App() {
  const [selectedDivision, setSelectedDivision] = useState<DivisionId>('novice');
  const [scheduleExternalFilter, setScheduleExternalFilter] = useState<DivisionId | null>(null);

  const handleApplyDivision = (
    division: DivisionId,
    targetSection: 'rules' | 'registration' | 'schedule'
  ) => {
    setSelectedDivision(division);
    if (targetSection === 'schedule') {
      setScheduleExternalFilter(division);
    }
    const targetId =
      targetSection === 'registration' ? 'story-card-builder' : targetSection;
    window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-tko-ivory text-tko-ink selection:bg-tko-lemon selection:text-tko-foil">
        <Navbar />
        <main>
          <Hero />
          <SponsorMarquee />
          <EventDetails onApplyDivision={handleApplyDivision} />
          <Registration selectedDivision={selectedDivision} />
          <RulesSection
            selectedDivision={selectedDivision}
            onDivisionChange={setSelectedDivision}
          />
          <Schedule externalFilter={scheduleExternalFilter} />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;