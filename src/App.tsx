import { HeroSection } from './components/hero/HeroSection';
import { Navbar } from './components/layout/Navbar';
import { AboutSection } from './components/sections/AboutSection';
import { AwardsSection } from './components/sections/AwardsSection';
import { CoordinatorsSection, Footer } from './components/sections/ContactFooter';
import { EligibilitySection } from './components/sections/EligibilitySection';
import { FaqSection } from './components/sections/FaqSection';
import { RegistrationBanner } from './components/sections/RegistrationBanner';
import { StagesSection } from './components/sections/StagesSection';
import { TimelineSection } from './components/sections/TimelineSection';
import { TracksSection } from './components/sections/TracksSection';
import { WhyParticipateSection } from './components/sections/WhyParticipateSection';

export function App() {
  return (
    <div className="min-h-screen bg-[#FFFBF5] text-[#1B1325]">
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <TracksSection />
        <EligibilitySection />
        <StagesSection />
        <CoordinatorsSection />
        <TimelineSection />
        <AwardsSection />
        <WhyParticipateSection />
        <FaqSection />
        <RegistrationBanner />
      </main>
      <Footer />
    </div>
  );
}

export default App;
