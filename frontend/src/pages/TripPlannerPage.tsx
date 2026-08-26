import React, { useState } from 'react';
import { Compass, Sparkles, MapPin, Calendar, Wallet, Users, Clock, Utensils, Award, ArrowRight } from 'lucide-react';
import { api } from '../services/api';
import { TripItinerary } from '../types';

export const TripPlannerPage: React.FC = () => {
  const [location, setLocation] = useState('Karnataka & Hampi');
  const [durationDays, setDurationDays] = useState(3);
  const [interests, setInterests] = useState<string[]>(['Architecture', 'Crafts', 'Cuisine']);
  const [budget, setBudget] = useState<'Budget' | 'Moderate' | 'Luxury'>('Moderate');
  const [travelStyle, setTravelStyle] = useState<'Solo' | 'Family' | 'Cultural Deep-Dive' | 'Group'>('Cultural Deep-Dive');
  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState<TripItinerary | null>(null);

  const AVAILABLE_INTERESTS = [
    'Architecture', 'Art', 'Crafts', 'Cuisine', 'Music', 'Dance', 'Clothing', 'Festivals', 'Folklore', 'Local Markets'
  ];

  const toggleInterest = (item: string) => {
    if (interests.includes(item)) {
      setInterests(interests.filter(i => i !== item));
    } else {
      setInterests([...interests, item]);
    }
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!location.trim() || loading) return;

    setLoading(true);
    try {
      const res = await api.generateItinerary({
        location,
        durationDays,
        interests,
        budget,
        travelStyle
      });
      setItinerary(res);
    } catch (err) {
      console.error("Failed to generate itinerary", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8 animate-fade-in">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-terracotta via-terracotta-dark to-deepGreen text-cream rounded-3xl p-8 sm:p-10 shadow-xl relative overflow-hidden">
        <div className="relative z-10 space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-cream/15 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-bold text-gold border border-gold/30">
            <Sparkles className="h-3.5 w-3.5 fill-gold" /> AI Cultural Itinerary Engine
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold font-serif leading-tight">
            Personalized Heritage Trip Planner
          </h1>
          <p className="text-sm text-cream/85 font-light leading-relaxed">
            Specify your destination, timeframe, budget, and cultural interests to receive a custom day-by-day travel itinerary rooted in authentic traditions and local heritage.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Form Panel */}
        <div className="lg:col-span-5 bg-cream border border-indigo/10 rounded-3xl p-6 shadow-md space-y-6">
          <h2 className="text-lg font-bold text-indigo font-sans flex items-center gap-2 border-b border-indigo/10 pb-3">
            <Compass className="h-5 w-5 text-terracotta" /> Customize Your Journey
          </h2>

          <form onSubmit={handleGenerate} className="space-y-4">
            
            {/* Location */}
            <div>
              <label className="block text-xs font-bold text-indigo/70 mb-1.5 flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-terracotta" /> Destination / State
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Rajasthan, Hampi, Kerala, Kolkata"
                className="w-full bg-cream-dark/40 border border-indigo/15 rounded-xl px-4 py-2.5 text-xs text-indigo focus:outline-none focus:border-terracotta font-medium"
                required
              />
            </div>

            {/* Duration */}
            <div>
              <label className="block text-xs font-bold text-indigo/70 mb-1.5 flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-terracotta" /> Available Time (Days)
              </label>
              <select
                value={durationDays}
                onChange={(e) => setDurationDays(Number(e.target.value))}
                className="w-full bg-cream-dark/40 border border-indigo/15 rounded-xl px-4 py-2.5 text-xs text-indigo focus:outline-none focus:border-terracotta font-medium"
              >
                <option value={1}>1 Day (Quick Express Tour)</option>
                <option value={2}>2 Days (Weekend Cultural Getaway)</option>
                <option value={3}>3 Days (Deep Heritage Immersion)</option>
                <option value={5}>5 Days (Complete Regional Odyssey)</option>
                <option value={7}>7 Days (Master Cultural Circuit)</option>
              </select>
            </div>

            {/* Interests Multi-select */}
            <div>
              <label className="block text-xs font-bold text-indigo/70 mb-1.5">
                Cultural Interests (Select multiple)
              </label>
              <div className="flex flex-wrap gap-1.5">
                {AVAILABLE_INTERESTS.map((item) => {
                  const active = interests.includes(item);
                  return (
                    <button
                      type="button"
                      key={item}
                      onClick={() => toggleInterest(item)}
                      className={`text-[11px] font-bold px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                        active
                          ? 'bg-terracotta text-cream border-terracotta shadow-xs'
                          : 'bg-cream-dark/30 text-indigo/70 border-indigo/10 hover:border-terracotta/40'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Budget & Travel Style */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-indigo/70 mb-1.5 flex items-center gap-1.5">
                  <Wallet className="h-3.5 w-3.5 text-terracotta" /> Budget Tier
                </label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value as any)}
                  className="w-full bg-cream-dark/40 border border-indigo/15 rounded-xl px-3 py-2.5 text-xs text-indigo focus:outline-none focus:border-terracotta font-medium"
                >
                  <option value="Budget">💰 Budget</option>
                  <option value="Moderate">💳 Moderate</option>
                  <option value="Luxury">👑 Luxury</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-indigo/70 mb-1.5 flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-terracotta" /> Travel Preference
                </label>
                <select
                  value={travelStyle}
                  onChange={(e) => setTravelStyle(e.target.value as any)}
                  className="w-full bg-cream-dark/40 border border-indigo/15 rounded-xl px-3 py-2.5 text-xs text-indigo focus:outline-none focus:border-terracotta font-medium"
                >
                  <option value="Solo">🧘 Solo Traveler</option>
                  <option value="Family">👨‍👩‍👧‍👦 Family</option>
                  <option value="Cultural Deep-Dive">🏛️ Deep-Dive</option>
                  <option value="Group">🎒 Friends Group</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-terracotta hover:bg-terracotta-dark text-cream py-3.5 px-4 rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-2"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-cream border-t-transparent rounded-full animate-spin" />
                  Generating Cultural Itinerary...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" /> Build My Heritage Itinerary
                </>
              )}
            </button>
          </form>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-7 space-y-6">
          {itinerary ? (
            <div className="bg-cream border border-gold/30 rounded-3xl p-6 shadow-md space-y-6 animate-fade-in">
              <div className="border-b border-indigo/10 pb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-indigo font-serif">
                    Itinerary for {itinerary.destination}
                  </h3>
                  <p className="text-xs text-indigo/60 mt-0.5">{itinerary.summary}</p>
                </div>
                <span className="text-xs bg-gold/15 text-terracotta font-bold px-3 py-1 rounded-full border border-gold/30 shrink-0">
                  {itinerary.durationDays} Days
                </span>
              </div>

              {/* Days List */}
              <div className="space-y-6">
                {itinerary.days.map((day) => (
                  <div key={day.dayNumber} className="bg-cream-dark/30 border border-indigo/10 rounded-2xl p-5 space-y-4">
                    <h4 className="text-sm font-bold text-terracotta uppercase tracking-wider flex items-center gap-2 border-b border-indigo/5 pb-2">
                      <Calendar className="h-4 w-4" /> {day.title}
                    </h4>

                    <div className="space-y-4">
                      {day.items.map((item, idx) => (
                        <div key={idx} className="bg-cream p-4 rounded-xl border border-indigo/5 shadow-xs space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-bold text-indigo font-serif">{item.placeName}</span>
                            <span className="text-[11px] font-bold text-indigo/50 bg-indigo/5 px-2.5 py-0.5 rounded-md flex items-center gap-1">
                              <Clock className="h-3 w-3" /> {item.estimatedTime}
                            </span>
                          </div>
                          
                          <p className="text-xs text-indigo/80 leading-relaxed font-medium">
                            {item.culturalExplanation}
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                            {item.foodRecommendation && (
                              <div className="bg-terracotta/5 p-2.5 rounded-lg border border-terracotta/15 text-[11px] text-indigo flex items-start gap-1.5">
                                <Utensils className="h-3.5 w-3.5 text-terracotta shrink-0 mt-0.5" />
                                <div>
                                  <strong className="text-terracotta block">Food Recommendation:</strong>
                                  {item.foodRecommendation}
                                </div>
                              </div>
                            )}
                            {item.traditionHighlight && (
                              <div className="bg-deepGreen/5 p-2.5 rounded-lg border border-deepGreen/15 text-[11px] text-indigo flex items-start gap-1.5">
                                <Award className="h-3.5 w-3.5 text-deepGreen shrink-0 mt-0.5" />
                                <div>
                                  <strong className="text-deepGreen block">Living Tradition:</strong>
                                  {item.traditionHighlight}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-indigo/5 p-4 rounded-2xl border border-indigo/10 text-xs text-indigo/80 font-medium">
                <strong>Budget & Logistics Note:</strong> {itinerary.budgetNotes}
              </div>
            </div>
          ) : (
            <div className="bg-cream border border-indigo/10 rounded-3xl p-12 text-center space-y-4 shadow-sm flex flex-col items-center justify-center min-h-[400px]">
              <div className="w-16 h-16 rounded-2xl bg-terracotta/10 text-terracotta flex items-center justify-center shadow-inner">
                <Compass className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-bold text-indigo font-serif">
                Ready to Craft Your Custom Cultural Itinerary?
              </h3>
              <p className="text-xs text-indigo/60 max-w-md leading-relaxed">
                Fill in your travel preferences on the left and click "Build My Heritage Itinerary" to generate a tailored day-by-day exploration plan.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
