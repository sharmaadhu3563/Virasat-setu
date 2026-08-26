import { HeritageItem, CommunityStory, QuizQuestion, QuizProfile, ChatMessage, ScanResult } from '../types';
import { SEED_HERITAGE_ITEMS } from '../data/seedData';

const API_BASE = '/api/v1';
const STORIES_KEY = 'virasatsetu_stories';
const QUIZ_KEY = 'virasatsetu_quiz_profile';

// Initial Mock Community Stories
const INITIAL_STORIES: CommunityStory[] = [
  {
    id: "STO-001",
    title: "My grandmother's 60-year-old Kanchipuram Saree",
    author: "Ravi Kumar",
    category: "Family Tradition",
    content: "For my sister's wedding, my mother gifted her a gorgeous red and gold Kanchipuram saree. It was originally woven in 1965 for my grandmother. The amazing thing is that the gold zari thread has not lost its shine at all after all these decades! It weighs almost 1.8 kgs and represents three generations of our family's celebrations.",
    region: "Tamil Nadu",
    likes: 24,
    created_at: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "STO-002",
    title: "The secret to authentic Mysore Masala Dosa",
    author: "Ananya Hegde",
    category: "Recipe",
    content: "Everyone loves masala dosa, but the secret of Mysore style is the spicy red garlic chutney smeared on the inside. My grandma taught me to make it with roasted chana dal, dry red chilies, garlic, and a pinch of tamarind. We cook it on a heavy cast-iron tawa greased with homemade white butter. Here is the recipe passed down in our family!",
    region: "Karnataka",
    likes: 42,
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "STO-003",
    title: "First time performing Dhunuchi Naach",
    author: "Sourav Bose",
    category: "Festival Experience",
    content: "During last year's Durga Puja, on Ashtami night, I finally gathered the courage to pick up a burning clay dhunuchi and dance to the deafening beats of the Dhak drums. The energy of the crowd and the smell of sal resin was intoxicating. Balancing the burning coconut husks while dancing was thrilling, and it made me feel deeply connected to my roots.",
    region: "West Bengal",
    likes: 56,
    created_at: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString()
  }
];

// Helper to check backend availability
async function checkBackendOnline(): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/`, { method: 'HEAD', signal: AbortSignal.timeout(1500) });
    return true;
  } catch (e) {
    return false;
  }
}

// LocalStorage helpers
function getLocalStories(): CommunityStory[] {
  const data = localStorage.getItem(STORIES_KEY);
  if (!data) {
    localStorage.setItem(STORIES_KEY, JSON.stringify(INITIAL_STORIES));
    return INITIAL_STORIES;
  }
  return JSON.parse(data);
}

function saveLocalStories(stories: CommunityStory[]) {
  localStorage.setItem(STORIES_KEY, JSON.stringify(stories));
}

function getLocalQuizProfile(): QuizProfile {
  const data = localStorage.getItem(QUIZ_KEY);
  if (!data) {
    const defaultProfile: QuizProfile = {
      username: "CultureExplorer",
      score: 0,
      badges: []
    };
    localStorage.setItem(QUIZ_KEY, JSON.stringify(defaultProfile));
    return defaultProfile;
  }
  return JSON.parse(data);
}

function saveLocalQuizProfile(profile: QuizProfile) {
  localStorage.setItem(QUIZ_KEY, JSON.stringify(profile));
}

// Client-side AI Chatbot simulation
function simulateAIChat(query: string, contextItem?: HeritageItem): string {
  const q = query.toLowerCase();
  
  if (contextItem) {
    // Answer using context heritage item details
    if (q.includes('history') || q.includes('old') || q.includes('when') || q.includes('built')) {
      return `Based on historical records, here is the history of ${contextItem.name}: ${contextItem.history}`;
    }
    if (q.includes('significance') || q.includes('important') || q.includes('why')) {
      return `The cultural significance of ${contextItem.name} lies in: ${contextItem.significance}`;
    }
    if (q.includes('fact') || q.includes('trivia') || q.includes('interesting')) {
      const randomFact = contextItem.facts[Math.floor(Math.random() * contextItem.facts.length)];
      return `Here is an interesting fact about ${contextItem.name}: ${randomFact}`;
    }
    if (q.includes('tradition') || q.includes('festival') || q.includes('practice')) {
      return `Related living traditions for ${contextItem.name} include: \n\n${contextItem.traditions.map(t => `• ${t}`).join('\n')}`;
    }
    return `Greetings! I am the VirasatSetu AI Guide. Regarding ${contextItem.name} located in ${contextItem.location}, it is classified under ${contextItem.category}. ${contextItem.description}\n\nYou can ask me about its history, cultural significance, related traditions, or interesting facts!`;
  }

  // General answers
  if (q.includes('hello') || q.includes('hi') || q.includes('hey')) {
    return "Namaste! Welcome to VirasatSetu AI Heritage Guide. I can tell you stories about heritage sites, explain ancient traditions, suggest custom itineraries, or answer cultural trivia. What would you like to explore today?";
  }
  if (q.includes('itinerary') || q.includes('trip') || q.includes('plan') || q.includes('visit')) {
    return "I would be happy to create a personalized cultural itinerary for you! Here is a recommended 3-day cultural tour of **Karnataka & Vijayanagara Heritage**:\n\n* **Day 1: Royal Legacy of Mysore** - Visit the Palace, explore local woodcrafts in Channapatna.\n* **Day 2: Ruins of Hampi** - Explore the stone chariot, Virupaksha temple, and watch a traditional dance show.\n* **Day 3: Temples of Belur and Halebidu** - Unveil the Hoysala stone carvings.\n\nWould you like me to customize this for a different state or duration?";
  }
  if (q.includes('food') || q.includes('cuisine') || q.includes('recipe') || q.includes('eat')) {
    return "India's culinary heritage is incredibly diverse! For example, **Hyderabadi Dum Biryani** is a synthesis of Mughal and Deccani cuisines, using the 'dum' slow-cooking method. Or the **Mysore Masala Dosa**, defined by its signature red garlic chutney and ghee. Do you have a specific dish or region you want to know about?";
  }
  if (q.includes('dance') || q.includes('kathakali') || q.includes('bharatanatyam')) {
    return "Classical dances are visual stories. **Kathakali** from Kerala is a dance-drama featuring elaborate makeup (paccha for heroes, chuvanna thadi for demons) and eyes reddened using chundakka seeds. **Bharatanatyam** from Tamil Nadu uses a complex set of 52 mudras (hand gestures) to convey spiritual themes. Which style details interest you?";
  }
  if (q.includes('art') || q.includes('paint') || q.includes('madhubani')) {
    return "Folk art like **Madhubani painting** (Mithila, Bihar) was traditionally painted on mud walls by women using natural pigments like turmeric and indigo. Similarly, **Warli painting** (Maharashtra) uses basic shapes—triangles, circles, and squares—to represent elements of nature. They are spectacular symbols of community heritage!";
  }

  // Default fallback matching seed items
  for (const item of SEED_HERITAGE_ITEMS) {
    if (q.includes(item.name.toLowerCase()) || q.includes(item.category.toLowerCase())) {
      return `I can tell you about **${item.name}** (${item.category} from ${item.location}). ${item.description}\n\nKey Fact: ${item.facts[0]}`;
    }
  }

  return "That is an intriguing question about our culture! While my database is continually growing, I can tell you that Indian heritage is built on the pillars of diversity, oral traditions, and craftsmanship. Try asking me about 'Hampi temples', 'Kathakali makeup', 'Phulkari embroidery', or a 'custom itinerary'!";
}

// Client-side AI Vision Simulation
function simulateAIVision(imageName: string): ScanResult {
  const name = imageName.toLowerCase();
  
  if (name.includes('taj') || name.includes('monument') || name.includes('white')) {
    return {
      possibleIdentification: "Taj Mahal (Miniature/Actual)",
      regionOrigin: "Agra, Uttar Pradesh, India",
      culturalSignificance: "One of the Seven Wonders of the World, representing the pinnacle of Mughal architecture and design, synthesizing Persian, Islamic, and Indian styles.",
      historicalContext: "Built by Emperor Shah Jahan in 1632 in memory of his beloved wife Mumtaz Mahal. Made of pure white Makrana marble and decorated with semi-precious stones inlaid in Pietra Dura style.",
      relatedTraditions: [
        "Pietra Dura marble inlay carving by local artisans in Agra.",
        "Taj Mahotsav celebration of arts and crafts every February."
      ],
      interestingFacts: [
        "The Taj Mahal is completely symmetrical, except for Shah Jahan's tomb, which lies off-center.",
        "It employs an optical illusion: as you move closer to the gate, the monument appears to shrink rather than grow."
      ],
      confidence: 96.5
    };
  }

  if (name.includes('toy') || name.includes('wood') || name.includes('horse') || name.includes('color')) {
    return {
      possibleIdentification: "Channapatna Lacquerware Toy",
      regionOrigin: "Channapatna, Ramanagara, Karnataka",
      culturalSignificance: "Traditional hand-turned wooden toys representing a 200-year-old craft heritage, known for eco-friendliness, organic materials, and safety for children.",
      historicalContext: "Introduced under the patronage of Tipu Sultan in the late 18th century, who brought Persian artisans to train local woodworkers. Later modernized with Japanese lathe turnery.",
      relatedTraditions: [
        "Dussera doll arrangements (Gombe Habba) displayed in South Indian homes.",
        "Lathe wood-turners cooperative societies passing skills through apprenticeships."
      ],
      interestingFacts: [
        "The toys are colored using organic vegetable dyes like turmeric, indigo, and kumkum.",
        "The glossy finish is created using screw-pine leaves, which polish the wood purely through friction-generated heat."
      ],
      confidence: 89.2
    };
  }

  if (name.includes('painting') || name.includes('canvas') || name.includes('art') || name.includes('madhubani')) {
    return {
      possibleIdentification: "Madhubani (Mithila) Painting",
      regionOrigin: "Mithila region, Bihar, India",
      culturalSignificance: "Traditional folk art practiced by women to paint domestic walls with devotional and geometric themes, now adapted to canvas and paper.",
      historicalContext: "Legend says it originated during the wedding of Lord Rama and Sita, when King Janaka commissioned artists to paint the town. Discovered by modern collectors in the 1930s.",
      relatedTraditions: [
        "Ritual wall painting (Bhitti Chitra) in bride chambers (Kohbar Ghar).",
        "Natural pigments creation from crushed flowers, soot, and plants."
      ],
      interestingFacts: [
        "Madhubani paintings leave absolutely no empty spaces; spaces are filled with birds, leaves, and geometric borders.",
        "In Bihar, painters colored trees with Madhubani art to successfully deter contractors from cutting them down."
      ],
      confidence: 92.4
    };
  }

  if (name.includes('saree') || name.includes('fabric') || name.includes('silk') || name.includes('clothing')) {
    return {
      possibleIdentification: "Kanchipuram Silk Fabric",
      regionOrigin: "Kanchipuram, Tamil Nadu, India",
      culturalSignificance: "A luxurious hand-woven silk textile representing status, marital auspiciousness, and classic South Indian handloom mastery.",
      historicalContext: "Woven by the descendants of Devanga and Saligar weavers who migrated from Andhra Pradesh under the Vijayanagara Empire. Features borders depicting mythological themes.",
      relatedTraditions: [
        "Bridal gifting and worship ceremonies.",
        "Traditional Korvai interlocking border-weaving technique."
      ],
      interestingFacts: [
        "Three individual silk threads are twisted together with real gold and silver zari to make a genuine Kanchipuram saree.",
        "The border and pallu are woven separately and stitched to the main body in a zig-zag lock that never rips."
      ],
      confidence: 85.0
    };
  }

  // Default fallback / generic cultural object identification
  return {
    possibleIdentification: "Traditional Indian Handicraft / Motif",
    regionOrigin: "India (Generalized Region)",
    culturalSignificance: "A handmade item highlighting localized skills, local materials, and traditional motifs reflecting community heritage.",
    historicalContext: "Crafted by rural artisans whose lineage and methods are passed orally across generations, adapting to local flora/fauna and cultural narratives.",
    relatedTraditions: [
      "Rural artisan trade fairs (Melas) and cultural cottage industry markets."
    ],
    interestingFacts: [
      "Traditional Indian crafts are circular, utilizing recycled metals, clay, timber, or local grass.",
      "Most designs incorporate geometric and nature elements like lotus flowers, mangoes (Kalka), or peacocks."
    ],
    confidence: 62.0
  };
}

// Client-side dynamic Quiz Question generator
function generateMockQuiz(category?: string): QuizQuestion[] {
  const allQuestions: QuizQuestion[] = [
    {
      id: "Q-001",
      question: "Which monument is famous for its 56 musical pillars that emit musical notes when tapped?",
      options: ["Konark Sun Temple", "Vittala Temple, Hampi", "Taj Mahal", "Ajanta Caves"],
      correctAnswer: 1,
      explanation: "The Vittala Temple in Hampi contains 56 musical pillars, also known as SA-RE-GA-MA pillars, which emit musical notes when tapped gently.",
      category: "Architecture",
      region: "Karnataka"
    },
    {
      id: "Q-002",
      question: "Which traditional folk painting style from Maharashtra uses only white paint made of rice paste on mud walls?",
      options: ["Madhubani Art", "Warli Art", "Pattachitra", "Kalamkari"],
      correctAnswer: 1,
      explanation: "Warli art utilizes basic geometric shapes (circle, triangle, square) painted in white rice paste on cow-dung and clay backgrounds.",
      category: "Art",
      region: "Maharashtra"
    },
    {
      id: "Q-003",
      question: "What natural friction material is used to polish Channapatna wooden toys to give them a glossy look?",
      options: ["Sandpaper", "Screw-pine leaves", "Beeswax", "Coconut husk"],
      correctAnswer: 1,
      explanation: "Screw-pine (Pandanus) leaves are rubbed against the spinning wooden toy on the lathe. The friction-generated heat melts the applied lacquer, creating a glossy finish.",
      category: "Crafts",
      region: "Karnataka"
    },
    {
      id: "Q-004",
      question: "How is the raw meat and rice cooked in a traditional Hyderabadi Dum Biryani pot?",
      options: ["By boiling them in water", "By frying them in ghee first", "Slowly under steam in a dough-sealed pot", "Baking them in a clay oven"],
      correctAnswer: 2,
      explanation: "The cooking method is 'Dum', where marinated meat and rice are layered in a pot sealed with wheat dough, cooking slowly in their own juices under high-pressure steam.",
      category: "Cuisine",
      region: "Telangana"
    },
    {
      id: "Q-005",
      question: "Which Keralan classical dance-drama features green makeup ('Paccha') for noble heroes?",
      options: ["Bharatanatyam", "Kathakali", "Mohiniyattam", "Odissi"],
      correctAnswer: 1,
      explanation: "In Kathakali, characters wear green makeup (Paccha) to represent virtuous kings, gods, and heroes like Krishna, Arjuna, and Rama.",
      category: "Dance",
      region: "Kerala"
    },
    {
      id: "Q-006",
      question: "Who is the legendary ancient grammarian who codified Sanskrit syntax in his treatise 'Astadhyayi'?",
      options: ["Panini", "Kalidasa", "Chanakya", "Valmiki"],
      correctAnswer: 0,
      explanation: "Panini codified Sanskrit around 500 BCE in the Astadhyayi, using 3,959 algebraic-like rules that set standard classical grammar.",
      category: "Languages",
      region: "Ancient India"
    },
    {
      id: "Q-007",
      question: "Which compilation of animal fables was written by Vishnu Sharma to teach wisdom to three foolish princes?",
      options: ["Jataka Tales", "Panchatantra", "Hitopadesha", "Akbar-Birbal Stories"],
      correctAnswer: 1,
      explanation: "The Panchatantra ('Five Treatises') is a compilation of animal fables written by Vishnu Sharma around 300 BCE as a guide to practical life conduct.",
      category: "Folklore",
      region: "Bihar"
    },
    {
      id: "Q-008",
      question: "Durga Puja, recently inscribed on UNESCO's Intangible Cultural Heritage list, is celebrated with the greatest grandeur in which city?",
      options: ["Mumbai", "Chennai", "Kolkata", "Patna"],
      correctAnswer: 2,
      explanation: "Durga Puja in Kolkata is world-famous for its massive artistic pandals, clay idols, and street carnivals, earning it a UNESCO Intangible Heritage inscription in 2021.",
      category: "Festivals",
      region: "West Bengal"
    },
    {
      id: "Q-009",
      question: "What unique stitch technique is used to interlock the contrasting border and body of a Kanchipuram saree?",
      options: ["Kantha stitch", "Korvai interlocking", "Zardozi work", "Phulkari darning"],
      correctAnswer: 1,
      explanation: "The Korvai technique involves weaving the body and the border separately, and then joining them using a strong zig-zag interlocking pattern.",
      category: "Clothing",
      region: "Tamil Nadu"
    },
    {
      id: "Q-010",
      question: "In Phulkari embroidery of Punjab, from which side of the cloth does the artisan perform the darning stitch?",
      options: ["From the front side", "From the reverse side", "Along the edges only", "Using a sewing machine"],
      correctAnswer: 1,
      explanation: "Phulkari is embroidered entirely from the reverse side of coarse cotton cloth, counting threads manually to create the design on the front.",
      category: "Clothing",
      region: "Punjab"
    }
  ];

  if (category) {
    return allQuestions.filter(q => q.category === category);
  }
  return allQuestions.sort(() => 0.5 - Math.random()).slice(0, 5); // 5 random questions
}

export const api = {
  // Heritage Items API
  async getHeritageItems(search?: string, category?: string): Promise<HeritageItem[]> {
    const isOnline = await checkBackendOnline();
    if (isOnline) {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (category) params.append('category', category);
      try {
        const res = await fetch(`${API_BASE}/heritage?${params.toString()}`);
        if (res.ok) return res.json();
      } catch (e) {
        console.warn("Backend error, falling back to local seed data", e);
      }
    }
    
    // Standalone fallback
    let items = [...SEED_HERITAGE_ITEMS];
    if (search) {
      const query = search.toLowerCase();
      items = items.filter(item => 
        item.name.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
      );
    }
    if (category && category !== 'All') {
      items = items.filter(item => item.category.toLowerCase() === category.toLowerCase());
    }
    return items;
  },

  async getHeritageDetail(id: string): Promise<HeritageItem | null> {
    const isOnline = await checkBackendOnline();
    if (isOnline) {
      try {
        const res = await fetch(`${API_BASE}/heritage/${id}`);
        if (res.ok) return res.json();
      } catch (e) {
        console.warn("Backend error, falling back to local detail lookup", e);
      }
    }
    
    // Standalone fallback
    const matched = SEED_HERITAGE_ITEMS.find(item => item.id === id);
    return matched || null;
  },

  // Community Stories API
  async getStories(): Promise<CommunityStory[]> {
    const isOnline = await checkBackendOnline();
    if (isOnline) {
      try {
        const res = await fetch(`${API_BASE}/stories`);
        if (res.ok) return res.json();
      } catch (e) {
        console.warn("Backend error, loading local stories", e);
      }
    }
    return getLocalStories();
  },

  async submitStory(story: Omit<CommunityStory, 'id' | 'likes' | 'created_at'>): Promise<CommunityStory> {
    const newStory: CommunityStory = {
      ...story,
      id: `STO-${Date.now().toString().slice(-6)}`,
      likes: 0,
      created_at: new Date().toISOString()
    };

    const isOnline = await checkBackendOnline();
    if (isOnline) {
      try {
        const res = await fetch(`${API_BASE}/stories`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(story)
        });
        if (res.ok) return res.json();
      } catch (e) {
        console.warn("Backend submit failed, running local submission", e);
      }
    }

    // Save in LocalStorage
    const currentStories = getLocalStories();
    currentStories.unshift(newStory);
    saveLocalStories(currentStories);
    return newStory;
  },

  async likeStory(id: string): Promise<number> {
    const isOnline = await checkBackendOnline();
    if (isOnline) {
      try {
        const res = await fetch(`${API_BASE}/stories/${id}/like`, { method: 'POST' });
        if (res.ok) {
          const data = await res.json();
          return data.likes;
        }
      } catch (e) {
        console.warn("Backend like failed, liking locally", e);
      }
    }

    const currentStories = getLocalStories();
    const match = currentStories.find(s => s.id === id);
    if (match) {
      match.likes += 1;
      saveLocalStories(currentStories);
      return match.likes;
    }
    return 0;
  },

  // Conversational AI Assistant API
  async askAI(query: string, contextHeritageId?: string): Promise<string> {
    const isOnline = await checkBackendOnline();
    if (isOnline) {
      try {
        const res = await fetch(`${API_BASE}/ai/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query, context_id: contextHeritageId })
        });
        if (res.ok) {
          const data = await res.json();
          return data.response;
        }
      } catch (e) {
        console.warn("Backend AI chat failed, running simulation", e);
      }
    }

    // Fallback Simulation
    let contextItem: HeritageItem | undefined;
    if (contextHeritageId) {
      contextItem = SEED_HERITAGE_ITEMS.find(item => item.id === contextHeritageId);
    }
    
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(simulateAIChat(query, contextItem));
      }, 600); // simulate 600ms latency
    });
  },

  // AI Vision Object Scanner API
  async scanObject(base64Image: string, imageName: string): Promise<ScanResult> {
    const isOnline = await checkBackendOnline();
    if (isOnline) {
      try {
        const res = await fetch(`${API_BASE}/ai/scan`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ image_base64: base64Image, filename: imageName })
        });
        if (res.ok) return res.json();
      } catch (e) {
        console.warn("Backend vision scan failed, running simulation", e);
      }
    }

    // Fallback Simulation
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(simulateAIVision(imageName));
      }, 1500); // simulate network + vision model inference latency (1.5s)
    });
  },

  // Quiz Engine API
  async getQuizQuestions(category?: string): Promise<QuizQuestion[]> {
    const isOnline = await checkBackendOnline();
    if (isOnline) {
      try {
        const params = new URLSearchParams();
        if (category) params.append('category', category);
        const res = await fetch(`${API_BASE}/quiz/questions?${params.toString()}`);
        if (res.ok) return res.json();
      } catch (e) {
        console.warn("Backend quiz failed, generating locally", e);
      }
    }
    return generateMockQuiz(category);
  },

  async getQuizProfile(): Promise<QuizProfile> {
    return getLocalQuizProfile();
  },

  async submitQuizScore(scoreEarned: number, categoryFinished?: string): Promise<{ profile: QuizProfile; newBadges: string[] }> {
    const profile = getLocalQuizProfile();
    profile.score += scoreEarned;

    const newBadges: string[] = [];
    
    // Badge logic
    if (profile.score >= 50 && !profile.badges.includes("Heritage Explorer")) {
      profile.badges.push("Heritage Explorer");
      newBadges.push("Heritage Explorer");
    }
    if (profile.score >= 120 && !profile.badges.includes("Culture Keeper")) {
      profile.badges.push("Culture Keeper");
      newBadges.push("Culture Keeper");
    }
    if (profile.score >= 200 && !profile.badges.includes("Art Enthusiast")) {
      profile.badges.push("Art Enthusiast");
      newBadges.push("Art Enthusiast");
    }
    if (profile.score >= 350 && !profile.badges.includes("Heritage Guardian")) {
      profile.badges.push("Heritage Guardian");
      newBadges.push("Heritage Guardian");
    }

    saveLocalQuizProfile(profile);

    const isOnline = await checkBackendOnline();
    if (isOnline) {
      try {
        await fetch(`${API_BASE}/quiz/submit`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ score: scoreEarned, badges: profile.badges })
        });
      } catch (e) {
        console.warn("Backend quiz submit failed, sync deferred", e);
      }
    }

    return { profile, newBadges };
  },

  // AI Trip Planner API
  async generateItinerary(req: TripPlannerRequest): Promise<TripItinerary> {
    const isOnline = await checkBackendOnline();
    if (isOnline) {
      try {
        const res = await fetch(`${API_BASE}/ai/itinerary`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(req)
        });
        if (res.ok) return res.json();
      } catch (e) {
        console.warn("Backend itinerary failed, generating local fallback", e);
      }
    }

    // Local simulation fallback
    return new Promise((resolve) => {
      setTimeout(() => {
        const interestsStr = req.interests.length > 0 ? req.interests.join(", ") : "Heritage & Architecture";
        const days = [];
        for (let d = 1; d <= Math.min(req.durationDays, 7); d++) {
          days.push({
            dayNumber: d,
            title: `Day ${d}: Exploring ${interestsStr} in ${req.location}`,
            items: [
              {
                placeName: d === 1 ? `Historic Monument Hub of ${req.location}` : `Artisan Craft Village near ${req.location}`,
                estimatedTime: "9:00 AM - 1:00 PM",
                culturalExplanation: `Discover ancient architecture, stone carvings, and traditional craftsmanship unique to ${req.location}.`,
                foodRecommendation: `Local traditional dish (e.g. Masala Dosa, Thali, or Biryani)`,
                traditionHighlight: "Live artisan weaving or ceremonial morning music",
                location: req.location
              },
              {
                placeName: d === 1 ? `${req.location} Heritage Museum & Bazaar` : `Scenic Royal Garden & Sunset Point`,
                estimatedTime: "2:30 PM - 6:00 PM",
                culturalExplanation: `Experience historical relics, regional folk arts, and community markets.`,
                foodRecommendation: `Regional tea & authentic local dessert sampler`,
                traditionHighlight: "Folk puppet dance or evening prayer ritual",
                location: req.location
              }
            ]
          });
        }
        resolve({
          destination: req.location,
          durationDays: req.durationDays,
          days,
          summary: `A customized ${req.durationDays}-day cultural itinerary in ${req.location} highlighting ${interestsStr} for ${req.travelStyle} travelers.`,
          budgetNotes: `Curated for a ${req.budget} budget level with verified local recommendations.`
        });
      }, 1000);
    });
  },

  // AI Storyteller API
  async generateStory(req: StoryRequest): Promise<StoryResponse> {
    const isOnline = await checkBackendOnline();
    if (isOnline) {
      try {
        const res = await fetch(`${API_BASE}/ai/story`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(req)
        });
        if (res.ok) return res.json();
      } catch (e) {
        console.warn("Backend story failed, generating local fallback", e);
      }
    }

    return new Promise((resolve) => {
      setTimeout(() => {
        let body = "";
        let moral = "";
        if (req.audience === 'Children') {
          body = `Once upon a time in a magical place, there stood **${req.heritageName}**! Artisans worked together with bright natural colors and sturdy stone. Every evening, when the sun set, legendary stories came to life!`;
          moral = "Great things are built with teamwork, patience, and love for nature.";
        } else if (req.audience === 'Students') {
          body = `Step back in time to the historical era of **${req.heritageName}**. Records reveal: ${req.historyContext.slice(0, 250)}...\n\nFor young scholars, this site stands as a living textbook of architectural innovation and socio-cultural evolution.`;
          moral = "History is not just dates; it is the story of human creativity.";
        } else {
          body = `Imagine standing before the breathtaking gates of **${req.heritageName}**. The breeze carries whispers of ancient royalty and master weavers. Every stone tells a secret story of courage and art!`;
          moral = "Exploring heritage expands our understanding of humanity.";
        }
        resolve({
          title: `The Story of ${req.heritageName}`,
          story: body,
          moralOrTakeaway: moral
        });
      }, 700);
    });
  },

  // Cultural Translator API
  async translateCulture(req: TranslationRequest): Promise<TranslationResponse> {
    const isOnline = await checkBackendOnline();
    if (isOnline) {
      try {
        const res = await fetch(`${API_BASE}/ai/translate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(req)
        });
        if (res.ok) return res.json();
      } catch (e) {
        console.warn("Backend translate failed, generating local fallback", e);
      }
    }

    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          translatedText: `[${req.targetLanguage} Translation]\n${req.text}`,
          culturalNotes: [
            `Preserved traditional terms and historical titles in ${req.targetLanguage}.`,
            "Annotated for accurate cultural context."
          ],
          languageName: req.targetLanguage
        });
      }, 500);
    });
  },

  // Favorites & Search History State
  getFavorites(): string[] {
    const data = localStorage.getItem('virasatsetu_favorites');
    return data ? JSON.parse(data) : [];
  },

  toggleFavorite(id: string): string[] {
    const current = this.getFavorites();
    const index = current.indexOf(id);
    let updated: string[];
    if (index >= 0) {
      updated = current.filter(x => x !== id);
    } else {
      updated = [...current, id];
    }
    localStorage.setItem('virasatsetu_favorites', JSON.stringify(updated));
    return updated;
  },

  getSearchHistory(): string[] {
    const data = localStorage.getItem('virasatsetu_search_history');
    return data ? JSON.parse(data) : [];
  },

  addSearchHistory(term: string): string[] {
    if (!term.trim()) return this.getSearchHistory();
    const current = this.getSearchHistory().filter(x => x.toLowerCase() !== term.toLowerCase());
    current.unshift(term.trim());
    const trimmed = current.slice(0, 10);
    localStorage.setItem('virasatsetu_search_history', JSON.stringify(trimmed));
    return trimmed;
  }
};

