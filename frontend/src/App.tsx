import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Explore } from './pages/Explore';
import { Detail } from './pages/Detail';
import { Library } from './pages/Library';
import { Guide } from './pages/Guide';
import { Scan } from './pages/Scan';
import { Stories } from './pages/Stories';
import { Quiz } from './pages/Quiz';
import { TripPlannerPage } from './pages/TripPlannerPage';
import { PresentationModal } from './components/PresentationModal';
import { WowMomentModal } from './components/WowMomentModal';
import { api } from './services/api';
import { HeritageItem, CommunityStory } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [aiGuideContextId, setAiGuideContextId] = useState<string | null>(null);
  const [quizTrigger, setQuizTrigger] = useState<number>(0);
  
  // Modals
  const [pitchModalOpen, setPitchModalOpen] = useState<boolean>(false);
  const [wowModalOpen, setWowModalOpen] = useState<boolean>(false);

  // Data lists
  const [heritageItems, setHeritageItems] = useState<HeritageItem[]>([]);
  const [featuredItems, setFeaturedItems] = useState<HeritageItem[]>([]);
  const [recentStories, setRecentStories] = useState<CommunityStory[]>([]);

  // Load initial data
  useEffect(() => {
    const loadData = async () => {
      try {
        const allItems = await api.getHeritageItems();
        setHeritageItems(allItems);
        
        // Take 3 items for home features
        const featured = allItems.filter(x => ['HER-001', 'HER-002', 'HER-003'].includes(x.id));
        setFeaturedItems(featured.length > 0 ? featured : allItems.slice(0, 3));

        const allStories = await api.getStories();
        setRecentStories(allStories.slice(0, 3));
      } catch (e) {
        console.error("Failed to load initial seed data", e);
      }
    };
    loadData();
  }, [activeTab]);

  const handleSelectItem = (id: string) => {
    setSelectedItemId(id);
    setActiveTab('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAskAIContext = (id: string) => {
    setAiGuideContextId(id);
    setActiveTab('guide');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearContextId = () => {
    setAiGuideContextId(null);
  };

  const handleScoreUpdated = () => {
    setQuizTrigger(prev => prev + 1);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <Home
            setActiveTab={setActiveTab}
            featuredItems={featuredItems}
            recentStories={recentStories}
            onSelectItem={handleSelectItem}
          />
        );
      case 'explore':
        return (
          <Explore
            items={heritageItems}
            onSelectItem={handleSelectItem}
            onAskAIContext={handleAskAIContext}
          />
        );
      case 'detail':
        return selectedItemId ? (
          <Detail
            itemId={selectedItemId}
            onBack={() => {
              setSelectedItemId(null);
              setActiveTab('explore');
            }}
            onSelectItem={handleSelectItem}
          />
        ) : (
          <Explore
            items={heritageItems}
            onSelectItem={handleSelectItem}
            onAskAIContext={handleAskAIContext}
          />
        );
      case 'library':
        return (
          <Library
            items={heritageItems}
            onSelectItem={handleSelectItem}
          />
        );
      case 'planner':
        return <TripPlannerPage />;
      case 'guide':
        return (
          <Guide
            initialContextId={aiGuideContextId}
            clearContextId={handleClearContextId}
          />
        );
      case 'scan':
        return <Scan />;
      case 'stories':
        return <Stories />;
      case 'quiz':
        return <Quiz onScoreUpdated={handleScoreUpdated} />;
      default:
        return (
          <Home
            setActiveTab={setActiveTab}
            featuredItems={featuredItems}
            recentStories={recentStories}
            onSelectItem={handleSelectItem}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-cream flex flex-col font-sans selection:bg-terracotta/20 selection:text-terracotta">
      {/* Decorative Traditional Border Accent Line */}
      <div className="w-full h-1 bg-gradient-to-r from-terracotta via-gold to-deepGreen" />
      
      {/* Navigation */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab !== 'detail') setSelectedItemId(null);
        }} 
        quizTrigger={quizTrigger} 
        onOpenPitch={() => setPitchModalOpen(true)}
        onOpenWow={() => setWowModalOpen(true)}
      />

      {/* Main Page Panel */}
      <main className="flex-grow">
        {renderContent()}
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals */}
      <PresentationModal
        isOpen={pitchModalOpen}
        onClose={() => setPitchModalOpen(false)}
      />

      <WowMomentModal
        isOpen={wowModalOpen}
        onClose={() => setWowModalOpen(false)}
        onNavigateDetail={handleSelectItem}
      />
    </div>
  );
};

export default App;

