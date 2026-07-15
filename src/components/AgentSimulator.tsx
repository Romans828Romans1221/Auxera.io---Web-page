import React, { useState, useEffect } from "react";
import { Play, CheckCircle, Shield, Code, Cpu, Terminal, Sparkles, Database } from "lucide-react";
import { AgentInfo } from "../types";

export default function AgentSimulator() {
  const agents: AgentInfo[] = [
    {
      id: "mitigation",
      name: "Mitigation Agent",
      glyph: "🛡",
      role: "Asset Screening",
      description: "Screens assets and recommends optimal flood, wind, and seismic structural mitigation alternatives.",
      sampleAction: "Analyzing structure foundation elevations. Recommended intervention: 3.5ft elevation with dry proofing.",
    },
    {
      id: "engineering",
      name: "Engineering Agent",
      glyph: "📐",
      role: "H&H Modeling Review",
      description: "Extracts physical metrics and design assumptions from hydraulic and engineering studies.",
      sampleAction: "Parsing HEC-RAS 2D flow depth maps. Reconciling peak flood discharge velocities for 100-year recurrence.",
    },
    {
      id: "grant",
      name: "Grant Agent",
      glyph: "📄",
      role: "FEMA Application Writer",
      description: "Assembles FEMA-compliant HMGP, BRIC, and FMA grant applications and maps exhibits.",
      sampleAction: "Drafting Grant Narrative Exhibit B. Mapping local hazard mitigation plan (LHMP) compliance sections.",
    },
    {
      id: "policy",
      name: "Policy Agent",
      glyph: "⚖",
      role: "HMA Compliance Guidance",
      description: "Validates eligibility against 44 CFR standards and HMA guidance criteria automatically.",
      sampleAction: "Verifying environmental and historic preservation (EHP) thresholds. Safe harbor triggers checked: OK.",
    },
    {
      id: "gis",
      name: "GIS Agent",
      glyph: "🗺",
      role: "Geospatial Analysis",
      description: "Integrates NFHL boundaries, NOAA surge polygons, and elevation models in high performance.",
      sampleAction: "Intersecting asset parcel polygons with FEMA NFHL Flood Zone AE boundary. BFE identified: 18.0 ft.",
    },
    {
      id: "infrastructure",
      name: "Infrastructure Agent",
      glyph: "🏗",
      role: "Lifeline Exposure mapping",
      description: "Maps critical facilities, safety lifelines, and structures to measure vulnerability metrics.",
      sampleAction: "Sourcing adjacent community life safety routes. Hospital facility exposure estimated at Category 3.",
    },
    {
      id: "financial",
      name: "Financial Agent",
      glyph: "💰",
      role: "BCA & EAD Calculations",
      description: "Automates Benefit-Cost Ratio (BCR) and Expected Annual Damage (EAD) modeling formulas.",
      sampleAction: "Computing Expected Annual Damage. Pre-project: $52k, Post-project: $4k. Formulating net benefits.",
    },
    {
      id: "ops",
      name: "Emergency Ops Agent",
      glyph: "🚨",
      role: "Incident Response",
      description: "Compiles emergency SitReps, ICS forms, and batch evacuation response zone directories.",
      sampleAction: "Generating FEMA ICS-201 Incident Briefing. Exporting coordinates for active evacuation sectors.",
    },
    {
      id: "reporting",
      name: "Reporting Agent",
      glyph: "📊",
      role: "Executive Summaries",
      description: "Aggregates agent outputs into beautiful local briefings and state dashboard feeds.",
      sampleAction: "Exporting project dossier package. All figures verified. Certified SHA-256 audit trail logged.",
    },
  ];

  const [activeAgent, setActiveAgent] = useState<string>("gis");
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditStep, setAuditStep] = useState(0);
  const [auditLogs, setAuditLogs] = useState<string[]>([]);

  // Simulation steps for the agent audit console
  const auditSequence = [
    {
      agentId: "gis",
      log: "GIS Agent active: Querying coordinates S Foster Dr... Found FEMA Flood Zone AE (BFE: 21ft), NAVD88 elevation 19.4ft.",
    },
    {
      agentId: "mitigation",
      log: "Mitigation Agent active: Elevation deficit detected (-1.6ft below BFE). Recommended action: 3.5ft physical elevation.",
    },
    {
      agentId: "engineering",
      log: "Engineering Agent active: Validated hydrologic records for 10-yr, 50-yr, and 100-yr flood recurrence intervals.",
    },
    {
      agentId: "policy",
      log: "Policy Agent active: Cross-checking environmental buffers. Elevation complies fully with Local LHMP guidelines.",
    },
    {
      agentId: "financial",
      log: "Financial Agent active: Calculating EAD. Expected benefits over 30 years total $420k. BCR computed: 2.4 (Eligible).",
    },
    {
      agentId: "grant",
      log: "Grant Agent active: Structuring HMGP subapplicant narrative. Ready for final review in Baton Rouge parish pipeline.",
    },
    {
      agentId: "reporting",
      log: "Reporting Agent active: Exporting PDF dossier. Generated certifiable compliance ledger with full SHA-256 hash.",
    },
  ];

  useEffect(() => {
    if (!isAuditing) return;

    if (auditStep < auditSequence.length) {
      const step = auditSequence[auditStep];
      const timer = setTimeout(() => {
        setActiveAgent(step.agentId);
        setAuditLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${step.log}`]);
        setAuditStep((s) => s + 1);
      }, 1200);
      return () => clearTimeout(timer);
    } else {
      setIsAuditing(false);
      setAuditLogs((prev) => [...prev, `[SYSTEM] Portfolio Audit completed successfully. Dossier ready.`]);
    }
  }, [isAuditing, auditStep]);

  const startAudit = () => {
    setAuditLogs([`[SYSTEM] Initializing Multi-Agent Portfolio Audit...`]);
    setAuditStep(0);
    setIsAuditing(true);
  };

  return (
    <section className="bg-white py-16 px-6 border-t border-slate-100" id="solutions">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="font-mono text-xs font-bold text-amber-500 uppercase tracking-widest">
            Specialist Network
          </span>
          <h2 className="font-heading font-extrabold text-3xl md:text-5xl tracking-tight text-ink mt-2">
            Multi-Agent Intelligence Network
          </h2>
          <p className="mt-4 text-slate-600">
            Auxera deploys nine specialized, compliance-aware AI agents in parallel on your portfolio. Each agent is a trained domain model collaborating together under FEMA policy guidelines.
          </p>
        </div>

        {/* Console layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Agent Selection Grid (7 cols) */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                <span className="font-heading font-extrabold text-lg text-ink">
                  Agent Roster
                </span>
                <span className="font-mono text-xs bg-slate-200/60 text-slate-600 font-bold px-2.5 py-1 rounded-md">
                  9 Specialists Active
                </span>
              </div>

              {/* Roster Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {agents.map((agent) => (
                  <button
                    key={agent.id}
                    onClick={() => setActiveAgent(agent.id)}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between h-28 hover:scale-[1.02] ${
                      activeAgent === agent.id
                        ? "bg-white border-brand shadow-md shadow-brand/5 text-ink ring-1 ring-brand"
                        : "bg-white border-slate-200 text-slate-600"
                    }`}
                    id={`agent-card-${agent.id}`}
                  >
                    <div className="flex justify-between items-start">
                      <span className="text-xl" role="img" aria-label={agent.name}>
                        {agent.glyph}
                      </span>
                      {activeAgent === agent.id && (
                        <span className="w-1.5 h-1.5 rounded-full bg-brand animate-ping" />
                      )}
                    </div>
                    <div className="space-y-0.5">
                      <h4 className="font-heading font-bold text-xs truncate">
                        {agent.name}
                      </h4>
                      <p className="font-mono text-[9px] text-slate-400 font-bold uppercase tracking-wider">
                        {agent.role}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Agent Description Card */}
            {activeAgent && (
              <div className="mt-6 p-4 bg-white border border-slate-200 rounded-xl space-y-2 animate-fadeIn">
                <div className="flex items-center gap-2">
                  <span className="text-lg">
                    {agents.find((a) => a.id === activeAgent)?.glyph}
                  </span>
                  <h4 className="font-heading font-bold text-sm text-ink">
                    {agents.find((a) => a.id === activeAgent)?.name} &middot;{" "}
                    <span className="text-brand font-medium">
                      {agents.find((a) => a.id === activeAgent)?.role}
                    </span>
                  </h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {agents.find((a) => a.id === activeAgent)?.description}
                </p>
                <div className="font-mono text-[10px] bg-slate-50 border border-slate-100 rounded p-2.5 text-slate-500 overflow-x-auto">
                  <span className="text-brand font-bold uppercase tracking-wide">Last action:</span>{" "}
                  {agents.find((a) => a.id === activeAgent)?.sampleAction}
                </div>
              </div>
            )}
          </div>

          {/* Real-time Agent Audit console (5 cols) */}
          <div className="lg:col-span-5 bg-slate-900 text-slate-200 border border-slate-850 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between min-h-[420px]">
            {/* Console Header */}
            <div className="bg-slate-950 border-b border-slate-800 px-4 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal size={14} className="text-brand" />
                <span className="font-mono text-xs font-bold text-slate-400">Auxera Agent Console</span>
              </div>
              <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
            </div>

            {/* Logs Area */}
            <div className="p-5 font-mono text-[11px] leading-relaxed flex-1 overflow-y-auto space-y-2 max-h-[340px] bg-slate-950">
              {auditLogs.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10 text-slate-500 space-y-2">
                  <Cpu size={32} className="opacity-35 animate-pulse" />
                  <p>Console idle. Trigger an audit run to monitor live agent pipelines.</p>
                </div>
              ) : (
                auditLogs.map((log, idx) => {
                  let logColor = "text-slate-300";
                  if (log.includes("[SYSTEM]")) logColor = "text-brand font-bold";
                  if (log.includes("completed")) logColor = "text-accent-green font-bold";
                  if (log.includes("deficit")) logColor = "text-amber-400";
                  return (
                    <div key={idx} className={`${logColor} border-b border-slate-900 pb-1.5 animate-fadeIn`}>
                      {log}
                    </div>
                  );
                })
              )}
            </div>

            {/* Console Actions */}
            <div className="p-4 bg-slate-950 border-t border-slate-800 flex gap-2">
              <button
                onClick={startAudit}
                disabled={isAuditing}
                className="flex-1 bg-brand hover:bg-brand-dark disabled:bg-slate-800 disabled:text-slate-500 text-white font-heading font-bold text-xs py-3 px-4 rounded-lg flex items-center justify-center gap-2 cursor-pointer transition-colors"
                id="console-run-audit"
              >
                <Play size={14} />
                {isAuditing ? "Auditing Portfolio..." : "Trigger Multi-Agent Audit"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
