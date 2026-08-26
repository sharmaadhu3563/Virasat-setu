import React, { useState, useEffect } from 'react';
import { Share2, Plus, X, Heart, MessageSquare, Compass, Send } from 'lucide-react';
import { api } from '../services/api';
import { CommunityStory } from '../types';

export const Stories: React.FC = () => {
  const [stories, setStories] = useState<CommunityStory[]>([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState<'Recipe' | 'Local History' | 'Folk Story' | 'Family Tradition' | 'Festival Experience' | 'Folk Art' | 'Other'>('Family Tradition');
  const [content, setContent] = useState('');
  const [region, setRegion] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const categories = [
    'Family Tradition',
    'Recipe',
    'Festival Experience',
    'Local History',
    'Folk Story',
    'Folk Art',
    'Other'
  ];

  const fetchStories = async () => {
    setLoading(true);
    const data = await api.getStories();
    setStories(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchStories();
  }, []);

  const handleLike = async (id: string) => {
    const newLikes = await api.likeStory(id);
    setStories(prev => prev.map(story => story.id === id ? { ...story, likes: newLikes } : story));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!title.trim() || !author.trim() || !content.trim()) {
      setFormError("All fields marked with an asterisk (*) are required.");
      return;
    }

    setSubmitting(true);
    try {
      await api.submitStory({
        title: title.trim(),
        author: author.trim(),
        category,
        content: content.trim(),
        region: region.trim() || undefined
      });
      
      // Reset form and reload
      setTitle('');
      setAuthor('');
      setCategory('Family Tradition');
      setContent('');
      setRegion('');
      setIsOpen(false);
      fetchStories();
    } catch (e) {
      setFormError("Submission failed. Please check inputs and retry.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8 pb-16">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-indigo/5 pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-serif text-indigo flex items-center gap-2">
            <Share2 className="h-7 w-7 text-terracotta" />
            Community Stories
          </h1>
          <p className="text-sm text-indigo/60">Help preserve cultural history by sharing family recipes, folklore, festivals, or local traditions.</p>
        </div>
        
        <button
          onClick={() => setIsOpen(true)}
          className="shrink-0 flex items-center justify-center gap-2 rounded-xl bg-terracotta hover:bg-terracotta-dark text-cream text-sm font-bold px-4 py-2.5 shadow-md shadow-terracotta/20 transition-all hover:scale-[1.02]"
        >
          <Plus className="h-4 w-4" />
          Share Your Story
        </button>
      </div>

      {/* Stories Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
          {[1, 2, 3].map(x => (
            <div key={x} className="h-48 bg-indigo/5 rounded-2xl border border-indigo/5" />
          ))}
        </div>
      ) : stories.length === 0 ? (
        <div className="text-center py-20 bg-cream-dark/20 rounded-2xl border border-dashed border-indigo/10 p-6 space-y-2">
          <Share2 className="h-10 w-10 text-indigo/25 mx-auto" />
          <p className="text-sm font-semibold text-indigo/50">No community stories shared yet.</p>
          <p className="text-xs text-indigo/40">Be the first to share an heirloom or custom story by clicking the button above!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stories.map((story) => (
            <div
              key={story.id}
              className="culture-card bg-cream border border-indigo/5 p-6 rounded-2xl space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-terracotta uppercase tracking-wider bg-terracotta/5 px-2.5 py-1 rounded-full">
                    {story.category}
                  </span>
                  <span className="text-[10px] text-indigo/40 font-semibold">
                    {new Date(story.created_at).toLocaleDateString()}
                  </span>
                </div>
                <h3 className="font-serif text-base font-bold text-indigo leading-snug">{story.title}</h3>
                <p className="text-xs text-indigo/80 leading-relaxed italic whitespace-pre-wrap">
                  "{story.content}"
                </p>
              </div>
              
              <div className="pt-4 border-t border-indigo/5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-indigo">{story.author}</p>
                  <p className="text-[10px] text-indigo/50 font-semibold">{story.region || 'India'}</p>
                </div>
                
                {/* Like Button */}
                <button
                  onClick={() => handleLike(story.id)}
                  className="flex items-center gap-1 text-xs text-indigo/60 hover:text-red-500 transition-colors group cursor-pointer"
                >
                  <Heart className="h-4.5 w-4.5 text-red-500 fill-red-500/0 transition-all group-hover:scale-110 group-hover:fill-red-500/20 active:scale-95" />
                  <span className="font-bold">{story.likes}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Form Dialog */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-indigo-900/60 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-lg bg-cream border border-indigo/10 rounded-2xl shadow-2xl p-6 space-y-5 animate-in fade-in zoom-in-95 duration-200">
            
            {/* Modal Close */}
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-indigo/40 hover:text-indigo cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Modal Title */}
            <div className="border-b border-indigo/5 pb-2">
              <h2 className="font-serif text-lg font-bold text-indigo">Post Cultural Heritage Story</h2>
              <p className="text-[11px] text-indigo/60">Share details about local traditions, recipes, clothing, or folklore.</p>
            </div>

            {formError && (
              <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex gap-2 items-center font-medium">
                <X className="h-4 w-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold text-indigo">
              <div className="grid grid-cols-2 gap-4">
                {/* Author */}
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-indigo/60">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="e.g. Aditi Patel"
                    className="w-full bg-cream-dark/30 border border-indigo/10 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-terracotta text-indigo"
                  />
                </div>
                
                {/* Title */}
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-indigo/60">Story Title *</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. My Grandma's Dhokla recipe"
                    className="w-full bg-cream-dark/30 border border-indigo/10 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-terracotta text-indigo"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Category */}
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-indigo/60">Category *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full bg-cream-dark/30 border border-indigo/10 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-terracotta text-indigo"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                
                {/* Region */}
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-indigo/60">State/Region</label>
                  <input
                    type="text"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    placeholder="e.g. Gujarat"
                    className="w-full bg-cream-dark/30 border border-indigo/10 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-terracotta text-indigo"
                  />
                </div>
              </div>

              {/* Story Content */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-wider text-indigo/60">Your Story / Recipe / Memory *</label>
                <textarea
                  required
                  rows={4}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Tell us about the tradition, old photographs, recipes, or festival experience..."
                  className="w-full bg-cream-dark/30 border border-indigo/10 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-terracotta text-indigo font-medium"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 bg-terracotta hover:bg-terracotta-dark text-cream text-xs font-extrabold rounded-xl transition-all shadow-md shadow-terracotta/20 flex items-center justify-center gap-1 uppercase tracking-wider"
              >
                <Send className="h-3.5 w-3.5" />
                Submit and Publish
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
