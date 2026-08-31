'use client';

import React from 'react';
import { Award, ShieldCheck, MapPin, Phone, Mail, ChevronRight } from 'lucide-react';
import { COMPANY_INFO, CORE_SERVICES } from '@/lib/data';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 font-sans text-xs border-t border-slate-800">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Col 1 & 2: Company Profile */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-sky-700 flex items-center justify-center text-white">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-6 h-6 text-white"
                >
                  <circle cx="12" cy="12" r="9" className="stroke-sky-200" strokeWidth="1.5" />
                  <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(-30 12 12)" className="stroke-white" />
                  <circle cx="12" cy="12" r="2" fill="white" />
                </svg>
              </div>
              <div>
                <div className="font-bold text-base text-white tracking-tight">ORBIT</div>
                <div className="text-[10px] uppercase font-semibold text-sky-400 -mt-0.5">
                  Engineering Solutions
                </div>
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              India&apos;s leading water treatment and industrial automation engineering company. Established in 1998 in Bhopal, delivering turnkey municipal WTP, STP, industrial RO, ETP, SCADA, and IoT solutions nationwide.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 text-slate-300 text-[11px] border border-slate-700">
                <Award className="w-3.5 h-3.5 text-sky-400" />
                <span>ISO 9001:2015</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 text-slate-300 text-[11px] border border-slate-700">
                <Award className="w-3.5 h-3.5 text-sky-400" />
                <span>ISO 14001:2015</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 text-slate-300 text-[11px] border border-slate-700">
                <Award className="w-3.5 h-3.5 text-sky-400" />
                <span>ISO 45001:2018</span>
              </span>
            </div>
          </div>

          {/* Col 3: Water Treatment Solutions */}
          <div>
            <h4 className="font-bold text-sm text-white uppercase tracking-wider mb-3">
              Water Solutions
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Water Treatment Plants (WTP)
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Sewage Treatment Plants (STP)
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Reverse Osmosis (RO) Systems
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Effluent Treatment Plants (ETP)
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Zero Liquid Discharge (ZLD)
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Automation & Energy */}
          <div>
            <h4 className="font-bold text-sm text-white uppercase tracking-wider mb-3">
              Automation &amp; Energy
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  SCADA Supervisory Systems
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  PLC &amp; Control Panel Design
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  IoT Remote Water Monitoring
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Process Instrumentation
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Solar Pumping Solutions
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Registered Office */}
          <div>
            <h4 className="font-bold text-sm text-white uppercase tracking-wider mb-3">
              Office &amp; Tenders
            </h4>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                <span className="text-slate-300">Govindpura Industrial Area, Bhopal, MP 462023, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <a href={`tel:${COMPANY_INFO.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-white text-slate-300">
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <a href={`mailto:${COMPANY_INFO.rfpEmail}`} className="hover:text-white text-slate-300">
                  {COMPANY_INFO.rfpEmail}
                </a>
              </div>
              <div className="pt-2">
                <a
                  href="#contact"
                  className="inline-block px-3 py-1.5 rounded bg-sky-700 hover:bg-sky-800 text-white font-medium text-[11px] transition-colors"
                >
                  Submit RFP / Tender
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sub-footer */}
      <div className="border-t border-slate-800 bg-slate-950 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500">
          <div>
            © {currentYear} {COMPANY_INFO.name} (Formerly Orbit Engineering Group). All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <a href="#about" className="hover:text-slate-300">About Us</a>
            <span>•</span>
            <a href="#services" className="hover:text-slate-300">Services</a>
            <span>•</span>
            <a href="#certifications" className="hover:text-slate-300">ISO Certifications</a>
            <span>•</span>
            <a href="#contact" className="hover:text-slate-300">Contact Bhopal Office</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
