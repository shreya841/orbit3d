'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { Building2, Award, Briefcase, CheckCircle, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/data';

export function AboutStats() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="about" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Intro Paragraph Container */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-sky-50 text-sky-800 text-xs font-semibold tracking-wider uppercase mb-3">
            <span>About Orbit Engineering Solutions</span>
          </div>
          
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Engineering Sustainable Water Infrastructure &amp; Smart Automation Since 1998
          </h2>
          
          <p className="mt-4 text-base text-slate-600 leading-relaxed font-normal">
            Headquartered in Bhopal, Madhya Pradesh, Orbit Engineering Solutions (formerly Orbit Engineering Group)
            is a premier engineering enterprise specialized in the turnkey design, manufacturing, erection, testing,
            and commissioning of municipal and industrial water treatment plants. Backed by Triple ISO certifications
            and nearly three decades of field expertise, we deliver robust, high-performance solutions for municipal corporations,
            government departments, and heavy industries across India.
          </p>
        </motion.div>

        {/* Stats Strip: Row of Key Numbers */}
        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {COMPANY_INFO.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className="bg-slate-50 border border-slate-200 rounded-lg p-6 text-center hover:border-sky-300 transition-colors"
            >
              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-sky-700 tracking-tight flex items-center justify-center">
                <span>{stat.prefix}</span>
                <span>{isInView ? stat.value : '0'}</span>
                <span>{stat.suffix}</span>
              </div>
              <div className="mt-2 text-sm sm:text-base font-semibold text-slate-900">
                {stat.label}
              </div>
              <div className="mt-1 text-xs text-slate-500 font-normal">
                {stat.sublabel}
              </div>
            </div>
          ))}
        </div>

        {/* Corporate Competencies Strip */}
        <div className="mt-12 pt-10 border-t border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-6 text-slate-700">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-md bg-sky-100/70 text-sky-800 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Triple ISO Standardized</h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Compliant with ISO 9001:2015, ISO 14001:2015, and ISO 45001:2018 for quality, environment, and site safety.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded-md bg-sky-100/70 text-sky-800 shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Turnkey EPC Delivery</h3>
              <p className="text-xs text-slate-600 mt-0.5">
                End-to-end execution from hydraulic process sizing and civil layouts to PLC logic and SCADA integration.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded-md bg-sky-100/70 text-sky-800 shrink-0">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Proven Public Trust</h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Trusted by MP Jal Nigam, MPUDCL, Bhopal Municipal Corporation, L&amp;T, BHEL, and Indian Railways.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
