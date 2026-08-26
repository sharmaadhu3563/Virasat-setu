import React, { useState, useEffect, useRef } from 'react';
import { Landmark, ArrowLeft, Send, Sparkles, MessageSquare, Award, History, Compass, Lightbulb, BookOpen, Languages, Heart } from 'lucide-react';
import { HeritageItem } from '../types';
import { api } from '../services/api';
import { StorytellerModal } from '../components/StorytellerModal';
import { TranslatorModal } from '../components/TranslatorModal';

interface DetailProps {
  itemId: string;
  onBack: () => void;
  onSelectItem: (id: string) => void;
}

export const Detail: React.FC<DetailProps> = ({ itemId, onBack, onSelectItem }) => {
  const [item, setItem] = useState<HeritageItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [nearby, setNearby] = useState<HeritageItem[]>([]);
  const [isFavorite, setIsFavorite] = useState(false);

  // Modals
  const [storyModalOpen, setStoryModalOpen] = useState(false);
  const [transModalOpen, setTransModalOpen] = useState(false);

  // Chat integration state
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<{ sender: 'user' | 'ai'; text: string }[]>([]);
  const [aiTyping, setAiTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      const data = await api.getHeritageDetail(itemId);
      setItem(data);
      setLoading(false);

      if (data) {
        // Check favorite status
        const favs = api.getFavorites();
        setIsFavorite(favs.includes(data.id));

        // Load nearby/related items
        const all = await api.getHeritageItems();
        const related = all
          .filter(x => x.id !== data.id && (x.category === data.category || x.location.split(',')[1] === data.location.split(',')[1]))
          .slice(0, 3);
        setNearby(related);

        // Prepopulate chat greeting
        setMessages([
          { sender: 'ai', text: `Namaste! I am your HeritageLens AI Guide. Ask me anything about ${data.name}. You can ask about its construction, architectural secrets, or living traditions!` }
        ]);
      }
    };
    fetchDetails();
  }, [itemId]);

  const handleToggleFav = () => {
    if (!item) return;
    const updated = api.toggleFavorite(item.id);
    setIsFavorite(updated.includes(item.id));
  };


  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, aiTyping]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <Landmark className="h-12 w-12 text-terracotta animate-bounce mx-auto" />
        <p className="text-sm font-semibold text-indigo/60">Unveiling cultural layers...</p>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <p className="text-lg font-bold text-indigo">Heritage item not found.</p>
        <button onClick={onBack} className="text-terracotta font-bold text-sm hover:underline">
          Return to Explorer
        </button>
      </div>
    );
  }

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || aiTyping) return;

    const userText = query.trim();
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setQuery('');
    setAiTyping(true);

    try {
      const reply = await api.askAI(userText, item.id);
      setMessages(prev => [...prev, { sender: 'ai', text: reply }]);
    } catch (e) {
      setMessages(prev => [...prev, { sender: 'ai', text: "Forgive me, my neural systems are temporarily busy. Please ask again in a moment." }]);
    } finally {
      setAiTyping(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8 pb-16">
      
      {/* Back Button */}
      <button 
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo/70 hover:text-terracotta uppercase tracking-wider transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Gallery
      </button>

      {/* Hero Banner */}
      <div className="relative h-72 sm:h-[420px] rounded-3xl overflow-hidden shadow-xl border border-indigo/5">
        <img src={item.image_url} className="w-full h-full object-cover" alt={item.name} />
        <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/95 via-indigo-900/40 to-transparent" />
        
        {/* Bookmark Favorite button top right */}
        <button
          onClick={handleToggleFav}
          className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-all cursor-pointer shadow-md ${
            isFavorite ? 'bg-terracotta text-cream' : 'bg-cream/20 text-white hover:bg-cream/40'
          }`}
          title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
        >
          <Heart className={`h-5 w-5 ${isFavorite ? 'fill-cream' : ''}`} />
        </button>

        <div className="absolute bottom-6 left-6 right-6 text-white space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-block text-[10px] font-bold uppercase tracking-wider bg-terracotta text-cream px-3 py-1 rounded-full border border-terracotta/30">
              {item.category}
            </span>

            {/* AI Storyteller trigger */}
            <button
              onClick={() => setStoryModalOpen(true)}
              className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider bg-gold/90 hover:bg-gold text-indigo px-3 py-1 rounded-full shadow-sm transition-all cursor-pointer"
            >
              <BookOpen className="h-3 w-3 text-indigo" /> AI Storyteller
            </button>

            {/* Cultural Translator trigger */}
            <button
              onClick={() => setTransModalOpen(true)}
              className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider bg-deepGreen/90 hover:bg-deepGreen text-cream px-3 py-1 rounded-full shadow-sm transition-all cursor-pointer"
            >
              <Languages className="h-3 w-3" /> Cultural Translator
            </button>
          </div>

          <h1 className="text-2xl sm:text-4xl font-serif font-black">{item.name}</h1>
          <p className="text-xs sm:text-sm font-semibold text-cream/80 flex items-center gap-1">
            <Compass className="h-4 w-4 text-gold" />
            {item.location}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Core Content */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Overview */}
          <section className="culture-card bg-cream p-6 rounded-2xl border border-indigo/5 space-y-3">
            <h2 className="text-xl font-bold font-serif text-indigo border-b border-indigo/5 pb-2">Overview</h2>
            <p className="text-sm text-indigo/80 leading-relaxed">{item.description}</p>
          </section>

          {/* History */}
          <section className="culture-card bg-cream p-6 rounded-2xl border border-indigo/5 space-y-3">
            <h2 className="text-xl font-bold font-serif text-indigo flex items-center gap-2 border-b border-indigo/5 pb-2">
              <History className="h-5 w-5 text-terracotta" />
              Historical Background
            </h2>
            <p className="text-sm text-indigo/80 leading-relaxed">{item.history}</p>
          </section>

          {/* Cultural Significance */}
          <section className="culture-card bg-cream p-6 rounded-2xl border border-indigo/5 space-y-3">
            <h2 className="text-xl font-bold font-serif text-indigo flex items-center gap-2 border-b border-indigo/5 pb-2">
              <Award className="h-5 w-5 text-gold-dark" />
              Cultural Significance
            </h2>
            <p className="text-sm text-indigo/80 leading-relaxed">{item.significance}</p>
          </section>

          {/* Timeline */}
          {item.timeline && item.timeline.length > 0 && (
            <section className="culture-card bg-cream p-6 rounded-2xl border border-indigo/5 space-y-6">
              <h2 className="text-xl font-bold font-serif text-indigo border-b border-indigo/5 pb-2">Timeline of Milestones</h2>
              <div className="relative border-l border-terracotta/20 ml-3 pl-6 space-y-6 py-2">
                {item.timeline.map((evt, idx) => (
                  <div key={idx} className="relative">
                    {/* Bullet */}
                    <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-terracotta border-2 border-cream shadow-sm" />
                    <div>
                      <span className="text-xs font-bold text-terracotta uppercase tracking-wider">{evt.year}</span>
                      <h4 className="font-serif text-sm font-bold text-indigo mt-0.5">{evt.event}</h4>
                      <p className="text-xs text-indigo/70 leading-relaxed mt-1">{evt.details}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Traditions */}
          {item.traditions && item.traditions.length > 0 && (
            <section className="culture-card bg-cream p-6 rounded-2xl border border-indigo/5 space-y-4">
              <h2 className="text-xl font-bold font-serif text-indigo border-b border-indigo/5 pb-2">Living Traditions & Customs</h2>
              <ul className="space-y-3">
                {item.traditions.map((trad, idx) => (
                  <li key={idx} className="flex gap-3 items-start">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-deepGreen/10 text-deepGreen text-xs font-bold">
                      {idx + 1}
                    </span>
                    <p className="text-xs text-indigo/80 leading-relaxed font-semibold">{trad}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Right 1 Column: Trivia & Inline Chat */}
        <div className="space-y-8">
          
          {/* Quick Facts Grid */}
          <section className="bg-indigo-900 text-cream p-6 rounded-2xl border border-indigo-light/20 shadow-md space-y-4">
            <h2 className="text-lg font-bold font-serif text-white flex items-center gap-2 border-b border-cream/10 pb-2">
              <Lightbulb className="h-5 w-5 text-gold" />
              Interesting Trivia
            </h2>
            <div className="space-y-4">
              {item.facts.map((fact, idx) => (
                <div key={idx} className="p-3 bg-cream/5 rounded-xl border border-cream/5 text-xs text-cream/80 leading-relaxed font-medium">
                  {fact}
                </div>
              ))}
            </div>
          </section>

          {/* Inline Conversational AI Guide */}
          <section className="culture-card bg-cream border border-indigo/10 rounded-2xl overflow-hidden shadow-lg flex flex-col h-[380px]">
            <div className="bg-terracotta text-cream p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-gold" />
                <h3 className="text-xs font-extrabold uppercase tracking-wider font-sans">Ask AI Heritage Guide</h3>
              </div>
              <MessageSquare className="h-4 w-4" />
            </div>

            {/* Chat Messages */}
            <div className="flex-grow overflow-y-auto p-4 space-y-3 text-xs scrollbar-thin">
              {messages.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] rounded-xl px-3 py-2 leading-relaxed ${
                    msg.sender === 'user' 
                      ? 'bg-terracotta text-cream rounded-tr-none' 
                      : 'bg-cream-dark/50 text-indigo rounded-tl-none border border-indigo/5'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {aiTyping && (
                <div className="flex justify-start">
                  <div className="bg-cream-dark/50 text-indigo/60 px-3 py-2 rounded-xl rounded-tl-none border border-indigo/5 flex gap-1">
                    <span className="w-1.5 h-1.5 bg-indigo/40 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-indigo/40 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-indigo/40 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSendChat} className="p-3 border-t border-indigo/5 flex gap-2">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="How was this constructed?..."
                className="flex-grow bg-cream-dark/30 border border-indigo/10 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-terracotta text-indigo"
              />
              <button 
                type="submit"
                className="h-8 w-8 shrink-0 flex items-center justify-center rounded-lg bg-terracotta hover:bg-terracotta-dark text-cream transition-colors"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </section>

          {/* Nearby / Recommended Highlights */}
          {nearby.length > 0 && (
            <section className="space-y-4">
              <h3 className="text-sm font-bold text-indigo uppercase tracking-wider border-b border-indigo/5 pb-1">Related Wonders</h3>
              <div className="space-y-3">
                {nearby.map(rel => (
                  <div
                    key={rel.id}
                    onClick={() => onSelectItem(rel.id)}
                    className="flex gap-3 bg-cream hover:bg-cream-dark/30 border border-indigo/5 rounded-xl p-2 cursor-pointer transition-colors"
                  >
                    <img src={rel.image_url} className="w-14 h-14 object-cover rounded-lg shrink-0" alt={rel.name} />
                    <div className="min-w-0 flex flex-col justify-center">
                      <span className="text-[8px] font-bold text-terracotta uppercase tracking-wider">{rel.category}</span>
                      <h4 className="font-serif text-xs font-bold text-indigo leading-tight truncate mt-0.5">{rel.name}</h4>
                      <p className="text-[9px] text-indigo/50 font-semibold">{rel.location}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

        </div>
      </div>

      {/* AI Storyteller Modal */}
      <StorytellerModal
        isOpen={storyModalOpen}
        onClose={() => setStoryModalOpen(false)}
        heritageName={item.name}
        historyContext={item.history}
      />

      {/* Cultural Translator Modal */}
      <TranslatorModal
        isOpen={transModalOpen}
        onClose={() => setTransModalOpen(false)}
        originalText={`${item.description}\n\n${item.history}`}
        heritageName={item.name}
      />
    </div>
  );
};

