/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProductsSection } from './components/ProductsSection';
import { ServicesSection } from './components/ServicesSection';
import { InstitutionalSection } from './components/InstitutionalSection';
import { GallerySection } from './components/GallerySection';
import { NetworkSection } from './components/NetworkSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WelcomePopup } from './components/WelcomePopup';

export default function App() {
  const [selectedTopic, setSelectedTopic] = useState('General Institutional Inquiry');

  const navigateToContact = (topic?: string) => {
    if (topic) {
      setSelectedTopic(topic);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => {
        const nameInput = document.getElementById('inquiry-name');
        if (nameInput instanceof HTMLInputElement) {
          nameInput.focus({ preventScroll: true });
        }
      }, 450);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1528]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0022B0] focus:text-white focus:rounded-lg focus:text-sm focus:font-semibold focus:shadow-lg"
      >
        Skip to main content
      </a>
      <Navbar onNavigateToContact={navigateToContact} />
      <main id="main-content" className="flex-1">
        <HeroSection onNavigateToContact={navigateToContact} />
        <AboutSection onNavigateToContact={navigateToContact} />
        <ProductsSection onInquire={navigateToContact} />
        <ServicesSection onInquire={navigateToContact} />
        <InstitutionalSection onInquire={navigateToContact} />
        <GallerySection />
        <NetworkSection />
        <ContactSection
          selectedTopic={selectedTopic}
          onTopicChange={setSelectedTopic}
        />
      </main>
      <Footer />
      <WelcomePopup />
    </div>
  );
}
