import React, { useState } from 'react';
import { Languages, Sparkles, X, Check, Globe } from 'lucide-react';
import { api } from '../services/api';
import { TranslationResponse } from '../types';

interface TranslatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  originalText: string;
  heritageName: string;
}

const LANGUAGES = [
  { code: 'Hindi', name: 'Hindi (हिंदी)' },
  { code: 'Tamil', name: 'Tamil (தமிழ்)' },
  { code: 'Bengali', name: 'Bengali (বাংলা)' },
  { code: 'Telugu', name: 'Telugu (தெலுங்கு)' },
  { code: 'Kannada', name: 'Kannada (கன்னட)' },
  { code: 'Malayalam', name: 'Malayalam (மலையாளம்)' },
  { code: 'Marathi', name: 'Marathi (मराठी)' },
  { code: 'Gujarati', name: 'Gujarati (ગુજરાતી)' },
  { code: 'Spanish', name: 'Spanish (Español)' },
  { code: 'French', name: 'French (Français)' },
  { code: 'German', name: 'German (Deutsch)' }
];

export const TranslatorModal: React.FC<TranslatorModalProps> = ({
  isOpen,
  onClose,
  originalText,
  heritageName,
}) => {
  const [selectedLang, setSelectedLang] = useState('Hindi');
  const [loading, setLoading] = useState(false);
  const [translationResult, setTranslationResult] = useState<TranslationResponse | null>(null);

  if (!isOpen) return null;

  const handleTranslate = async () => {
    setLoading(true);
    try {
      const res = await api.translateCulture({
        text: originalText,
        targetLanguage: selectedLang,
        preserveContext: true
      });
      setTranslationResult(res);
    } catch (e) {
      console.error("Translation failed", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-indigo/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-cream border border-deepGreen/20 rounded-3xl max-w-xl w-full p-6 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-indigo/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-deepGreen text-cream flex items-center justify-center shadow-md">
              <Languages className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-indigo font-sans flex items-center gap-2">
                Cultural Translator
                <Sparkles className="h-4 w-4 text-gold fill-gold" />
              </h3>
              <p className="text-xs text-indigo/60">Preserving cultural nuance across languages</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-indigo/5 text-indigo hover:bg-deepGreen hover:text-cream flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto py-5 space-y-4 flex-grow pr-1 scrollbar-thin">
          <div className="bg-deepGreen/5 border border-deepGreen/15 rounded-xl p-3 flex items-center justify-between">
            <span className="text-xs font-semibold text-indigo">Source Text:</span>
            <span className="text-xs font-bold text-deepGreen">{heritageName} Description</span>
          </div>

          <div>
            <label className="block text-xs font-bold text-indigo/70 mb-1.5 flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5 text-deepGreen" /> Select Target Language
            </label>
            <select
              value={selectedLang}
              onChange={(e) => setSelectedLang(e.target.value)}
              className="w-full bg-cream-dark/40 border border-indigo/15 rounded-xl px-3.5 py-2.5 text-xs text-indigo focus:outline-none focus:border-deepGreen font-medium"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>{l.name}</option>
              ))}
            </select>
          </div>

          <button
            onClick={handleTranslate}
            disabled={loading}
            className="w-full bg-deepGreen hover:bg-deepGreen-dark text-cream py-3 px-4 rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
          >
            {loading ? (
              <>
                <span className="w-3.5 h-3.5 border-2 border-cream border-t-transparent rounded-full animate-spin" />
                Translating with Context Preservation...
              </>
            ) : (
              <>
                <Languages className="h-4 w-4" />
                Translate to {selectedLang}
              </>
            )}
          </button>

          {/* Translation Output */}
          {translationResult && (
            <div className="bg-cream-dark/40 border border-deepGreen/30 rounded-2xl p-4 space-y-3 shadow-sm animate-fade-in">
              <h4 className="text-xs font-bold text-deepGreen uppercase tracking-wider flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-deepGreen" /> {translationResult.languageName} Translation
              </h4>
              <p className="text-xs text-indigo/90 leading-relaxed font-sans bg-cream p-3 rounded-xl border border-indigo/5">
                {translationResult.translatedText}
              </p>
              
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-indigo/50 uppercase tracking-wider block">Contextual Annotations:</span>
                <ul className="text-[11px] text-indigo/70 space-y-1 pl-4 list-disc">
                  {translationResult.culturalNotes.map((note, idx) => (
                    <li key={idx}>{note}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
