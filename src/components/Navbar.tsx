import React, { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

interface NavbarProps {
  onScrollTo: (sectionId: string) => void;
  onOpenDemo: () => void;
}

export default function Navbar({ onScrollTo, onOpenDemo }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Platform", id: "platform" },
    { label: "Solutions", id: "solutions" },
    { label: "BCA Calculator", id: "bca-calculator" },
    { label: "AI Copilot", id: "ai-copilot" },
    { label: "Data Ecosystem", id: "data-ecosystem" },
  ];

  const handleNavClick = (id: string) => {
    onScrollTo(id);
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 px-6 py-4 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo and Brand */}
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          className="flex items-center gap-3.5 group"
          id="nav-logo"
        >
          {/* Hexagonal Rounded Logo to match screenshot */}
          <div className="relative w-10 h-10 flex items-center justify-center overflow-hidden transition-transform duration-200 group-hover:scale-105">
            <svg 
              viewBox="0 0 100 100" 
              className="w-10 h-10 select-none"
            >
              {/* Rounded Hexagon Border */}
              <path 
                d="M 31 15 L 69 15 L 90 50 L 69 85 L 31 85 L 10 50 Z" 
                fill="none" 
                stroke="#0f3156" 
                strokeWidth="9" 
                strokeLinejoin="round" 
                strokeLinecap="round"
              />
              {/* Bold letter 'A' */}
              <text 
                x="50" 
                y="61" 
                textAnchor="middle" 
                fontSize="45" 
                fontWeight="900" 
                fontFamily="var(--font-heading)" 
                fill="#0f3156"
              >
                A
              </text>
              {/* Top Wave (Green) */}
              <path 
                d="M 21,66 C 33,58 47,74 79,68" 
                fill="none" 
                stroke="#3ba758" 
                strokeWidth="5.5" 
                strokeLinecap="round" 
              />
              {/* Bottom Wave (Dark Blue) */}
              <path 
                d="M 23,73 C 35,65 49,81 77,75" 
                fill="none" 
                stroke="#0f3156" 
                strokeWidth="5.5" 
                strokeLinecap="round" 
              />
            </svg>
          </div>
          <span className="font-heading font-black text-2xl text-[#0f3156] tracking-[0.04em] uppercase italic flex items-center">
            Auxera
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8 font-heading font-semibold text-[13px] tracking-wider uppercase text-slate-700">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="cursor-pointer hover:text-brand border-b-2 border-transparent hover:border-brand py-1 transition-all duration-150"
              id={`nav-link-${item.id}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={onOpenDemo}
            className="btn cursor-pointer bg-brand hover:bg-brand-dark text-white font-heading font-bold text-sm px-5 py-2.5 rounded-lg flex items-center gap-2 shadow-sm shadow-brand/10 hover:shadow-brand/20 transition-all duration-150 active:scale-[0.98]"
            id="nav-cta-desktop"
          >
            Book Demo
            <ArrowRight size={15} />
          </button>
        </div>

        {/* Mobile Toggle Menu */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-slate-700 hover:text-brand transition-colors focus:outline-none"
          aria-label="Toggle navigation menu"
          id="nav-mobile-toggle"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 absolute left-0 right-0 py-4 px-6 flex flex-col gap-4 shadow-lg animate-fadeIn">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="w-full text-left font-heading font-semibold text-sm py-2.5 text-slate-700 hover:text-brand border-b border-slate-50"
              id={`nav-mobile-link-${item.id}`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => { onOpenDemo(); setIsOpen(false); }}
            className="w-full bg-brand hover:bg-brand-dark text-white font-heading font-bold text-sm py-3 px-5 rounded-lg flex items-center justify-center gap-2 transition-colors mt-2 shadow-sm shadow-brand/10"
            id="nav-cta-mobile"
          >
            Book Demo
            <ArrowRight size={15} />
          </button>
        </div>
      )}
    </nav>
  );
}
