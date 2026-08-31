'use client';

import React from 'react';
import { X, CheckCircle2, Sliders, Shield, ArrowRight, Activity, FileText } from 'lucide-react';
import { ServiceItem } from '@/lib/data';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onRequestQuote: (serviceTitle: string) => void;
}

export function ServiceDetailModal({ service, onClose, onRequestQuote }: ServiceDetailModalProps) {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        className="bg-white rounded-xl max-w-2xl w-full border border-slate-200 shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Header */}
        <div className="bg-slate-50 border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 text-xs font-bold uppercase rounded bg-sky-100 text-sky-800 tracking-wider">
              {service.shortCode}
            </span>
            <h3 className="text-lg font-bold text-slate-900">{service.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto text-sm">
          {/* Tagline & Overview */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-sky-700">Engineering Scope</div>
            <p className="text-base font-medium text-slate-900 mt-1">{service.tagline}</p>
            <p className="text-slate-600 mt-2 leading-relaxed">{service.description}</p>
          </div>

          {/* Technical Specifications Matrix */}
          <div className="bg-slate-50 rounded-lg p-4 border border-slate-200 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-sky-700" />
              <span>Technical &amp; Execution Specifications</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-slate-500 font-medium">Standard Capacity Range:</span>
                <p className="font-semibold text-slate-900 mt-0.5">{service.capacityRange}</p>
              </div>
              <div>
                <span className="text-slate-500 font-medium">Compliance Standards:</span>
                <p className="font-semibold text-slate-900 mt-0.5">{service.specs.complianceStandards}</p>
              </div>
              <div>
                <span className="text-slate-500 font-medium">Process Engineering:</span>
                <p className="font-semibold text-slate-900 mt-0.5">{service.specs.processType}</p>
              </div>
              <div>
                <span className="text-slate-500 font-medium">Automation &amp; Control:</span>
                <p className="font-semibold text-slate-900 mt-0.5">{service.specs.automationLevel}</p>
              </div>
            </div>
          </div>

          {/* Key Technologies Included */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2.5">
              Key Technologies &amp; Methodologies
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {service.technologies.map((tech) => (
                <div key={tech} className="flex items-center gap-2 text-xs text-slate-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-700 shrink-0" />
                  <span>{tech}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Applications */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2.5">
              Typical Sectors &amp; Deployment Areas
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {service.keyApplications.map((app) => (
                <span
                  key={app}
                  className="px-2.5 py-1 text-xs rounded-md bg-slate-100 text-slate-700 border border-slate-200"
                >
                  {app}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 border-t border-slate-200 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-slate-500">
            Backed by Triple ISO 9001, 14001 &amp; 45001 Quality Standards
          </span>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-200/60 rounded-md transition-colors border border-slate-300"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onRequestQuote(service.title);
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-md transition-colors"
            >
              <span>Inquire for Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
