import React, { useState, useMemo } from "react";
import { ArrowRight, Play, CloudRain, Mountain, RefreshCw } from "lucide-react";

interface HeroProps {
  onGetStarted: () => void;
  onWatchDemo: () => void;
}

export default function Hero({ onGetStarted, onWatchDemo }: HeroProps) {
  const [waterLevel, setWaterLevel] = useState(25);
  const [isSimulating, setIsSimulating] = useState(false);
  const [hoverElevation, setHoverElevation] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<"contours" | "flooding">("contours");

  // Generate beautiful topographic contour line paths procedurally
  const contourPaths = useMemo(() => {
    const paths = [];
    const numRings = 18;
    const centerX = 250;
    const centerY = 250;

    // Generate concentric uneven rings to look like realistic landscape elevations
    for (let i = 1; i <= numRings; i++) {
      const baseRadius = i * 13;
      let d = "";
      const pointsCount = 60;
      const elevationValue = 40 - i * 2.1; // elevation goes up toward the center

      for (let j = 0; j <= pointsCount; j++) {
        const angle = (j * 2 * Math.PI) / pointsCount;
        
        // Add sinusoidal perturbations to create organic ridge lines
        const perturbation1 = Math.sin(angle * 3) * 12 * (i / numRings);
        const perturbation2 = Math.cos(angle * 5) * 6 * (1 - i / numRings);
        const perturbation3 = Math.sin(angle * 2 + 1.5) * 8 * (i / numRings);
        const radius = baseRadius + perturbation1 + perturbation2 + perturbation3;

        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;

        if (j === 0) {
          d += `M ${x.toFixed(1)} ${y.toFixed(1)}`;
        } else {
          d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
        }
      }
      d += " Z";
      paths.push({
        d,
        id: i,
        elevation: parseFloat(elevationValue.toFixed(1)),
        isFlooded: elevationValue <= waterLevel / 4, // Calculate if this contour is flooded
      });
    }
    return paths;
  }, [waterLevel]);

  const handleSimulate = () => {
    setIsSimulating(true);
    let level = 10;
    const interval = setInterval(() => {
      setWaterLevel((prev) => {
        if (prev >= 65) {
          clearInterval(interval);
          setIsSimulating(false);
          return 65;
        }
        return prev + 3;
      });
    }, 40);
  };

  const handleReset = () => {
    setWaterLevel(25);
    setIsSimulating(false);
  };

  return (
    <header className="relative bg-white pt-16 pb-24 px-6 overflow-hidden">
      {/* Decorative Blueprint/Grid Background to reinforce engineering precision */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none opacity-60" />

      <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10">
        {/* Screenshot 3 Badge */}
        <div className="inline-flex items-center gap-2 bg-slate-50 border border-slate-200/80 px-4 py-1.5 rounded-full mb-8 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
          <span className="font-mono font-medium text-[11px] uppercase tracking-wider text-slate-600">
            Built for flood management engineers
          </span>
        </div>

        {/* Stacked Heading & Tagline - Matches Screenshot 3 */}
        <h1 className="font-heading font-extrabold text-[44px] md:text-[68px] leading-[1.08] text-ink max-w-4xl tracking-tight">
          Automated flood <br className="hidden sm:inline" />
          risk calculation, <br />
          <span className="text-brand">engineered for precision</span>
        </h1>

        <p className="mt-6 text-base md:text-xl text-slate-600 max-w-2xl font-normal leading-relaxed">
          Auxera.io turns raw hydraulic and terrain data into economic, danger, and societal risk scores automatically. Spend less time on manual spreadsheets and more time defending your engineering decisions.
        </p>

        {/* CTA Buttons - Matches Screenshot 3 */}
        <div className="mt-10 flex flex-wrap gap-4 justify-center items-center">
          <button
            onClick={onGetStarted}
            className="btn cursor-pointer bg-accent-green hover:bg-accent-green-dark text-white font-heading font-bold text-base px-8 py-4 rounded-lg flex items-center gap-2.5 shadow-md shadow-accent-green/10 hover:shadow-accent-green/20 transition-all duration-150 active:scale-[0.98]"
            id="hero-get-started"
          >
            Get Started
            <ArrowRight size={18} />
          </button>
          <button
            onClick={onWatchDemo}
            className="btn cursor-pointer bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-heading font-bold text-base px-8 py-4 rounded-lg flex items-center gap-2.5 shadow-sm transition-all duration-150 active:scale-[0.98]"
            id="hero-watch-demo"
          >
            <Play size={18} className="fill-slate-800" />
            Watch Demo
          </button>
        </div>

        {/* Dynamic Contour Map - Fulfills Screenshot 3 layout with white grid block */}
        <div className="mt-16 w-full max-w-3xl bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden p-6 md:p-8 hover:shadow-2xl transition-all duration-300">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div className="text-left">
              <span className="font-mono text-xs font-semibold text-brand tracking-widest uppercase block">
                Terrain Modeling Engine
              </span>
              <h3 className="font-heading font-bold text-lg text-ink mt-1">
                Dynamic 2D Terrain Contour Output
              </h3>
            </div>
            {/* Simulation Controls */}
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                onClick={() => setActiveTab(activeTab === "contours" ? "flooding" : "contours")}
                className={`px-3 py-1.5 rounded-lg text-xs font-heading font-semibold transition-colors flex items-center gap-1.5 ${
                  activeTab === "flooding"
                    ? "bg-blue-50 text-brand border border-blue-200"
                    : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200"
                }`}
                id="hero-toggle-flooding"
              >
                <CloudRain size={13} />
                {activeTab === "flooding" ? "Hide Flood Overlay" : "Simulate Flooding"}
              </button>
              <button
                onClick={handleReset}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-50 border border-slate-200 transition-colors"
                title="Reset simulation"
                id="hero-reset-sim"
              >
                <RefreshCw size={14} />
              </button>
            </div>
          </div>

          {/* Interactive Map Visualizer */}
          <div className="relative mt-6 flex flex-col md:flex-row gap-6 items-center">
            {/* The SVG Canvas Box */}
            <div className="relative bg-slate-50 border border-slate-200 rounded-xl overflow-hidden w-full aspect-square md:w-[480px] md:h-[480px] flex items-center justify-center">
              {/* Engineering Blueprint Grid inside */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] pointer-events-none opacity-30" />
              
              <svg
                viewBox="0 0 500 500"
                className="w-full h-full relative z-10 cursor-crosshair select-none"
              >
                {/* Generated procedural contours */}
                {contourPaths.map((path) => {
                  const isFlooded = activeTab === "flooding" && path.id <= (waterLevel / 4);
                  return (
                    <path
                      key={path.id}
                      d={path.d}
                      className="transition-all duration-300"
                      fill={isFlooded ? "rgba(37, 99, 235, 0.15)" : "none"}
                      stroke={
                        isFlooded
                          ? "rgba(37, 99, 235, 0.7)"
                          : path.id % 5 === 0
                          ? "rgba(15, 23, 42, 0.35)"
                          : "rgba(148, 163, 184, 0.35)"
                      }
                      strokeWidth={path.id % 5 === 0 ? "1.8" : "0.9"}
                      onMouseEnter={() => setHoverElevation(path.elevation)}
                      onMouseLeave={() => setHoverElevation(null)}
                    />
                  );
                })}

                {/* Simulated Core Elevation Marker */}
                <g transform="translate(250, 250)">
                  <circle r="4" fill="#ef4444" className="animate-ping" />
                  <circle r="3" fill="#ef4444" />
                </g>

                {/* Dynamic River Flow Arrow overlays */}
                <path
                  d="M 60 400 Q 150 430, 280 400 T 450 410"
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="2.5"
                  strokeDasharray="6,4"
                  className="opacity-70"
                />
              </svg>

              {/* Float Water Depth Legend */}
              <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm border border-slate-200/80 rounded-lg py-1.5 px-3 shadow-sm z-20 flex flex-col gap-1">
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-500 font-bold uppercase">
                  <div className="w-2.5 h-2.5 bg-blue-500/20 border border-blue-500/70 rounded" />
                  Inundated Area
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-500 font-bold uppercase">
                  <div className="w-2.5 h-0.5 bg-slate-800" />
                  Index Contours (5m)
                </div>
              </div>

              {/* Float Elevation Pointer Tooltip */}
              {hoverElevation !== null && (
                <div className="absolute top-3 right-3 bg-slate-900 text-white font-mono text-xs py-1.5 px-3 rounded-lg shadow-md z-20 flex items-center gap-1.5">
                  <Mountain size={13} className="text-brand" />
                  <span>Elevation: <b>{hoverElevation}m NAVD88</b></span>
                </div>
              )}
            </div>

            {/* Side Controls explaining the visual */}
            <div className="flex-1 text-left flex flex-col justify-between self-stretch py-2">
              <div className="space-y-4">
                <span className="font-mono text-xs font-semibold text-accent-green uppercase tracking-wider block">
                  Interactive Showcase
                </span>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Hover over the topographic grid lines to scan precise elevations. This interactive model demonstrates how Auxera ingests raw spatial DEM records and converts them into hydrological zones.
                </p>

                {activeTab === "flooding" && (
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-brand uppercase">
                        Water Inundation Slider
                      </span>
                      <span className="font-mono text-xs font-bold text-blue-700">
                        +{(waterLevel / 10).toFixed(1)}m Stage
                      </span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="75"
                      value={waterLevel}
                      onChange={(e) => setWaterLevel(Number(e.target.value))}
                      className="w-full accent-brand cursor-ew-resize h-1 bg-blue-200 rounded-lg appearance-none"
                    />
                    <div className="flex justify-between text-[10px] font-mono text-slate-500">
                      <span>Low Stage</span>
                      <span>100-Year Event</span>
                      <span>Max Severe Flood</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-6 border-t border-slate-100 mt-6 md:mt-0 flex gap-3">
                {activeTab !== "flooding" ? (
                  <button
                    onClick={handleSimulate}
                    disabled={isSimulating}
                    className="flex-1 bg-brand hover:bg-brand-dark text-white font-heading font-bold text-xs py-3 px-4 rounded-lg flex items-center justify-center gap-2 shadow-md shadow-brand/10 transition-colors cursor-pointer"
                    id="hero-start-flood-sim"
                  >
                    <CloudRain size={14} />
                    {isSimulating ? "Flooding..." : "Simulate Storm surge"}
                  </button>
                ) : (
                  <button
                    onClick={handleReset}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-heading font-bold text-xs py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    id="hero-reset-flood-sim"
                  >
                    Reset Water Stage
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Trusted By Row - Fulfills layout in design doc & Screenshots */}
        <div className="mt-20 w-full max-w-5xl border-t border-slate-100 pt-10 text-center">
          <span className="font-mono font-bold text-[11px] tracking-widest uppercase text-slate-400 block mb-6">
            TRUSTED BY REGIONAL ENGINEERING TEAMS & AGENCIES
          </span>
          <div className="flex flex-wrap items-center justify-center gap-y-4 gap-x-12 font-heading font-extrabold text-sm md:text-base text-slate-400">
            <span className="hover:text-slate-600 transition-colors">Delta Hydro</span>
            <span className="hover:text-slate-600 transition-colors">Rivermark</span>
            <span className="hover:text-slate-600 transition-colors">BasinWorks</span>
            <span className="hover:text-slate-600 transition-colors">Aquiveer</span>
            <span className="hover:text-slate-600 transition-colors">Terraflow</span>
          </div>
        </div>
      </div>
    </header>
  );
}
