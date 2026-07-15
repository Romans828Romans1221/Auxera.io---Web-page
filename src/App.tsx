/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState } from "react";
import { 
  ArrowRight, ShieldCheck, Database, Layers, CloudSun, Compass, 
  MapPin, HelpCircle, ShieldAlert, CheckCircle2, MessageSquare, 
  Sparkles, Mail, Briefcase, ChevronRight, Check
} from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import InteractiveMap from "./components/InteractiveMap";
import AgentSimulator from "./components/AgentSimulator";
import BcaCalculator from "./components/BcaCalculator";
import CopilotChat from "./components/CopilotChat";
import WaitlistForm from "./components/WaitlistForm";

export default function App() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  // References for seamless section navigation scrollings
  const sections = {
    platform: useRef<HTMLDivElement>(null),
    solutions: useRef<HTMLDivElement>(null),
    "bca-calculator": useRef<HTMLDivElement>(null),
    "ai-copilot": useRef<HTMLDivElement>(null),
    "data-ecosystem": useRef<HTMLDivElement>(null),
    footer: useRef<HTMLDivElement>(null),
  };

  const handleScrollTo = (sectionId: string) => {
    const ref = sections[sectionId as keyof typeof sections];
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Six Pillars descriptions
  const pillars = [
    {
      num: "01",
      title: "Hazard Intelligence",
      tagline: "Know the threat",
      items: [
        "Flood, wind, & wildfire hazards",
        "Earthquake & coastal surge tracking",
        "Live weather warning layers",
        "Elevation & flood-zone queries",
      ],
    },
    {
      num: "02",
      title: "AI Copilot",
      tagline: "Ask anything",
      items: [
        "Interpret FEMA CFR policy",
        "Review applications & BCAs",
        "Generate grant narratives",
        "Recommend mitigation actions",
      ],
    },
    {
      num: "03",
      title: "Grant Intelligence",
      tagline: "Win the funding",
      items: [
        "BRIC, HMGP, & FMA subprograms",
        "FEMA-compliant BCA calculator",
        "EHP compliance safe-harbors",
        "Smart RFI tracking & timelines",
      ],
    },
    {
      num: "04",
      title: "Infrastructure Intelligence",
      tagline: "See every asset",
      items: [
        "Critical lifelines & facilities",
        "Hospital exposure indexes",
        "Utility grid networks",
        "Building footprint datasets",
      ],
    },
    {
      num: "05",
      title: "Decision Intelligence",
      tagline: "Prioritize with confidence",
      items: [
        "Scenario risk simulations",
        "Risk scores & pre-post EAD",
        "Mitigation portfolio analyses",
        "Regional parish dashboards",
      ],
    },
    {
      num: "06",
      title: "Operational Intelligence",
      tagline: "Run the response",
      items: [
        "Batch evacuation zone directories",
        "FEMA ICS reports & SitReps",
        "Resource allocation tracking",
        "Active field survey sync",
      ],
    },
  ];

  // Tag datasets for Ecosystem
  const dataEcosystemTags = [
    "FEMA NFHL", "USGS 3DEP / EPQS", "NOAA Coastal Surge", "National Water Model",
    "Hazus DDFs", "Go-Consequences", "National Structure Inventory", "LA Consequence Model",
    "Census ACS / SVI", "LiDAR / DEM", "Parcel Data", "Building Footprints",
    "HEC-RAS Outputs", "Street-Level Imagery", "Weather APIs", "Satellite Records"
  ];

  const industries = [
    "Emergency Management", "State Government", "Parishes & Counties",
    "Engineering Firms", "Floodplain Managers", "Utilities",
    "Transportation", "Ports", "Healthcare Networks",
    "Higher Education", "Insurance Analysts", "Federal Agencies"
  ];

  return (
    <div className="bg-white min-h-screen text-slate flex flex-col selection:bg-brand/10 selection:text-brand" id="app-root">
      {/* 1. Header Navigation */}
      <Navbar 
        onScrollTo={handleScrollTo} 
        onOpenDemo={() => setDemoModalOpen(true)} 
      />

      {/* 2. Interactive Hero Section */}
      <Hero 
        onGetStarted={() => handleScrollTo("ai-copilot")} 
        onWatchDemo={() => setDemoModalOpen(true)} 
      />

      {/* 3. Address Lookup Map & Hazard Engine */}
      <div ref={sections.platform}>
        <InteractiveMap />
      </div>

      {/* 4. Six Intelligence Pillars bento grid layout */}
      <div ref={sections.solutions}>
        <section className="bg-white py-16 px-6 border-t border-slate-100">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="font-mono text-xs font-bold text-brand uppercase tracking-widest">
                Comprehensive Suite
              </span>
              <h2 className="font-heading font-extrabold text-3xl md:text-5xl tracking-tight text-ink mt-2">
                Six Kinds of Intelligence. One Operating System.
              </h2>
              <p className="mt-4 text-slate-600">
                Stop switching between ArcGIS, HEC-RAS, FEMA BCA toolkits, spreadsheets, PDFs, and email chains. Auxera unifies the whole mitigation workflow.
              </p>
            </div>

            {/* Bento-style Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pillars.map((p, idx) => (
                <div 
                  key={idx}
                  className="bg-slate-50/50 border border-slate-200/60 rounded-2xl p-6 hover:border-brand hover:bg-white hover:shadow-lg transition-all duration-200 group"
                  id={`pillar-block-${idx}`}
                >
                  <div className="flex justify-between items-center mb-6">
                    <span className="font-mono text-xs font-bold text-brand bg-brand/5 border border-brand/10 rounded px-2 py-0.5">
                      {p.num} &middot; {p.tagline}
                    </span>
                    <ChevronRight size={14} className="text-slate-300 group-hover:text-brand group-hover:translate-x-1 transition-all" />
                  </div>

                  <h3 className="font-heading font-extrabold text-lg text-ink mb-4">
                    {p.title}
                  </h3>

                  <ul className="space-y-3">
                    {p.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start gap-2.5 font-sans text-xs text-slate-600 leading-normal">
                        <Check size={13} className="text-brand shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* 5. Interactive Multi-Agent console Simulator */}
      <AgentSimulator />

      {/* 6. Dynamic FEMA BCA Calculator */}
      <div ref={sections["bca-calculator"]}>
        <BcaCalculator />
      </div>

      {/* 7. Interactive Copilot AI Chat Box */}
      <div ref={sections["ai-copilot"]}>
        <CopilotChat />
      </div>

      {/* 8. Data Ecosystem tags Cloud */}
      <div ref={sections["data-ecosystem"]}>
        <section className="bg-white py-16 px-6 border-t border-slate-100">
          <div className="max-w-7xl mx-auto text-center">
            <div className="max-w-3xl mx-auto mb-12">
              <span className="font-mono text-xs font-bold text-brand uppercase tracking-widest">
                Standard Datasets
              </span>
              <h2 className="font-heading font-extrabold text-3xl md:text-5xl tracking-tight text-ink mt-2">
                Every Authoritative Source. Already Connected.
              </h2>
              <p className="mt-4 text-slate-600">
                Auxera operates directly on the spatial layers your analyses depend on. Vertical datums reconciled. Units normalized. Provenance recorded on every single calculated metric.
              </p>
            </div>

            {/* Tags Cloud */}
            <div className="flex flex-wrap gap-2.5 justify-center max-w-4xl mx-auto">
              {dataEcosystemTags.map((tag, idx) => (
                <span
                  key={idx}
                  className="bg-slate-50 hover:bg-brand/5 hover:text-brand hover:border-brand/30 border border-slate-200 rounded-lg font-mono text-[11px] font-bold text-slate-600 py-2.5 px-4 shadow-sm transition-all duration-150 cursor-default"
                  id={`ecosystem-tag-${idx}`}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-12 text-center space-y-1.5">
              <h4 className="font-heading font-extrabold text-xl md:text-2xl text-ink">
                One API. One platform. <span className="text-brand">One source of truth.</span>
              </h4>
              <p className="text-xs text-slate-400 font-mono">
                No local datum mismatches. Zero stale shapefiles. All variables recorded with date and precision confidence.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* 9. Target Industries Badge list */}
      <section className="bg-slate-50 py-16 px-6 border-t border-slate-200 text-center">
        <div className="max-w-7xl mx-auto">
          <span className="font-mono text-xs font-bold text-brand uppercase tracking-widest block mb-4">
            Audience Focus
          </span>
          <h2 className="font-heading font-extrabold text-2xl md:text-4xl text-ink mb-10 tracking-tight">
            Built for the people who carry the risk
          </h2>

          <div className="flex flex-wrap gap-2 justify-center max-w-4xl mx-auto">
            {industries.map((ind, idx) => (
              <span
                key={idx}
                className="bg-white border border-slate-200 hover:border-brand text-xs font-heading font-bold text-slate-700 py-2.5 px-5 rounded-full shadow-sm hover:scale-[1.02] transition-all cursor-default"
                id={`industry-badge-${idx}`}
              >
                {ind}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Book Demo & Early Access Form (Pre-footer banner) */}
      <section className="bg-white py-16 px-6 border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <WaitlistForm />
        </div>
      </section>

      {/* 11. Government-Ready Security & Auditing Panel */}
      <section className="bg-slate-50 py-16 px-6 border-t border-slate-200">
        <div className="max-w-4xl mx-auto bg-white border border-slate-200 rounded-2xl shadow-sm p-6 md:p-10 flex flex-col md:flex-row gap-8 items-center">
          <div className="w-16 h-16 rounded-full bg-blue-50 border border-blue-100 text-brand flex items-center justify-center shrink-0">
            <ShieldCheck size={32} />
          </div>
          <div className="space-y-2 text-left flex-1">
            <h3 className="font-heading font-extrabold text-xl text-ink">
              Government-Ready Access Controls &amp; Auditing
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              We employ strict role-based access control, end-to-end payload encryption, multi-factor authentication, and certifiable audit logs. Securely engineered for public-sector and enterprise municipal procurement.
            </p>
          </div>
        </div>
      </section>

      {/* 12. Footer Section */}
      <div ref={sections.footer}>
        <footer className="bg-slate-900 text-slate-300 py-16 px-6 border-t border-slate-950 font-sans" id="footer">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10">
            {/* Column 1 (5 cols) */}
            <div className="md:col-span-5 space-y-4">
              <a href="#" className="flex items-center gap-3 group">
                {/* Hexagonal Rounded Logo stylized for dark footer */}
                <div className="w-9 h-9 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                  <svg viewBox="0 0 100 100" className="w-9 h-9 select-none">
                    <path 
                      d="M 31 15 L 69 15 L 90 50 L 69 85 L 31 85 L 10 50 Z" 
                      fill="none" 
                      stroke="white" 
                      strokeWidth="9" 
                      strokeLinejoin="round" 
                      strokeLinecap="round"
                    />
                    <text 
                      x="50" 
                      y="61" 
                      textAnchor="middle" 
                      fontSize="45" 
                      fontWeight="900" 
                      fontFamily="var(--font-heading)" 
                      fill="white"
                    >
                      A
                    </text>
                    <path 
                      d="M 21,66 C 33,58 47,74 79,68" 
                      fill="none" 
                      stroke="#3ba758" 
                      strokeWidth="5.5" 
                      strokeLinecap="round" 
                    />
                    <path 
                      d="M 23,73 C 35,65 49,81 77,75" 
                      fill="none" 
                      stroke="#60a5fa" 
                      strokeWidth="5.5" 
                      strokeLinecap="round" 
                    />
                  </svg>
                </div>
                <span className="font-heading font-black text-xl text-white tracking-[0.04em] uppercase italic flex items-center">
                  Auxera
                </span>
              </a>
              <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
                Auxera is the AI-powered operating system for disaster resilience &amp; infrastructure intelligence. We fuse engineering precision with compliance automation to secure federal funding and coordinate emergency preparation.
              </p>
              <div className="pt-2 text-xs text-slate-400">
                <span className="font-bold text-white block font-heading mb-1">Regional Office</span>
                Baton Rouge, LA &middot; USA
              </div>
            </div>

            {/* Column 2 (3 cols) */}
            <div className="md:col-span-3 space-y-3 text-left">
              <h5 className="font-heading font-bold text-sm text-white tracking-wider uppercase">
                Platform Navigation
              </h5>
              <ul className="text-xs space-y-2 text-slate-400">
                <li><button onClick={() => handleScrollTo("platform")} className="hover:text-white transition-colors cursor-pointer">Hazard Intelligence</button></li>
                <li><button onClick={() => handleScrollTo("solutions")} className="hover:text-white transition-colors cursor-pointer">Multi-Agent Network</button></li>
                <li><button onClick={() => handleScrollTo("bca-calculator")} className="hover:text-white transition-colors cursor-pointer">FEMA BCA Calculator</button></li>
                <li><button onClick={() => handleScrollTo("ai-copilot")} className="hover:text-white transition-colors cursor-pointer">Auxera AI Copilot</button></li>
              </ul>
            </div>

            {/* Column 3 (4 cols) */}
            <div className="md:col-span-4 space-y-3">
              <h5 className="font-heading font-bold text-sm text-white tracking-wider uppercase">
                Book a Platform Walkthrough
              </h5>
              <p className="text-xs text-slate-400 leading-relaxed">
                Connect with our hydraulic and grant policy specialists for a customized demo based on your parish or county flood maps.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => setDemoModalOpen(true)}
                  className="bg-brand hover:bg-brand-dark text-white text-xs font-heading font-bold py-2.5 px-4 rounded-lg flex items-center gap-1.5 cursor-pointer transition-colors"
                  id="footer-cta-demo"
                >
                  Book Interactive Demo
                  <ArrowRight size={12} />
                </button>
              </div>
            </div>
          </div>

          {/* Footer bottom links and credits */}
          <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 font-mono">
            <span>&copy; {new Date().getFullYear()} Auxera.io. All rights reserved.</span>
            <span className="tracking-wide">
              DESIGN TEMPLATE &middot; MODELED ON NEER.AI STRUCTURE &middot; Baton Rouge, LA
            </span>
          </div>
        </footer>
      </div>

      {/* Interactive Watch Demo / Book Demo Modal */}
      {demoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fadeIn" id="demo-modal-root">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 max-w-lg w-full shadow-2xl space-y-6 relative">
            <button
              onClick={() => setDemoModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
              id="close-demo-modal"
            >
              &times;
            </button>

            <div className="space-y-2 text-center">
              <div className="w-12 h-12 rounded-full bg-blue-50 border border-blue-100 text-brand flex items-center justify-center mx-auto">
                <Sparkles size={24} />
              </div>
              <h3 className="font-heading font-extrabold text-2xl text-ink">
                Book a Custom Walkthrough
              </h3>
              <p className="text-slate-500 text-xs max-w-sm mx-auto leading-relaxed">
                We will demo Auxera using your local hydraulic modeling inputs, structure inventories, and county hazards.
              </p>
            </div>

            {/* In-Modal Waitlist Form */}
            <WaitlistForm 
              onSuccess={() => setTimeout(() => setDemoModalOpen(false), 2000)}
              title="Secure early slot on your platform"
              subtitle="Submit your organization details below to coordinate with our regional integration engineers."
              buttonText="Confirm Consultation"
            />
          </div>
        </div>
      )}
    </div>
  );
}

