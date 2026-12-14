import { useState } from 'react';
import { SiteHeader } from './components/SiteHeader';
import { HeroShowreel } from './components/HeroShowreel';
import { StatementSection } from './components/StatementSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { VisionShowcaseSection } from './components/VisionShowcaseSection';
import { WeAreShmSection } from './components/WeAreShmSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { WhatsNewAndClientsSection } from './components/WhatsNewAndClientsSection';
import { LetsTalkFooter } from './components/LetsTalkFooter';
import { WhatsAppButton } from './components/WhatsAppButton';
import { VoiceAgent } from './components/VoiceAgent';
import { CONTACT_INFO } from './data/company';
import { usePageBackground } from './components/ScrollTheme';

export function App() {
  const [preselectedProduct, setPreselectedProduct] = useState<string | null>(null);

  const handleAddProductToBrief = (productName: string) => {
    setPreselectedProduct(productName);
    document.getElementById('talk')?.scrollIntoView({ behavior: 'smooth' });
  };

  // One page colour that crossfades between sections as you scroll.
  const pageBg = usePageBackground('#122424');

  return (
    <div
      style={{ backgroundColor: pageBg }}
      className="relative min-h-screen text-[#1c3232] transition-colors duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] selection:bg-[#85efe3] selection:text-[#1c3232]"
    >
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#1c3232] focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <SiteHeader />

      <main>
        <HeroShowreel />
        <StatementSection />
        <SelectedWorkSection onAddProductToBrief={handleAddProductToBrief} />
        <WeAreShmSection />
        <VisionShowcaseSection onAddProductToBrief={handleAddProductToBrief} />
        <ExpertiseSection />
        <WhatsNewAndClientsSection />
        <LetsTalkFooter preselectedProduct={preselectedProduct} />
      </main>

      <WhatsAppButton href={CONTACT_INFO.whatsappUrl} />
      <VoiceAgent />
    </div>
  );
}

export default App;
