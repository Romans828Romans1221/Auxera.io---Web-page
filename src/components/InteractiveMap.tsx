import React, { useState } from "react";
import { Search, MapPin, Layers, ShieldAlert, CloudSun, Compass, HelpCircle } from "lucide-react";
import { HazardData } from "../types";

export default function InteractiveMap() {
  const sampleAddresses: HazardData[] = [
    {
      address: "S Foster Dr, Baton Rouge, LA",
      latitude: 30.4460,
      longitude: -91.1389,
      elevation: 19.4,
      floodZone: "AE · BFE 21 ft",
      bfe: 21,
      riskScore: 82,
      coastalRisk: "Medium",
      socialVulnerability: 0.68,
    },
    {
      address: "Broad St, New Orleans, LA",
      latitude: 29.9511,
      longitude: -90.0715,
      elevation: -1.5,
      floodZone: "AE · BFE 4 ft",
      bfe: 4,
      riskScore: 94,
      coastalRisk: "High",
      socialVulnerability: 0.81,
    },
    {
      address: "East Blvd, Baton Rouge, LA",
      latitude: 30.4392,
      longitude: -91.1784,
      elevation: 25.1,
      floodZone: "X · Shaded (500-yr)",
      bfe: 0,
      riskScore: 38,
      coastalRisk: "Low",
      socialVulnerability: 0.45,
    },
    {
      address: "West Fork Road, Houston, TX",
      latitude: 29.7604,
      longitude: -95.3698,
      elevation: 46.2,
      floodZone: "A · No BFE Determined",
      bfe: 0,
      riskScore: 71,
      coastalRisk: "Low",
      socialVulnerability: 0.52,
    },
  ];

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState<HazardData>(sampleAddresses[0]);
  const [isSearching, setIsSearching] = useState(false);
  const [activeLayers, setActiveLayers] = useState({
    weather: true,
    census: true,
    coastal: true,
    highResDem: true,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    setTimeout(() => {
      // Simulate matching an address or fallback to random
      const match = sampleAddresses.find(
        (item) => item.address.toLowerCase().includes(searchQuery.toLowerCase())
      );
      if (match) {
        setSelectedLocation(match);
      } else {
        // Create dynamic response for realism
        const randomScore = Math.floor(Math.random() * 70) + 25;
        const randomElevation = parseFloat((Math.random() * 80 - 5).toFixed(1));
        const hasBfe = randomElevation < 30;
        setSelectedLocation({
          address: searchQuery,
          latitude: parseFloat((30 + Math.random() * 0.5).toFixed(4)),
          longitude: parseFloat((-91 - Math.random() * 0.5).toFixed(4)),
          elevation: randomElevation,
          floodZone: hasBfe ? `AE · BFE ${(randomElevation + 3).toFixed(0)} ft` : "X (100-yr Protected)",
          bfe: hasBfe ? Math.round(randomElevation + 3) : 0,
          riskScore: randomScore,
          coastalRisk: randomScore > 75 ? "High" : randomScore > 45 ? "Medium" : "Low",
          socialVulnerability: parseFloat(Math.random().toFixed(2)),
        });
      }
      setIsSearching(false);
    }, 600);
  };

  const selectPreset = (location: HazardData) => {
    setSelectedLocation(location);
    setSearchQuery(location.address);
  };

  // Helper for SVI severity styling
  const getSviBadgeColor = (svi: number) => {
    if (svi >= 0.75) return "bg-red-50 text-red-700 border-red-200";
    if (svi >= 0.4) return "bg-amber-50 text-amber-700 border-amber-200";
    return "bg-green-50 text-green-700 border-green-200";
  };

  const getRiskColor = (score: number) => {
    if (score >= 80) return "text-red-600 bg-red-50 border-red-200";
    if (score >= 50) return "text-amber-600 bg-amber-50 border-amber-200";
    return "text-green-600 bg-green-50 border-green-200";
  };

  return (
    <section className="bg-white py-16 px-6 border-t border-slate-100" id="platform">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="font-mono text-xs font-bold text-brand uppercase tracking-widest">
            01 · Hazard Intelligence
          </span>
          <h2 className="font-heading font-extrabold text-3xl md:text-5xl tracking-tight text-ink mt-2">
            Address Lookup &amp; Hazard Engine
          </h2>
          <p className="mt-4 text-slate-600">
            Audit any coordinates instantly. Auxera synthesizes USGS elevation models, FEMA national flood hazard layers, climate risk indexes, and census lifelines into one view.
          </p>
        </div>

        {/* Preset Address Selectors */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {sampleAddresses.map((addr, idx) => (
            <button
              key={idx}
              onClick={() => selectPreset(addr)}
              className={`px-4 py-2 text-xs font-heading font-semibold rounded-full border transition-all cursor-pointer ${
                selectedLocation.address === addr.address
                  ? "bg-brand text-white border-brand shadow-sm shadow-brand/10"
                  : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
              }`}
              id={`preset-address-${idx}`}
            >
              <MapPin size={12} className="inline mr-1" />
              {addr.address.split(",")[0]}
            </button>
          ))}
        </div>

        {/* Primary Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form & Settings (5 cols) */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
            <h3 className="font-heading font-extrabold text-xl text-ink">
              Geospatial Query Builder
            </h3>

            {/* Address Search Form */}
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Enter address, city, parish or county..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-24 py-3 rounded-lg border border-slate-200 font-sans text-sm focus:border-brand focus:ring-1 focus:ring-brand outline-none"
                id="address-search-input"
              />
              <Search className="absolute left-3.5 top-3.5 text-slate-400" size={16} />
              <button
                type="submit"
                disabled={isSearching}
                className="absolute right-2 top-2 bg-brand hover:bg-brand-dark text-white font-heading font-bold text-xs px-4 py-1.5 rounded-md transition-colors cursor-pointer"
                id="address-search-submit"
              >
                {isSearching ? "Loading..." : "Search"}
              </button>
            </form>

            {/* GIS Layers Control */}
            <div className="border-t border-slate-100 pt-5 space-y-3">
              <span className="font-mono text-[10px] font-bold tracking-widest text-slate-400 uppercase flex items-center gap-1.5">
                <Layers size={11} /> Active GIS Datasets
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {/* Weather */}
                <button
                  onClick={() => setActiveLayers((p) => ({ ...p, weather: !p.weather }))}
                  className={`p-3 rounded-lg border text-left flex flex-col justify-between h-20 transition-all cursor-pointer ${
                    activeLayers.weather
                      ? "bg-blue-50/50 border-blue-200 text-blue-900"
                      : "bg-slate-50/50 border-slate-200 text-slate-400"
                  }`}
                  id="toggle-layer-weather"
                >
                  <CloudSun size={16} />
                  <span className="font-heading font-bold text-xs">Live Weather Feed</span>
                </button>
                {/* Census */}
                <button
                  onClick={() => setActiveLayers((p) => ({ ...p, census: !p.census }))}
                  className={`p-3 rounded-lg border text-left flex flex-col justify-between h-20 transition-all cursor-pointer ${
                    activeLayers.census
                      ? "bg-purple-50/50 border-purple-200 text-purple-900"
                      : "bg-slate-50/50 border-slate-200 text-slate-400"
                  }`}
                  id="toggle-layer-census"
                >
                  <Layers size={16} />
                  <span className="font-heading font-bold text-xs">SVI Census Index</span>
                </button>
                {/* Coastal */}
                <button
                  onClick={() => setActiveLayers((p) => ({ ...p, coastal: !p.coastal }))}
                  className={`p-3 rounded-lg border text-left flex flex-col justify-between h-20 transition-all cursor-pointer ${
                    activeLayers.coastal
                      ? "bg-indigo-50/50 border-indigo-200 text-indigo-900"
                      : "bg-slate-50/50 border-slate-200 text-slate-400"
                  }`}
                  id="toggle-layer-coastal"
                >
                  <Compass size={16} />
                  <span className="font-heading font-bold text-xs">Coastal Storm Surge</span>
                </button>
                {/* 3DEP LiDAR DEM */}
                <button
                  onClick={() => setActiveLayers((p) => ({ ...p, highResDem: !p.highResDem }))}
                  className={`p-3 rounded-lg border text-left flex flex-col justify-between h-20 transition-all cursor-pointer ${
                    activeLayers.highResDem
                      ? "bg-green-50/50 border-green-200 text-green-900"
                      : "bg-slate-50/50 border-slate-200 text-slate-400"
                  }`}
                  id="toggle-layer-dem"
                >
                  <Layers size={16} />
                  <span className="font-heading font-bold text-xs">USGS 3DEP LiDAR</span>
                </button>
              </div>
            </div>

            {/* Platform Compliance Checklist */}
            <div className="border-t border-slate-100 pt-5 space-y-2">
              <span className="font-mono text-[10px] font-bold tracking-widest text-slate-400 uppercase">
                Compliance Standards
              </span>
              <ul className="text-xs text-slate-500 space-y-1.5 list-disc pl-4">
                <li>Normalized to NAVD88 coordinate datum.</li>
                <li>FEMA Risk MAP compliance validation.</li>
                <li>USGS 3D Elevation Program (3DEP) EPQS aligned.</li>
              </ul>
            </div>
          </div>

          {/* Right Column: GIS Interface Mockup & Scores (7 cols) - Matches duo sections */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col">
            {/* Top Bar simulating address search header */}
            <div className="bg-slate-50 border-b border-slate-200 px-4 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                <span className="font-mono text-[11px] text-slate-400 ml-2">auxera / search</span>
              </div>
              <span className="font-mono text-xs text-brand font-semibold">
                {selectedLocation.latitude.toFixed(4)}, {selectedLocation.longitude.toFixed(4)}
              </span>
            </div>

            {/* Simulated Map Visual Canvas */}
            <div className="bg-slate-100 h-64 relative flex items-center justify-center overflow-hidden">
              {/* Engineering grid map block */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] pointer-events-none opacity-40" />

              {/* Styled Vector Topography Layout on Map */}
              <svg viewBox="0 0 400 200" className="w-full h-full object-cover">
                {/* Zone Outline */}
                <path
                  d="M 50 150 Q 150 180, 200 130 T 350 150 L 400 200 L 0 200 Z"
                  fill={activeLayers.coastal ? "rgba(37, 99, 235, 0.08)" : "none"}
                  stroke="rgba(37,99,235,0.15)"
                  strokeWidth="1.5"
                />
                {/* AE Flood Plain Polygon */}
                <path
                  d="M 80 180 Q 160 140, 240 170 T 380 140"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="2.5"
                  strokeDasharray="4,3"
                  className="opacity-40 animate-pulse"
                />
                {/* Elevation Contours */}
                <path d="M 0 50 Q 120 70, 240 40 T 400 60" fill="none" stroke="#94a3b8" strokeWidth="0.8" />
                <path d="M 0 100 Q 140 120, 280 90 T 400 110" fill="none" stroke="#64748b" strokeWidth="1.2" />

                {/* Simulated weather grid icons */}
                {activeLayers.weather && (
                  <g transform="translate(40, 30)" className="opacity-80">
                    <circle r="12" fill="rgba(59,130,246,0.15)" />
                    <text x="-6" y="4" className="font-sans text-[10px] fill-blue-600 font-extrabold">25m</text>
                  </g>
                )}

                {/* Marker Pin */}
                <g transform="translate(200, 100)">
                  <circle r="14" fill="rgba(37, 99, 235, 0.15)" className="animate-ping" />
                  <path
                    d="M 0 -10 C -5 -10 -8 -6 -8 0 C -8 6 0 14 0 14 C 0 14 8 6 8 0 C 8 -6 5 -10 0 -10 Z"
                    fill="#2563eb"
                  />
                  <circle cy="-2" r="2.5" fill="#ffffff" />
                </g>
              </svg>

              {/* Dynamic Coordinate Coordinates overlay */}
              <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm border border-slate-200/80 rounded-lg py-1 px-2.5 shadow-sm text-[10px] font-mono text-slate-500 font-medium">
                CRS: EPSG:3452 (Louisiana South)
              </div>

              {/* Status Indicator */}
              <div className="absolute bottom-3 right-3 bg-emerald-50 border border-emerald-100 rounded-lg px-2 py-1 flex items-center gap-1.5 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-mono text-[9px] font-bold text-emerald-800 uppercase tracking-widest">
                  Ready · {selectedLocation.elevation <= 0 ? "Under BFE" : "Scanned"}
                </span>
              </div>
            </div>

            {/* Scanned Location Metadata Output Panel */}
            <div className="p-6 space-y-4 flex-1">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
                <div className="space-y-1">
                  <span className="font-mono text-xs text-slate-400">Target Scanned Record</span>
                  <h4 className="font-heading font-extrabold text-lg text-ink">
                    {selectedLocation.address}
                  </h4>
                </div>
                <div className={`px-3 py-1.5 rounded-lg border font-mono text-xs font-bold ${getRiskColor(selectedLocation.riskScore)}`}>
                  Risk Score: {selectedLocation.riskScore}/100
                </div>
              </div>

              {/* Secondary Metrics Fields */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {/* Metric 1 */}
                <div className="bg-slate-50/50 border border-slate-100 rounded-xl p-3 space-y-1">
                  <span className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    FEMA Flood Zone
                  </span>
                  <span className="font-mono text-xs font-extrabold text-ink block">
                    {selectedLocation.floodZone}
                  </span>
                </div>
                {/* Metric 2 */}
                <div className="bg-slate-50/50 border border-slate-100 rounded-xl p-3 space-y-1">
                  <span className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Ground Elevation
                  </span>
                  <span className="font-mono text-xs font-extrabold text-ink block">
                    {selectedLocation.elevation} ft NAVD88
                  </span>
                </div>
                {/* Metric 3 */}
                <div className="bg-slate-50/50 border border-slate-100 rounded-xl p-3 space-y-1">
                  <span className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Coastal Surge Risk
                  </span>
                  <span className="font-mono text-xs font-extrabold text-ink block">
                    {selectedLocation.coastalRisk}
                  </span>
                </div>
                {/* Metric 4 */}
                <div className="bg-slate-50/50 border border-slate-100 rounded-xl p-3 space-y-1">
                  <span className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Social Vulnerability
                  </span>
                  <span className={`inline-block border font-mono text-[10px] font-bold px-1.5 py-0.5 rounded mt-0.5 ${getSviBadgeColor(selectedLocation.socialVulnerability)}`}>
                    SVI: {selectedLocation.socialVulnerability}
                  </span>
                </div>
              </div>

              {/* Active Layers Indicator Tags */}
              <div className="flex flex-wrap items-center gap-1.5 pt-2">
                <span className="font-mono text-[9px] font-bold text-slate-400 uppercase mr-1">Layers:</span>
                {activeLayers.weather && (
                  <span className="bg-blue-50 text-blue-700 border border-blue-100 rounded-md font-mono text-[10px] px-2 py-0.5">
                    Live NOAA Weather
                  </span>
                )}
                {activeLayers.census && (
                  <span className="bg-purple-50 text-purple-700 border border-purple-100 rounded-md font-mono text-[10px] px-2 py-0.5">
                    CDC SVI Census
                  </span>
                )}
                {activeLayers.coastal && (
                  <span className="bg-indigo-50 text-indigo-700 border border-indigo-100 rounded-md font-mono text-[10px] px-2 py-0.5">
                    ADCIRC Surge Models
                  </span>
                )}
                {activeLayers.highResDem && (
                  <span className="bg-green-50 text-green-700 border border-green-100 rounded-md font-mono text-[10px] px-2 py-0.5">
                    USGS 3DEP LiDAR DEM
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
