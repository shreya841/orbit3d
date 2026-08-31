'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Droplets,
  Waves,
  Layers,
  Factory,
  Activity,
  Cpu,
  Radio,
  Gauge,
  Sun,
  ArrowRight,
  SlidersHorizontal,
} from 'lucide-react';
import { CORE_SERVICES, ServiceItem } from '@/lib/data';
import { ServiceDetailModal } from './ServiceDetailModal';

interface ServicesGridProps {
  onSelectServiceForQuote?: (serviceTitle: string) => void;
}

export function ServicesGrid({ onSelectServiceForQuote }: ServicesGridProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  // Map icon names to Lucide components
  const getIcon = (name: string) => {
    switch (name) {
      case 'Droplets':
        return <Droplets className="w-6 h-6 text-sky-700" />;
      case 'Waves':
        return <Waves className="w-6 h-6 text-sky-700" />;
      case 'Layers':
        return <Layers className="w-6 h-6 text-sky-700" />;
      case 'Factory':
        return <Factory className="w-6 h-6 text-sky-700" />;
      case 'Activity':
        return <Activity className="w-6 h-6 text-sky-700" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6 text-sky-700" />;
      case 'Radio':
        return <Radio className="w-6 h-6 text-sky-700" />;
      case 'Gauge':
        return <Gauge className="w-6 h-6 text-sky-700" />;
      case 'Sun':
        return <Sun className="w-6 h-6 text-sky-700" />;
      default:
        return <Droplets className="w-6 h-6 text-sky-700" />;
    }
  };

  return (
    <section id="services" className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center mb-14"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-sky-100 text-sky-800 text-xs font-semibold tracking-wider uppercase mb-3">
            <span>Core Engineering Services</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Integrated Water Treatment &amp; Industrial Automation Solutions
          </h2>
          <p className="mt-3 text-base text-slate-600 font-normal">
            Turnkey execution encompassing process engineering, design, panel fabrication, field instrumentation, and PLC/SCADA commissioning.
          </p>
        </motion.div>

        {/* 9 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CORE_SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="bg-white rounded-lg border border-slate-200 p-6 flex flex-col justify-between transition-all duration-200 hover:shadow-md hover:border-slate-300"
            >
              <div>
                {/* Header with Icon & Code Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center">
                    {getIcon(service.iconName)}
                  </div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                    {service.shortCode}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                  {service.title}
                </h3>

                {/* Tagline / Capacity Subhead */}
                <p className="text-xs font-medium text-sky-700 mt-1 mb-2">
                  {service.tagline}
                </p>

                {/* Description */}
                <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {service.description}
                </p>
              </div>

              {/* Card Footer Action */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => setSelectedService(service)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-800 transition-colors"
                >
                  <span>Technical Specifications</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <span className="text-[11px] text-slate-400 font-medium">
                  {service.capacityRange}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick Consultation Callout */}
        <div className="mt-12 bg-white rounded-lg border border-slate-200 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs">
          <div>
            <h4 className="text-base font-bold text-slate-900">
              Need a Custom Turnkey Plant or SCADA Automation Skid?
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Our engineering team in Bhopal designs hydraulic schemes and control architecture for municipal &amp; industrial clients.
            </p>
          </div>
          <a
            href="#contact"
            className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-md transition-colors shadow-xs"
          >
            <span>Consult with an Engineer</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Modal for Deep Technical Specs */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onRequestQuote={(title) => {
          if (onSelectServiceForQuote) {
            onSelectServiceForQuote(title);
          }
          const contactElement = document.getElementById('contact');
          if (contactElement) {
            contactElement.scrollIntoView({ behavior: 'smooth' });
          }
        }}
      />
    </section>
  );
}
