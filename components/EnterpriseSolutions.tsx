'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Layers, Database, Sparkles, ChevronRight, Activity, ArrowUpRight, Cpu, CheckCircle } from 'lucide-react';

interface EnterpriseSolutionsProps {
  onInquireProject: (projectName: string) => void;
}

export default function EnterpriseSolutions({ onInquireProject }: EnterpriseSolutionsProps) {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  const projects = [
    {
      id: "scada-pipeline",
      title: "Automated SCADA Pipeline",
      category: "Industrial Telemetry Architecture",
      thesis: "Replacing static polling loops with a highly parallel event-driven stream broker featuring sliding-window aggregation.",
      details: [
        "Tested under extreme load: 1M+ concurrent metric inputs per second",
        "Includes integrated protobuf serialization to reduce transit payload footprint by 64%",
        "Dynamic cognitive filters automatically classify telemetry anomalies without stalling critical channels"
      ],
      metrics: {
        latency: "< 12ms",
        throughput: "4.2M eps",
        maintDrop: "85%"
      },
      schemaType: "EVENT_DRIVEN_STREAM"
    },
    {
      id: "collection-engine",
      title: "Data Collection Engine",
      category: "Multi-Tenant Scraping & Synthesis Mesh",
      thesis: "A stateless, self-organizing scraping matrix engineered with integrated backpressure loops and real-time taxonomy classifiers.",
      details: [
        "Distributed proxy orchestration with automated rotational routing and failure retry",
        "Backpressure coordinator self-tunes collection speed to eliminate rate-limit flags",
        "Semantic categorization layer parses messy unstructured files into validated JSON Schemas"
      ],
      metrics: {
        successRate: "99.94%",
        synthesized: "12B assets/yr",
        cognitiveClass: "98.2%"
      },
      schemaType: "STATELESS_MATRIX_MESH"
    }
  ];

  return (
    <section id="solutions-section" className="bg-[#FFFFFF] py-24 md:py-32 border-b border-neutral-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="space-y-4 max-w-2xl mb-16 md:mb-20">
          <span className="font-mono text-[10px] tracking-[0.25em] text-[#666666] uppercase block">
            Productized IP & Architecture Showcase
          </span>
          <h2 className="font-sans text-3xl md:text-4xl font-medium tracking-tight text-[#1A1A1A]">
            Enterprise Solutions Showcase
          </h2>
          <p className="font-sans text-sm text-[#666666] leading-relaxed">
            Ready-to-deploy architectural core modules. These blueprints bypass legacy boilerplate, offering hardened, fully-tested structural foundations that can be licensed and custom-fitted to your infrastructure.
          </p>
        </div>

        {/* Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          
          {/* Project 1: SCADA Pipeline */}
          <div
            id="scada-solution-card"
            className="group flex flex-col justify-between border border-neutral-200 hover:border-[#002147] transition-all duration-300 p-8 md:p-10 bg-white relative hover:shadow-[0_12px_40px_rgba(0,33,71,0.03)]"
            onMouseEnter={() => setHoveredProject('scada')}
            onMouseLeave={() => setHoveredProject(null)}
          >
            <div className="space-y-6">
              {/* Category tag */}
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-wider text-[#666666] bg-neutral-100 px-2.5 py-1">
                  Blueprint // SCADA-01
                </span>
                <span className="font-mono text-[8.5px] uppercase tracking-widest text-[#002147] font-bold">
                  {projects[0].schemaType}
                </span>
              </div>

              <div>
                <h3 className="font-sans text-2xl font-semibold text-[#1A1A1A] tracking-tight group-hover:text-[#002147] transition-colors">
                  {projects[0].title}
                </h3>
                <span className="font-sans text-xs text-[#666666] italic block mt-1">
                  {projects[0].category}
                </span>
              </div>

              {/* Dynamic CSS/SVG Diagram Placeholder representing SCADA pipeline */}
              <div className="h-48 border border-neutral-200/80 bg-neutral-50/50 p-4 flex flex-col justify-between relative overflow-hidden">
                {/* SVG diagram layout */}
                <svg className="absolute inset-0 w-full h-full text-neutral-200/80 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 30,80 L 120,80 L 210,80 L 320,80" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M 120,80 L 120,130 L 210,130 L 210,80" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                  
                  {/* Dynamic pulse particle flowing */}
                  <circle cx="120" cy="80" r="3" fill="#002147" className="animate-ping" />
                </svg>

                <div className="flex justify-between items-center text-[9px] font-mono text-[#666666] z-10">
                  <span>BLUEPRINT VECTOR PLOT</span>
                  <span>SYSTEM FEEDBACK ENABLED</span>
                </div>

                {/* Simulated Nodes visual */}
                <div className="grid grid-cols-4 gap-2 z-10 pt-4">
                  <div className="bg-white border border-neutral-300 p-2 text-center">
                    <span className="font-mono text-[9px] font-bold text-[#1A1A1A] block">INGRESS</span>
                    <span className="font-mono text-[8px] text-[#666666]">Kafka Mesh</span>
                  </div>
                  <div className="bg-[#002147] text-white p-2 text-center border border-[#002147]">
                    <span className="font-mono text-[9px] font-bold block">AGGREGATOR</span>
                    <span className="font-mono text-[8px] text-neutral-300">10s Sliding</span>
                  </div>
                  <div className="bg-white border border-neutral-300 p-2 text-center">
                    <span className="font-mono text-[9px] font-bold text-[#1A1A1A] block">VALIDATOR</span>
                    <span className="font-mono text-[8px] text-[#666666]">Proto3 Rule</span>
                  </div>
                  <div className="bg-neutral-900 text-white p-2 text-center">
                    <span className="font-mono text-[9px] font-bold block">TELEMETRY</span>
                    <span className="font-mono text-[8px] text-neutral-300">Out Queue</span>
                  </div>
                </div>

                <div className="text-[8px] font-mono text-neutral-400 z-10 text-right">
                  [Interactive blueprint diagram placeholder]
                </div>
              </div>

              <p className="font-sans text-sm text-[#666666] leading-relaxed">
                {projects[0].thesis}
              </p>

              {/* Technical features list */}
              <ul className="space-y-2.5 pt-2">
                {projects[0].details.map((detail, i) => (
                  <li key={i} className="flex items-start text-xs text-[#1A1A1A]">
                    <span className="mr-2 text-[#002147] font-bold font-mono">✓</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Inquire CTA with specific project parameters */}
            <div className="mt-8 pt-8 border-t border-neutral-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex space-x-6">
                <div>
                  <span className="font-mono text-[8px] uppercase text-[#666666] block">Latency</span>
                  <span className="font-mono text-xs font-bold text-[#002147]">{projects[0].metrics.latency}</span>
                </div>
                <div>
                  <span className="font-mono text-[8px] uppercase text-[#666666] block">Throughput</span>
                  <span className="font-mono text-xs font-bold text-[#002147]">{projects[0].metrics.throughput}</span>
                </div>
                <div>
                  <span className="font-mono text-[8px] uppercase text-[#666666] block">Maint. Drop</span>
                  <span className="font-mono text-xs font-bold text-emerald-600">-{projects[0].metrics.maintDrop}</span>
                </div>
              </div>

              <button
                id="inquire-scada-btn"
                onClick={() => onInquireProject(projects[0].title)}
                className="px-5 py-3 bg-[#002147] text-white hover:bg-neutral-900 font-sans text-[10px] uppercase tracking-wider font-semibold transition-colors duration-200 rounded-none flex items-center justify-center space-x-1"
              >
                <span>License Ingress Asset</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Project 2: Data Collection Engine */}
          <div
            id="data-engine-solution-card"
            className="group flex flex-col justify-between border border-neutral-200 hover:border-[#002147] transition-all duration-300 p-8 md:p-10 bg-white relative hover:shadow-[0_12px_40px_rgba(0,33,71,0.03)]"
            onMouseEnter={() => setHoveredProject('collection')}
            onMouseLeave={() => setHoveredProject(null)}
          >
            <div className="space-y-6">
              {/* Category tag */}
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-wider text-[#666666] bg-neutral-100 px-2.5 py-1">
                  Blueprint // ENGE-02
                </span>
                <span className="font-mono text-[8.5px] uppercase tracking-widest text-[#002147] font-bold">
                  {projects[1].schemaType}
                </span>
              </div>

              <div>
                <h3 className="font-sans text-2xl font-semibold text-[#1A1A1A] tracking-tight group-hover:text-[#002147] transition-colors">
                  {projects[1].title}
                </h3>
                <span className="font-sans text-xs text-[#666666] italic block mt-1">
                  {projects[1].category}
                </span>
              </div>

              {/* Dynamic CSS/SVG Diagram Placeholder representing Data Collection Engine */}
              <div className="h-48 border border-neutral-200/80 bg-neutral-50/50 p-4 flex flex-col justify-between relative overflow-hidden">
                {/* SVG diagram layout */}
                <svg className="absolute inset-0 w-full h-full text-neutral-200/80 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 40,50 C 120,30 180,120 320,80" fill="none" stroke="currentColor" strokeWidth="1" />
                  <path d="M 40,110 C 120,130 180,40 320,80" fill="none" stroke="currentColor" strokeWidth="1" />
                  
                  {/* Glowing dynamic particle flowing */}
                  <circle cx="180" cy="75" r="3" fill="#002147" className="animate-ping" />
                </svg>

                <div className="flex justify-between items-center text-[9px] font-mono text-[#666666] z-10">
                  <span>METRIC SYNTHESIS FLOW</span>
                  <span>BACKPRESSURE SYSTEM ACTIVE</span>
                </div>

                {/* Simulated Scrapers Grid */}
                <div className="flex justify-center space-x-3 pt-6 z-10">
                  <div className="bg-white border border-[#002147]/20 p-2 text-center w-20">
                    <span className="font-mono text-[9px] text-[#002147] font-bold block">SCRAPERS</span>
                    <span className="font-mono text-[8px] text-neutral-400">Stateless</span>
                  </div>
                  <div className="bg-white border border-neutral-300 p-2 text-center w-24">
                    <span className="font-mono text-[9px] font-bold block text-neutral-800">COORDINATOR</span>
                    <span className="font-mono text-[8px] text-neutral-400">Rotational</span>
                  </div>
                  <div className="bg-neutral-900 text-white p-2 text-center w-24">
                    <span className="font-mono text-[9px] font-bold block">SYNTHESIS</span>
                    <span className="font-mono text-[8px] text-neutral-300">Semantic AI</span>
                  </div>
                </div>

                <div className="text-[8px] font-mono text-neutral-400 z-10">
                  [Interactive mesh diagram placeholder]
                </div>
              </div>

              <p className="font-sans text-sm text-[#666666] leading-relaxed">
                {projects[1].thesis}
              </p>

              {/* Technical features list */}
              <ul className="space-y-2.5 pt-2">
                {projects[1].details.map((detail, i) => (
                  <li key={i} className="flex items-start text-xs text-[#1A1A1A]">
                    <span className="mr-2 text-[#002147] font-bold font-mono">✓</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Inquire CTA with specific project parameters */}
            <div className="mt-8 pt-8 border-t border-neutral-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex space-x-6">
                <div>
                  <span className="font-mono text-[8px] uppercase text-[#666666] block">Success Rate</span>
                  <span className="font-mono text-xs font-bold text-emerald-600">{projects[1].metrics.successRate}</span>
                </div>
                <div>
                  <span className="font-mono text-[8px] uppercase text-[#666666] block">Harvesting</span>
                  <span className="font-mono text-xs font-bold text-[#002147]">{projects[1].metrics.synthesized}</span>
                </div>
                <div>
                  <span className="font-mono text-[8px] uppercase text-[#666666] block">Semantic Class</span>
                  <span className="font-mono text-xs font-bold text-[#002147]">{projects[1].metrics.cognitiveClass}</span>
                </div>
              </div>

              <button
                id="inquire-collection-btn"
                onClick={() => onInquireProject(projects[1].title)}
                className="px-5 py-3 bg-[#002147] text-white hover:bg-neutral-900 font-sans text-[10px] uppercase tracking-wider font-semibold transition-colors duration-200 rounded-none flex items-center justify-center space-x-1"
              >
                <span>License Scraping Mesh</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
