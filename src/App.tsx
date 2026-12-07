import { useEffect, useState } from 'react';
import { BusinessShowcaseSection } from './components/BusinessShowcaseSection';
import { FaqAndFooter } from './components/FaqAndFooter';
import { FeaturesSection } from './components/FeaturesSection';
import { HeroSection } from './components/HeroSection';
import { HowItWorksAndPricing } from './components/HowItWorksAndPricing';
import { Navbar } from './components/Navbar';
import { PainAndSolutionSection } from './components/PainAndSolutionSection';
import { ScreenLightbox, type LightboxImage } from './components/ScreenLightbox';
import { ScreensShowcaseSection } from './components/ScreensShowcaseSection';

export default function App() {
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);

  useEffect(() => {
    const currentUrl = window.location.origin + window.location.pathname;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', currentUrl);

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', currentUrl);

    const absoluteOgImage = `${window.location.origin}/assets/aistudio/image_2081cd1d.png`;
    document.querySelector('meta[property="og:image"]')?.setAttribute('content', absoluteOgImage);
    document.querySelector('meta[name="twitter:image"]')?.setAttribute('content', absoluteOgImage);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFBF7] text-[#1B1410]">
      <Navbar />

      <main className="flex-1">
        <HeroSection onOpenLightbox={setLightboxImage} />
        <PainAndSolutionSection />
        <ScreensShowcaseSection onOpenLightbox={setLightboxImage} />
        <FeaturesSection />
        <BusinessShowcaseSection onOpenLightbox={setLightboxImage} />
        <HowItWorksAndPricing />
        <FaqAndFooter />
      </main>

      <ScreenLightbox
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />
    </div>
  );
}
