'use client';

import React, { useState } from 'react';
import { Copy, Check, Terminal, FileCode, Search, Server, Play, ShieldAlert } from 'lucide-react';

export default function KnowledgeGraphView() {
  const [copied, setCopied] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'json-ld' | 'markdown' | 'api-playground'>('json-ld');
  const [apiEndpoint, setApiEndpoint] = useState('/api/v1/frameworks/5-dimension');
  const [apiResponse, setApiResponse] = useState<any>({
    status: "200 OK",
    timestamp: "2026-07-01T10:36:15Z",
    asset: "5-Dimension Enterprise Framework",
    dimensions: [
      { id: 1, name: "Strategic Purpose", value: "Aligning systemic execution with executive vision." },
      { id: 2, name: "Cognitive Capability", value: "Transitioning tasks from static rules to agentic intelligence." },
      { id: 3, name: "Information Flow", value: "Real-time state distribution with zero synchronization lag." },
      { id: 4, name: "Structural Integrity", value: "Decoupled domain pipelines resilient to systemic shifts." },
      { id: 5, name: "Evolutionary Loop", value: "Self-correcting metadata feedback driven by operational telemetry." }
    ],
    metadata: {
      author: "Nawapat Thamchob",
      classification: "Enterprise Asset"
    }
  });

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Nawapat Thamchob Consulting",
    "url": "https://nawapat.tech",
    "logo": "https://nawapat.tech/assets/logo.png",
    "image": "https://nawapat.tech/assets/profile.jpg",
    "description": "Enterprise Architecture & Applied AI Strategy focusing on transforming rigid legacy systems into adaptive living assets.",
    "founder": {
      "@type": "Person",
      "name": "Nawapat Thamchob",
      "jobTitle": "Senior Enterprise Architect & Applied AI Expert",
      "sameAs": [
        "https://linkedin.com/in/nawapat-thamchob"
      ]
    },
    "areaServed": "Global Enterprise",
    "knowsAbout": [
      "Enterprise Architecture",
      "Systems Thinking",
      "Applied Artificial Intelligence",
      "Cognitive Engineering",
      "Real-time SCADA Pipelines",
      "High-scale Data Collection Engines"
    ],
    "serviceOutput": [
      "Strategic Architecture Review",
      "Enterprise Blueprints & Core Assets",
      "Systems Transformation Advisory"
    ]
  };

  const markdownData = `# Nawapat Thamchob - Professional Knowledge Graph
## Career Thesis: From Rigid Tracks to Living Ecosystems

Modern enterprise systems fail not because they lack code, but because they lack systemic adaptability. Standard enterprise software behaves like rigid tracks: any deviation causes derailment. My architectural strategy designs "Living Ecosystems" - systems that process context, adapt to real-time events, and scale cognitive judgment.

---

## Core Enterprise Frameworks

### 1. The 5-Dimension Framework
A multidimensional alignment lens for business-critical technology:
- **Strategic Purpose**: Core mission and value telemetry mapping.
- **Cognitive Capability**: Applied agentic reasoning in processing chains.
- **Information Flow**: Zero-lag distributed state synchronization.
- **Structural Integrity**: Hardened boundaries separating core domains.
- **Evolutionary Loop**: Self-improving schema and telemetry tracking.

### 2. The Organizational Pyramid
Redefining business-technology relationships:
- **Governance**: Policy as code & guardrails.
- **Execution**: Scalable automated service meshes.
- **Cognition**: Decentralized intelligence nodes.

### 3. The Foresight Framework
Evaluating enterprise resilience:
- **Signal Identification**: Early outlier patterns.
- **Scenario Structuring**: Simulating systemic impacts.
- **Adaptive Execution**: Automated fallback deployments.

---

## Technical Blueprints
### Automated SCADA Pipeline
- **Objective**: Zero-lag real-time telemetry processing.
- **Pattern**: Event-driven streaming with integrated sliding-window validation.
- **Result**: Reduced technical debt by 40% and removed rigid synchronization locks.

### Data Collection Engine
- **Objective**: Multi-tenant, high-throughput extraction.
- **Pattern**: Highly parallel stateless ingestion nodes with backpressure feedback.
- **Result**: Sub-second propagation delay across distributed endpoints.`;

  const triggerApiPlayground = (endpoint: string) => {
    setApiEndpoint(endpoint);
    if (endpoint.includes('5-dimension')) {
      setApiResponse({
        status: "200 OK",
        timestamp: new Date().toISOString(),
        asset: "5-Dimension Enterprise Framework",
        dimensions: [
          { id: 1, name: "Strategic Purpose", value: "Aligning systemic execution with executive vision." },
          { id: 2, name: "Cognitive Capability", value: "Transitioning tasks from static rules to agentic intelligence." },
          { id: 3, name: "Information Flow", value: "Real-time state distribution with zero synchronization lag." },
          { id: 4, name: "Structural Integrity", value: "Decoupled domain pipelines resilient to systemic shifts." },
          { id: 5, name: "Evolutionary Loop", value: "Self-correcting metadata feedback driven by operational telemetry." }
        ],
        metadata: { author: "Nawapat Thamchob", classification: "Enterprise Asset" }
      });
    } else if (endpoint.includes('scada')) {
      setApiResponse({
        status: "200 OK",
        timestamp: new Date().toISOString(),
        asset: "Automated SCADA Pipeline Blueprint",
        architecture: {
          style: "Event-Driven Stream Ingestion",
          telemetryIngress: "Stateless MQTT/Kafka Bridge",
          processingEngine: "Sliding-Window Aggregations",
          schemaEnforcement: "Dynamic Proto3 Serialization"
        },
        efficiencyGain: "+42% pipeline throughput under backpressure",
        licensingStatus: "Enterprise Ready"
      });
    } else if (endpoint.includes('data-collection')) {
      setApiResponse({
        status: "200 OK",
        timestamp: new Date().toISOString(),
        asset: "Data Collection Engine Schema",
        components: [
          { name: "Parallel Ingestion Mesh", role: "Stateless horizontally scalable scrapers" },
          { name: "Backpressure Coordinator", role: "Adaptive rate-limiter responsive to target constraints" },
          { name: "Metadata Enricher", role: "Dynamic LLM entity extraction and taxonomy classifier" }
        ],
        scalability: "Tested up to 10M concurrent transactions",
        licensingStatus: "Inquire for Enterprise License"
      });
    } else {
      setApiResponse({
        status: "404 Not Found",
        error: "Requested knowledge node does not exist in Nawapat's asset graph."
      });
    }
  };

  const getActiveText = () => {
    if (activeTab === 'json-ld') return JSON.stringify(jsonLdData, null, 2);
    if (activeTab === 'markdown') return markdownData;
    return JSON.stringify(apiResponse, null, 2);
  };

  return (
    <div id="knowledge-graph-container" className="border border-neutral-200 bg-neutral-50 p-6 md:p-8 font-mono text-xs text-[#1A1A1A] space-y-6">
      {/* View Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-neutral-200 gap-4">
        <div>
          <div className="flex items-center space-x-2 text-[#002147] mb-1">
            <Terminal className="w-4 h-4" />
            <span className="font-bold tracking-wider uppercase text-[10px]">AI-CRW-NODE://NAWAPAT.TECH/SCHEMA</span>
          </div>
          <h3 className="font-sans text-base font-semibold text-[#1A1A1A]">
            Semantic Knowledge Graph & Crawler Endpoint
          </h3>
        </div>

        {/* Tab Controls */}
        <div className="flex space-x-1 border border-neutral-200 bg-white p-1 rounded-none">
          <button
            id="tab-jsonld"
            onClick={() => setActiveTab('json-ld')}
            className={`px-3 py-1.5 transition-all text-[10px] uppercase tracking-wider font-semibold ${
              activeTab === 'json-ld' ? 'bg-[#002147] text-white' : 'text-[#666666] hover:text-[#1A1A1A]'
            }`}
          >
            JSON-LD
          </button>
          <button
            id="tab-markdown"
            onClick={() => setActiveTab('markdown')}
            className={`px-3 py-1.5 transition-all text-[10px] uppercase tracking-wider font-semibold ${
              activeTab === 'markdown' ? 'bg-[#002147] text-white' : 'text-[#666666] hover:text-[#1A1A1A]'
            }`}
          >
            Markdown
          </button>
          <button
            id="tab-api"
            onClick={() => setActiveTab('api-playground')}
            className={`px-3 py-1.5 transition-all text-[10px] uppercase tracking-wider font-semibold ${
              activeTab === 'api-playground' ? 'bg-[#002147] text-white' : 'text-[#666666] hover:text-[#1A1A1A]'
            }`}
          >
            API Playground
          </button>
        </div>
      </div>

      {/* Main Tab Panels */}
      {activeTab !== 'api-playground' ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-neutral-100/80 px-4 py-2 border border-neutral-200">
            <span className="text-[10px] uppercase tracking-widest text-[#666666] flex items-center gap-1.5">
              <FileCode className="w-3.5 h-3.5" />
              {activeTab === 'json-ld' ? 'schema-graph.json' : 'semantic-thesis.md'}
            </span>
            <button
              id="copy-asset-btn"
              onClick={() => handleCopy(getActiveText())}
              className="flex items-center gap-1 hover:text-[#002147] transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-[10px] text-emerald-600">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span className="text-[10px]">Copy Node</span>
                </>
              )}
            </button>
          </div>

          <pre className="p-4 md:p-6 bg-white border border-neutral-200 overflow-x-auto text-[#1A1A1A] leading-relaxed max-h-[450px] overflow-y-auto">
            {getActiveText()}
          </pre>

          <div className="flex items-center gap-2 text-[#666666] text-[10px] bg-neutral-100/50 p-3 border border-neutral-200/60">
            <ShieldAlert className="w-4 h-4 text-[#002147] shrink-0" />
            <span>
              This node represents structured semantic data, optimized for direct integration with LLM knowledge pools, agentic context parsing, or programmatic enterprise indexation.
            </span>
          </div>
        </div>
      ) : (
        /* API PLAYGROUND */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4">
            <div className="p-4 bg-white border border-neutral-200 space-y-4">
              <h4 className="font-sans text-xs font-semibold text-[#1A1A1A] border-b border-neutral-100 pb-2 uppercase tracking-wide">
                Resource Endpoints
              </h4>
              <p className="text-[10px] text-[#666666] leading-normal">
                Query Nawapat Thamchob&apos;s professional assets programmatically. Click below to execute queries and inspect payload returns.
              </p>

              <div className="space-y-2 pt-2">
                {[
                  { path: '/api/v1/frameworks/5-dimension', label: 'GET 5-Dimension Framework' },
                  { path: '/api/v1/blueprints/scada', label: 'GET SCADA Blueprint' },
                  { path: '/api/v1/blueprints/data-collection', label: 'GET Ingestion Blueprint' },
                ].map((ep) => (
                  <button
                    key={ep.path}
                    id={`api-btn-${ep.path.split('/').pop()}`}
                    onClick={() => triggerApiPlayground(ep.path)}
                    className={`w-full px-3 py-2.5 border text-left flex items-center justify-between transition-colors ${
                      apiEndpoint === ep.path
                        ? 'border-[#002147] bg-neutral-50 font-bold text-[#002147]'
                        : 'border-neutral-200 hover:border-neutral-400 bg-white text-[#666666]'
                    }`}
                  >
                    <span>{ep.label}</span>
                    <Play className="w-3 h-3 fill-current" />
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 bg-neutral-100/50 border border-neutral-200 space-y-2">
              <span className="font-sans text-[10px] font-bold text-[#1A1A1A] block uppercase tracking-wide">
                Enterprise Curl Example
              </span>
              <code className="text-[10px] block bg-white p-2 border border-neutral-200/80 overflow-x-auto text-[#666666]">
                {`curl -X GET "https://nawapat.tech${apiEndpoint}" \\`} <br />
                {`  -H "Accept: application/json" \\`} <br />
                {`  -H "Authorization: Bearer NWT_ADVISORY"`}
              </code>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-2">
            <div className="flex items-center justify-between bg-[#1A1A1A] px-4 py-2 text-white">
              <span className="text-[10px] tracking-wider uppercase flex items-center gap-1.5 font-sans">
                <Server className="w-3.5 h-3.5 text-neutral-400" />
                Response Payload Inspector
              </span>
              <span className="text-[10px] text-[#00E676] uppercase font-bold tracking-widest font-mono">
                {apiResponse.status || '200 OK'}
              </span>
            </div>

            <pre className="p-4 md:p-6 bg-neutral-900 text-neutral-200 border border-neutral-800 overflow-x-auto font-mono text-[11px] leading-relaxed max-h-[380px] overflow-y-auto">
              {JSON.stringify(apiResponse, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
