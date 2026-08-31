'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, CheckCircle2, ChevronDown } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/data';

interface HeroProps {
  onExploreServices?: () => void;
}

export function Hero({ onExploreServices }: HeroProps) {
  return (
    <section id="home" className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden bg-slate-100">
      {/* Background Video / Animated Technical Backdrop with Light Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* HTML5 video element with clean video fallback loop */}
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=2000&q=80"
          className="w-full h-full object-cover object-center scale-105 filter saturate-[0.85] brightness-[1.05]"
        >
          {/* Public domain / royalty-free clean water processing video sample */}
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-water-flowing-in-a-treatment-plant-42861-large.mp4"
            type="video/mp4"
          />
        </video>

        {/* Crisp Light Overlay to ensure high readability and strict light-theme aesthetic */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-50/95 via-slate-50/90 to-slate-100/80 backdrop-blur-[1px]" />
        
        {/* Subtle engineering grid watermark */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(#0073bc 1px, transparent 1px)`,
            backgroundSize: '28px 28px',
          }}
        />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          {/* Trust Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-slate-200/90 shadow-xs mb-6 text-xs font-semibold tracking-wide text-slate-700">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>ESTABLISHED 1998</span>
            <span className="text-slate-300">•</span>
            <span className="text-sky-700">TRIPLE ISO CERTIFIED</span>
            <span className="text-slate-300">•</span>
            <span>BHOPAL, INDIA</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.15] max-w-4xl">
            India&apos;s Leading Water Treatment &amp; Automation Company
          </h1>

          {/* Subheading / Tagline */}
          <p className="mt-5 text-base sm:text-lg md:text-xl text-slate-600 max-w-3xl leading-relaxed font-normal">
            Turnkey municipal water treatment plants (WTP/STP), industrial effluent recycling (RO/ETP),
            and custom SCADA/PLC telemetry engineering. Trusted across India with a{' '}
            <span className="font-semibold text-slate-900">₹200+ Crore</span> executed project portfolio.
          </p>

          {/* Single Focused CTA Button */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <a
              href="#services"
              onClick={onExploreServices}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 text-base font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-md transition-all shadow-sm hover:shadow-md"
            >
              <span>Explore Engineering Solutions</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            
            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-slate-800 bg-white/90 hover:bg-white border border-slate-300 hover:border-slate-400 rounded-md transition-all shadow-2xs"
            >
              <span>Request Technical Proposal</span>
            </a>
          </div>

          {/* Trust Highlights Strip under CTA */}
          <div className="mt-12 pt-8 border-t border-slate-200/80 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-left w-full max-w-3xl">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-sky-700 shrink-0" />
              <span className="text-xs sm:text-sm font-medium text-slate-700">WTP &amp; STP Turnkey EPC</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-sky-700 shrink-0" />
              <span className="text-xs sm:text-sm font-medium text-slate-700">Industrial ZLD &amp; RO</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-sky-700 shrink-0" />
              <span className="text-xs sm:text-sm font-medium text-slate-700">SCADA &amp; PLC Automation</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-sky-700 shrink-0" />
              <span className="text-xs sm:text-sm font-medium text-slate-700">IoT Remote Telemetry</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Down indicator */}
      <a
        href="#about"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-slate-400 hover:text-sky-700 transition-colors p-2"
        aria-label="Scroll to About section"
      >
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </a>
    </section>
  );
}
