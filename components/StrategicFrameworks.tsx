'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layers, Pyramid, Eye, ArrowRight, Binary, Compass, Network, ShieldCheck } from 'lucide-react';

export default function StrategicFrameworks() {
  const [activeFramework, setActiveFramework] = useState<'dimension' | 'pyramid' | 'foresight'>('dimension');

  const frameworks = {
    dimension: {
      id: 'dimension',
      title: "5-Dimension Framework",
      icon: Network,
      tagline: "Multidimensional Enterprise Alignment Lens",
      shortDesc: "A complete framework to map, audit, and align critical corporate technology systems along five structural vectors.",
      layers: [
        { name: "Strategic Purpose", details: "Translates high-level business logic into trackable operational objectives and KPIs." },
        { name: "Cognitive Capability", details: "Embeds intelligent agent models directly within the flow of transactional pipelines." },
        { name: "Information Flow", details: "Ensures low-latency distributed state propagation with zero synchronization blocks." },
        { name: "Structural Integrity", details: "Establishes secure boundary isolation separating critical financial or operational data." },
        { name: "Evolutionary Loop", details: "Enables continuous metadata analysis to automatically refactor sub-optimized configurations." }
      ],
      idealFor: "Maturity assessments of global architectures",
      targetAudience: "Enterprise Directors & CTOs"
    },
    pyramid: {
      id: 'pyramid',
      title: "Organizational Pyramid",
      icon: Pyramid,
      tagline: "Redefining Human-Machine System Integration",
      shortDesc: "Separates modern technical architectures into clear layers, balancing decentralized agent power with strict policy governance.",
      layers: [
        { name: "Layer 3: Governance", details: "Establishes absolute enterprise rules, corporate policies, and safety constraints encoded as immutably monitored system boundaries." },
        { name: "Layer 2: Execution", details: "The service mesh level. High-scale Kubernetes instances, stateless ingestion endpoints, and data routing clusters." },
        { name: "Layer 1: Cognition", details: "Dynamic LLM/Agent pools authorized to carry out localized actions and reasoning within sandboxed boundaries." }
      ],
      idealFor: "Applied AI organizational structuring",
      targetAudience: "Executive Advisory Boards"
    },
    foresight: {
      id: 'foresight',
      title: "Foresight Framework",
      icon: Compass,
      tagline: "Unstructured Threat & Adaptive Planning Engine",
      shortDesc: "A proactive resilience model that continuously scans systemic environments to adapt structures before failure occurs.",
      layers: [
        { name: "Signal Identification", details: "Deep anomaly parsing over live streaming telemetry. Highlights early warning signs of systemic decay." },
        { name: "Scenario Structuring", details: "Runs automated simulations modeling potential cascading failures over global operational networks." },
        { name: "Adaptive Execution", details: "Automatically provisions shadow systems or shifts load balances programmatically to preserve uptime." }
      ],
      idealFor: "High-integrity risk mitigation projects",
      targetAudience: "Chief Risk Officers & CEOs"
    }
  };

  const selected = frameworks[activeFramework];

  return (
    <section id="strategic-frameworks-section" className="bg-neutral-50 py-24 md:py-32 border-b border-neutral-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="space-y-4 max-w-2xl mb-16 md:mb-20">
          <span className="font-mono text-[10px] tracking-[0.25em] text-[#666666] uppercase block">
            Intellectual IP & Systems Thinking
          </span>
          <h2 className="font-sans text-3xl md:text-4xl font-medium tracking-tight text-[#1A1A1A]">
            Strategic Architectural Frameworks
          </h2>
          <p className="font-sans text-sm text-[#666666] leading-relaxed">
            Proprietary blueprints designed to guide multinational enterprises through structural complexity. We replace static, brittle diagrams with modular paradigms that operate as living organizational assets.
          </p>
        </div>

        {/* 3-Column Grid representing the Framework Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {Object.values(frameworks).map((fw) => {
            const IconComponent = fw.icon;
            const isSelected = activeFramework === fw.id;
            
            return (
              <button
                key={fw.id}
                id={`framework-card-${fw.id}`}
                onClick={() => setActiveFramework(fw.id as any)}
                className={`p-8 border text-left flex flex-col justify-between h-[280px] transition-all duration-300 relative rounded-none cursor-pointer ${
                  isSelected
                    ? 'border-[#002147] bg-white shadow-[0_8px_24px_rgba(0,33,71,0.04)]'
                    : 'border-neutral-200 bg-[#FFFFFF] hover:border-neutral-400'
                }`}
              >
                <div className="space-y-4">
                  <div className={`p-2.5 inline-flex ${isSelected ? 'bg-[#002147] text-white' : 'bg-neutral-50 text-[#666666]'}`}>
                    <IconComponent className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  
                  <div>
                    <h3 className="font-sans text-lg font-semibold text-[#1A1A1A] tracking-tight">
                      {fw.title}
                    </h3>
                    <span className="font-mono text-[8.5px] uppercase tracking-widest text-[#666666] block mt-1">
                      {fw.tagline}
                    </span>
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-neutral-100">
                  <p className="font-sans text-xs text-[#666666] leading-relaxed line-clamp-2">
                    {fw.shortDesc}
                  </p>
                  
                  <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-wider text-[#002147]">
                    <span>Inspect Hierarchy</span>
                    <ArrowRight className={`w-3.5 h-3.5 transition-transform duration-200 ${isSelected ? 'translate-x-1' : ''}`} />
                  </div>
                </div>

                {isSelected && (
                  <div className="absolute top-0 left-0 w-full h-[3px] bg-[#002147]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Interactive Breakdown of the Selected Framework */}
        <div className="bg-[#FFFFFF] border border-neutral-200 p-8 md:p-10 relative">
          <div className="absolute top-0 right-10 -translate-y-1/2 bg-neutral-900 text-white font-mono text-[8px] uppercase tracking-[0.2em] px-3 py-1 font-semibold">
            FRAMEWORK INTERACTIVE SCHEMATIC
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left metadata */}
            <div className="lg:col-span-4 space-y-6 lg:border-r lg:border-neutral-100 lg:pr-8">
              <div>
                <span className="font-mono text-[9px] uppercase tracking-wider text-[#666666]">
                  Active Model
                </span>
                <h3 className="font-sans text-xl font-bold text-[#1A1A1A] tracking-tight mt-1">
                  {selected.title}
                </h3>
                <p className="font-sans text-xs text-[#666666] leading-relaxed mt-2">
                  {selected.shortDesc}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-neutral-100">
                <div className="text-xs">
                  <span className="font-mono text-[9px] text-[#666666] block uppercase tracking-wide">
                    Operational Sweetspot:
                  </span>
                  <span className="font-sans font-medium text-[#1A1A1A]">
                    {selected.idealFor}
                  </span>
                </div>
                <div className="text-xs">
                  <span className="font-mono text-[9px] text-[#666666] block uppercase tracking-wide">
                    Advisory Target:
                  </span>
                  <span className="font-sans font-medium text-[#1A1A1A]">
                    {selected.targetAudience}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Structural Layers display */}
            <div className="lg:col-span-8 space-y-4">
              <span className="font-mono text-[9px] uppercase tracking-wider text-[#002147] font-bold block mb-1">
                Systemic Dimensions & Data Structures
              </span>
              
              <div className="space-y-3">
                {selected.layers.map((layer, i) => (
                  <div
                    key={i}
                    className="p-4 bg-neutral-50/75 hover:bg-neutral-50 border border-neutral-200/60 flex items-start space-x-4 transition-colors"
                  >
                    <div className="font-mono text-[10px] font-bold text-[#002147] bg-[#002147]/5 w-6 h-6 shrink-0 flex items-center justify-center border border-[#002147]/10">
                      0{i+1}
                    </div>
                    <div className="space-y-1">
                      <span className="font-sans text-xs font-bold text-[#1A1A1A] block">
                        {layer.name}
                      </span>
                      <p className="font-sans text-xs text-[#666666] leading-relaxed">
                        {layer.details}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
