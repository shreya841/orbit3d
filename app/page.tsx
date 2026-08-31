'use client';

import React, { useState } from 'react';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { AboutStats } from '@/components/AboutStats';
import { ServicesGrid } from '@/components/ServicesGrid';
import { ClientsProjects } from '@/components/ClientsProjects';
import { Certifications } from '@/components/Certifications';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';

export default function Home() {
  const [selectedServiceForQuote, setSelectedServiceForQuote] = useState<string>('Water Treatment Plants (WTP)');

  const handleSelectServiceForQuote = (serviceTitle: string) => {
    setSelectedServiceForQuote(serviceTitle);
  };

  const handleExploreServices = () => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-sky-100 selection:text-sky-900">
      {/* 1. Header: sticky, white/light background, logo left, nav right */}
      <Header onOpenContact={handleOpenContact} />

      <main className="flex-grow">
        {/* 2. Hero Section: full-width video backdrop, light overlay, headline + tagline, 1 CTA */}
        <Hero onExploreServices={handleExploreServices} />

        {/* 3. About / stats strip: short intro paragraph + row of key numbers */}
        <AboutStats />

        {/* 4. Services grid: 9 cards with clean icons + descriptions */}
        <ServicesGrid onSelectServiceForQuote={handleSelectServiceForQuote} />

        {/* 5. Clients / projects section: client names, sectors, portfolio case studies */}
        <ClientsProjects />

        {/* 6. Certifications section: three ISO badges in a row */}
        <Certifications />

        {/* 7. Contact / CTA section: RFP and project proposal form + office details */}
        <ContactSection initialService={selectedServiceForQuote} />
      </main>

      {/* 8. Footer: standard company info, quick links, contact details */}
      <Footer />
    </div>
  );
}
