export interface TimelineEvent {
  year: string;
  event: string;
  details: string;
}

export type CulturalCategory = 
  | 'Architecture' 
  | 'Art' 
  | 'Crafts' 
  | 'Cuisine' 
  | 'Music' 
  | 'Dance' 
  | 'Clothing' 
  | 'Festivals' 
  | 'Languages' 
  | 'Folklore';

export interface HeritageItem {
  id: string;
  name: string;
  category: CulturalCategory;
  location: string;
  latitude: number;
  longitude: number;
  image_url: string;
  description: string;
  history: string;
  significance: string;
  traditions: string[];
  timeline: TimelineEvent[];
  facts: string[];
  created_at?: string;
  region?: string;
}

export interface CommunityStory {
  id: string;
  title: string;
  author: string;
  category: 'Recipe' | 'Local History' | 'Folk Story' | 'Family Tradition' | 'Festival Experience' | 'Folk Art' | 'Other';
  content: string;
  image_url?: string;
  region?: string;
  likes: number;
  created_at: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // 0-indexed
  explanation: string;
  category?: string;
  region?: string;
  difficulty?: 'Easy' | 'Medium' | 'Hard';
}

export interface QuizProfile {
  username: string;
  score: number;
  badges: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  suggestions?: string[];
}

export interface ScanResult {
  possibleIdentification: string;
  regionOrigin: string;
  culturalSignificance: string;
  historicalContext: string;
  relatedTraditions: string[];
  interestingFacts: string[];
  confidence: number; // 0-100 percentage
  artStyle?: string;
  architectureStyle?: string;
  craftType?: string;
  culturalSymbol?: string;
}

// Trip Planner Types
export interface ItineraryItem {
  placeName: string;
  estimatedTime: string;
  culturalExplanation: string;
  foodRecommendation?: string;
  traditionHighlight?: string;
  location?: string;
}

export interface ItineraryDay {
  dayNumber: number;
  title: string;
  items: ItineraryItem[];
}

export interface TripItinerary {
  destination: string;
  durationDays: number;
  days: ItineraryDay[];
  summary: string;
  budgetNotes: string;
}

export interface TripPlannerRequest {
  location: string;
  durationDays: number;
  interests: string[];
  budget: 'Budget' | 'Moderate' | 'Luxury';
  travelStyle: 'Solo' | 'Family' | 'Cultural Deep-Dive' | 'Group';
}

// AI Storyteller Types
export type AudienceType = 'Children' | 'Students' | 'Tourists' | 'General';
export type StoryStyle = 'Fairytale' | 'Historical Narrative' | 'Interactive Adventure' | 'Casual Travelogue';

export interface StoryRequest {
  heritageName: string;
  historyContext: string;
  audience: AudienceType;
  style: StoryStyle;
}

export interface StoryResponse {
  title: string;
  story: string;
  moralOrTakeaway: string;
}

// Cultural Translator Types
export interface TranslationRequest {
  text: string;
  targetLanguage: string;
  preserveContext: boolean;
}

export interface TranslationResponse {
  translatedText: string;
  culturalNotes: string[];
  languageName: string;
}

