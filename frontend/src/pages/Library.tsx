import React, { useState, useEffect } from 'react';
import { BookOpen, Search, ArrowRight, Landmark } from 'lucide-react';
import { HeritageItem } from '../types';

interface LibraryProps {
  items: HeritageItem[];
  onSelectItem: (id: string) => void;
}

export const Library: React.FC<LibraryProps> = ({ items, onSelectItem }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Architecture');
  const [searchQuery, setSearchQuery] = useState('');
  const [displayedItems, setDisplayedItems] = useState<HeritageItem[]>([]);

  const categories = [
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

  useEffect(() => {
    let list = items.filter(item => item.category === selectedCategory);
    
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(item => 
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q)
      );
    }
    setDisplayedItems(list);
  }, [selectedCategory, searchQuery, items]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8 pb-16">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-indigo/5 pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-serif text-indigo flex items-center gap-2">
            <BookOpen className="h-7 w-7 text-terracotta" />
            Cultural Library
          </h1>
          <p className="text-sm text-indigo/60">Browse our categorized catalog of historic structures, performing arts, folklore, and textiles.</p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-3 h-4 w-4 text-indigo/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search within this category..."
            className="w-full pl-9 pr-4 py-2 bg-cream-dark/30 border border-indigo/10 rounded-xl text-sm focus:outline-none focus:border-terracotta text-indigo"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        
        {/* Categories Selector list */}
        <div className="lg:col-span-1 space-y-2 bg-cream-dark/20 p-4 rounded-2xl border border-indigo/5">
          <h3 className="text-xs font-bold text-indigo/50 uppercase tracking-wider px-3 mb-2">Heritage Categories</h3>
          <div className="flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setSearchQuery('');
                }}
                className={`shrink-0 text-left text-xs font-bold px-3 py-2.5 rounded-xl transition-all w-auto lg:w-full flex items-center gap-2 ${
                  selectedCategory === cat
                    ? 'bg-terracotta text-cream shadow-sm'
                    : 'text-indigo/70 hover:bg-terracotta/5 hover:text-terracotta'
                }`}
              >
                <Landmark className="h-4.5 w-4.5" />
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Items Grid */}
        <div className="lg:col-span-3">
          {displayedItems.length === 0 ? (
            <div className="text-center py-16 bg-cream-dark/20 rounded-3xl border border-dashed border-indigo/10 p-8 space-y-2">
              <BookOpen className="h-10 w-10 text-indigo/25 mx-auto" />
              <h3 className="font-serif text-base font-bold text-indigo/55">No items in this category.</h3>
              <p className="text-xs text-indigo/40">Try searching for a different keyword or reset the search query.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {displayedItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => onSelectItem(item.id)}
                  className="group culture-card culture-card-hover bg-cream rounded-2xl overflow-hidden cursor-pointer flex flex-col h-full border border-indigo/5 shadow-sm"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img 
                      src={item.image_url} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                      alt={item.name}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/60 to-transparent" />
                    <span className="absolute bottom-3 left-3 bg-cream/90 text-indigo text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                      {item.category}
                    </span>
                  </div>
                  <div className="p-5 flex flex-col flex-grow space-y-2">
                    <h3 className="font-serif text-base font-bold text-indigo group-hover:text-terracotta transition-colors line-clamp-1">
                      {item.name}
                    </h3>
                    <p className="text-[10px] text-indigo/50 font-semibold">{item.location}</p>
                    <p className="text-xs text-indigo/70 line-clamp-3 leading-relaxed flex-grow">
                      {item.description}
                    </p>
                    <div className="pt-2 border-t border-indigo/5 flex items-center justify-between text-[10px] font-extrabold text-terracotta uppercase tracking-wider">
                      <span>Explore Archives</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
