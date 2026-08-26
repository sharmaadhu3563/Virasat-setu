import React from 'react';
import { Landmark, Compass, MessageSquare, Camera, Share2, Award, ArrowRight, Star } from 'lucide-react';
import { HeritageItem, CommunityStory } from '../types';

interface HomeProps {
  setActiveTab: (tab: string) => void;
  featuredItems: HeritageItem[];
  recentStories: CommunityStory[];
  onSelectItem: (id: string) => void;
}

export const Home: React.FC<HomeProps> = ({ setActiveTab, featuredItems, recentStories, onSelectItem }) => {
  const categories = [
    { name: 'Architecture', desc: 'Monuments & Temples', icon: Landmark, bg: 'bg-terracotta/10 text-terracotta' },
    { name: 'Art', desc: 'Folk & Canvas Paintings', icon: Star, bg: 'bg-gold/10 text-gold-dark' },
    { name: 'Crafts', desc: 'Textiles & Toys', icon: Star, bg: 'bg-deepGreen/10 text-deepGreen' },
    { name: 'Cuisine', desc: 'Traditional Recipes', icon: Star, bg: 'bg-terracotta/15 text-terracotta-dark' },
    { name: 'Music', desc: 'Classical Systems', icon: Star, bg: 'bg-indigo/10 text-indigo' },
    { name: 'Dance', desc: 'Drama & Folk Steps', icon: Star, bg: 'bg-deepGreen/15 text-deepGreen-dark' },
    { name: 'Clothing', desc: 'Silks & Embroidery', icon: Star, bg: 'bg-terracotta/10 text-terracotta' },
    { name: 'Festivals', desc: 'Carnivals & Pujas', icon: Star, bg: 'bg-gold/15 text-gold-dark' },
    { name: 'Languages', desc: 'Classical Scripts', icon: Star, bg: 'bg-indigo/10 text-indigo' },
    { name: 'Folklore', desc: 'Oral Legends', icon: Star, bg: 'bg-deepGreen/10 text-deepGreen' },
  ];

  return (
    <div className="space-y-16 pb-12">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-indigo-900 text-cream py-20 px-6 sm:px-8 lg:px-12 rounded-3xl mx-4 mt-6 shadow-2xl">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_30%,#B95C38_0%,transparent_50%)]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        
        <div className="relative max-w-4xl mx-auto text-center space-y-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-terracotta/20 border border-terracotta/30 px-3.5 py-1 text-xs font-semibold text-terracotta-light uppercase tracking-wider">
            ✨ AI-Powered Cultural Heritage Platform
          </span>
          <h1 className="text-4xl sm:text-6xl font-black font-serif leading-tight text-white tracking-tight">
            Discover the stories <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-terracotta-light to-gold">that built us.</span>
          </h1>
          <p className="text-base sm:text-lg text-cream/80 max-w-2xl mx-auto font-medium leading-relaxed">
            Explore interactive map markers, generate customized cultural travel itineraries, scan heritage artifacts with AI vision, and preserve living traditions.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4">
            <button
              onClick={() => setActiveTab('explore')}
              className="flex items-center justify-center gap-2 rounded-xl bg-terracotta hover:bg-terracotta-dark px-6 py-3.5 text-sm font-bold text-cream transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-terracotta/20 cursor-pointer"
            >
              <Compass className="h-4 w-4 animate-pulse" />
              Explore Heritage Map
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              onClick={() => setActiveTab('planner')}
              className="flex items-center justify-center gap-2 rounded-xl bg-gold text-indigo hover:bg-gold-dark px-6 py-3.5 text-sm font-bold transition-all duration-300 cursor-pointer shadow-md"
            >
              <Compass className="h-4 w-4 text-indigo" />
              AI Trip Planner
            </button>

            <button
              onClick={() => setActiveTab('guide')}
              className="flex items-center justify-center gap-2 rounded-xl bg-cream/10 border border-cream/20 hover:bg-cream/15 px-6 py-3.5 text-sm font-bold text-cream transition-all duration-300 cursor-pointer"
            >
              <MessageSquare className="h-4 w-4 text-gold" />
              Ask AI Guide
            </button>
          </div>
        </div>
      </section>

      {/* 2. Live Statistics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-cream-dark/50 border border-indigo/5 p-8 rounded-2xl">
          <div className="text-center space-y-1">
            <p className="text-3xl sm:text-4xl font-black text-terracotta font-serif">21+</p>
            <p className="text-xs font-bold text-indigo/60 uppercase tracking-wider">Heritage Sites Mapped</p>
          </div>
          <div className="text-center space-y-1 border-l border-indigo/10">
            <p className="text-3xl sm:text-4xl font-black text-indigo font-serif">10</p>
            <p className="text-xs font-bold text-indigo/60 uppercase tracking-wider">Cultural Categories</p>
          </div>
          <div className="text-center space-y-1 border-l border-indigo/10">
            <p className="text-3xl sm:text-4xl font-black text-deepGreen font-serif">40+</p>
            <p className="text-xs font-bold text-indigo/60 uppercase tracking-wider">Living Traditions</p>
          </div>
          <div className="text-center space-y-1 border-l border-indigo/10">
            <p className="text-3xl sm:text-4xl font-black text-gold-dark font-serif">100%</p>
            <p className="text-xs font-bold text-indigo/60 uppercase tracking-wider">Community Preserved</p>
          </div>
        </div>
      </section>

      {/* 3. Featured Heritage Locations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-indigo">Featured Cultural Highlights</h2>
            <p className="text-sm text-indigo/60">Gems from our verified database curated for you.</p>
          </div>
          <button
            onClick={() => setActiveTab('explore')}
            className="flex items-center gap-1 text-xs font-bold text-terracotta hover:underline uppercase tracking-wider"
          >
            View all on Map <ArrowRight className="h-3 w-3" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectItem(item.id)}
              className="group culture-card culture-card-hover rounded-2xl overflow-hidden cursor-pointer flex flex-col h-full border border-indigo/5 bg-cream"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image_url}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  alt={item.name}
                />
                <span className="absolute top-3 left-3 bg-cream/90 backdrop-blur-sm text-indigo text-[10px] font-bold px-2.5 py-1 rounded-full border border-indigo/10 shadow-sm">
                  {item.category}
                </span>
              </div>
              <div className="p-5 flex flex-col flex-grow space-y-2">
                <h3 className="font-serif text-lg font-bold text-indigo group-hover:text-terracotta transition-colors line-clamp-1">
                  {item.name}
                </h3>
                <p className="text-xs text-indigo/50 font-semibold">{item.location}</p>
                <p className="text-xs text-indigo/70 line-clamp-2 leading-relaxed flex-grow">
                  {item.description}
                </p>
                <div className="pt-2 border-t border-indigo/5 flex items-center justify-between text-[11px] font-bold text-terracotta">
                  <span>LEARN STORIES</span>
                  <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Cultural Categories */}
      <section className="bg-cream-dark/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-1">
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-indigo">Explore Cultural Verticals</h2>
            <p className="text-sm text-indigo/60">Delve deeper into specific pillars of traditional Indian heritage.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {categories.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <div
                  key={idx}
                  onClick={() => {
                    setActiveTab('library');
                  }}
                  className="culture-card culture-card-hover bg-cream p-5 rounded-2xl text-center space-y-3 cursor-pointer border border-indigo/5"
                >
                  <div className={`mx-auto w-12 h-12 rounded-xl flex items-center justify-center ${cat.bg}`}>
                    <Landmark className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-indigo">{cat.name}</h4>
                    <p className="text-[10px] text-indigo/50 font-semibold">{cat.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. AI Vision scan CTA banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-deepGreen text-cream p-8 sm:p-12 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cream/5 rounded-full blur-2xl pointer-events-none" />
          <div className="space-y-4 max-w-xl text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/20 border border-gold/30 px-3 py-0.5 text-[10px] font-bold text-gold tracking-wider uppercase">
              📷 Computer Vision
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold font-serif text-white">Scan Artifacts to Identify Them</h2>
            <p className="text-sm text-cream/70 leading-relaxed">
              Found a vintage painting, traditional clothing, or a unique souvenir? Upload a photo! Our advanced AI vision model instantly identifies the origin, history, and cultural significance.
            </p>
          </div>
          <button
            onClick={() => setActiveTab('scan')}
            className="shrink-0 flex items-center gap-2 rounded-xl bg-gold hover:bg-gold-dark text-indigo-900 font-extrabold px-6 py-3.5 text-sm transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-gold/10"
          >
            <Camera className="h-4 w-4" />
            Try Object Scanner
          </button>
        </div>
      </section>

      {/* 6. Community Stories Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-indigo">Living Community Memories</h2>
            <p className="text-sm text-indigo/60">Oral histories and family heirlooms shared by visitors like you.</p>
          </div>
          <button
            onClick={() => setActiveTab('stories')}
            className="flex items-center gap-1 text-xs font-bold text-terracotta hover:underline uppercase tracking-wider"
          >
            View all stories <ArrowRight className="h-3 w-3" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentStories.map((story) => (
            <div
              key={story.id}
              className="culture-card bg-cream/70 border border-indigo/5 p-6 rounded-2xl space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-terracotta uppercase tracking-wider bg-terracotta/5 px-2 py-0.5 rounded-full">
                    {story.category}
                  </span>
                  <span className="text-[10px] text-indigo/40 font-semibold">
                    {new Date(story.created_at).toLocaleDateString()}
                  </span>
                </div>
                <h3 className="font-serif text-base font-bold text-indigo line-clamp-1">{story.title}</h3>
                <p className="text-xs text-indigo/70 line-clamp-4 leading-relaxed italic">
                  "{story.content}"
                </p>
              </div>
              <div className="pt-4 border-t border-indigo/5 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold text-indigo">{story.author}</p>
                  <p className="text-[9px] text-indigo/50 font-semibold">{story.region || 'India'}</p>
                </div>
                <div className="flex items-center gap-1 text-xs text-indigo/60">
                  <Share2 className="h-3.5 w-3.5 text-terracotta" />
                  <span>{story.likes} likes</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
