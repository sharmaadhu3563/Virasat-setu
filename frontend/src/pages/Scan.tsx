import React, { useState } from 'react';
import { Camera, Upload, AlertCircle, FileText, CheckCircle, Sparkles, RefreshCw } from 'lucide-react';
import { api } from '../services/api';
import { ScanResult } from '../types';

export const Scan: React.FC = () => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [imageName, setImageName] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Demo templates for quick click testing
  const demoTemplates = [
    {
      name: "Taj Mahal Model",
      url: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=150&q=80",
      filename: "taj_mahal_miniature.jpg"
    },
    {
      name: "Channapatna Toy Horse",
      url: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=150&q=80",
      filename: "wooden_channapatna_toy.png"
    },
    {
      name: "Madhubani Painting",
      url: "https://images.unsplash.com/photo-1582201942988-13e60e4556ee?auto=format&fit=crop&w=150&q=80",
      filename: "mithila_art_painting.jpg"
    },
    {
      name: "Kanchipuram Silk",
      url: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=150&q=80",
      filename: "silk_saree_border.jpg"
    }
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImageName(file.name);
    setResult(null);
    setError(null);

    const reader = new FileReader();
    reader.onload = (evt) => {
      if (evt.target?.result) {
        setImageSrc(evt.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSelectDemo = (demo: typeof demoTemplates[0]) => {
    setImageSrc(demo.url);
    setImageName(demo.filename);
    setResult(null);
    setError(null);
  };

  const handleScan = async () => {
    if (!imageSrc) return;
    setLoading(true);
    setError(null);

    try {
      const res = await api.scanObject(imageSrc, imageName);
      setResult(res);
    } catch (e) {
      setError("AI Vision Model experienced an error processing the image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setImageSrc(null);
    setImageName('');
    setResult(null);
    setError(null);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-8 pb-16">
      
      {/* Title */}
      <div className="border-b border-indigo/5 pb-4">
        <h1 className="text-2xl sm:text-3xl font-extrabold font-serif text-indigo flex items-center gap-2">
          <Camera className="h-7 w-7 text-terracotta" />
          Scan & Discover
        </h1>
        <p className="text-sm text-indigo/60">Upload an image of a monument, painting, embroidery, or antique to instantly identify its cultural details.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        
        {/* Left Side: Upload Panel */}
        <div className="space-y-6">
          <div className="culture-card bg-cream p-6 rounded-2xl border border-indigo/5 space-y-4">
            <h3 className="font-serif text-base font-bold text-indigo">Upload Artifact Image</h3>
            
            {imageSrc ? (
              <div className="space-y-4">
                <div className="relative h-64 w-full rounded-xl overflow-hidden border border-indigo/10 bg-indigo-900/10">
                  <img src={imageSrc} className="w-full h-full object-contain" alt="Upload Preview" />
                </div>
                <div className="flex gap-3 justify-between items-center text-xs font-semibold text-indigo/60">
                  <span className="truncate max-w-[200px]">Selected: {imageName}</span>
                  <button 
                    onClick={handleReset}
                    className="text-terracotta hover:underline cursor-pointer uppercase font-bold text-[10px]"
                  >
                    Remove
                  </button>
                </div>
                
                <button
                  onClick={handleScan}
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-terracotta hover:bg-terracotta-dark text-cream text-sm font-bold rounded-xl shadow-lg shadow-terracotta/20 transition-all disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      Analyzing Artifact...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 text-gold fill-gold" />
                      Run AI Vision Scan
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div>
                <label className="flex flex-col items-center justify-center h-56 border-2 border-dashed border-indigo/20 rounded-xl cursor-pointer hover:bg-cream-dark/30 transition-colors">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4 space-y-2">
                    <Upload className="h-10 w-10 text-indigo/35" />
                    <p className="text-xs font-bold text-indigo/70">Drag & drop or click to upload</p>
                    <p className="text-[10px] text-indigo/55 font-semibold">Supports PNG, JPG, JPEG (Max 5MB)</p>
                  </div>
                  <input 
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                    onChange={handleFileChange} 
                  />
                </label>
              </div>
            )}
          </div>

          {/* Quick Demo Templates */}
          <div className="culture-card bg-cream p-5 rounded-2xl border border-indigo/5 space-y-3">
            <h3 className="font-serif text-sm font-bold text-indigo">No image on hand? Test with a sample:</h3>
            <div className="grid grid-cols-4 gap-2">
              {demoTemplates.map((demo, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectDemo(demo)}
                  className="group relative h-16 rounded-lg overflow-hidden border border-indigo/10 cursor-pointer shadow-sm transition-transform hover:scale-[1.03]"
                >
                  <img src={demo.url} className="w-full h-full object-cover" alt={demo.name} />
                  <div className="absolute inset-0 bg-indigo-900/40 group-hover:bg-indigo-900/10 transition-colors" />
                  <span className="absolute bottom-1 left-1 right-1 text-[8px] font-bold text-white bg-indigo-900/70 py-0.5 rounded text-center truncate">
                    {demo.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Scan Results */}
        <div className="space-y-6">
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex gap-2 items-center font-medium">
              <AlertCircle className="h-4.5 w-4.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {loading && (
            <div className="culture-card bg-cream p-6 rounded-2xl border border-indigo/5 space-y-6 animate-pulse">
              <div className="h-5 w-48 bg-indigo/10 rounded" />
              <div className="space-y-3">
                <div className="h-4 w-full bg-indigo/5 rounded" />
                <div className="h-4 w-5/6 bg-indigo/5 rounded" />
                <div className="h-4 w-4/5 bg-indigo/5 rounded" />
              </div>
              <div className="h-28 bg-indigo/5 rounded-xl" />
            </div>
          )}

          {!loading && !result && !error && (
            <div className="text-center py-20 bg-cream-dark/20 rounded-2xl border border-dashed border-indigo/10 p-6 space-y-2">
              <FileText className="h-10 w-10 text-indigo/25 mx-auto" />
              <p className="text-sm font-semibold text-indigo/50">Ready for Ingestion</p>
              <p className="text-xs text-indigo/40">Select an image or sample template and click "Run AI Vision Scan".</p>
            </div>
          )}

          {!loading && result && (
            <div className="culture-card bg-cream border border-indigo/10 p-6 rounded-2xl space-y-5 shadow-lg">
              
              {/* Guardrail Confidence Callout */}
              {result.confidence < 75 ? (
                <div className="bg-amber-500/10 border border-amber-500/30 p-3 rounded-xl text-xs text-amber-900 font-semibold flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
                  <span>
                    <strong>Uncertainty Notice:</strong> Identification confidence is moderate ({result.confidence.toFixed(1)}%). Our AI guardrails recommend verifying details against catalog records.
                  </span>
                </div>
              ) : (
                <div className="bg-deepGreen/10 border border-deepGreen/30 p-3 rounded-xl text-xs text-deepGreen font-semibold flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-deepGreen shrink-0" />
                  <span>
                    <strong>High Confidence Match ({result.confidence.toFixed(1)}%):</strong> Verified against authentic Indian heritage records.
                  </span>
                </div>
              )}

              {/* Identification Header */}
              <div className="flex items-start justify-between gap-4 border-b border-indigo/5 pb-4">
                <div className="space-y-1">
                  <span className="text-[9px] font-bold text-cream bg-deepGreen px-2.5 py-1 rounded-full uppercase tracking-wider">
                    AI VISION REPORT
                  </span>
                  <h2 className="font-serif text-lg font-bold text-indigo mt-1">
                    {result.possibleIdentification}
                  </h2>
                  <p className="text-xs text-indigo/50 font-semibold">{result.regionOrigin}</p>
                </div>
              </div>

              {/* Historical Context */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-indigo/50 uppercase tracking-wider">Historical Context</h4>
                <p className="text-xs text-indigo/80 leading-relaxed font-medium">
                  {result.historicalContext}
                </p>
              </div>

              {/* Cultural Significance */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-indigo/50 uppercase tracking-wider">Cultural Significance</h4>
                <p className="text-xs text-indigo/80 leading-relaxed font-medium">
                  {result.culturalSignificance}
                </p>
              </div>

              {/* Related Traditions */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-indigo/50 uppercase tracking-wider">Related Traditions</h4>
                <ul className="space-y-1 text-xs text-indigo/80 font-medium">
                  {result.relatedTraditions.map((trad, idx) => (
                    <li key={idx} className="flex gap-2 items-start">
                      <span className="text-terracotta">•</span>
                      <span>{trad}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interesting Trivia */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-indigo/50 uppercase tracking-wider">Interesting Facts</h4>
                <ul className="space-y-1 text-xs text-indigo/80 font-medium">
                  {result.interestingFacts.map((fact, idx) => (
                    <li key={idx} className="flex gap-2 items-start">
                      <span className="text-gold-dark font-bold">★</span>
                      <span>{fact}</span>
                    </li>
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
