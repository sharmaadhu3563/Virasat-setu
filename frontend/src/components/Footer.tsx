import React from 'react';
import { Landmark, Heart, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-indigo-900 text-cream border-t border-indigo-light/20 pt-12 pb-24 lg:pb-12 mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-terracotta text-cream">
                <Landmark className="h-4 w-4" />
              </div>
              <h2 className="text-lg font-bold font-serif tracking-wide">
                Heritage<span className="text-terracotta">Lens</span>
              </h2>
            </div>
            <p className="text-sm text-cream/70 max-w-sm leading-relaxed">
              HeritageLens is an AI-powered platform for discovering, understanding, and preserving cultural heritage and living traditions through interactive maps, vision AI, storytelling, and personalized trip planning.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-bold text-gold uppercase tracking-wider mb-4">Core Concepts</h3>
            <ul className="space-y-2 text-xs text-cream/70">
              <li>Explore → Understand</li>
              <li>Interact → Preserve</li>
              <li>AI Vision Scanner</li>
              <li>Personalized Trip Planner</li>
            </ul>
          </div>

          {/* Gamification links */}
          <div>
            <h3 className="text-sm font-bold text-gold uppercase tracking-wider mb-4">Gamification & AI</h3>
            <ul className="space-y-2 text-xs text-cream/70">
              <li>Heritage Explorer Badge</li>
              <li>Culture Keeper Badge</li>
              <li>AI Cultural Storyteller</li>
              <li>Cultural Translator</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-cream/10 mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-cream/50">
          <p>© {new Date().getFullYear()} HeritageLens. Built for Hackathon Demo.</p>
          <p className="flex items-center gap-1.5">
            Discover the stories that built us <Heart className="h-3 w-3 text-terracotta fill-terracotta" />
          </p>
        </div>
      </div>
    </footer>
  );
};

