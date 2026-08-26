import React, { useState, useEffect } from 'react';
import { Compass, Search, Filter, MessageSquare, ArrowRight, X } from 'lucide-react';
import { HeritageItem } from '../types';
import { MapExplorer } from '../components/MapExplorer';

interface ExploreProps {
  items: HeritageItem[];
  onSelectItem: (id: string) => void;
  onAskAIContext: (id: string) => void;
}

export const Explore: React.FC<ExploreProps> = ({ items, onSelectItem, onAskAIContext }) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [filteredItems, setFilteredItems] = useState<HeritageItem[]>(items);

  const categories = [
    'All',
    'Architecture',
    'Art',
    'Crafts',
    'Cuisine',
    'Music',
    'Dance',
    'Clothing',
    'Festivals',
    'Languages',
    'Folklore'
  ];

  // Perform filtering
  useEffect(() => {
    let result = [...items];
    
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(item => 
        item.name.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    }

    if (selectedCategory !== 'All') {
      result = result.filter(item => item.category === selectedCategory);
    }

    setFilteredItems(result);
  }, [search, selectedCategory, items]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-indigo/5 pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-serif text-indigo flex items-center gap-2">
            <Compass className="h-7 w-7 text-terracotta" />
            Interactive Heritage Map
          </h1>
          <p className="text-sm text-indigo/60">Zoom, hover, and click markers to reveal cultural history across regions.</p>
        </div>
      </div>

      {/* Categories Horizontal Selector */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`shrink-0 text-xs font-bold px-4 py-2 rounded-xl transition-all ${
              selectedCategory === cat
                ? 'bg-terracotta text-cream shadow-sm'
                : 'bg-cream-dark/40 text-indigo/70 hover:bg-cream-dark/65 hover:text-indigo'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Filters and Listings */}
        <div className="lg:col-span-1 flex flex-col h-[550px] space-y-4">
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-indigo/40" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by monument, state, keyword..."
              className="w-full pl-10 pr-4 py-3 bg-cream-dark/30 border border-indigo/10 rounded-xl text-sm focus:outline-none focus:border-terracotta text-indigo"
            />
            {search && (
              <button 
                onClick={() => setSearch('')}
                className="absolute right-3 top-3.5 text-indigo/40 hover:text-indigo"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Matches List */}
          <div className="flex-grow overflow-y-auto space-y-3 pr-1 scrollbar-thin">
            {filteredItems.length === 0 ? (
              <div className="text-center py-12 bg-cream-dark/20 rounded-2xl border border-dashed border-indigo/10 p-6 space-y-2">
                <p className="text-sm font-semibold text-indigo/50">No heritage spots found.</p>
                <p className="text-xs text-indigo/40">Try resetting filters or changing the search keyword.</p>
              </div>
            ) : (
              filteredItems.map(item => (
                <div
                  key={item.id}
                  className="culture-card bg-cream border border-indigo/5 p-4 rounded-xl space-y-3 transition-all hover:border-terracotta/30"
                >
                  <div className="flex gap-3">
                    <img 
                      src={item.image_url} 
                      className="w-16 h-16 object-cover rounded-lg shrink-0 border border-indigo/5"
                      alt={item.name}
                    />
                    <div className="min-w-0">
                      <span className="text-[9px] font-bold text-terracotta uppercase tracking-wider bg-terracotta/5 px-2 py-0.5 rounded-full">
                        {item.category}
                      </span>
                      <h3 className="font-serif text-sm font-bold text-indigo leading-tight mt-1 line-clamp-1">
                        {item.name}
                      </h3>
                      <p className="text-[10px] text-indigo/50 font-semibold">{item.location}</p>
                    </div>
                  </div>
                  
                  <p className="text-[11px] text-indigo/70 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="pt-2 border-t border-indigo/5 flex gap-2 justify-between">
                    <button
                      onClick={() => onSelectItem(item.id)}
                      className="flex-1 flex items-center justify-center gap-1 bg-cream-dark/50 hover:bg-cream-dark text-indigo text-[10px] font-extrabold py-2 rounded-lg transition-colors uppercase tracking-wider"
                    >
                      Explore Details
                      <ArrowRight className="h-3 w-3" />
                    </button>
                    <button
                      onClick={() => onAskAIContext(item.id)}
                      className="flex-1 flex items-center justify-center gap-1 bg-terracotta hover:bg-terracotta-dark text-cream text-[10px] font-extrabold py-2 rounded-lg transition-colors uppercase tracking-wider shadow-sm"
                    >
                      <MessageSquare className="h-3 w-3" />
                      Ask AI
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Side: Map Canvas */}
        <div className="lg:col-span-2">
          <MapExplorer 
            items={filteredItems} 
            onSelectItem={onSelectItem} 
            selectedCategory={selectedCategory} 
          />
        </div>
      </div>
    </div>
  );
};
