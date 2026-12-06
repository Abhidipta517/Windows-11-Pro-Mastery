import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ToolsWorkbench from './components/ToolsWorkbench';
import AdSlotBanner from './components/AdSlotBanner';
import RecommendedStack from './components/RecommendedStack';
import GuidesStore from './components/GuidesStore';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import { LegalModal, type LegalDocType } from './components/LegalModals';

export default function App() {
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocType>(null);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      <main>
        <Hero />

        <ToolsWorkbench />

        <AdSlotBanner
          slotId="winshield-mid-leaderboard"
          slotLabel="Sponsor / Ad Space"
        />

        <RecommendedStack />

        <AdSlotBanner
          slotId="winshield-store-leaderboard"
          slotLabel="Sponsor / Ad Space"
        />

        <GuidesStore />

        <FaqSection />
      </main>

      <Footer onOpenLegal={(doc) => setActiveLegalDoc(doc)} />

      <LegalModal
        activeDoc={activeLegalDoc}
        onClose={() => setActiveLegalDoc(null)}
      />
    </div>
  );
}
