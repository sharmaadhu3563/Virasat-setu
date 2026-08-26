import React, { useEffect, useState } from 'react';
import { Compass, BookOpen, MessageSquare, Camera, Share2, Award, Home, Landmark, MapPin, Presentation, Sparkles, Heart } from 'lucide-react';
import { api } from '../services/api';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  quizTrigger: number;
  onOpenPitch: () => void;
  onOpenWow: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  activeTab, 
  setActiveTab, 
  quizTrigger,
  onOpenPitch,
  onOpenWow
}) => {
  const [points, setPoints] = useState(0);
  const [favoritesCount, setFavoritesCount] = useState(0);

  useEffect(() => {
    const fetchStats = async () => {
      const profile = await api.getQuizProfile();
      setPoints(profile.score);
      const favs = api.getFavorites();
      setFavoritesCount(favs.length);
    };
    fetchStats();
  }, [quizTrigger, activeTab]);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'explore', label: 'Explore Map', icon: Compass },
    { id: 'library', label: 'Culture Library', icon: BookOpen },
    { id: 'planner', label: 'Trip Planner', icon: MapPin },
    { id: 'guide', label: 'AI Guide', icon: MessageSquare },
    { id: 'scan', label: 'Scan Object', icon: Camera },
    { id: 'stories', label: 'Community', icon: Share2 },
    { id: 'quiz', label: 'Quiz & Badges', icon: Award },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-indigo/10 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <div 
          onClick={() => setActiveTab('home')}
          className="flex cursor-pointer items-center gap-2.5 transition-transform duration-200 hover:scale-[1.02]"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-terracotta text-cream shadow-md shadow-terracotta/20">
            <Landmark className="h-5.5 w-5.5" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-wide text-indigo font-serif flex items-center gap-1">
              Heritage<span className="text-terracotta">Lens</span>
            </h1>
            <p className="text-[9px] font-bold uppercase tracking-wider text-indigo/60">Discover the stories that built us</p>
          </div>
        </div>

        {/* Desktop Nav Items */}
        <nav className="hidden xl:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-all duration-200 cursor-pointer ${
                  isActive 
                    ? 'bg-terracotta text-cream shadow-sm' 
                    : 'text-indigo/70 hover:bg-terracotta/10 hover:text-terracotta'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Buttons & Counter */}
        <div className="flex items-center gap-2">
          
          {/* Pitch Deck Button */}
          <button
            onClick={onOpenPitch}
            className="hidden sm:flex items-center gap-1.5 rounded-xl bg-indigo/5 border border-indigo/15 px-3 py-1.5 text-xs font-bold text-indigo hover:bg-indigo hover:text-cream transition-all cursor-pointer"
            title="Open Hackathon Pitch Deck"
          >
            <Presentation className="h-3.5 w-3.5 text-terracotta" />
            <span>Pitch Deck</span>
          </button>

          {/* AI Wow Flow Button */}
          <button
            onClick={onOpenWow}
            className="flex items-center gap-1.5 rounded-xl bg-gold/15 border border-gold/40 px-3 py-1.5 text-xs font-bold text-indigo hover:bg-gold hover:text-indigo transition-all cursor-pointer shadow-xs"
            title="Trigger AI Wow Demo Flow"
          >
            <Sparkles className="h-3.5 w-3.5 text-terracotta fill-gold animate-bounce" />
            <span className="hidden sm:inline">AI Demo Flow</span>
          </button>

          {/* Gamification Points */}
          <div className="flex items-center gap-1.5 rounded-xl bg-terracotta/10 border border-terracotta/20 px-3 py-1.5 text-xs font-bold text-terracotta">
            <Award className="h-3.5 w-3.5" />
            <span>{points} pts</span>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Bar */}
      <div className="xl:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-indigo/10 bg-cream/95 backdrop-blur-md px-1 py-1 shadow-2xl overflow-x-auto scrollbar-none">
        <nav className="flex justify-between items-center min-w-full px-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center py-1 px-2 rounded-lg transition-all ${
                  isActive 
                    ? 'text-terracotta font-bold' 
                    : 'text-indigo/60 hover:text-indigo'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="text-[9px] mt-0.5 whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

