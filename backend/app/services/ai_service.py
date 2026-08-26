import os
import random
import time
from typing import Optional, List, Dict, Any

# Local Rule-Based Chat Assistant Simulation (same as frontend fallback to maintain parity)
def simulate_ai_chat(query: str, context_item: Optional[Dict[str, Any]] = None) -> str:
    q = query.lower()
    
    if context_item:
        if any(x in q for x in ['history', 'old', 'when', 'built', 'constructed']):
            return f"According to historical archives, {context_item['name']} has a rich history: {context_item['history']}"
        if any(x in q for x in ['significance', 'important', 'why', 'meaning']):
            return f"The deep cultural significance of {context_item['name']} is: {context_item['significance']}"
        if any(x in q for x in ['fact', 'trivia', 'interesting', 'secret']):
            facts = context_item.get('facts', ["It is a marvelous wonder of heritage."])
            return f"Here is an interesting fact about {context_item['name']}: {random.choice(facts)}"
        if any(x in q for x in ['tradition', 'festival', 'practice', 'custom']):
            trads = "\n".join([f"• {t}" for t in context_item.get('traditions', [])])
            return f"Living traditions related to {context_item['name']} include:\n\n{trads}"
        return (
            f"Greetings! I am the VirasatSetu AI Guide. Regarding {context_item['name']} (located in {context_item['location']}), "
            f"it represents a spectacular monument of {context_item['category']}. {context_item['description']}\n\n"
            f"Ask me about its historical timeline, cultural importance, or some interesting trivia!"
        )

    # General Conversations
    if any(x in q for x in ['hello', 'hi', 'hey', 'namaste']):
        return "Namaste! Welcome to the VirasatSetu AI Heritage Guide. I can tell you stories about heritage sites, explain ancient traditions, suggest custom itineraries, or answer cultural trivia. What would you like to explore today?"
    
    if any(x in q for x in ['itinerary', 'trip', 'plan', 'visit']):
        return (
            "I would be happy to create a personalized cultural itinerary for you! Here is a recommended 3-day cultural tour of **Karnataka & Vijayanagara Heritage**:\n\n"
            "* **Day 1: Royal Legacy of Mysore** - Visit the Palace, explore local woodcrafts in Channapatna.\n"
            "* **Day 2: Ruins of Hampi** - Explore the stone chariot, Virupaksha temple, and watch a traditional dance show.\n"
            "* **Day 3: Temples of Belur and Halebidu** - Unveil the Hoysala stone carvings.\n\n"
            "Would you like me to customize this for a different state or duration?"
        )
        
    if any(x in q for x in ['food', 'cuisine', 'recipe', 'eat']):
        return (
            "India's culinary heritage is incredibly diverse! For example, **Hyderabadi Dum Biryani** is a synthesis of Mughal and Deccani cuisines, using the 'dum' slow-cooking method. Or the **Mysore Masala Dosa**, defined by its signature red garlic chutney and ghee. Do you have a specific dish or region you want to know about?"
        )
        
    if any(x in q for x in ['dance', 'kathakali', 'bharatanatyam']):
        return (
            "Classical dances are visual stories. **Kathakali** from Kerala is a dance-drama featuring elaborate makeup (paccha for heroes, chuvanna thadi for demons) and eyes reddened using chundakka seeds. **Bharatanatyam** from Tamil Nadu uses a complex set of 52 mudras (hand gestures) to convey spiritual themes. Which style details interest you?"
        )

    return (
        "That is an intriguing question about our culture! Indian heritage is built on the pillars of diversity, oral traditions, and craftsmanship. "
        "Try asking me about Hampi temples, Kathakali makeup, Phulkari embroidery, or a custom itinerary!"
    )

# Local Vision Scanner Simulation
def simulate_ai_vision(filename: str) -> Dict[str, Any]:
    name = filename.lower()
    
    if "taj" in name or "monument" in name or "white" in name:
        return {
            "possibleIdentification": "Taj Mahal (Miniature/Actual)",
            "regionOrigin": "Agra, Uttar Pradesh, India",
            "culturalSignificance": "One of the Seven Wonders of the World, representing the pinnacle of Mughal architecture and design, synthesizing Persian, Islamic, and Indian styles.",
            "historicalContext": "Built by Emperor Shah Jahan in 1632 in memory of his beloved wife Mumtaz Mahal. Made of pure white Makrana marble and decorated with semi-precious stones inlaid in Pietra Dura style.",
            "relatedTraditions": [
                "Pietra Dura marble inlay carving by local artisans in Agra.",
                "Taj Mahotsav celebration of arts and crafts every February."
            ],
            "interestingFacts": [
                "The Taj Mahal is completely symmetrical, except for Shah Jahan's tomb, which lies off-center.",
                "It employs an optical illusion: as you move closer to the gate, the monument appears to shrink rather than grow."
            ],
            "confidence": 96.5
        }

    if "toy" in name or "wood" in name or "horse" in name or "color" in name:
        return {
            "possibleIdentification": "Channapatna Lacquerware Toy",
            "regionOrigin": "Channapatna, Ramanagara, Karnataka",
            "culturalSignificance": "Traditional hand-turned wooden toys representing a 200-year-old craft heritage, known for eco-friendliness, organic materials, and safety for children.",
            "historicalContext": "Introduced under the patronage of Tipu Sultan in the late 18th century, who brought Persian artisans to train local woodworkers. Later modernized with Japanese lathe turnery.",
            "relatedTraditions": [
                "Dussera doll arrangements (Gombe Habba) displayed in South Indian homes.",
                "Lathe wood-turners cooperative societies passing skills through apprenticeships."
            ],
            "interestingFacts": [
                "The toys are colored using organic vegetable dyes like turmeric, indigo, and kumkum.",
                "The glossy finish is created using screw-pine leaves, which polish the wood purely through friction-generated heat."
            ],
            "confidence": 89.2
        }

    if "painting" in name or "canvas" in name or "art" in name or "madhubani" in name:
        return {
            "possibleIdentification": "Madhubani (Mithila) Painting",
            "regionOrigin": "Mithila region, Bihar, India",
            "culturalSignificance": "Traditional folk art practiced by women to paint domestic walls with devotional and geometric themes, now adapted to canvas and paper.",
            "historicalContext": "Legend says it originated during the wedding of Lord Rama and Sita, when King Janaka commissioned artists to paint the town. Discovered by modern collectors in the 1930s.",
            "relatedTraditions": [
                "Ritual wall painting (Bhitti Chitra) in bride chambers (Kohbar Ghar).",
                "Natural pigments creation from crushed flowers, soot, and plants."
            ],
            "interestingFacts": [
                "Madhubani paintings leave absolutely no empty spaces; spaces are filled with birds, leaves, and geometric borders.",
                "In Bihar, painters colored trees with Madhubani art to successfully deter contractors from cutting them down."
            ],
            "confidence": 92.4
        }

    if "saree" in name or "fabric" in name or "silk" in name or "clothing" in name:
        return {
            "possibleIdentification": "Kanchipuram Silk Fabric",
            "regionOrigin": "Kanchipuram, Tamil Nadu, India",
            "culturalSignificance": "A luxurious hand-woven silk textile representing status, marital auspiciousness, and classic South Indian handloom mastery.",
            "historicalContext": "Woven by the descendants of Devanga and Saligar weavers who migrated from Andhra Pradesh under the Vijayanagara Empire. Features borders depicting mythological themes.",
            "relatedTraditions": [
                "Bridal gifting and worship ceremonies.",
                "Traditional Korvai interlocking border-weaving technique."
            ],
            "interestingFacts": [
                "Three individual silk threads are twisted together with real gold and silver zari to make a genuine Kanchipuram saree.",
                "The border and pallu are woven separately and stitched to the main body in a zig-zag lock that never rips."
            ],
            "confidence": 85.0
        }

    # Default fallback
    return {
        "possibleIdentification": "Traditional Indian Handicraft / Motif",
        "regionOrigin": "India (Generalized Region)",
        "culturalSignificance": "A handmade item highlighting localized skills, local materials, and traditional motifs reflecting community heritage.",
        "historicalContext": "Crafted by rural artisans whose lineage and methods are passed orally across generations, adapting to local flora/fauna and cultural narratives.",
        "relatedTraditions": [
            "Rural artisan trade fairs (Melas) and cultural cottage industry markets."
        ],
        "interestingFacts": [
            "Traditional Indian crafts are circular, utilizing recycled metals, clay, timber, or local grass.",
            "Most designs incorporate geometric and nature elements like lotus flowers, mangoes (Kalka), or peacocks."
        ],
        "confidence": 62.0
    }

class AIService:
    @staticmethod
    def ask_ai(query: str, context_item: Optional[Dict[str, Any]] = None) -> str:
        api_key = os.getenv("GEMINI_API_KEY")
        if api_key:
            pass
        time.sleep(0.3)
        return simulate_ai_chat(query, context_item)

    @staticmethod
    def scan_artifact(image_base64: str, filename: str) -> Dict[str, Any]:
        time.sleep(0.5)
        return simulate_ai_vision(filename)

    @staticmethod
    def generate_itinerary(location: str, duration: int, interests: List[str], budget: str, travel_style: str) -> Dict[str, Any]:
        time.sleep(0.5)
        days = []
        interests_str = ", ".join(interests) if interests else "Heritage & Culture"
        
        for d in range(1, min(duration + 1, 8)):
            if d == 1:
                items = [
                    {
                        "placeName": f"Historic Center of {location}",
                        "estimatedTime": "9:00 AM - 12:30 PM",
                        "culturalExplanation": f"Explore the core historical hub of {location}. Observe ancient architectural styles and local heritage monuments.",
                        "foodRecommendation": "Local breakfast specialties (e.g. Filter Coffee, Masala Dosa, or local savory snacks)",
                        "traditionHighlight": "Morning temple bells and flower market walking tour",
                        "location": location
                    },
                    {
                        "placeName": f"{location} State Cultural Museum & Craft Bazaar",
                        "estimatedTime": "2:00 PM - 5:30 PM",
                        "culturalExplanation": f"Discover curated artifacts, textiles, and traditional crafts specific to {location}. Interact directly with master artisans.",
                        "foodRecommendation": "Traditional Thali lunch featuring regional seasonal curries",
                        "traditionHighlight": "Live handicraft weaving or pottery demonstration",
                        "location": location
                    }
                ]
            elif d == 2:
                items = [
                    {
                        "placeName": f"Ancient Temple / Fort Complex near {location}",
                        "estimatedTime": "8:30 AM - 1:00 PM",
                        "culturalExplanation": "Marvel at the intricate stone carvings, royal courtyards, and ancient engineering marvels.",
                        "foodRecommendation": "Street food tour: local savory fritters & spiced chai",
                        "traditionHighlight": "Devotional music or morning chanting ritual",
                        "location": location
                    },
                    {
                        "placeName": "Artisan Village & Heritage Handloom Center",
                        "estimatedTime": "3:00 PM - 6:30 PM",
                        "culturalExplanation": "Watch master weavers create traditional textiles using centuries-old wooden handlooms.",
                        "foodRecommendation": "Regional dinner delicacy at a heritage home eatery",
                        "traditionHighlight": "Folk storytelling or evening puppet performance",
                        "location": location
                    }
                ]
            else:
                items = [
                    {
                        "placeName": f"Scenic Cultural Trail & Nature Sanctuary outside {location}",
                        "estimatedTime": "9:00 AM - 1:30 PM",
                        "culturalExplanation": "Experience how local indigenous traditions harmonize with natural ecosystems and sacred groves.",
                        "foodRecommendation": "Organic farm-to-table lunch served on banana leaves",
                        "traditionHighlight": "Folk music jam session with traditional string instruments",
                        "location": location
                    },
                    {
                        "placeName": "Evening Cultural Performance & Sunset Point",
                        "estimatedTime": "5:00 PM - 8:00 PM",
                        "culturalExplanation": "Watch a classical dance drama or musical recital as the sun sets over historical landscapes.",
                        "foodRecommendation": "Royal dessert sampler (e.g. Mysore Pak, Payasam, or Jalebi)",
                        "traditionHighlight": "Lighting of lamp censers and ceremonial evening aarti",
                        "location": location
                    }
                ]
            days.append({
                "dayNumber": d,
                "title": f"Day {d}: Exploring {interests_str} in {location}",
                "items": items
            })

        return {
            "destination": location,
            "durationDays": duration,
            "days": days,
            "summary": f"A curated {duration}-day cultural immersion journey around {location} focusing on {interests_str} designed for {travel_style} travelers.",
            "budgetNotes": f"Tailored for a {budget} tier experience with authentic local recommendations."
        }

    @staticmethod
    def generate_story(heritage_name: str, history_context: str, audience: str, style: str) -> Dict[str, Any]:
        time.sleep(0.4)
        if audience == "Children":
            story_body = (
                f"Once upon a time in a bright and magical land, there stood a magnificent place called **{heritage_name}**! "
                f"Long ago, grand builders and clever artists worked together with bright colors and sturdy stone to create it. "
                f"Every evening, when the sun dipped behind the clouds, legendary stories came alive here. "
                f"Children who visited learned that with creativity, patience, and kindness, humans can build wonders that last for hundreds of years!"
            )
            moral = "Great things are built with patience, teamwork, and love for nature."
        elif audience == "Students":
            story_body = (
                f"Step back in time to the historical era of **{heritage_name}**. "
                f"Historical records tell us: {history_context[:250]}...\n\n"
                f"For young scholars and researchers, {heritage_name} serves as a living textbook of architectural innovation, trade routes, and socio-cultural evolution. "
                f"Examining its structural design reveals how ancient engineers solved complex environmental and mathematical challenges."
            )
            moral = "History is not just dates in a book; it is the story of human innovation."
        elif audience == "Tourists":
            story_body = (
                f"Imagine standing before the awe-inspiring gates of **{heritage_name}**. "
                f"The gentle breeze carries whispers of ancient royalty and master artisans. "
                f"As you walk along its historic corridors, every carving tells a secret story of love, courage, and artistic mastery. "
                f"Don't forget to pause at dusk when the golden light transforms the monument into a breathtaking scene!"
            )
            moral = "Every journey into cultural heritage expands your vision of the world."
        else:
            story_body = (
                f"The epic narrative of **{heritage_name}** bridges past and present. "
                f"Born out of a cultural renaissance, it embodies the spirit of its people. {history_context}\n\n"
                f"Today, it continues to inspire artists, thinkers, and communities, standing as an enduring symbol of human expression."
            )
            moral = "Preserving heritage keeps our shared human story alive for generations to come."

        return {
            "title": f"The Tale of {heritage_name} ({style} for {audience})",
            "story": story_body,
            "moralOrTakeaway": moral
        }

    @staticmethod
    def translate_cultural_text(text: str, target_language: str, preserve_context: bool) -> Dict[str, Any]:
        time.sleep(0.3)
        language_map = {
            "Hindi": "हिंदी",
            "Tamil": "தமிழ்",
            "Bengali": "বাংলা",
            "Telugu": "தெலுங்கு",
            "Kannada": "கன்னட",
            "Malayalam": "மலையாளம்",
            "Marathi": "मराठी",
            "Gujarati": "ગુજરાતી",
            "Spanish": "Español",
            "French": "Français",
            "German": "Deutsch"
        }
        lang_name = language_map.get(target_language, target_language)

        # Simulation prefixing with cultural translation note
        translated = f"[{target_language} Cultural Translation - {lang_name}]\n{text}"
        notes = [
            f"Preserved traditional terminology and cultural idioms in {target_language}.",
            "Historical titles and sacred names retained in original phonetic form.",
            "Annotated for modern conversational understanding."
        ]

        return {
            "translatedText": translated,
            "culturalNotes": notes,
            "languageName": target_language
        }

