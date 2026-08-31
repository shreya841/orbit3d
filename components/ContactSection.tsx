'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Building,
  FileSpreadsheet,
  AlertCircle,
} from 'lucide-react';
import { COMPANY_INFO, CORE_SERVICES } from '@/lib/data';

interface ContactSectionProps {
  initialService?: string;
}

export function ContactSection({ initialService }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    serviceType: initialService || 'Water Treatment Plants (WTP)',
    projectScale: '',
    location: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [ticketNumber, setTicketNumber] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Generate a professional enquiry reference code
    const generatedRef = `OES-RFQ-${Math.floor(100000 + Math.random() * 900000)}`;
    setTicketNumber(generatedRef);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      organization: '',
      serviceType: 'Water Treatment Plants (WTP)',
      projectScale: '',
      location: '',
      message: '',
    });
  };

  return (
    <section id="contact" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center mb-14"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-sky-50 text-sky-800 text-xs font-semibold tracking-wider uppercase mb-3">
            <span>Project Inquiries &amp; RFP Submissions</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Consult with Our Water Treatment &amp; Automation Specialists
          </h2>
          <p className="mt-3 text-base text-slate-600 font-normal">
            Whether bidding on government tenders, planning a municipal WTP/STP, or upgrading industrial SCADA telemetry, our Bhopal engineering office provides complete technical &amp; commercial proposals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Office Details & Contact Cards (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 space-y-6">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Building className="w-4 h-4 text-sky-700" />
                <span>Headquarters &amp; Engineering Center</span>
              </h3>

              {/* Address */}
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Registered Office</div>
                  <div className="text-sm font-medium text-slate-900 mt-0.5 leading-snug">
                    {COMPANY_INFO.name}
                  </div>
                  <div className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {COMPANY_INFO.address}
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Telephone / Helpdesk</div>
                  <div className="text-sm font-bold text-slate-900 mt-0.5">
                    <a href={`tel:${COMPANY_INFO.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-sky-700">
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                  <div className="text-xs text-slate-600">
                    Direct Line: {COMPANY_INFO.altPhone}
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Tender &amp; RFP Communications</div>
                  <div className="text-sm font-semibold text-sky-700 mt-0.5">
                    <a href={`mailto:${COMPANY_INFO.rfpEmail}`} className="hover:underline">
                      {COMPANY_INFO.rfpEmail}
                    </a>
                  </div>
                  <div className="text-xs text-slate-600">
                    General: {COMPANY_INFO.email}
                  </div>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Operating Hours</div>
                  <div className="text-xs text-slate-700 mt-0.5 font-medium">
                    Monday – Saturday: 09:30 AM – 06:30 PM IST
                  </div>
                  <div className="text-xs text-slate-500">
                    24/7 Remote SCADA Diagnostics Support for Commissioned Plants
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Vendor Verification Notice */}
            <div className="bg-sky-50/70 border border-sky-200 rounded-lg p-5 text-xs text-sky-950">
              <div className="font-bold flex items-center gap-1.5 mb-1 text-sky-900">
                <FileSpreadsheet className="w-4 h-4 text-sky-700" />
                <span>Vendor Registration &amp; Prequalification</span>
              </div>
              <p className="leading-relaxed text-sky-900/80">
                Triple ISO certified documents, past completion certificates for ₹200+ Cr works, GST, and MSME credentials are available upon RFP request.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Proposal & Inquiry Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 sm:p-8">
              {isSubmitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900">
                    Inquiry Received Successfully
                  </h4>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Thank you for contacting Orbit Engineering Solutions. Your technical inquiry has been assigned reference ID:
                  </p>
                  <div className="inline-block px-4 py-2 bg-white rounded-md border border-slate-300 font-mono font-bold text-sky-800 text-base shadow-2xs">
                    {ticketNumber}
                  </div>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    Our engineering proposals team will review your specifications and contact you within 24 business hours.
                  </p>
                  <div className="pt-4">
                    <button
                      onClick={handleReset}
                      className="px-5 py-2 text-xs font-semibold text-sky-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-md transition-colors"
                    >
                      Submit Another Technical Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="border-b border-slate-200 pb-3 mb-4">
                    <h3 className="text-base font-bold text-slate-900">
                      Request Technical Proposal / Quotation
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Fill in your project requirements for an engineering proposal or tender consultation.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Er. Rajesh Sharma"
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-sky-600 focus:border-sky-600"
                      />
                    </div>

                    {/* Organization */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Organization / Department <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        placeholder="e.g. MP Jal Nigam / EPC Partner"
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-sky-600 focus:border-sky-600"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Official Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="r.sharma@domain.com"
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-sky-600 focus:border-sky-600"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Contact Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-sky-600 focus:border-sky-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Service Type */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Required Service / Solution <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.serviceType}
                        onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-sky-600 focus:border-sky-600"
                      >
                        {CORE_SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                        <option value="Complete Turnkey EPC Package">Complete Turnkey EPC Package</option>
                      </select>
                    </div>

                    {/* Capacity / Scale */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Estimated Capacity / Plant Size
                      </label>
                      <input
                        type="text"
                        value={formData.projectScale}
                        onChange={(e) => setFormData({ ...formData, projectScale: e.target.value })}
                        placeholder="e.g. 20 MLD / 500 KLD / 500 I/O"
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-sky-600 focus:border-sky-600"
                      />
                    </div>
                  </div>

                  {/* Project Location */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Project Site Location (District / State)
                    </label>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="e.g. Bhopal, Indore, Jabalpur, Pan-India"
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-sky-600 focus:border-sky-600"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Scope Brief / Technical Specifications
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe the raw water parameters, effluent characteristics, SCADA telemetry scope, or tender deadline..."
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-sky-600 focus:border-sky-600 resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-md transition-colors shadow-xs"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Proposal Request</span>
                    </button>
                    <div className="text-[11px] text-slate-400 text-center mt-2">
                      Confidentiality assured under NDA standards. No spam.
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
