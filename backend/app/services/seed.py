import json
from sqlalchemy.orm import Session
from app.models import HeritageItem, CommunityStory

SEED_ITEMS = [
  {
    "id": "HER-001",
    "name": "Taj Mahal",
    "category": "Architecture",
    "location": "Agra, Uttar Pradesh",
    "latitude": 27.1751,
    "longitude": 78.0421,
    "image_url": "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80",
    "description": "An ivory-white marble mausoleum on the south bank of the Yamuna river, commissioned by Mughal emperor Shah Jahan to house the tomb of his favorite wife, Mumtaz Mahal.",
    "history": "Constructed between 1631 and 1648 AD under the supervision of a board of architects led by Ustad Ahmad Lahori. Over 20,000 artisans and craftsmen from across the Islamic world were employed to finish the grand project, which cost around 32 million rupees at that time.",
    "significance": "Widely recognized as the jewel of Muslim art in India and one of the universally admired masterpieces of the world's heritage. It is a UNESCO World Heritage Site and stands as a symbol of eternal love.",
    "traditions": [
      "Taj Mahotsav - an annual 10-day cultural festival celebrating art, crafts, and food near the Taj complex.",
      "Marble inlay (Pietra Dura) craft traditions still practiced by descendants of the Taj builders in Agra."
    ],
    "timeline": [
      { "year": "1631 AD", "event": "Mumtaz Mahal Passes away", "details": "Shah Jahan orders the construction of a grand mausoleum." },
      { "year": "1632 AD", "event": "Construction Begins", "details": "Foundations laid on the banks of Yamuna River." },
      { "year": "1643 AD", "event": "Mausoleum Completed", "details": "The main tomb structure is finished." },
      { "year": "1648 AD", "event": "Ancillary Buildings Completed", "details": "Mosque, guest house, and gardens completed." },
      { "year": "1983 AD", "event": "UNESCO Inscription", details: "Declared a UNESCO World Heritage Site." }
    ],
    "facts": [
      "The Taj Mahal is perfectly symmetrical except for the tomb of Shah Jahan, which was added beside Mumtaz Mahal later.",
      "The white marble changes color depending on the time of day, appearing pinkish in the morning, milky white in the evening, and golden under moonlight.",
      "The minarets were built slightly leaning outwards so that in case of an earthquake, they would fall away from the main tomb."
    ]
  },
  {
    "id": "HER-002",
    "name": "Hampi Group of Monuments",
    "category": "Architecture",
    "location": "Hampi, Karnataka",
    "latitude": 15.3350,
    "longitude": 76.4620,
    "image_url": "https://images.unsplash.com/photo-1600100397608-f010e42ed9b4?auto=format&fit=crop&w=800&q=80",
    "description": "The capital of the historic Vijayanagara Empire, featuring ruins of temples, royal palaces, forts, and markets stretching over a vast landscape.",
    "history": "Hampi was the capital of the Vijayanagara Empire in the 14th century. By 1500 AD, Vijayanagara was the world's second-largest medieval-era city (after Beijing) and attracted merchants from Persia, Portugal, and Italy. It was destroyed by a coalition of sultanates in 1565.",
    "significance": "A UNESCO World Heritage Site showcasing the height of Dravidian architecture, town planning, water management, and military design. Celebrates the golden age of South Indian culture.",
    "traditions": [
      "Hampi Utsav (Vijaya Utsav) - A massive state-sponsored cultural festival held every November showcasing traditional dance, music, and puppet shows."
    ],
    "timeline": [
      { "year": "1336 AD", "event": "Vijayanagara founded", "details": "Founding of the empire by brothers Harihara and Bukka." },
      { "year": "1509 AD", "event": "Coronation of Krishnadevaraya", "details": "Beginning of the golden peak of Hampi's art and architecture." },
      { "year": "1565 AD", "event": "Battle of Talikota", "details": "City defeated and subsequently sacked and abandoned." },
      { "year": "1986 AD", "event": "UNESCO Recognition", "details": "Hampi is inscribed as a World Heritage Site." }
    ],
    "facts": [
      "The Vittala Temple in Hampi features a stone chariot that actually has moving stone wheels.",
      "The temple has 56 musical pillars which emit musical notes (Sa Re Ga Ma) when tapped gently.",
      "Hampi's landscape is dotted with giant monolithic boulder formations that local folklore says were scattered during the Ramayana battle."
    ]
  },
  {
    "id": "HER-003",
    "name": "Madhubani Painting",
    "category": "Art",
    "location": "Mithila Region, Bihar",
    "latitude": 26.3494,
    "longitude": 86.0821,
    "image_url": "https://images.unsplash.com/photo-1582201942988-13e60e4556ee?auto=format&fit=crop&w=800&q=80",
    "description": "A traditional painting style characterized by eye-catching geometrical patterns, created using fingers, twigs, brushes, nib-pens, and matchsticks with natural dyes.",
    "history": "Originating in the Mithila region, it traditionally started when King Janaka commissioned artists to paint his daughter Sita's wedding to Lord Rama. The paintings were done on freshly plastered mud walls of huts, but are now created on canvas, handmade paper, and cloth.",
    "significance": "A domestic art form primarily practiced by women, passing down generations. It depicts folklore, mythology (Krishna, Rama, Shiva), and nature (sun, moon, sacred plants like tulsi).",
    "traditions": [
      "Madhubani paintings are traditionally created during weddings, births, and festivals like Holi and Durga Puja.",
      "Passed down from mother to daughter as a form of sacred, social expression."
    ],
    "timeline": [
      { "year": "Antiquity", "event": "Origins in Mithila", "details": "Practiced as ritual wall art during festivals and marriages." },
      { "year": "1934 AD", "event": "Discovery by Outsideworld", "details": "Discovered by British colonial officer William Archer after an earthquake exposed wall paintings." },
      { "year": "1960s AD", "event": "Transition to Paper", "details": "Drought in Bihar prompts All India Handicrafts Board to encourage women to paint on paper to sell." },
      { "year": "1975 AD", "event": "National Recognition", "details": "Jagdamba Devi becomes the first Madhubani painter to receive the Padma Shri award." }
    ],
    "facts": [
      "Traditional Madhubani painters make their colors from nature: black from soot, yellow from turmeric, red from clay/sandalwood, and blue from indigo.",
      "The paintings have absolutely no empty spaces; gaps are filled with drawings of flowers, birds, and geometric patterns.",
      "In 2012, local artists painted tree trunks in Bihar with Madhubani art to prevent them from being cut down, successfully saving them!"
    ]
  },
  {
    "id": "HER-004",
    "name": "Warli Folk Painting",
    "category": "Art",
    "location": "Thane, Maharashtra",
    "latitude": 19.9615,
    "longitude": 72.8010,
    "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80",
    "description": "Tribal art style using basic geometric shapes—circles, triangles, and squares—to represent elements of nature and daily communal life.",
    "history": "Created by the Warli tribe, an indigenous community living in the mountainous and coastal regions of Maharashtra and Gujarat. Its history can be traced back to 2500-3000 BCE, drawing comparisons to ancient rock shelter paintings.",
    "significance": "A celebration of harmony between human and nature. Unlike courtly arts, Warli focuses on community actions: farming, dancing, hunting, and harvesting, rather than deities or kings.",
    "traditions": [
      "Tarpa Dance - A circular dance represented in almost all Warli art, where dancers circle a musician playing the tarpa instrument.",
      "Ritual paintings done on walls during harvests and weddings."
    ],
    "timeline": [
      { "year": "3000 BCE", "event": "Proto-origins", "details": "Tribal custom of cave/hut paintings depicting simple shapes." },
      { "year": "1970s AD", "event": "Global Recognition", "details": "Artist Jivya Soma Mashe starts painting Warli art on canvas instead of walls, turning it into a fine art." },
      { "year": "2010s AD", "event": "Modern Adaptations", "details": "Warli patterns are widely adopted in Indian textiles, home decor, and fashion." }
    ],
    "facts": [
      "Warli paintings use only a single white color made from a paste of rice flour and water, bound with gum.",
      "The background is always a reddish-brown mud wall, prepared with cow dung and red clay.",
      "The circle in Warli art represents the sun and moon, the triangle represents mountains and pointed trees, and the square represents a sacred enclosure (chauk)."
    ]
  },
  {
    "id": "HER-005",
    "name": "Banarasi Silk Weaving",
    "category": "Crafts",
    "location": "Varanasi, Uttar Pradesh",
    "latitude": 25.3176,
    "longitude": 82.9739,
    "image_url": "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80",
    "description": "Exquisite hand-woven silk fabrics and sarees known for their gold and silver brocade (Zari), fine silk, and opulent embroidery.",
    "history": "Varanasi (Banaras) has been a textile hub for centuries. Under the Mughal empire (16th century), Persian artists collaborated with local weavers to introduce typical Mughal motifs like floral creepers (Bel) and Jhallar, establishing the unique Banarasi Zari style.",
    "significance": "A pinnacle of Indian handloom weaving representing luxury, status, and heritage. A single saree can take anywhere from 15 days to six months of painstaking work by multiple weavers on a manual handloom.",
    "traditions": [
      "Weaving techniques passed down in families (called Karigars), working in co-operatives.",
      "Giving a Banarasi saree is a mandatory bridal tradition in North Indian weddings."
    ],
    "timeline": [
      { "year": "16th Century", "event": "Mughal Patronage", "details": "Migration of Persian weavers and integration of silk with gold/silver threads." },
      { "year": "19th Century", "event": "British Era Boom", "details": "Popularity rises among royalty and export to Europe starts." },
      { "year": "2009 AD", "event": "Geographical Indication (GI)", "details": "Banarasi brocades and sarees receive GI status protecting local weavers from copycat mills." }
    ],
    "facts": [
      "A traditional Banarasi saree is woven using pure silk threads alongside real gold and silver flattened wire threads (Zari).",
      "The design process begins with a 'Naksha'—a blueprint of the design punched onto cardboard templates (jacquard cards), which acts as a manual programming system for the loom.",
      "Because of the density of silk and gold wire, a single heavy Banarasi saree can weigh over 2 kilograms."
    ]
  },
  {
    "id": "HER-006",
    "name": "Channapatna Wooden Toys",
    "category": "Crafts",
    "location": "Channapatna, Karnataka",
    "latitude": 12.6518,
    "longitude": 77.2006,
    "image_url": "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=800&q=80",
    "description": "Brightly colored, organic wooden toys and dolls polished with lac and natural vegetable dyes.",
    "history": "The craft originated in the late 18th century when Tipu Sultan, the ruler of Mysore, invited Persian artisans to train local craftspeople in wooden lac-turnery. The legendary Bavas Miyan is credited with introducing Japanese technology to modernize the craft in the early 20th century.",
    "significance": "Eco-friendly, completely non-toxic children's toys that represent sustainable traditional manufacturing in the face of mass-produced plastic toys.",
    "traditions": [
      "Dussera Doll Displays - Setting up elaborate festive doll tiers (Gombe Habba) featuring Channapatna wooden figurines in South Indian homes."
    ],
    "timeline": [
      { "year": "1790s AD", "event": "Tipu Sultan's Invitation", "details": "Persian toy artisans invited to teach the local artisans." },
      { "year": "1910s AD", "event": "Bavas Miyan's Modernization", "details": "Introduction of Japanese lacquer-turnery training in Channapatna." },
      { "year": "2006 AD", "event": "GI Registration", "details": "Granted Geographical Indication (GI) status under WTO rules." }
    ],
    "facts": [
      "The toys are made exclusively from ivory wood (Aale Mara), which is soft, light, and easy to turn on a lathe.",
      "The striking colors are made from natural sources like turmeric (yellow), indigo (blue), vermilion (red), and acacia tree bark (brown).",
      "The glossy finish is achieved by rubbing the toy with dry screw-pine leaves (Pandanus) while it spins on the lathe, creating natural friction heat that melts the wax."
    ]
  },
  {
    "id": "HER-007",
    "name": "Hyderabadi Dum Biryani",
    "category": "Cuisine",
    "location": "Hyderabad, Telangana",
    "latitude": 17.3850,
    "longitude": 78.4867,
    "image_url": "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80",
    "description": "A rich rice dish layered with raw marinated meat, saffron, fried onions, and mint, cooked slowly under steam (dum) in a sealed pot.",
    "history": "Originated in the kitchens of the Nizams of Hyderabad in the 18th century, combining Mughlai cooking techniques with local Deccani spices and ingredients. The Nizams' royal cooks created dozens of varieties using different meats and flavors.",
    "significance": "An iconic culinary heritage item that signifies communal dining, festival celebrations, and the ultimate synthesis of Persian and South Indian cuisines.",
    "traditions": [
      "Pahli Baar Biryani - A wedding tradition where the groom's family is served grand pots of biryani.",
      "Strict culinary apprenticeship where Master Chefs (Ustaads) pass secrets of spice blends to chosen assistants."
    ],
    "timeline": [
      { "year": "1724 AD", "event": "Nizam-ul-Mulk Coronation", "details": "Nizam becomes ruler, bringing royal chefs who blended Deccani spices with Mughal rice recipes." },
      { "year": "1940s AD", "event": "Commercialization", "details": "Iconic restaurants in Hyderabad open to serve Nizam-style biryani to the public." }
    ],
    "facts": [
      "Unlike other biryanis where meat is pre-cooked, Hyderabadi Dum Biryani uses 'Kachchay Gosht ki Biryani' where raw marinated meat is layered directly with half-cooked basmati rice.",
      "The pot (Deg) is sealed with a long strip of dough made of wheat flour. When heated, the dough hardens, creating a pressure cooker effect that retains all flavors.",
      "Traditional chefs use charcoal fire underneath the pot and place burning coals on the lid to ensure even heat from both directions."
    ]
  },
  {
    "id": "HER-008",
    "name": "Kathakali Dance",
    "category": "Dance",
    "location": "Cochin, Kerala",
    "latitude": 9.9312,
    "longitude": 76.2673,
    "image_url": "https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?auto=format&fit=crop&w=800&q=80",
    "description": "A highly stylized classical dance-drama noted for its heavy, elaborate makeup, giant costumes, detailed hand gestures (mudras), and expressive eye movements.",
    "history": "Kathakali emerged in southwest India in the 17th century, drawing roots from temple performing arts like Kutiyattam and Krishnanattam. It was patronized by local kings and landlords who wrote the narrative scripts (Attakkathas).",
    "significance": "An immersive storytelling format representing the victory of good over evil, based on the Mahabharata, Ramayana, and Puranas. It requires years of intense physical conditioning and mudra training.",
    "traditions": [
      "Performances historically held all night in open temple courtyards, lit by a single large brass oil lamp (Kalivilakku).",
      "Strict custom of using natural vegetable colors for face paint (Koppu)."
    ],
    "timeline": [
      { "year": "17th Century", "event": "Origins in Kerala", "details": "Formed under the patronage of the Raja of Kottarakkara as Ramanattam." },
      { "year": "1930 AD", "event": "Kerala Kalamandalam Founded", "details": "Poet Vallathol Narayana Menon revives the dying art form by establishing a legendary training academy." }
    ],
    "facts": [
      "The makeup (Vesham) takes up to 4 to 5 hours to apply, during which the dancer lies down on the floor and focus is shifted to entering character.",
      "Green makeup (Paccha) represents heroic characters like kings, gods, and demigods (Rama, Krishna), while red makeup and beard (Chuvanna Thadi) represents demonic or evil characters.",
      "Kathakali dancers put a tiny seed of the 'Chundakka' plant under their lower eyelids to irritate the eye slightly, making it appear blood-red to enhance dramatic expressions."
    ]
  }
]

# We also seed 3 stories to make sure community Stories is populated
STORIES = [
  {
    "id": "STO-001",
    "title": "My grandmother's 60-year-old Kanchipuram Saree",
    "author": "Ravi Kumar",
    "category": "Family Tradition",
    "content": "For my sister's wedding, my mother gifted her a gorgeous red and gold Kanchipuram saree. It was originally woven in 1965 for my grandmother. The amazing thing is that the gold zari thread has not lost its shine at all after all these decades!",
    "region": "Tamil Nadu",
    "likes": 24
  },
  {
    "id": "STO-002",
    "title": "The secret to authentic Mysore Masala Dosa",
    "author": "Ananya Hegde",
    "category": "Recipe",
    "content": "Everyone loves masala dosa, but the secret of Mysore style is the spicy red garlic chutney smeared on the inside. My grandma taught me to make it with roasted chana dal, dry red chilies, garlic, and a pinch of tamarind.",
    "region": "Karnataka",
    "likes": 42
  }
]

def seed_db(db: Session):
    # Check if table is empty
    if db.query(HeritageItem).count() == 0:
        for item in SEED_ITEMS:
            db_item = HeritageItem(
                id=item["id"],
                name=item["name"],
                category=item["category"],
                location=item["location"],
                latitude=item["latitude"],
                longitude=item["longitude"],
                image_url=item["image_url"],
                description=item["description"],
                history=item["history"],
                significance=item["significance"],
                traditions=item["traditions"],
                timeline=item["timeline"],
                facts=item["facts"]
            )
            db.add(db_item)
        db.commit()

    if db.query(CommunityStory).count() == 0:
        for story in STORIES:
            db_story = CommunityStory(
                id=story["id"],
                title=story["title"],
                author=story["author"],
                category=story["category"],
                content=story["content"],
                region=story["region"],
                likes=story["likes"]
            )
            db.add(db_story)
        db.commit()
