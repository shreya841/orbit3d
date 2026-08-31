'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Building2, Landmark, Factory, CheckCircle2, MapPin, Briefcase } from 'lucide-react';
import { CLIENTS_LIST, PROJECT_SHOWCASE } from '@/lib/data';

export function ClientsProjects() {
  const [activeTab, setActiveTab] = useState<'all' | 'government' | 'industrial' | 'epc'>('all');

  const filteredClients = activeTab === 'all'
    ? CLIENTS_LIST
    : CLIENTS_LIST.filter((client) => client.category === activeTab);

  return (
    <section id="projects" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center mb-12"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-sky-50 text-sky-800 text-xs font-semibold tracking-wider uppercase mb-3">
            <span>Clients &amp; Proven Track Record</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Trusted by Government Undertakings, Utilities &amp; Industry Leaders
          </h2>
          <p className="mt-3 text-base text-slate-600 font-normal">
            Executing mission-critical water supply schemes, municipal sewage treatment, and heavy industrial automation across India.
          </p>
        </motion.div>

        {/* Client Sector Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-colors ${
              activeTab === 'all'
                ? 'bg-sky-700 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All Sectors ({CLIENTS_LIST.length})
          </button>
          <button
            onClick={() => setActiveTab('government')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-colors flex items-center gap-1.5 ${
              activeTab === 'government'
                ? 'bg-sky-700 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Landmark className="w-3.5 h-3.5" />
            <span>Government &amp; Municipal</span>
          </button>
          <button
            onClick={() => setActiveTab('industrial')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-colors flex items-center gap-1.5 ${
              activeTab === 'industrial'
                ? 'bg-sky-700 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Factory className="w-3.5 h-3.5" />
            <span>Industrial &amp; Pharma</span>
          </button>
          <button
            onClick={() => setActiveTab('epc')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-colors flex items-center gap-1.5 ${
              activeTab === 'epc'
                ? 'bg-sky-700 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>EPC Partners &amp; Infra</span>
          </button>
        </div>

        {/* Client Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-16">
          {filteredClients.map((client) => (
            <div
              key={client.name}
              className="bg-slate-50 border border-slate-200 rounded-lg p-4 transition-all duration-200 hover:border-sky-300 hover:bg-white flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-200/80 text-slate-700">
                    {client.category === 'government'
                      ? 'Govt / Utility'
                      : client.category === 'industrial'
                      ? 'Industrial'
                      : 'EPC Partner'}
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    {client.location}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 leading-snug">
                  {client.name}
                </h4>
              </div>
              <p className="text-xs text-slate-600 mt-2 line-clamp-2">
                {client.scope}
              </p>
            </div>
          ))}
        </div>

        {/* Representative Project Highlights */}
        <div>
          <div className="text-center mb-8">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
              Representative Project Portfolio
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Sample turnkey water infrastructure &amp; SCADA telemetry packages executed by Orbit Engineering Solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECT_SHOWCASE.map((project) => (
              <div
                key={project.id}
                className="bg-slate-50 border border-slate-200 rounded-lg p-6 hover:border-slate-300 hover:bg-white transition-all"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-semibold text-sky-700 bg-sky-50 px-2.5 py-1 rounded border border-sky-100">
                    {project.category}
                  </span>
                  <span className="text-xs font-bold text-slate-900 bg-slate-200/70 px-2 py-0.5 rounded">
                    {project.capacity}
                  </span>
                </div>

                <h4 className="text-base font-bold text-slate-900 mt-2">
                  {project.title}
                </h4>
                <div className="text-xs font-medium text-slate-500 mb-3">
                  Client: <strong className="text-slate-800">{project.client}</strong> • {project.location}
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="space-y-1.5 pt-3 border-t border-slate-200/80">
                  {project.keyFeatures.map((feat) => (
                    <div key={feat} className="flex items-center gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-sky-700 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
