import React, { useState } from 'react';
import { BookOpen, Sparkles, X, UserCheck, Feather } from 'lucide-react';
import { api } from '../services/api';
import { AudienceType, StoryStyle, StoryResponse } from '../types';

interface StorytellerModalProps {
  isOpen: boolean;
  onClose: () => void;
  heritageName: string;
  historyContext: string;
}

export const StorytellerModal: React.FC<StorytellerModalProps> = ({
  isOpen,
  onClose,
  heritageName,
  historyContext,
}) => {
  const [audience, setAudience] = useState<AudienceType>('Children');
  const [style, setStyle] = useState<StoryStyle>('Fairytale');
  const [loading, setLoading] = useState(false);
  const [storyResult, setStoryResult] = useState<StoryResponse | null>(null);

  if (!isOpen) return null;

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await api.generateStory({
        heritageName,
        historyContext,
        audience,
        style,
      });
      setStoryResult(res);
    } catch (e) {
      console.error("Story generation failed", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-indigo/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-cream border border-terracotta/20 rounded-3xl max-w-2xl w-full p-6 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-indigo/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-terracotta text-cream flex items-center justify-center shadow-md">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-indigo font-sans flex items-center gap-2">
                AI Cultural Storyteller
                <Sparkles className="h-4 w-4 text-gold fill-gold" />
              </h3>
              <p className="text-xs text-indigo/60">Transforming heritage facts into engaging tales</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-indigo/5 text-indigo hover:bg-terracotta hover:text-cream flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="overflow-y-auto py-5 space-y-5 flex-grow pr-1 scrollbar-thin">
          <div className="bg-terracotta/5 border border-terracotta/15 rounded-xl p-3.5 flex items-center justify-between">
            <span className="text-xs font-semibold text-indigo">Heritage Target:</span>
            <span className="text-xs font-bold text-terracotta font-serif">{heritageName}</span>
          </div>

          {/* Options grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-indigo/70 mb-1.5 flex items-center gap-1.5">
                <UserCheck className="h-3.5 w-3.5 text-terracotta" /> Target Audience
              </label>
              <select
                value={audience}
                onChange={(e) => setAudience(e.target.value as AudienceType)}
                className="w-full bg-cream-dark/40 border border-indigo/15 rounded-xl px-3.5 py-2.5 text-xs text-indigo focus:outline-none focus:border-terracotta font-medium"
              >
                <option value="Children">🧒 Children (Fun & Imaginative)</option>
                <option value="Students">🎓 Students (Educational & Scholarly)</option>
                <option value="Tourists">🧳 Tourists (Captivating & Visual)</option>
                <option value="General">📖 General Readers (Classic Lore)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-indigo/70 mb-1.5 flex items-center gap-1.5">
                <Feather className="h-3.5 w-3.5 text-terracotta" /> Storytelling Tone
              </label>
              <select
                value={style}
                onChange={(e) => setStyle(e.target.value as StoryStyle)}
                className="w-full bg-cream-dark/40 border border-indigo/15 rounded-xl px-3.5 py-2.5 text-xs text-indigo focus:outline-none focus:border-terracotta font-medium"
              >
                <option value="Fairytale">✨ Magical Fairytale</option>
                <option value="Historical Narrative">🏛️ Historical Epic</option>
                <option value="Interactive Adventure">🗺️ Interactive Quest</option>
                <option value="Casual Travelogue">🌿 Casual Travel Journal</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full bg-terracotta hover:bg-terracotta-dark text-cream py-3 px-4 rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
          >
            {loading ? (
              <>
                <span className="w-3.5 h-3.5 border-2 border-cream border-t-transparent rounded-full animate-spin" />
                Crafting Custom Narrative...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Generate Tailored Story
              </>
            )}
          </button>

          {/* Result Card */}
          {storyResult && (
            <div className="bg-cream-dark/40 border border-gold/40 rounded-2xl p-5 space-y-3.5 shadow-sm animate-fade-in">
              <h4 className="text-base font-bold text-indigo font-serif border-b border-indigo/10 pb-2">
                {storyResult.title}
              </h4>
              <p className="text-xs text-indigo/90 leading-relaxed font-sans whitespace-pre-line">
                {storyResult.story}
              </p>
              <div className="bg-gold/10 border-l-4 border-gold p-3 rounded-r-xl text-xs text-indigo font-medium">
                <strong className="text-terracotta block text-[10px] uppercase font-bold tracking-wider mb-0.5">Cultural Takeaway:</strong>
                {storyResult.moralOrTakeaway}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
