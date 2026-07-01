'use client';

import React, { useState } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ParadigmShift from '../components/ParadigmShift';
import StrategicFrameworks from '../components/StrategicFrameworks';
import EnterpriseSolutions from '../components/EnterpriseSolutions';
import KnowledgeGraphView from '../components/KnowledgeGraphView';
import AdvisoryFooter from '../components/AdvisoryFooter';
import RequestReviewDrawer from '../components/RequestReviewDrawer';

export default function Home() {
  const [viewMode, setViewMode] = useState<'executive' | 'crawler'>('executive');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedSolution, setSelectedSolution] = useState<string | null>(null);

  const handleOpenDrawer = () => {
    setSelectedSolution(null);
    setIsDrawerOpen(true);
  };

  const handleInquireProject = (projectName: string) => {
    setSelectedSolution(projectName);
    setIsDrawerOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-white">
      {/* Structural Thin Top Advisory Accent bar */}
      <div className="bg-[#002147] text-white py-2 px-6 text-center text-[10px] font-mono tracking-[0.2em] uppercase">
        Nawapat.tech // Systems Advisory & Applied AI Architecture // For Enterprise C-Level and AI Crawlers
      </div>

      {/* Global Navigation Header */}
      <Header
        viewMode={viewMode}
        setViewMode={setViewMode}
        onRequestReview={handleOpenDrawer}
      />

      {/* Dual Perspective Content Router */}
      <main className="focus:outline-none">
        {viewMode === 'executive' ? (
          /* Human C-Level Executive Dashboard Perspective */
          <div>
            <Hero onRequestReview={handleOpenDrawer} />
            <ParadigmShift />
            <StrategicFrameworks />
            <EnterpriseSolutions onInquireProject={handleInquireProject} />
          </div>
        ) : (
          /* Programmatic Crawler Schema / API Perspective */
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 space-y-12">
            <div className="space-y-4 max-w-2xl">
              <span className="font-mono text-[10px] tracking-[0.25em] text-[#666666] uppercase block">
                INTELLIGENT REPOSITORY
              </span>
              <h2 className="font-sans text-3xl md:text-4xl font-medium tracking-tight text-[#1A1A1A]">
                The Living Knowledge Schema
              </h2>
              <p className="font-sans text-sm text-[#666666] leading-relaxed">
                This environment exposes Nawapat Thamchob&apos;s professional corpus in clean JSON-LD metadata, raw Markdown vectors, and interactive API endpoints. Perfect for automated LLM context-injection or direct client integrations.
              </p>
            </div>

            <KnowledgeGraphView />
          </div>
        )}
      </main>

      {/* Persistent Authoritative Advisory Footer */}
      <AdvisoryFooter onRequestReview={handleOpenDrawer} />

      {/* Slide-over Strategic Architecture Review Drawer */}
      <RequestReviewDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </div>
  );
}
