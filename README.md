# HeritageLens — AI-Powered Cultural Heritage Platform

HeritageLens is a modern, full-stack web platform designed for discovering, understanding, and preserving cultural heritage. Built with a traditional Indian aesthetic (Terracotta `#C85A32`, Cream `#FBF7EE`, Indigo `#1E293B`, Deep Green `#1B4332`, Subtle Gold `#D4AF37`) combined with modern SaaS UI principles, interactive GIS mapping, and AI features.

> **Tagline**: *"Discover the stories that built us."*  
> **Core Concept**: `Explore → Understand → Interact → Preserve`

---

## 🌟 Platform Core Features

### Phase 1 — Architecture & MVP Foundation
1. **Interactive Home Page**:
   - Hero section with tagline ("Discover the stories that built us")
   - Featured cultural highlights (Taj Mahal, Hampi, Madhubani Art, etc.)
   - 10 Cultural Categories grid (Architecture, Art, Crafts, Cuisine, Music, Dance, Clothing, Festivals, Languages, Folklore)
   - Live platform statistics counter (Mapped sites, traditions, community stories)
   - Community stories preview & call to action

2. **Explore Heritage (Interactive Map & Search)**:
   - Leaflet interactive map with custom location pins
   - Popup cards containing: Name, Location, Category, Historical background, Cultural significance, Living traditions, and "Ask AI" trigger button
   - Multi-parameter filtering: State/region search and category filters

3. **Heritage Detail Page**:
   - Large visual hero banner with category tag & location
   - Historical background & Cultural significance breakdown
   - Milestone timeline of historical events
   - Living traditions & customs
   - Interesting trivia cards
   - Bookmark / Favorite toggle (localStorage state)
   - Integrated AI Storyteller & Cultural Translator modals

4. **Culture Library**:
   - Categorized catalog spanning all 10 cultural domains
   - Search bar and entity detail cards

5. **Community Stories**:
   - Submit local family traditions, recipes, folk stories, old photos, festival experiences, and local history
   - Interactive likes counter, category filters, and card grid

6. **Gamification & Badges**:
   - Interactive heritage quizzes with difficulty levels (Easy / Medium / Hard)
   - Points accumulation & unlocked badges (`Heritage Explorer`, `Culture Keeper`, `Art Enthusiast`, `Heritage Guardian`)

---

### Phase 2 — AI Product Features
1. **AI Heritage Guide (Conversational Assistant)**:
   - Dynamic context-aware AI chat assistant
   - Quick prompt shortcuts ("Why is this place important?", "Tell me its history like a story", "What should I notice when visiting?", "What traditions are connected to it?")
   - Focus context chip when launched from specific heritage items

2. **Personalized Heritage Trip Planner**:
   - User inputs: Destination, Available time (1 to 7 days), Cultural interests, Budget level, Travel preference
   - Generates day-by-day itinerary: Places, suggested order, estimated time, cultural explanation, food recommendations, and living tradition highlights

3. **AI Image / Object Scanner**:
   - Upload image or select sample presets (Taj Mahal model, Channapatna wooden toy, Madhubani canvas, Kanchipuram silk)
   - Multi-modal vision analysis: Object identification, region of origin, historical context, cultural significance, related traditions, and interesting facts
   - **Explicit Confidence Guardrail**: Displays clear confidence ratings (e.g. High Confidence vs. Uncertainty Warning for scores under 75%) to prevent hallucinated historical facts

4. **AI Cultural Storyteller**:
   - Adapts factual heritage history into custom stories
   - Audience selection: Children (Fun & Imaginative), Students (Educational), Tourists (Captivating), General Readers
   - Tone selection: Magical Fairytale, Historical Epic, Interactive Quest, Casual Travelogue

5. **Cultural Translator**:
   - Translates cultural descriptions into regional/local languages (Hindi, Tamil, Bengali, Telugu, Kannada, Malayalam, Marathi, Gujarati, Spanish, French, German)
   - Preserves cultural terminology with contextual annotations

---

### Phase 3 — UI/UX Polish & Hackathon Presentation Readiness
1. **Flagship AI "Wow Moment" Demo Flow**:
   - One-click interactive showcase: `Upload Image → AI Identifies Object → Explains Origin → Tells Story → Recommends Related Heritage → Mini Cultural Itinerary`
2. **Hackathon Pitch Deck Modal**:
   - Interactive slide deck embedded in navbar (`Problem → Solution → Technology → AI Innovation → Social/Cultural Impact → Future Vision`)
3. **Dual-Engine Architecture**:
   - Full FastAPI Python backend with Gemini AI integration
   - Zero-dependency client-side offline fallback engine ensures 100% reliability during hackathon live demos even without internet or API keys!

---

## 📁 Repository Structure

```
Lab/
├── backend/
│   ├── app/
│   │   ├── main.py                     # FastAPI Application Entrypoint & CORS
│   │   ├── config.py                   # App Configuration & Settings
│   │   ├── database.py                 # SQLAlchemy Database Engine
│   │   ├── models.py                   # Data Models (HeritageItem, CommunityStory, Quiz, User)
│   │   ├── schemas.py                  # Pydantic Request/Response Schemas
│   │   ├── routers/
│   │   │   ├── heritage.py             # Heritage Sites CRUD API
│   │   │   ├── stories.py              # Community Stories API & Likes
│   │   │   ├── quiz.py                 # Quiz Engine API
│   │   │   └── ai.py                   # AI Services: Chat, Scan, Itinerary, Story, Translate
│   │   └── services/
│   │       ├── ai_service.py           # Gemini API Integration & Fallback Engine
│   │       └── seed.py                 # Database Seed Script (21+ Cultural Entries)
│   ├── requirements.txt
│   └── verify.py                       # Python Codebase Syntax Verification
├── frontend/
│   ├── index.html                      # HTML Entrypoint with Leaflet & Google Fonts
│   ├── package.json
│   ├── tailwind.config.js              # Custom Terracotta & Cultural Palette Theme
│   ├── src/
│   │   ├── main.tsx
│   │   ├── App.tsx                     # Main Router & Modal State Manager
│   │   ├── types.ts                    # TypeScript Interfaces & Types
│   │   ├── index.css                   # Custom Glassmorphism & Animations
│   │   ├── data/
│   │   │   └── seedData.ts             # 21 Detailed Heritage Entries across 10 Categories
│   │   ├── services/
│   │   │   └── api.ts                  # Unified API Client (Backend + Offline Simulator)
│   │   ├── components/
│   │   │   ├── Navbar.tsx              # Responsive Navigation & Action Triggers
│   │   │   ├── Footer.tsx              # Brand Footer
│   │   │   ├── MapComponent.tsx        # Leaflet Interactive Map Component
│   │   │   ├── StorytellerModal.tsx    # AI Storyteller Modal
│   │   │   ├── TranslatorModal.tsx     # Cultural Translator Modal
│   │   │   ├── PresentationModal.tsx   # Hackathon Pitch Deck
│   │   │   └── WowMomentModal.tsx      # Flagship AI Demo Showcase Flow
│   │   └── pages/
│   │       ├── Home.tsx                # Hero, Categories, Featured, Live Stats
│   │       ├── Explore.tsx             # Interactive Map, Search, Filters
│   │       ├── Detail.tsx              # Comprehensive Heritage Detail Page
│   │       ├── Library.tsx             # Culture Library by Domain
│   │       ├── Guide.tsx               # AI Conversational Assistant
│   │       ├── Scan.tsx                # AI Image Scanner with Confidence Guardrails
│   │       ├── Stories.tsx             # Community Story Submissions & Grid
│   │       ├── Quiz.tsx                # Gamification Quizzes, Points & Badges
│   │       └── TripPlannerPage.tsx     # Personalized AI Trip Planner
│   └── vite.config.ts
└── index.html                          # Root redirect to frontend
```

---

## 🚀 Running the Project

### Frontend Development Server
```bash
cd frontend
npm install
npm run dev
```

### Backend Python API Server
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
