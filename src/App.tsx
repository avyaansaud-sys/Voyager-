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
      <Navbar onNavigateToContact={navigateToContact} />
      <main className="flex-1">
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
    </div>
  );
}
