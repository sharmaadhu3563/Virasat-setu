import React, { useState } from 'react';
import { Presentation, X, Sparkles, ChevronRight, ChevronLeft, ShieldCheck, HeartHandshake, Compass, Cpu, Layers } from 'lucide-react';

interface PresentationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PresentationModal: React.FC<PresentationModalProps> = ({ isOpen, onClose }) => {
  const [slideIndex, setSlideIndex] = useState(0);

  if (!isOpen) return null;

  const slides = [
    {
      title: "Problem: Cultural Disconnect in the Digital Age",
      icon: <Layers className="h-6 w-6 text-terracotta" />,
      content: (
        <div className="space-y-4">
          <p className="text-xs text-indigo/80 leading-relaxed">
            Younger generations are increasingly disconnected from intangible cultural heritage, historical monuments, and oral traditions due to unengaging static textbooks and scattered online data.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="bg-terracotta/10 p-3 rounded-xl border border-terracotta/20">
              <h5 className="text-xs font-bold text-terracotta">Scattered Archives</h5>
              <p className="text-[11px] text-indigo/70 mt-1">Heritage records are fragmented across museum PDFs and regional archives.</p>
            </div>
            <div className="bg-terracotta/10 p-3 rounded-xl border border-terracotta/20">
              <h5 className="text-xs font-bold text-terracotta">Low Engagement</h5>
              <p className="text-[11px] text-indigo/70 mt-1">Traditional history learning lacks interactive storytelling and visual context.</p>
            </div>
            <div className="bg-terracotta/10 p-3 rounded-xl border border-terracotta/20">
              <h5 className="text-xs font-bold text-terracotta">Loss of Artisans</h5>
              <p className="text-[11px] text-indigo/70 mt-1">Traditional handicrafts risk fading without active awareness and preservation.</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Solution: HeritageLens AI Platform",
      icon: <Compass className="h-6 w-6 text-deepGreen" />,
      content: (
        <div className="space-y-4">
          <p className="text-xs text-indigo/80 leading-relaxed">
            A unified, visually stunning web platform combining interactive GIS maps, crowdsourced community stories, and multi-modal AI features to make heritage interactive and accessible.
          </p>
          <div className="bg-deepGreen/10 p-4 rounded-2xl border border-deepGreen/20 flex flex-wrap gap-2 text-xs text-indigo font-medium">
            <span className="bg-cream px-3 py-1 rounded-lg border border-indigo/10">🗺️ Interactive Leaflet Map</span>
            <span className="bg-cream px-3 py-1 rounded-lg border border-indigo/10">🤖 Conversational AI Assistant</span>
            <span className="bg-cream px-3 py-1 rounded-lg border border-indigo/10">📷 AI Vision Object Scanner</span>
            <span className="bg-cream px-3 py-1 rounded-lg border border-indigo/10">🗺️ Personalized Trip Planner</span>
            <span className="bg-cream px-3 py-1 rounded-lg border border-indigo/10">📖 Audience Storyteller</span>
            <span className="bg-cream px-3 py-1 rounded-lg border border-indigo/10">🏆 Gamification & Badges</span>
          </div>
        </div>
      )
    },
    {
      title: "Technology Stack",
      icon: <Cpu className="h-6 w-6 text-indigo" />,
      content: (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-cream-dark/50 p-4 rounded-2xl border border-indigo/10">
            <h5 className="text-xs font-bold text-indigo mb-2">Frontend Architecture</h5>
            <ul className="text-xs text-indigo/70 space-y-1.5 list-disc pl-4">
              <li>React 18 + Vite + TypeScript</li>
              <li>Tailwind CSS (Cultural Terracotta Palette)</li>
              <li>Leaflet Interactive Mapping Engine</li>
              <li>Lucide Icons & Soft Glassmorphism UI</li>
            </ul>
          </div>
          <div className="bg-cream-dark/50 p-4 rounded-2xl border border-indigo/10">
            <h5 className="text-xs font-bold text-indigo mb-2">Backend & AI Infrastructure</h5>
            <ul className="text-xs text-indigo/70 space-y-1.5 list-disc pl-4">
              <li>FastAPI + Python 3.10 High Performance API</li>
              <li>SQLAlchemy SQLite / PostgreSQL Database</li>
              <li>Google Gemini API Integration</li>
              <li>Robust Zero-Dependency Fallback Simulator</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "AI Innovation & Guardrails",
      icon: <Sparkles className="h-6 w-6 text-gold fill-gold" />,
      content: (
        <div className="space-y-3">
          <p className="text-xs text-indigo/80 leading-relaxed">
            Our AI engine goes beyond standard chatbot decorative prompts by providing grounded context, structured trip itineraries, and explicit confidence scores for vision identification.
          </p>
          <div className="bg-gold/15 p-3.5 rounded-xl border border-gold/30">
            <h5 className="text-xs font-bold text-terracotta flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4" /> Strictly Enforced Guardrails
            </h5>
            <p className="text-[11px] text-indigo/80 mt-1">
              AI does not invent historical facts. When object identification is uncertain, confidence ratings (e.g. 62% Medium/Uncertain) are clearly flagged to prevent hallucinated historical dates.
            </p>
          </div>
        </div>
      )
    },
    {
      title: "Social & Cultural Impact",
      icon: <HeartHandshake className="h-6 w-6 text-terracotta" />,
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-terracotta/5 p-3.5 rounded-xl border border-terracotta/15">
              <h5 className="text-xs font-bold text-terracotta">Preserving Oral Traditions</h5>
              <p className="text-[11px] text-indigo/70 mt-1">Empowers local communities to digitize family recipes, folk songs, and heritage stories.</p>
            </div>
            <div className="bg-deepGreen/5 p-3.5 rounded-xl border border-deepGreen/15">
              <h5 className="text-xs font-bold text-deepGreen">Promoting Cultural Tourism</h5>
              <p className="text-[11px] text-indigo/70 mt-1">Drives footfalls to lesser-known artisan villages through personalized AI trip itineraries.</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Future Vision & Roadmap",
      icon: <Sparkles className="h-6 w-6 text-terracotta" />,
      content: (
        <div className="space-y-3">
          <ul className="text-xs text-indigo/80 space-y-2">
            <li className="flex items-start gap-2 bg-cream-dark/40 p-2.5 rounded-xl border border-indigo/5">
              <span className="font-bold text-terracotta font-mono">Q3:</span> 3D Artifact AR/VR Viewer for immersive 360-degree museum tours.
            </li>
            <li className="flex items-start gap-2 bg-cream-dark/40 p-2.5 rounded-xl border border-indigo/5">
              <span className="font-bold text-terracotta font-mono">Q4:</span> Audio Tour Guide integration with native regional voice synthesis.
            </li>
            <li className="flex items-start gap-2 bg-cream-dark/40 p-2.5 rounded-xl border border-indigo/5">
              <span className="font-bold text-terracotta font-mono">2027:</span> Artisan Direct Marketplace connecting handloom weavers with global buyers.
            </li>
          </ul>
        </div>
      )
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-indigo/75 backdrop-blur-md animate-fade-in">
      <div className="bg-cream border border-gold/30 rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl overflow-hidden flex flex-col min-h-[500px]">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-indigo/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold text-indigo flex items-center justify-center shadow-md">
              <Presentation className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-indigo font-sans flex items-center gap-2">
                HeritageLens Pitch Deck
                <span className="text-[10px] bg-terracotta text-cream px-2 py-0.5 rounded-full font-bold uppercase">Hackathon Mode</span>
              </h3>
              <p className="text-xs text-indigo/60">Slide {slideIndex + 1} of {slides.length}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-indigo/5 text-indigo hover:bg-terracotta hover:text-cream flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Slide Content */}
        <div className="py-6 flex-grow flex flex-col justify-center animate-fade-in">
          <div className="flex items-center gap-3 mb-4">
            {slides[slideIndex].icon}
            <h4 className="text-xl font-bold text-indigo font-serif">
              {slides[slideIndex].title}
            </h4>
          </div>
          {slides[slideIndex].content}
        </div>

        {/* Footer Navigation Controls */}
        <div className="flex items-center justify-between border-t border-indigo/10 pt-4">
          <button
            onClick={() => setSlideIndex(prev => Math.max(0, prev - 1))}
            disabled={slideIndex === 0}
            className="px-4 py-2 rounded-xl text-xs font-bold text-indigo border border-indigo/15 hover:bg-indigo/5 disabled:opacity-30 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" /> Previous
          </button>

          <div className="flex gap-1.5">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setSlideIndex(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                  slideIndex === idx ? 'bg-terracotta w-6' : 'bg-indigo/20 hover:bg-indigo/40'
                }`}
              />
            ))}
          </div>

          {slideIndex < slides.length - 1 ? (
            <button
              onClick={() => setSlideIndex(prev => Math.min(slides.length - 1, prev + 1))}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-terracotta hover:bg-terracotta-dark text-cream transition-all flex items-center gap-1.5 shadow-md cursor-pointer"
            >
              Next <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-deepGreen hover:bg-deepGreen-dark text-cream transition-all flex items-center gap-1.5 shadow-md cursor-pointer"
            >
              Close Pitch Deck
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
