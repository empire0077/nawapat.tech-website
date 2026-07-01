'use client';

import React from 'react';
import { Linkedin, Mail, ExternalLink, ShieldCheck, Cpu } from 'lucide-react';

interface AdvisoryFooterProps {
  onRequestReview: () => void;
}

export default function AdvisoryFooter({ onRequestReview }: AdvisoryFooterProps) {
  return (
    <footer className="bg-white border-t border-neutral-200 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-12 border-b border-neutral-100">
          
          {/* Left Block: Narrative & Brand Philosophy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center space-x-2.5">
              <span className="font-sans font-bold text-base tracking-tight text-[#1A1A1A]">
                Nawapat Thamchob
              </span>
              <span className="w-1 h-1 bg-[#002147] rounded-full" />
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#666666]">
                Systems Consulting
              </span>
            </div>
            
            <p className="font-sans text-sm text-[#666666] leading-relaxed max-w-md">
              A systems-first enterprise consultancy designed to guide C-level decision makers through structural paradigms. We construct resilient software engines that transform complexity into adaptive cognitive equity.
            </p>

            <div className="flex items-center space-x-2 text-[10px] font-mono text-[#666666]">
              <ShieldCheck className="w-4 h-4 text-[#002147]" />
              <span>C-Level Alignment // Zero Complexity Compromises</span>
            </div>
          </div>

          {/* Right Block: Final Advisory CTA */}
          <div className="lg:col-span-6 space-y-8 lg:text-right">
            <div className="space-y-3 lg:ml-auto lg:max-w-md">
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#666666] uppercase block">
                Next-Gen Transition
              </span>
              <h3 className="font-sans text-2xl md:text-3xl font-medium tracking-tight text-[#1A1A1A]">
                Ready to transition from Legacy to Living Asset?
              </h3>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-end">
              <button
                id="footer-review-btn"
                onClick={onRequestReview}
                className="px-8 py-3.5 bg-[#002147] text-white hover:bg-[#1A1A1A] font-sans text-xs uppercase tracking-[0.15em] font-bold transition-all duration-300 shadow-sm"
              >
                Inquire for Advisory
              </button>
              
              <a
                id="footer-email-link"
                href="mailto:nawapat@gmail.com"
                className="px-6 py-3.5 border border-neutral-200 hover:border-neutral-400 bg-white text-[#1A1A1A] font-sans text-xs uppercase tracking-[0.15em] font-semibold transition-colors flex items-center justify-center space-x-2"
              >
                <Mail className="w-4 h-4 stroke-[1.5]" />
                <span>Contact Office</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Metadata & Copyright Line */}
        <div className="pt-12 flex flex-col md:flex-row md:items-center justify-between text-xs text-[#666666] font-mono gap-6">
          <div className="space-y-1.5 text-left">
            <p className="font-sans text-xs">
              © 2026 Nawapat Thamchob. All rights reserved.
            </p>
            <span className="text-[10px] text-neutral-400 block">
              Enterprise Advisory Systems Node // TLS 1.3 Certified
            </span>
          </div>

          {/* Social Links & Clock */}
          <div className="flex flex-col md:items-end gap-3">
            <div className="flex items-center space-x-6 text-xs font-semibold">
              <a
                id="linkedin-link"
                href="https://linkedin.com/in/nawapat-thamchob"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#002147] transition-colors flex items-center gap-1"
              >
                <Linkedin className="w-4 h-4 stroke-[1.5]" />
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3 text-neutral-400" />
              </a>
              <span className="text-neutral-200">|</span>
              <button
                id="advisory-link"
                onClick={onRequestReview}
                className="hover:text-[#002147] transition-colors"
              >
                Advisory Protocol
              </button>
            </div>

            {/* Static Reference UTC Clock */}
            <div className="flex items-center space-x-1.5 text-[9px] text-neutral-400">
              <Cpu className="w-3.5 h-3.5 text-[#002147]" />
              <span>CLOCK_REF // 2026-07-01 10:36:15 UTC</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
