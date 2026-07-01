'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, CheckCircle2, ChevronRight, Layers, HelpCircle } from 'lucide-react';

interface RequestReviewDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RequestReviewDrawer({ isOpen, onClose }: RequestReviewDrawerProps) {
  const [formData, setFormData] = useState({
    name: '',
    title: '',
    company: '',
    email: '',
    bottleneck: 'rigid-integration',
    scope: 'global-infrastructure',
    description: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submissionData, setSubmissionData] = useState<any>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate enterprise-level processing delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      const token = `NWT-REV-${Math.floor(Math.random() * 900000 + 100000)}`;
      setSubmissionData({ ...formData, timestamp: new Date().toISOString(), token });
      // Clear form
      setFormData({
        name: '',
        title: '',
        company: '',
        email: '',
        bottleneck: 'rigid-integration',
        scope: 'global-infrastructure',
        description: '',
      });
    }, 1200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            id="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50 cursor-pointer"
          />

          {/* Slide-over Content */}
          <motion.div
            id="drawer-content"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-xl bg-white shadow-2xl z-50 overflow-y-auto flex flex-col border-l border-neutral-200"
          >
            {/* Header */}
            <div className="p-8 border-b border-neutral-100 flex items-center justify-between">
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#666666] uppercase block mb-1">
                  Advisory Protocol
                </span>
                <h2 className="font-sans text-xl font-medium tracking-tight text-[#1A1A1A]">
                  Strategic Architecture Review
                </h2>
              </div>
              <button
                id="close-drawer-btn"
                onClick={onClose}
                className="p-2 text-[#666666] hover:text-[#1A1A1A] transition-colors"
                aria-label="Close review panel"
              >
                <X className="w-5 h-5 stroke-[1.5]" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 p-8">
              {!isSuccess ? (
                <form id="architecture-review-form" onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-1">
                    <p className="font-sans text-sm text-[#666666] leading-relaxed mb-4">
                      Initiate a precise, systems-level review of your organization&apos;s technical structure. We analyze complexity taxation, data pipeline friction, and applied AI integration viability.
                    </p>
                  </div>

                  {/* Personal info */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="name-input" className="font-mono text-[10px] uppercase tracking-wider text-[#666666]">
                        Principal Name
                      </label>
                      <input
                        id="name-input"
                        type="text"
                        required
                        placeholder="e.g. Elena Rostova"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 border border-neutral-200 focus:border-[#002147] focus:outline-none font-sans text-sm text-[#1A1A1A] transition-colors bg-white rounded-none placeholder-neutral-400"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="title-input" className="font-mono text-[10px] uppercase tracking-wider text-[#666666]">
                        Corporate Title
                      </label>
                      <input
                        id="title-input"
                        type="text"
                        required
                        placeholder="e.g. Chief Systems Architect"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="w-full px-4 py-2.5 border border-neutral-200 focus:border-[#002147] focus:outline-none font-sans text-sm text-[#1A1A1A] transition-colors bg-white rounded-none placeholder-neutral-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="company-input" className="font-mono text-[10px] uppercase tracking-wider text-[#666666]">
                        Organization
                      </label>
                      <input
                        id="company-input"
                        type="text"
                        required
                        placeholder="e.g. Apex Global Logistics"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-4 py-2.5 border border-neutral-200 focus:border-[#002147] focus:outline-none font-sans text-sm text-[#1A1A1A] transition-colors bg-white rounded-none placeholder-neutral-400"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="email-input" className="font-mono text-[10px] uppercase tracking-wider text-[#666666]">
                        Secure Email Address
                      </label>
                      <input
                        id="email-input"
                        type="email"
                        required
                        placeholder="e.g. e.rostova@apex.global"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 border border-neutral-200 focus:border-[#002147] focus:outline-none font-sans text-sm text-[#1A1A1A] transition-colors bg-white rounded-none placeholder-neutral-400"
                      />
                    </div>
                  </div>

                  {/* Bottleneck Category */}
                  <div className="space-y-2">
                    <label htmlFor="bottleneck-select" className="font-mono text-[10px] uppercase tracking-wider text-[#666666] block">
                      Primary Architectural Bottleneck
                    </label>
                    <div className="relative">
                      <select
                        id="bottleneck-select"
                        value={formData.bottleneck}
                        onChange={(e) => setFormData({ ...formData, bottleneck: e.target.value })}
                        className="w-full px-4 py-2.5 border border-neutral-200 focus:border-[#002147] focus:outline-none font-sans text-sm text-[#1A1A1A] transition-colors bg-white rounded-none appearance-none cursor-pointer"
                      >
                        <option value="rigid-integration">Rigid Integration & Traditional Rules Engines</option>
                        <option value="complexity-tax">Complexity Tax (Unmanageable Technical Debt)</option>
                        <option value="unstructured-data">Unstructured Data Silos & Pipeline Friction</option>
                        <option value="ai-scalability">Applied AI Integration & Cognitive Alignment</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-400">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                  </div>

                  {/* System Scope */}
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] uppercase tracking-wider text-[#666666] block">
                      Operational Scope
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'global-infrastructure', label: 'Global Scale' },
                        { id: 'regional-pipeline', label: 'Regional Focus' },
                        { id: 'departmental-silo', label: 'Isolated Silo' },
                      ].map((item) => (
                        <button
                          key={item.id}
                          id={`scope-${item.id}`}
                          type="button"
                          onClick={() => setFormData({ ...formData, scope: item.id })}
                          className={`px-3 py-2 border text-xs font-sans font-medium transition-all duration-200 ${
                            formData.scope === item.id
                              ? 'border-[#002147] bg-[#002147] text-white'
                              : 'border-neutral-200 bg-white text-[#666666] hover:border-neutral-400'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Narrative details */}
                  <div className="space-y-1.5">
                    <label htmlFor="description-input" className="font-mono text-[10px] uppercase tracking-wider text-[#666666]">
                      Brief Context / Systems Narrative
                    </label>
                    <textarea
                      id="description-input"
                      rows={4}
                      placeholder="Outline the current friction points in your logical architecture..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-4 py-3 border border-neutral-200 focus:border-[#002147] focus:outline-none font-sans text-sm text-[#1A1A1A] transition-colors bg-white rounded-none placeholder-neutral-400 resize-none"
                    />
                  </div>

                  {/* Submit Action */}
                  <button
                    id="submit-review-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-[#002147] hover:bg-neutral-900 text-white font-sans text-xs uppercase tracking-[0.15em] font-semibold transition-all duration-300 flex items-center justify-center space-x-2 disabled:bg-neutral-300"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Evaluating Parameters...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Deploy Advisory Inquiry</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <motion.div
                  id="success-message"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6 text-center py-12"
                >
                  <div className="inline-flex items-center justify-center p-3 bg-emerald-50 rounded-full text-emerald-600 mb-2">
                    <CheckCircle2 className="w-10 h-10 stroke-[1.2]" />
                  </div>
                  <h3 className="font-sans text-lg font-medium text-[#1A1A1A]">
                    Architecture Inquiry Authenticated
                  </h3>
                  <div className="bg-neutral-50 p-6 border border-neutral-100 text-left rounded-none font-mono text-xs text-[#666666] space-y-3">
                    <div className="border-b border-neutral-200 pb-2 mb-2 flex justify-between">
                      <span className="font-bold text-[#1A1A1A]">SYSTEM METRIC</span>
                      <span className="text-[#002147]">STATUS: DEPLOYED</span>
                    </div>
                    <div>
                      <span className="text-[#1A1A1A] font-medium block">Principal:</span>
                      <span>{submissionData?.name} ({submissionData?.title})</span>
                    </div>
                    <div>
                      <span className="text-[#1A1A1A] font-medium block">Organization:</span>
                      <span>{submissionData?.company}</span>
                    </div>
                    <div>
                      <span className="text-[#1A1A1A] font-medium block">Primary Friction:</span>
                      <span className="capitalize">{submissionData?.bottleneck.replace('-', ' ')}</span>
                    </div>
                    <div>
                      <span className="text-[#1A1A1A] font-medium block">Operational Scope:</span>
                      <span className="capitalize">{submissionData?.scope.replace('-', ' ')}</span>
                    </div>
                    <div>
                      <span className="text-[#1A1A1A] font-medium block">Advisory Token:</span>
                      <span className="text-neutral-500">{submissionData?.token}</span>
                    </div>
                  </div>
                  <p className="font-sans text-xs text-[#666666] max-w-sm mx-auto leading-relaxed">
                    Nawapat&apos;s advisory office has logged this system footprint. A strategic response briefing will be prepared within 48 operational hours.
                  </p>
                  <button
                    id="return-to-site-btn"
                    onClick={onClose}
                    className="mt-6 px-6 py-2.5 border border-[#1A1A1A] text-xs uppercase tracking-wider hover:bg-[#1A1A1A] hover:text-white transition-colors duration-200 font-medium"
                  >
                    Return to Ecosystem
                  </button>
                </motion.div>
              )}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-neutral-100 bg-neutral-50 text-center flex items-center justify-center space-x-1.5 text-[10px] font-mono text-[#666666]">
              <Layers className="w-3.5 h-3.5 text-[#002147]" />
              <span>Nawapat.tech Security Protocol: TLS 1.3 / End-to-End Encryption Enabled</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
