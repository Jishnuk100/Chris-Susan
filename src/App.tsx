import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { EnchantedParticles } from './components/EnchantedParticles';
import { TopNav } from './components/TopNav';
import { HeroBanner } from './components/HeroBanner';
import { CountdownSection } from './components/CountdownSection';
import { TwinStoryQuote } from './components/TwinStoryQuote';
import { CouplesShowcase } from './components/CouplesShowcase';
import { FamilyPortraitSection } from './components/FamilyPortraitSection';
import { CelebrationVenues } from './components/CelebrationVenues';
import { MapDirectionsSection } from './components/MapDirectionsSection';
import { FooterBlessing } from './components/FooterBlessing';
import { BottomProgressBar } from './components/BottomProgressBar';
import { LightboxImage, LightboxModal } from './components/LightboxModal';
import { WelcomePopup } from './components/WelcomePopup';

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);
  const [blessingBurstKey, setBlessingBurstKey] = useState(0);

  const handleOpenLightbox = (src: string, title: string, caption: string) => {
    setLightboxImage({ src, title, caption });
  };

  const handleEnterInvitation = () => {
    setShowWelcome(false);
    setBlessingBurstKey((k) => k + 1);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#F7E8EE] text-[#3A0C20] overflow-x-clip">
        <EnchantedParticles blessingBurstKey={blessingBurstKey} />
        <WelcomePopup isOpen={showWelcome} onEnter={handleEnterInvitation} />
        <TopNav />

        <main>
          {/* Scroll Chapter 1: Animated Fantasy Banner (Couple 1 Left | Animated Arch Center | Couple 2 Right) */}
          <HeroBanner />

          {/* Scroll Chapter 2: Live Engagement Countdown immediately after the Banner */}
          <CountdownSection />

          {/* Scroll Chapter 3: Introducing the Twin Brides, Quote & Matching Wedding Bible Verses */}
          <TwinStoryQuote onOpenLightbox={handleOpenLightbox} />

          {/* Scroll Chapter 4: The Two Betrothed Couples (Bride-first + Wonderful Fairytale Characters) */}
          <CouplesShowcase onOpenLightbox={handleOpenLightbox} />

          {/* Scroll Chapter 5: Enlarged Kochumackel Family Portrait & Bride's Family Details */}
          <FamilyPortraitSection onOpenLightbox={handleOpenLightbox} />

          {/* Scroll Chapter 6: Celebration Day, St. Luke's CSI Church & HRDT Centre */}
          <CelebrationVenues />

          {/* Scroll Chapter 7: Functioning Google Maps Redirect Links & Host Link Editor */}
          <MapDirectionsSection />
        </main>

        <FooterBlessing onSendBlessing={() => setBlessingBurstKey((k) => k + 1)} />

        <BottomProgressBar />

        <LightboxModal image={lightboxImage} onClose={() => setLightboxImage(null)} />
      </div>
    </MotionConfig>
  );
}
