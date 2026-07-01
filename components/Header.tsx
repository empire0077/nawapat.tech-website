'use client';

import React from 'react';
import { Layers, Database, ChevronRight, Binary, Sparkles, BookOpen } from 'lucide-react';

interface HeaderProps {
  viewMode: 'executive' | 'crawler';
  setViewMode: (mode: 'executive' | 'crawler') => void;
  onRequestReview: () => void;
}

export default function Header({ viewMode, setViewMode, onRequestReview }: HeaderProps) {
  return (
    <header className="sticky top-0 bg-white/90 backdrop-blur-md border-b border-neutral-100 z-40 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        {/* Brand Logotype */}
        <div className="flex items-center space-x-3.5">
          <div className="relative group flex items-center justify-center w-10 h-10 border border-neutral-950 bg-white overflow-hidden transition-all duration-300">
            {/* Minimalist Grid Graphic */}
            <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 opacity-15">
              <div className="border-r border-b border-neutral-900" />
              <div className="border-b border-neutral-900" />
              <div className="border-r border-neutral-900" />
              <div />
            </div>
            <span className="font-mono text-sm font-bold tracking-tighter text-[#1A1A1A] group-hover:scale-105 transition-transform duration-200">
              N
            </span>
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-sans font-bold text-sm tracking-tight text-[#1A1A1A]">
                Nawapat Thamchob
              </span>
              <span className="w-1 h-1 bg-[#002147] rounded-full" />
            </div>
            <span className="font-mono text-[9px] tracking-[0.18em] text-[#666666] uppercase block">
              Systems Architect
            </span>
          </div>
        </div>

        {/* View Mode Toggle & Actions */}
        <div className="flex items-center space-x-6">
          {/* Dual-Perspective Switcher */}
          <div className="hidden md:flex items-center p-1 border border-neutral-200 bg-neutral-50/50">
            <button
              id="switch-executive-view"
              onClick={() => setViewMode('executive')}
              className={`px-3 py-1.5 flex items-center space-x-1.5 text-[10px] font-semibold uppercase tracking-wider transition-all duration-200 ${
                viewMode === 'executive'
                  ? 'bg-white border border-neutral-200 text-[#002147] shadow-[0_1px_2px_rgba(0,0,0,0.05)]'
                  : 'text-[#666666] hover:text-[#1A1A1A]'
              }`}
            >
              <Layers className="w-3.5 h-3.5 stroke-[1.5]" />
              <span>Executive Boardroom</span>
            </button>
            <button
              id="switch-crawler-view"
              onClick={() => setViewMode('crawler')}
              className={`px-3 py-1.5 flex items-center space-x-1.5 text-[10px] font-semibold uppercase tracking-wider transition-all duration-200 ${
                viewMode === 'crawler'
                  ? 'bg-white border border-neutral-200 text-[#002147] shadow-[0_1px_2px_rgba(0,0,0,0.05)]'
                  : 'text-[#666666] hover:text-[#1A1A1A]'
              }`}
            >
              <Binary className="w-3.5 h-3.5 stroke-[1.5]" />
              <span>Crawler Schema Mode</span>
            </button>
          </div>

          {/* Quick Mobile Action Toggle indicator */}
          <div className="md:hidden flex space-x-2">
            <button
              id="switch-view-mobile"
              onClick={() => setViewMode(viewMode === 'executive' ? 'crawler' : 'executive')}
              className="p-2 border border-neutral-200 text-xs text-[#666666] uppercase font-mono font-bold tracking-widest bg-neutral-50"
              title="Toggle View Mode"
            >
              {viewMode === 'executive' ? 'XML/MD' : 'UI'}
            </button>
          </div>

          {/* Advisory Inquire CTA */}
          <button
            id="header-cta-btn"
            onClick={onRequestReview}
            className="px-5 py-2.5 border border-[#002147] text-[#002147] hover:bg-[#002147] hover:text-white transition-all duration-300 font-mono text-[10px] uppercase tracking-wider font-semibold shadow-sm hover:shadow-[0_4px_12px_rgba(0,33,71,0.08)]"
          >
            Request Strategic Review
          </button>
        </div>
      </div>
    </header>
  );
}
