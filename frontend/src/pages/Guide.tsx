import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send, Sparkles, User, RefreshCw, Compass, Shield } from 'lucide-react';
import { api } from '../services/api';
import { ChatMessage } from '../types';

interface GuideProps {
  initialContextId?: string | null;
  clearContextId?: () => void;
}

export const Guide: React.FC<GuideProps> = ({ initialContextId, clearContextId }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [contextItemName, setContextItemName] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Suggestion chips
  const suggestions = [
    { label: "🗺️ Plan a 3-day Karnataka itinerary", query: "Can you create a personalized 3-day cultural itinerary for visiting Karnataka heritage spots?" },
    { label: "🎭 Explain Kathakali makeup colors", query: "What do the different makeup colors in Kathakali classical dance represent?" },
    { label: "🍛 Tell me about Mysore Dosa recipe", query: "What is the traditional recipe and story behind Mysore Masala Dosa?" },
    { label: "🎨 How was Madhubani art created?", query: "How is Madhubani painting created and what natural pigments are used?" }
  ];

  // Set up initial greeting or context-based loading
  useEffect(() => {
    const setupChat = async () => {
      if (initialContextId) {
        const item = await api.getHeritageDetail(initialContextId);
        if (item) {
          setContextItemName(item.name);
          setMessages([
            {
              id: '1',
              sender: 'ai',
              text: `Greetings! I see you are exploring **${item.name}** (${item.category} in ${item.location}). I am ready to answer any questions you have about its history, architecture, local traditions, or hidden facts!`,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
          ]);
          return;
        }
      }

      // Default greeting
      setMessages([
        {
          id: '1',
          sender: 'ai',
          text: "Namaste! I am your VirasatSetu AI Guide. I am trained in Indian cultural history, monuments, crafts, classical arts, cuisine, and local folklore.\n\nAsk me about a specific site, ask for a travel itinerary, or query a traditional recipe. What would you like to explore?",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    };
    setupChat();
  }, [initialContextId]);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMessage: ChatMessage = {
      id: `MSG-${Date.now()}-U`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const responseText = await api.askAI(textToSend, initialContextId || undefined);
      const aiMessage: ChatMessage = {
        id: `MSG-${Date.now()}-AI`,
        sender: 'ai',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = {
        id: `MSG-${Date.now()}-ERR`,
        sender: 'ai',
        text: "I apologize, my connection to the cultural archives was briefly interrupted. Please try re-sending your question.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleClearContext = () => {
    if (clearContextId) {
      clearContextId();
      setContextItemName(null);
      setMessages(prev => [
        ...prev,
        {
          id: `MSG-${Date.now()}`,
          sender: 'ai',
          text: "Context cleared. I am now ready for general cultural questions!",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 h-[600px] flex flex-col justify-between border border-indigo/10 rounded-2xl bg-cream shadow-md overflow-hidden my-6">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-indigo/10 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-terracotta text-cream flex items-center justify-center shadow-md">
            <MessageSquare className="h-4.5 w-4.5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-indigo font-sans flex items-center gap-1.5">
              AI Heritage Guide
              <Sparkles className="h-3.5 w-3.5 text-gold fill-gold animate-bounce" />
            </h2>
            <p className="text-[10px] text-indigo/55 font-semibold">Conversational Cultural Expert</p>
          </div>
        </div>

        {/* Display Current Context Item */}
        {contextItemName && (
          <div className="flex items-center gap-2 bg-terracotta/10 border border-terracotta/20 rounded-lg px-2.5 py-1">
            <span className="text-[10px] text-terracotta font-bold">Focus: {contextItemName}</span>
            <button 
              onClick={handleClearContext}
              className="text-[9px] font-black text-indigo/50 hover:text-terracotta cursor-pointer uppercase"
            >
              Clear
            </button>
          </div>
        )}
      </div>

      {/* Messages Window */}
      <div className="flex-grow overflow-y-auto p-4 space-y-4 scrollbar-thin">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            {/* Avatar */}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs shadow-sm ${
              msg.sender === 'user' 
                ? 'bg-indigo text-cream' 
                : 'bg-terracotta text-cream'
            }`}>
              {msg.sender === 'user' ? <User className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}
            </div>

            {/* Bubble */}
            <div className="space-y-1 max-w-[75%]">
              <div className={`p-3.5 rounded-2xl text-xs leading-relaxed font-medium ${
                msg.sender === 'user'
                  ? 'bg-indigo text-cream rounded-tr-none'
                  : 'bg-cream-dark/50 text-indigo border border-indigo/5 rounded-tl-none whitespace-pre-line'
              }`}>
                {msg.text}
              </div>
              <p className={`text-[9px] text-indigo/40 font-semibold ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                {msg.timestamp}
              </p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex items-start gap-2.5">
            <div className="w-8 h-8 rounded-full bg-terracotta text-cream flex items-center justify-center text-xs animate-spin shrink-0">
              <RefreshCw className="h-3.5 w-3.5" />
            </div>
            <div className="bg-cream-dark/50 text-indigo/60 px-4 py-3 rounded-2xl rounded-tl-none border border-indigo/5 flex gap-1 items-center">
              <span className="w-1.5 h-1.5 bg-indigo/40 rounded-full animate-bounce" />
              <span className="w-1.5 h-1.5 bg-indigo/40 rounded-full animate-bounce [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 bg-indigo/40 rounded-full animate-bounce [animation-delay:0.4s]" />
              <span className="text-[10px] font-bold text-indigo/40 ml-1.5 font-sans uppercase">Consulting archives...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion Chips (Only show if dialogue is short or starting) */}
      {messages.length <= 2 && !loading && (
        <div className="p-3 border-t border-indigo/5 space-y-1.5 bg-cream-dark/10">
          <p className="text-[9px] font-bold text-indigo/40 uppercase tracking-wider px-1">Suggested Questions</p>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((sug, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(sug.query)}
                className="text-[10px] font-bold text-indigo/80 bg-cream border border-indigo/10 rounded-lg px-2.5 py-1.5 hover:border-terracotta hover:text-terracotta shadow-sm transition-all text-left"
              >
                {sug.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Chat Form Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(input);
        }}
        className="p-3 border-t border-indigo/10 flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question, request a travel itinerary, or explore folklore..."
          className="flex-grow bg-cream-dark/30 border border-indigo/10 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-terracotta text-indigo"
          disabled={loading}
        />
        <button
          type="submit"
          className="bg-terracotta hover:bg-terracotta-dark text-cream p-3 rounded-xl transition-all shadow-sm shrink-0"
          disabled={loading || !input.trim()}
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
};
