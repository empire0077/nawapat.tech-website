'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, ChevronRight, Activity, Cpu, ArrowUpRight, GitBranch } from 'lucide-react';

interface HeroProps {
  onRequestReview: () => void;
}

export default function Hero({ onRequestReview }: HeroProps) {
  // Live simulated system telemetry to represent "Living Ecosystems"
  const [telemetry, setTelemetry] = useState({
    stability: 99.98,
    cognitiveAlignment: 94.2,
    latency: 18,
    activeAgents: 1420
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetry(prev => ({
        stability: parseFloat((99.95 + Math.random() * 0.04).toFixed(2)),
        cognitiveAlignment: parseFloat((94.0 + Math.random() * 0.4).toFixed(1)),
        latency: Math.floor(15 + Math.random() * 6),
        activeAgents: prev.activeAgents + (Math.random() > 0.5 ? 1 : -1)
      }));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero-section" className="relative bg-white pt-20 pb-28 md:pt-28 md:pb-36 border-b border-neutral-100 overflow-hidden">
      {/* Background Decorative Grid - Structural and subtle, no clutter */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-0 left-1/4 h-full w-px bg-neutral-200" />
        <div className="absolute top-0 left-2/4 h-full w-px bg-neutral-200" />
        <div className="absolute top-0 left-3/4 h-full w-px bg-neutral-200" />
        <div className="absolute top-1/3 left-0 w-full h-px bg-neutral-200" />
        <div className="absolute top-2/3 left-0 w-full h-px bg-neutral-200" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Main Copy Area */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4"
            >
              {/* Strategic Marker */}
              <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#002147]/5 border border-[#002147]/10">
                <span className="w-1.5 h-1.5 bg-[#002147] rounded-full" />
                <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#002147] font-bold">
                  Enterprise Systems Thesis
                </span>
              </div>

              {/* Headline */}
              <h1 className="font-sans text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-[#1A1A1A] leading-[1.08] lg:max-w-xl">
                Stop Building Rigid Tracks.<br />
                <span className="text-[#002147] font-semibold">Start Building Living Ecosystems.</span>
              </h1>
            </motion.div>

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-sans text-base md:text-lg text-[#666666] leading-relaxed max-w-xl"
            >
              Architecting enterprise systems that shift from rigid, legacy-driven instructions to intelligent, adaptive living assets designed for infinite scalability and cognitive judgment.
            </motion.p>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              {/* Primary Ghost-style Button */}
              <button
                id="hero-primary-cta"
                onClick={onRequestReview}
                className="px-8 py-4 bg-transparent border-2 border-[#002147] text-[#002147] hover:bg-[#002147] hover:text-white font-sans text-xs uppercase tracking-[0.18em] font-bold transition-all duration-300 shadow-sm hover:shadow-[0_8px_24px_rgba(0,33,71,0.12)] text-center cursor-pointer"
              >
                Request Strategic Architecture Review
              </button>
              
              {/* Simple Document Link */}
              <a
                id="hero-philosophy-link"
                href="#paradigm-shift-section"
                className="group px-6 py-4 border border-neutral-200 hover:border-neutral-400 bg-white text-[#1A1A1A] font-sans text-xs uppercase tracking-[0.18em] font-semibold transition-all duration-250 flex items-center justify-center space-x-1.5"
              >
                <span>Read Paradigm Shift</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </motion.div>
          </div>

          {/* Interactive Enterprise Telemetry/Schema Diagram (Right) */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 md:p-8 bg-[#FFFFFF] border border-neutral-200/90 shadow-[0_12px_40px_rgba(0,0,0,0.04)] relative"
            >
              {/* Aesthetic Blueprint grid backing */}
              <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 pointer-events-none opacity-[0.03]">
                {Array.from({ length: 36 }).map((_, i) => (
                  <div key={i} className="border-r border-b border-black" />
                ))}
              </div>

              {/* Title & Status block */}
              <div className="flex items-center justify-between border-b border-neutral-100 pb-4 mb-6">
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[#666666] block">
                    ACTIVE MONITOR
                  </span>
                  <span className="font-sans text-xs font-semibold text-[#1a1a1a]">
                    Adaptive Operations Node
                  </span>
                </div>
                <div className="flex items-center space-x-1.5 bg-[#002147]/5 px-2 py-1">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="font-mono text-[9px] font-bold text-[#002147]">ONLINE</span>
                </div>
              </div>

              {/* Topology / Graph Simulator Overlay */}
              <div className="h-44 bg-neutral-50 border border-neutral-100 mb-6 flex items-center justify-center relative overflow-hidden p-4">
                {/* Node structure lines */}
                <svg className="absolute inset-0 w-full h-full text-neutral-200 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                  <line x1="20%" y1="50%" x2="50%" y2="20%" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="50%" y1="20%" x2="80%" y2="50%" stroke="currentColor" strokeWidth="1" />
                  <line x1="80%" y1="50%" x2="50%" y2="80%" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="50%" y1="80%" x2="20%" y2="50%" stroke="currentColor" strokeWidth="1" />
                  <line x1="20%" y1="50%" x2="50%" y2="50%" stroke="currentColor" strokeWidth="1" />
                  <line x1="50%" y1="20%" x2="50%" y2="80%" stroke="currentColor" strokeWidth="1" />
                </svg>

                {/* Animated Graph Nodes */}
                <div className="absolute top-[20%] left-[50%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <div className="w-4 h-4 bg-white border-2 border-[#002147] flex items-center justify-center relative">
                    <span className="w-1.5 h-1.5 bg-[#002147]" />
                    <span className="absolute -inset-1 border border-neutral-400 animate-ping opacity-25 rounded-none" />
                  </div>
                  <span className="font-mono text-[8px] text-[#666666] mt-1 bg-white px-1">COGNITION</span>
                </div>

                <div className="absolute top-[50%] left-[20%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <div className="w-3.5 h-3.5 bg-[#1A1A1A] border border-neutral-300" />
                  <span className="font-mono text-[8px] text-[#666666] mt-1 bg-white px-1">INGESTION</span>
                </div>

                <div className="absolute top-[50%] left-[80%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <div className="w-3.5 h-3.5 bg-[#002147] border border-neutral-300" />
                  <span className="font-mono text-[8px] text-[#666666] mt-1 bg-white px-1">TELEMETRY</span>
                </div>

                <div className="absolute top-[80%] left-[50%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <div className="w-3.5 h-3.5 bg-neutral-300 border border-neutral-400" />
                  <span className="font-mono text-[8px] text-[#666666] mt-1 bg-white px-1">ORCHESTRATION</span>
                </div>

                <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <div className="p-1 bg-[#002147] text-white">
                    <GitBranch className="w-3 h-3" />
                  </div>
                  <span className="font-mono text-[8px] font-bold text-[#002147] mt-1 bg-white px-1">DYNAMIC CORE</span>
                </div>
              </div>

              {/* Telemetry Metrics Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-neutral-50/50 border border-neutral-100">
                  <span className="font-mono text-[8px] tracking-wider text-[#666666] block uppercase mb-1">
                    System Stability
                  </span>
                  <div className="flex items-baseline space-x-1.5">
                    <span className="font-mono text-base font-bold text-[#1A1A1A]">
                      {telemetry.stability}%
                    </span>
                    <Activity className="w-3 h-3 text-[#002147]" />
                  </div>
                </div>

                <div className="p-3 bg-neutral-50/50 border border-neutral-100">
                  <span className="font-mono text-[8px] tracking-wider text-[#666666] block uppercase mb-1">
                    Cognitive Realization
                  </span>
                  <div className="flex items-baseline space-x-1.5">
                    <span className="font-mono text-base font-bold text-[#1A1A1A]">
                      {telemetry.cognitiveAlignment}%
                    </span>
                    <Cpu className="w-3 h-3 text-[#002147]" />
                  </div>
                </div>

                <div className="p-3 bg-neutral-50/50 border border-neutral-100">
                  <span className="font-mono text-[8px] tracking-wider text-[#666666] block uppercase mb-1">
                    Pipeline Latency
                  </span>
                  <span className="font-mono text-base font-bold text-[#1A1A1A]">
                    {telemetry.latency}ms
                  </span>
                </div>

                <div className="p-3 bg-neutral-50/50 border border-neutral-100">
                  <span className="font-mono text-[8px] tracking-wider text-[#666666] block uppercase mb-1">
                    Agent Interactions
                  </span>
                  <span className="font-mono text-base font-bold text-[#1A1A1A]">
                    {telemetry.activeAgents}
                  </span>
                </div>
              </div>

              {/* Secure Footprint Badge */}
              <div className="mt-5 flex items-center justify-between text-[9px] font-mono text-[#666666] border-t border-neutral-100 pt-4">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#002147]" />
                  Verified Systems Architecture
                </span>
                <span className="text-[8px] text-neutral-400">UUID // NWT-734892A</span>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
