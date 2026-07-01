'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, Zap, Layers, RefreshCw, BarChart2, TrendingDown, Eye, Check } from 'lucide-react';

export default function ParadigmShift() {
  const [selectedTopic, setSelectedTopic] = useState<'intelligence' | 'complexity'>('intelligence');

  const shiftData = {
    intelligence: {
      title: "Static Systems vs. Living Assets",
      oldSubtitle: "Static Intelligence (Rigid Rules)",
      oldText: "Legacy setups rely on static instructions. If a parameter drifts slightly, the pipeline breaks. It requires immediate developer intervention, introducing massive maintenance cycles and operational downtime.",
      oldMetrics: [
        { label: "Adaptability Index", value: "Minimal (0.1)" },
        { label: "Maint. Cost / Run", value: "High ($$$)" },
        { label: "Recovery Time", value: "Hours (Manual)" }
      ],
      newSubtitle: "Applied Intelligence (Living Assets)",
      newText: "Living ecosystems dynamically evaluate their environment using context-aware agent layers. Instead of raising hard exceptions, the core architecture orchestrates self-healing mechanisms and adapts dynamically.",
      newMetrics: [
        { label: "Adaptability Index", value: "Adaptive (0.95)" },
        { label: "Maint. Cost / Run", value: "Nominal (Self-tuned)" },
        { label: "Recovery Time", value: "Sub-second (Automatic)" }
      ],
      analystBrief: "Systems that incorporate cognitive middleware realize up to an 85% drop in incident management workflows. Treating your architecture as a 'Living Asset' unlocks real-time operational flexibility."
    },
    complexity: {
      title: "Complexity Tax vs. Scalable Judgment",
      oldSubtitle: "Complexity Tax (Procedural Bloat)",
      oldText: "Every new integration requires hundreds of custom lines of brittle logic, piling up technical debt. The system slows down, becomes un-testable, and consumes vast human execution capacity.",
      oldMetrics: [
        { label: "Technical Debt Accumulation", value: "Exponential" },
        { label: "Cognitive Load on Teams", value: "Extreme" },
        { label: "Ecosystem Fragility", value: "Severe" }
      ],
      newSubtitle: "Scalable Judgment (Decoupled Cognition)",
      newText: "Decoupled domain pipelines separate intelligence from mechanics. Business decisions run through clean, declarative contracts that scale cognitive capacity across the entire ecosystem without code bloat.",
      newMetrics: [
        { label: "Technical Debt Accumulation", value: "Linear / Negligible" },
        { label: "Cognitive Load on Teams", value: "Balanced" },
        { label: "Ecosystem Fragility", value: "Resilient" }
      ],
      analystBrief: "Replacing procedural spaghetti with declarative data contracts reduces systemic coupling. By separating cognitive judgment from execution, enterprise speed-to-market increases by 3.8x."
    }
  };

  const activeData = shiftData[selectedTopic];

  return (
    <section id="paradigm-shift-section" className="bg-[#FFFFFF] py-24 md:py-32 border-b border-neutral-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-20">
          <div className="space-y-4 max-w-2xl">
            <span className="font-mono text-[10px] tracking-[0.25em] text-[#666666] uppercase block">
              Systemic Comparison
            </span>
            <h2 className="font-sans text-3xl md:text-4xl font-medium tracking-tight text-[#1A1A1A]">
              The Paradigm Shift:<br />
              <span className="text-[#002147] font-semibold">From Task Execution to Applied Intelligence</span>
            </h2>
          </div>
          
          {/* Quick Filter Controls */}
          <div className="flex space-x-1 border border-neutral-200 p-1 bg-neutral-50/50 mt-6 md:mt-0 max-w-xs shrink-0 self-start md:self-end">
            <button
              id="select-topic-intelligence"
              onClick={() => setSelectedTopic('intelligence')}
              className={`px-4 py-2 text-[10px] uppercase font-bold tracking-wider transition-all duration-250 ${
                selectedTopic === 'intelligence'
                  ? 'bg-white border border-neutral-200 text-[#002147] shadow-sm'
                  : 'text-[#666666] hover:text-[#1A1A1A]'
              }`}
            >
              System Cognition
            </button>
            <button
              id="select-topic-complexity"
              onClick={() => setSelectedTopic('complexity')}
              className={`px-4 py-2 text-[10px] uppercase font-bold tracking-wider transition-all duration-250 ${
                selectedTopic === 'complexity'
                  ? 'bg-white border border-neutral-200 text-[#002147] shadow-sm'
                  : 'text-[#666666] hover:text-[#1A1A1A]'
              }`}
            >
              Taxation vs. Judgment
            </button>
          </div>
        </div>

        {/* Dynamic Two-Column Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Left Column: The Old World (Rigid) */}
          <div className="lg:col-span-6 flex flex-col justify-between p-8 md:p-10 border border-neutral-200/90 bg-neutral-50/20 relative group hover:border-neutral-300 transition-all duration-300">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
                <div className="flex items-center space-x-2.5">
                  <ShieldAlert className="w-5 h-5 text-neutral-400 stroke-[1.5]" />
                  <h3 className="font-sans text-sm font-semibold tracking-wide text-neutral-500 uppercase">
                    The Old World (Rigid)
                  </h3>
                </div>
                <span className="font-mono text-[9px] text-neutral-400">LEGACY SYSTEM</span>
              </div>

              <h4 className="font-sans text-xl font-medium text-[#1A1A1A] tracking-tight">
                {activeData.oldSubtitle}
              </h4>
              <p className="font-sans text-sm text-[#666666] leading-relaxed">
                {activeData.oldText}
              </p>
            </div>

            {/* Metrics Checklist */}
            <div className="mt-8 pt-8 border-t border-neutral-100 space-y-3">
              <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-400 block mb-2">
                Operational Realities
              </span>
              {activeData.oldMetrics.map((metric, i) => (
                <div key={i} className="flex justify-between items-center text-xs">
                  <span className="font-sans text-[#666666]">{metric.label}</span>
                  <span className="font-mono text-[#1A1A1A] font-semibold">{metric.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: The New World (Applied Intelligence) */}
          <div className="lg:col-span-6 flex flex-col justify-between p-8 md:p-10 border-2 border-[#002147] bg-[#FFFFFF] relative hover:shadow-[0_12px_36px_rgba(0,33,71,0.06)] transition-all duration-300">
            {/* Absolute accent tab */}
            <div className="absolute top-0 right-10 -translate-y-1/2 bg-[#002147] text-white font-mono text-[8px] uppercase tracking-[0.2em] px-3 py-1 font-bold">
              RECOMMENDED SPECIFICATION
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-[#002147]/10 pb-4">
                <div className="flex items-center space-x-2.5">
                  <Zap className="w-5 h-5 text-[#002147]" />
                  <h3 className="font-sans text-sm font-semibold tracking-wide text-[#002147] uppercase">
                    The New World (Applied Intelligence)
                  </h3>
                </div>
                <span className="font-mono text-[9px] text-[#002147] font-bold">LIVING ASSET</span>
              </div>

              <h4 className="font-sans text-xl font-semibold text-[#1A1A1A] tracking-tight">
                {activeData.newSubtitle}
              </h4>
              <p className="font-sans text-sm text-[#1A1A1A] leading-relaxed">
                {activeData.newText}
              </p>
            </div>

            {/* Metrics Checklist */}
            <div className="mt-8 pt-8 border-t border-neutral-100 space-y-3">
              <span className="font-mono text-[9px] uppercase tracking-wider text-[#002147] block mb-2">
                Ecosystem Metrics
              </span>
              {activeData.newMetrics.map((metric, i) => (
                <div key={i} className="flex justify-between items-center text-xs">
                  <span className="font-sans text-[#666666]">{metric.label}</span>
                  <span className="font-mono text-[#002147] font-bold flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5]" />
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* McKinsey/Gartner Strategic Brief Callout */}
        <div className="mt-12 p-6 md:p-8 bg-neutral-50 border-l-4 border-[#002147] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <span className="font-mono text-[9px] uppercase tracking-wider text-[#002147] font-bold block">
              ADVISORY DIRECTIVE BRIEFING
            </span>
            <p className="font-sans text-sm text-[#1A1A1A] leading-relaxed max-w-3xl">
              &ldquo;{activeData.analystBrief}&rdquo;
            </p>
          </div>
          <div className="shrink-0 flex items-center space-x-2 font-mono text-[10px] text-[#666666]">
            <span>SYSTEM CONTEXT:</span>
            <span className="px-2 py-1 bg-white border border-neutral-200 text-[#002147] font-bold">
              {selectedTopic === 'intelligence' ? 'ALGN-9421' : 'DECP-4819'}
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
