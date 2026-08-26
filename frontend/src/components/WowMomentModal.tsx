import React, { useState } from 'react';
import { Sparkles, X, Upload, CheckCircle2, ArrowRight, ShieldCheck, MapPin, Compass, BookOpen, Compass as CompassIcon } from 'lucide-react';
import { api } from '../services/api';
import { ScanResult, StoryResponse, TripItinerary } from '../types';

interface WowMomentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateDetail: (itemId: string) => void;
}

export const WowMomentModal: React.FC<WowMomentModalProps> = ({
  isOpen,
  onClose,
  onNavigateDetail,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [selectedPreset, setSelectedPreset] = useState<string>('taj');
  const [loading, setLoading] = useState(false);
  
  // Results
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [storyResult, setStoryResult] = useState<StoryResponse | null>(null);
  const [itineraryResult, setItineraryResult] = useState<TripItinerary | null>(null);

  if (!isOpen) return null;

  const PRESETS = [
    {
      id: 'taj',
      name: 'Taj Mahal Miniature',
      filename: 'taj_mahal_miniature.jpg',
      image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80',
      description: 'Ivory-white marble monument representation'
    },
    {
      id: 'channapatna',
      name: 'Channapatna Lacquer Toy',
      filename: 'channapatna_wooden_toy.jpg',
      image: 'https://images.unsplash.com/photo-1532330393533-443990a51d10?auto=format&fit=crop&w=600&q=80',
      description: 'Hand-turned organic vegetable-dyed wooden craft'
    },
    {
      id: 'madhubani',
      name: 'Madhubani Folk Canvas',
      filename: 'madhubani_folk_art.jpg',
      image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=600&q=80',
      description: 'Geometrical natural pigment painting from Mithila'
    }
  ];

  const handleStartFlow = async () => {
    setLoading(true);
    setStep(2); // Analysis phase

    try {
      const preset = PRESETS.find(p => p.id === selectedPreset) || PRESETS[0];
      
      // Step 2: AI Scan & Identification
      const scanRes = await api.scanObject('data:image/jpeg;base64,...', preset.filename);
      setScanResult(scanRes);

      // Step 3: Storyteller Generation
      const storyRes = await api.generateStory({
        heritageName: scanRes.possibleIdentification,
        historyContext: scanRes.historicalContext,
        audience: 'Tourists',
        style: 'Historical Narrative'
      });
      setStoryResult(storyRes);

      // Step 4: Mini Itinerary Generation
      const itinRes = await api.generateItinerary({
        location: scanRes.regionOrigin,
        durationDays: 2,
        interests: ['Architecture', 'Crafts', 'Local History'],
        budget: 'Moderate',
        travelStyle: 'Cultural Deep-Dive'
      });
      setItineraryResult(itinRes);

    } catch (e) {
      console.error("AI Wow Flow error", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-indigo/80 backdrop-blur-md animate-fade-in">
      <div className="bg-cream border border-gold/40 rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-indigo/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-terracotta text-cream flex items-center justify-center shadow-md">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-indigo font-sans flex items-center gap-2">
                Flagship AI "Wow Moment" Flow
                <span className="text-[10px] bg-gold text-indigo px-2 py-0.5 rounded-full font-bold uppercase">Live Interactive Demo</span>
              </h3>
              <p className="text-xs text-indigo/60">Upload → Identify → Origin → Story → Related Heritage → Mini Itinerary</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-indigo/5 text-indigo hover:bg-terracotta hover:text-cream flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Workflow Progress Bar */}
        <div className="grid grid-cols-4 gap-2 py-4 border-b border-indigo/5 text-center">
          <div className={`p-2 rounded-xl text-xs font-bold transition-all ${step >= 1 ? 'bg-terracotta text-cream' : 'bg-indigo/5 text-indigo/40'}`}>
            1. Select Sample
          </div>
          <div className={`p-2 rounded-xl text-xs font-bold transition-all ${step >= 2 ? 'bg-terracotta text-cream' : 'bg-indigo/5 text-indigo/40'}`}>
            2. AI Identification
          </div>
          <div className={`p-2 rounded-xl text-xs font-bold transition-all ${step >= 3 ? 'bg-terracotta text-cream' : 'bg-indigo/5 text-indigo/40'}`}>
            3. AI Story
          </div>
          <div className={`p-2 rounded-xl text-xs font-bold transition-all ${step >= 4 ? 'bg-terracotta text-cream' : 'bg-indigo/5 text-indigo/40'}`}>
            4. Mini Itinerary
          </div>
        </div>

        {/* Main Step Display */}
        <div className="overflow-y-auto py-5 flex-grow space-y-5 scrollbar-thin">
          
          {step === 1 && (
            <div className="space-y-4">
              <p className="text-xs text-indigo/80 font-medium">
                Choose an authentic cultural sample image to trigger the end-to-end AI discovery journey:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {PRESETS.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => setSelectedPreset(p.id)}
                    className={`p-3 rounded-2xl border-2 transition-all cursor-pointer space-y-2 ${
                      selectedPreset === p.id 
                        ? 'border-terracotta bg-terracotta/5 shadow-md scale-[1.02]' 
                        : 'border-indigo/10 bg-cream-dark/30 hover:border-terracotta/40'
                    }`}
                  >
                    <img src={p.image} alt={p.name} className="w-full h-28 object-cover rounded-xl" />
                    <h5 className="text-xs font-bold text-indigo">{p.name}</h5>
                    <p className="text-[10px] text-indigo/60 leading-tight">{p.description}</p>
                  </div>
                ))}
              </div>

              <button
                onClick={handleStartFlow}
                className="w-full bg-terracotta hover:bg-terracotta-dark text-cream py-3.5 px-6 rounded-2xl text-xs font-bold shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer mt-4"
              >
                <Sparkles className="h-4 w-4" /> Trigger End-to-End AI Discovery Flow
              </button>
            </div>
          )}

          {loading && (
            <div className="py-12 flex flex-col items-center justify-center space-y-3">
              <div className="w-12 h-12 rounded-full border-4 border-terracotta border-t-transparent animate-spin" />
              <p className="text-xs font-bold text-indigo animate-pulse">
                Synthesizing multi-modal AI analysis (Vision + Storyteller + Itinerary)...
              </p>
            </div>
          )}

          {!loading && step > 1 && scanResult && (
            <div className="space-y-5 animate-fade-in">
              
              {/* Identification Result */}
              <div className="bg-cream-dark/40 border border-gold/40 rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-terracotta uppercase tracking-wider bg-terracotta/10 px-2.5 py-1 rounded-md">
                    Verified Identification
                  </span>
                  <div className="flex items-center gap-1 text-xs font-bold text-deepGreen">
                    <ShieldCheck className="h-4 w-4" /> {scanResult.confidence}% Confidence
                  </div>
                </div>

                <h4 className="text-lg font-bold text-indigo font-serif">
                  {scanResult.possibleIdentification}
                </h4>
                <p className="text-xs text-indigo/80 font-medium flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-terracotta shrink-0" /> Origin: {scanResult.regionOrigin}
                </p>

                <div className="bg-cream p-3 rounded-xl border border-indigo/5 text-xs text-indigo/90">
                  <strong>Cultural Context:</strong> {scanResult.culturalSignificance}
                </div>
              </div>

              {/* Storyteller Output */}
              {storyResult && (
                <div className="bg-terracotta/5 border border-terracotta/20 rounded-2xl p-5 space-y-2">
                  <h5 className="text-xs font-bold text-terracotta uppercase tracking-wider flex items-center gap-1.5">
                    <BookOpen className="h-4 w-4" /> Generated Cultural Narrative
                  </h5>
                  <h6 className="text-sm font-bold text-indigo font-serif">{storyResult.title}</h6>
                  <p className="text-xs text-indigo/80 leading-relaxed whitespace-pre-line">
                    {storyResult.story}
                  </p>
                </div>
              )}

              {/* Mini Itinerary Output */}
              {itineraryResult && (
                <div className="bg-deepGreen/5 border border-deepGreen/20 rounded-2xl p-5 space-y-3">
                  <h5 className="text-xs font-bold text-deepGreen uppercase tracking-wider flex items-center gap-1.5">
                    <CompassIcon className="h-4 w-4" /> Generated Mini Itinerary ({itineraryResult.destination})
                  </h5>
                  <p className="text-xs text-indigo/80 font-medium">{itineraryResult.summary}</p>
                  
                  <div className="space-y-2">
                    {itineraryResult.days[0]?.items.map((item, idx) => (
                      <div key={idx} className="bg-cream p-3 rounded-xl border border-indigo/5 text-xs text-indigo">
                        <strong className="text-deepGreen block">{item.placeName} ({item.estimatedTime})</strong>
                        <p className="text-indigo/70 text-[11px] mt-0.5">{item.culturalExplanation}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 bg-cream-dark border border-indigo/15 text-indigo hover:bg-indigo/5 py-3 rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  Try Another Sample
                </button>
                <button
                  onClick={() => {
                    onClose();
                    onNavigateDetail("HER-001");
                  }}
                  className="flex-1 bg-terracotta hover:bg-terracotta-dark text-cream py-3 rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  Explore Full Heritage Site <ArrowRight className="h-4 w-4" />
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
