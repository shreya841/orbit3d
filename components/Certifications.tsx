'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Award, CheckCircle, FileCheck2, Scale } from 'lucide-react';
import { ISO_CERTIFICATIONS } from '@/lib/data';

export function Certifications() {
  return (
    <section id="certifications" className="py-20 bg-slate-50 border-b border-slate-200">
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
            <span>Quality &amp; Compliance Standards</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Triple ISO Certified Engineering Organization
          </h2>
          <p className="mt-3 text-base text-slate-600 font-normal">
            Orbit Engineering Solutions operates under rigorous global standards for process quality, environmental management, and occupational health &amp; safety.
          </p>
        </motion.div>

        {/* Three ISO Badges in a Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ISO_CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.code}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-white rounded-lg border border-slate-200 p-6 flex flex-col justify-between shadow-xs hover:border-slate-300 hover:shadow-md transition-all"
            >
              <div>
                {/* ISO Seal Graphic */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 rounded-full bg-sky-50 border-2 border-sky-600 flex items-center justify-center text-sky-700 font-bold shrink-0">
                    <Award className="w-6 h-6 text-sky-700" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-sky-700 block">
                      Accredited Standard
                    </span>
                    <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                      {cert.code}
                    </h3>
                  </div>
                </div>

                <div className="text-sm font-semibold text-slate-800 mb-2">
                  {cert.title}
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  {cert.scope}
                </p>
              </div>

              {/* Benefit Footer */}
              <div className="pt-4 border-t border-slate-100 mt-2">
                <div className="text-xs text-slate-500 flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{cert.benefit}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quality Commitment Banner */}
        <div className="mt-12 bg-white rounded-lg border border-slate-200 p-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-sky-50 text-sky-700 hidden sm:block">
              <FileCheck2 className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">
                Government &amp; PSU Vendor Compliance Guaranteed
              </div>
              <div className="text-xs text-slate-600">
                All civil, mechanical, electrical, and automation works comply with CPHEEO guidelines, State Pollution Control Board mandates, and IS standards.
              </div>
            </div>
          </div>
          <div className="shrink-0 flex items-center gap-2">
            <span className="px-3 py-1 text-xs font-semibold bg-slate-100 text-slate-700 rounded border border-slate-200">
              Audit Ready Documentation
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
