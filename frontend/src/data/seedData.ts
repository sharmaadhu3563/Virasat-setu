import { HeritageItem } from '../types';

export const SEED_HERITAGE_ITEMS: HeritageItem[] = [
  {
    id: "HER-001",
    name: "Taj Mahal",
    category: "Architecture",
    location: "Agra, Uttar Pradesh",
    latitude: 27.1751,
    longitude: 78.0421,
    image_url: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80",
    description: "An ivory-white marble mausoleum on the south bank of the Yamuna river, commissioned by Mughal emperor Shah Jahan to house the tomb of his favorite wife, Mumtaz Mahal.",
    history: "Constructed between 1631 and 1648 AD under the supervision of a board of architects led by Ustad Ahmad Lahori. Over 20,000 artisans and craftsmen from across the Islamic world were employed to finish the grand project, which cost around 32 million rupees at that time.",
    significance: "Widely recognized as the jewel of Muslim art in India and one of the universally admired masterpieces of the world's heritage. It is a UNESCO World Heritage Site and stands as a symbol of eternal love.",
    traditions: [
      "Taj Mahotsav - an annual 10-day cultural festival celebrating art, crafts, and food near the Taj complex.",
      "Marble inlay (Pietra Dura) craft traditions still practiced by descendants of the Taj builders in Agra."
    ],
    timeline: [
      { year: "1631 AD", event: "Mumtaz Mahal Passes away", details: "Shah Jahan orders the construction of a grand mausoleum." },
      { year: "1632 AD", event: "Construction Begins", details: "Foundations laid on the banks of Yamuna River." },
      { year: "1643 AD", event: "Mausoleum Completed", details: "The main tomb structure is finished." },
      { year: "1648 AD", event: "Ancillary Buildings Completed", details: "Mosque, guest house, and gardens completed." },
      { year: "1983 AD", event: "UNESCO Inscription", details: "Declared a UNESCO World Heritage Site." }
    ],
    facts: [
      "The Taj Mahal is perfectly symmetrical except for the tomb of Shah Jahan, which was added beside Mumtaz Mahal later.",
      "The white marble changes color depending on the time of day, appearing pinkish in the morning, milky white in the evening, and golden under moonlight.",
      "The minarets were built slightly leaning outwards so that in case of an earthquake, they would fall away from the main tomb."
    ]
  },
  {
    id: "HER-002",
    name: "Hampi Group of Monuments",
    category: "Architecture",
    location: "Hampi, Karnataka",
    latitude: 15.3350,
    longitude: 76.4620,
    image_url: "https://images.unsplash.com/photo-1600100397608-f010e42ed9b4?auto=format&fit=crop&w=800&q=80",
    description: "The capital of the historic Vijayanagara Empire, featuring ruins of temples, royal palaces, forts, and markets stretching over a vast landscape.",
    history: "Hampi was the capital of the Vijayanagara Empire in the 14th century. By 1500 AD, Vijayanagara was the world's second-largest medieval-era city (after Beijing) and attracted merchants from Persia, Portugal, and Italy. It was destroyed by a coalition of sultanates in 1565.",
    significance: "A UNESCO World Heritage Site showcasing the height of Dravidian architecture, town planning, water management, and military design. Celebrates the golden age of South Indian culture.",
    traditions: [
      "Hampi Utsav (Vijaya Utsav) - A massive state-sponsored cultural festival held every November showcasing traditional dance, music, and puppet shows."
    ],
    timeline: [
      { year: "1336 AD", event: "Vijayanagara founded", details: "Founding of the empire by brothers Harihara and Bukka." },
      { year: "1509 AD", event: "Coronation of Krishnadevaraya", details: "Beginning of the golden peak of Hampi's art and architecture." },
      { year: "1565 AD", event: "Battle of Talikota", details: "City defeated and subsequently sacked and abandoned." },
      { year: "1986 AD", event: "UNESCO Recognition", details: "Hampi is inscribed as a World Heritage Site." }
    ],
    facts: [
      "The Vittala Temple in Hampi features a stone chariot that actually has moving stone wheels.",
      "The temple has 56 musical pillars which emit musical notes (Sa Re Ga Ma) when tapped gently.",
      "Hampi's landscape is dotted with giant monolithic boulder formations that local folklore says were scattered during the Ramayana battle."
    ]
  },
  {
    id: "HER-003",
    name: "Madhubani Painting",
    category: "Art",
    location: "Mithila Region, Bihar",
    latitude: 26.3494,
    longitude: 86.0821,
    image_url: "https://images.unsplash.com/photo-1582201942988-13e60e4556ee?auto=format&fit=crop&w=800&q=80",
    description: "A traditional painting style characterized by eye-catching geometrical patterns, created using fingers, twigs, brushes, nib-pens, and matchsticks with natural dyes.",
    history: "Originating in the Mithila region, it traditionally started when King Janaka commissioned artists to paint his daughter Sita's wedding to Lord Rama. The paintings were done on freshly plastered mud walls of huts, but are now created on canvas, handmade paper, and cloth.",
    significance: "A domestic art form primarily practiced by women, passing down generations. It depicts folklore, mythology (Krishna, Rama, Shiva), and nature (sun, moon, sacred plants like tulsi).",
    traditions: [
      "Madhubani paintings are traditionally created during weddings, births, and festivals like Holi and Durga Puja.",
      "Passed down from mother to daughter as a form of sacred, social expression."
    ],
    timeline: [
      { year: "Antiquity", event: "Origins in Mithila", details: "Practiced as ritual wall art during festivals and marriages." },
      { year: "1934 AD", event: "Discovery by Outsideworld", details: "Discovered by British colonial officer William Archer after an earthquake exposed wall paintings." },
      { year: "1960s AD", event: "Transition to Paper", details: "Drought in Bihar prompts All India Handicrafts Board to encourage women to paint on paper to sell." },
      { year: "1975 AD", event: "National Recognition", details: "Jagdamba Devi becomes the first Madhubani painter to receive the Padma Shri award." }
    ],
    facts: [
      "Traditional Madhubani painters make their colors from nature: black from soot, yellow from turmeric, red from clay/sandalwood, and blue from indigo.",
      "The paintings have absolutely no empty spaces; gaps are filled with drawings of flowers, birds, and geometric patterns.",
      "In 2012, local artists painted tree trunks in Bihar with Madhubani art to prevent them from being cut down, successfully saving them!"
    ]
  },
  {
    id: "HER-004",
    name: "Warli Folk Painting",
    category: "Art",
    location: "Thane, Maharashtra",
    latitude: 19.9615,
    longitude: 72.8010,
    image_url: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80",
    description: "Tribal art style using basic geometric shapes—circles, triangles, and squares—to represent elements of nature and daily communal life.",
    history: "Created by the Warli tribe, an indigenous community living in the mountainous and coastal regions of Maharashtra and Gujarat. Its history can be traced back to 2500-3000 BCE, drawing comparisons to ancient rock shelter paintings.",
    significance: "A celebration of harmony between human and nature. Unlike courtly arts, Warli focuses on community actions: farming, dancing, hunting, and harvesting, rather than deities or kings.",
    traditions: [
      "Tarpa Dance - A circular dance represented in almost all Warli art, where dancers circle a musician playing the tarpa instrument.",
      "Ritual paintings done on walls during harvests and weddings."
    ],
    timeline: [
      { year: "3000 BCE", event: "Proto-origins", details: "Tribal custom of cave/hut paintings depicting simple shapes." },
      { year: "1970s AD", event: "Global Recognition", details: "Artist Jivya Soma Mashe starts painting Warli art on canvas instead of walls, turning it into a fine art." },
      { year: "2010s AD", event: "Modern Adaptations", details: "Warli patterns are widely adopted in Indian textiles, home decor, and fashion." }
    ],
    facts: [
      "Warli paintings use only a single white color made from a paste of rice flour and water, bound with gum.",
      "The background is always a reddish-brown mud wall, prepared with cow dung and red clay.",
      "The circle in Warli art represents the sun and moon, the triangle represents mountains and pointed trees, and the square represents a sacred enclosure (chauk)."
    ]
  },
  {
    id: "HER-005",
    name: "Banarasi Silk Weaving",
    category: "Crafts",
    location: "Varanasi, Uttar Pradesh",
    latitude: 25.3176,
    longitude: 82.9739,
    image_url: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80",
    description: "Exquisite hand-woven silk fabrics and sarees known for their gold and silver brocade (Zari), fine silk, and opulent embroidery.",
    history: "Varanasi (Banaras) has been a textile hub for centuries. Under the Mughal empire (16th century), Persian artists collaborated with local weavers to introduce typical Mughal motifs like floral creepers (Bel) and Jhallar, establishing the unique Banarasi Zari style.",
    significance: "A pinnacle of Indian handloom weaving representing luxury, status, and heritage. A single saree can take anywhere from 15 days to six months of painstaking work by multiple weavers on a manual handloom.",
    traditions: [
      "Weaving techniques passed down in families (called Karigars), working in co-operatives.",
      "Giving a Banarasi saree is a mandatory bridal tradition in North Indian weddings."
    ],
    timeline: [
      { year: "16th Century", event: "Mughal Patronage", details: "Migration of Persian weavers and integration of silk with gold/silver threads." },
      { year: "19th Century", event: "British Era Boom", details: "Popularity rises among royalty and export to Europe starts." },
      { year: "2009 AD", event: "Geographical Indication (GI)", details: "Banarasi brocades and sarees receive GI status protecting local weavers from copycat mills." }
    ],
    facts: [
      "A traditional Banarasi saree is woven using pure silk threads alongside real gold and silver flattened wire threads (Zari).",
      "The design process begins with a 'Naksha'—a blueprint of the design punched onto cardboard templates (jacquard cards), which acts as a manual programming system for the loom.",
      "Because of the density of silk and gold wire, a single heavy Banarasi saree can weigh over 2 kilograms."
    ]
  },
  {
    id: "HER-006",
    name: "Channapatna Wooden Toys",
    category: "Crafts",
    location: "Channapatna, Karnataka",
    latitude: 12.6518,
    longitude: 77.2006,
    image_url: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=800&q=80",
    description: "Brightly colored, organic wooden toys and dolls polished with lac and natural vegetable dyes.",
    history: "The craft originated in the late 18th century when Tipu Sultan, the ruler of Mysore, invited Persian artisans to train local craftspeople in wooden lac-turnery. The legendary Bavas Miyan is credited with introducing Japanese technology to modernize the craft in the early 20th century.",
    significance: "Eco-friendly, completely non-toxic children's toys that represent sustainable traditional manufacturing in the face of mass-produced plastic toys.",
    traditions: [
      "Dussera Doll Displays - Setting up elaborate festive doll tiers (Gombe Habba) featuring Channapatna wooden figurines in South Indian homes."
    ],
    timeline: [
      { year: "1790s AD", event: "Tipu Sultan's Invitation", details: "Persian toy artisans invited to teach the local artisans." },
      { year: "1910s AD", event: "Bavas Miyan's Modernization", details: "Introduction of Japanese lacquer-turnery training in Channapatna." },
      { year: "2006 AD", event: "GI Registration", details: "Granted Geographical Indication (GI) status under WTO rules." }
    ],
    facts: [
      "The toys are made exclusively from ivory wood (Aale Mara), which is soft, light, and easy to turn on a lathe.",
      "The striking colors are made from natural sources like turmeric (yellow), indigo (blue), vermilion (red), and acacia tree bark (brown).",
      "The glossy finish is achieved by rubbing the toy with dry screw-pine leaves (Pandanus) while it spins on the lathe, creating natural friction heat that melts the wax."
    ]
  },
  {
    id: "HER-007",
    name: "Hyderabadi Dum Biryani",
    category: "Cuisine",
    location: "Hyderabad, Telangana",
    latitude: 17.3850,
    longitude: 78.4867,
    image_url: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80",
    description: "A rich rice dish layered with raw marinated meat, saffron, fried onions, and mint, cooked slowly under steam (dum) in a sealed pot.",
    history: "Originated in the kitchens of the Nizams of Hyderabad in the 18th century, combining Mughlai cooking techniques with local Deccani spices and ingredients. The Nizams' royal cooks created dozens of varieties using different meats and flavors.",
    significance: "An iconic culinary heritage item that signifies communal dining, festival celebrations, and the ultimate synthesis of Persian and South Indian cuisines.",
    traditions: [
      "Pahli Baar Biryani - A wedding tradition where the groom's family is served grand pots of biryani.",
      "Strict culinary apprenticeship where Master Chefs (Ustaads) pass secrets of spice blends to chosen assistants."
    ],
    timeline: [
      { year: "1724 AD", event: "Nizam-ul-Mulk Coronation", details: "Nizam becomes ruler, bringing royal chefs who blended Deccani spices with Mughal rice recipes." },
      { year: "1940s AD", event: "Commercialization", details: "Iconic restaurants in Hyderabad open to serve Nizam-style biryani to the public." }
    ],
    facts: [
      "Unlike other biryanis where meat is pre-cooked, Hyderabadi Dum Biryani uses 'Kachchay Gosht ki Biryani' where raw marinated meat is layered directly with half-cooked basmati rice.",
      "The pot (Deg) is sealed with a long strip of dough made of wheat flour. When heated, the dough hardens, creating a pressure cooker effect that retains all flavors.",
      "Traditional chefs use charcoal fire underneath the pot and place burning coals on the lid to ensure even heat from both directions."
    ]
  },
  {
    id: "HER-008",
    name: "Kathakali Dance",
    category: "Dance",
    location: "Cochin, Kerala",
    latitude: 9.9312,
    longitude: 76.2673,
    image_url: "https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?auto=format&fit=crop&w=800&q=80",
    description: "A highly stylized classical dance-drama noted for its heavy, elaborate makeup, giant costumes, detailed hand gestures (mudras), and expressive eye movements.",
    history: "Kathakali emerged in southwest India in the 17th century, drawing roots from temple performing arts like Kutiyattam and Krishnanattam. It was patronized by local kings and landlords who wrote the narrative scripts (Attakkathas).",
    significance: "An immersive storytelling format representing the victory of good over evil, based on the Mahabharata, Ramayana, and Puranas. It requires years of intense physical conditioning and mudra training.",
    traditions: [
      "Performances historically held all night in open temple courtyards, lit by a single large brass oil lamp (Kalivilakku).",
      "Strict custom of using natural vegetable colors for face paint (Koppu)."
    ],
    timeline: [
      { year: "17th Century", event: "Origins in Kerala", details: "Formed under the patronage of the Raja of Kottarakkara as Ramanattam." },
      { year: "1930 AD", event: "Kerala Kalamandalam Founded", details: "Poet Vallathol Narayana Menon revives the dying art form by establishing a legendary training academy." }
    ],
    facts: [
      "The makeup (Vesham) takes up to 4 to 5 hours to apply, during which the dancer lies down on the floor and focus is shifted to entering character.",
      "Green makeup (Paccha) represents heroic characters like kings, gods, and demigods (Rama, Krishna), while red makeup and beard (Chuvanna Thadi) represents demonic or evil characters.",
      "Kathakali dancers put a tiny seed of the 'Chundakka' plant under their lower eyelids to irritate the eye slightly, making it appear blood-red to enhance dramatic expressions."
    ]
  },
  {
    id: "HER-009",
    name: "Bharatanatyam",
    category: "Dance",
    location: "Chidambaram, Tamil Nadu",
    latitude: 11.3994,
    longitude: 79.6936,
    image_url: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=800&q=80",
    description: "One of the oldest classical dance forms of India, characterized by fixed upper torso, bent legs, knees flexed out (Araimandi), and spectacular footwork.",
    history: "Originating in the temples of Tamil Nadu, it was performed by temple dancers known as Devadasis (under the name Sadir Attam). It was coded in the Natya Shastra, an ancient Sanskrit treatise on performing arts, and was revived in the 1930s after British-era suppression.",
    significance: "A sacred form of physical worship expressing Hindu spiritual themes. It combines pure geometric dance movement (Nritta) with narrative expressive dance (Nritya) using 28 single-hand and 24 double-hand gestures.",
    traditions: [
      "Arangetram - A formal debut solo performance by a student after completing years of rigorous training.",
      "Carnatic vocal music and live instruments (Mridangam, Veena, Flute) accompany the dancer."
    ],
    timeline: [
      { year: "200 BCE", event: "Natya Shastra compilation", details: "Sage Bharata codifies the theory and movements of classical dance." },
      { year: "19th Century", event: "Tanjore Quartet codification", details: "Four brothers organize the modern Bharatanatyam repertoire (Margam)." },
      { year: "1932 AD", event: "Renaming & Revival", details: "E. Krishna Iyer and Rukmini Devi Arundale rename it 'Bharatanatyam' and set up Kalakshetra Foundation." }
    ],
    facts: [
      "The name is a portmanteau: Bha (Bhava - expression), Ra (Raga - music), Ta (Tala - rhythm), Natyam (dance).",
      "The temple pillars of Chidambaram Nataraja Temple depict 108 poses (Karanas) of Bharatanatyam.",
      "Dancers wear heavy temple jewelry and make a custom border around their feet with red dye (Alta) to highlight their footwork."
    ]
  },
  {
    id: "HER-010",
    name: "Carnatic Vocal Music",
    category: "Music",
    location: "Chennai, Tamil Nadu",
    latitude: 13.0827,
    longitude: 80.2707,
    image_url: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80",
    description: "A system of classical music associated with Southern India, structured around melody (Raga) and rhythm (Tala) with a heavy focus on vocal compositions.",
    history: "Evolved from ancient Hindu traditions. In the 15th century, Purandara Dasa structured the system of music lessons, earning him the title of the father of Carnatic music. In the late 18th century, the 'Trinity' of composers (Tyagaraja, Muthuswami Dikshitar, Syama Sastri) revolutionized the art with spiritual compositions.",
    significance: "A highly complex musical system consisting of 72 parent ragas (Melakarta) and thousands of derivative ragas. Features elaborate vocal improvisations and mathematical rhythmic calculations.",
    traditions: [
      "Margazhi Music Festival - A massive music season held in Chennai every December-January featuring thousands of concerts.",
      "Guru-Shishya Parampara - Oral learning traditions from master to student without written notation."
    ],
    timeline: [
      { year: "15th Century", event: "Purandara Dasa system", details: "Creation of primary vocal exercises (Swaravarisas) still taught today." },
      { year: "1767-1847", event: "Era of the Trinity", details: "Creation of hundreds of classic kritis in Tamil and Telugu." },
      { year: "1928 AD", event: "Madras Music Academy", details: "Establishment of the central academy to standardize raga definitions." }
    ],
    facts: [
      "Vocalists perform sitting cross-legged on the floor accompanied by a violin, a mridangam (double-sided drum), and a tanpura (drone).",
      "Carnatic music utilizes microtones (swaras) that lie between the standard 12 pitch divisions of Western octave systems.",
      "A singer can improvise complex mathematical calculations (Kalpanaswaram) in real-time, matching the rhythm cycle exactly at the arrival note."
    ]
  },
  {
    id: "HER-011",
    name: "Durga Puja",
    category: "Festivals",
    location: "Kolkata, West Bengal",
    latitude: 22.5726,
    longitude: 88.3639,
    image_url: "https://images.unsplash.com/photo-1561571994-3c61c554181a?auto=format&fit=crop&w=800&q=80",
    description: "A multi-day festival celebrating the victory of goddess Durga over the shape-shifting demon Mahishasura, featuring temporary temples (pandals) and street art.",
    history: "Durga Puja has been celebrated since the late medieval period. It expanded into a massive public festival in the late 19th century under the patronage of Bengali landlords (Zamindars) and nationalist groups who used it as a platform to unite people against British rule.",
    significance: "Inscribed on the UNESCO Representative List of the Intangible Cultural Heritage of Humanity. It is a monumental expression of community art, design, and performance, transforming Kolkata into an open-air art gallery.",
    traditions: [
      "Kumartuli idol crafting - Traditional potters sculpt idols using clay from the Ganges River.",
      "Sindoor Khela - Married women smear vermilion on each other on the final day before immersion."
    ],
    timeline: [
      { year: "1790 AD", event: "First Barowari (Community) Puja", details: "Twelve friends in Hooghly organize the first public puja, breaking away from elite private homes." },
      { year: "2021 AD", event: "UNESCO Inscription", details: "Durga Puja in Kolkata is officially recognized as world intangible heritage." }
    ],
    facts: [
      "The clay used to build Durga idols must traditionally contain a handful of soil gathered from the threshold of a sex worker's home, signifying inclusion of all members of society.",
      "Pandals are created using organic materials like bamboo, cloth, papier-mâché, and coconut shells, mimicking modern architectural wonders, movies, or social issues.",
      "Dharki drummers perform a energetic, acrobatic dance while playing huge drums (Dhak) during the evening prayer ritual (Aarti)."
    ]
  },
  {
    id: "HER-012",
    name: "Sanskrit Language",
    category: "Languages",
    location: "Pan-India / Ancient India",
    latitude: 28.6139,
    longitude: 77.2090,
    image_url: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
    description: "An ancient Indo-Aryan language that is the sacred tongue of Hinduism, Buddhism, and Jainism, and the source of classical Indian literature.",
    history: "Formed in the 2nd millennium BCE, starting as Vedic Sanskrit. It was codified around 500 BCE by the grammarian Panini in his landmark treatise Astadhyayi, which defined 3,959 rules for Sanskrit morphology, syntax, and semantics, creating 'Classical Sanskrit'.",
    significance: "Known as the mother of many modern Indian languages. Sanskrit possesses a vast body of literature on philosophy, mathematics, astronomy, yoga, and poetry. It is structured mathematically and has been cited by computational linguists for its perfect grammar.",
    traditions: [
      "Oral chanting of Vedas - Vedic chanting is inscribed on the UNESCO list of Intangible Heritage.",
      "Guru-Shishya reciting assemblies to memorize texts letter-for-letter."
    ],
    timeline: [
      { year: "1500 BCE", event: "Rigveda Chanted", details: "Earliest compositions of Vedic Sanskrit are orally transmitted." },
      { year: "500 BCE", event: "Panini's Grammar Rules", details: "Standardization of the language into Classical Sanskrit." },
      { year: "1970 AD", event: "Sanskrit News Broadcasts", details: "All India Radio initiates daily news bulletins in Sanskrit." }
    ],
    facts: [
      "The name Sanskrit literally translates to 'refined', 'consecrated', or 'well-formed'.",
      "Sanskrit has 15 different words for 'elephant' and 70 words for 'water', each capturing a specific state or quality.",
      "Mattur, a village in Karnataka, still uses Sanskrit as its primary spoken language for daily life."
    ]
  },
  {
    id: "HER-013",
    name: "Panchatantra Fables",
    category: "Folklore",
    location: "Ancient Pataliputra, Bihar",
    latitude: 25.6026,
    longitude: 85.1199,
    image_url: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80",
    description: "An ancient collection of interrelated animal fables in Sanskrit verse and prose, designed to teach political wisdom and moral values to young princes.",
    history: "Attributed to scholar Vishnu Sharma in the 3rd century BCE, commissioned by a king to teach his three foolish sons 'Niti' (practical life conduct) in six months. The book travelled westward, translated into Pahlavi, Arabic (as Kalila wa Dimna), and Latin, influencing Aesop's Fables.",
    significance: "One of the most translated non-religious books in history, serving as a global framework for moral storytelling and psychological wisdom through animal characters.",
    traditions: [
      "Bedtime oral storytelling traditions in Indian households.",
      "Traditional dramatic puppet plays depicting tales of the clever jackal and the foolish lion."
    ],
    timeline: [
      { year: "300 BCE", event: "Compilation", details: "Vishnu Sharma writes down the five books (Tantras) in Pataliputra." },
      { year: "570 AD", event: "Persian Translation", details: "King Khosrow I orders translation into Middle Persian." },
      { year: "750 AD", event: "Arabic Translation", details: "Translated as 'Kalila and Dimna' by Ibn al-Muqaffa, becoming a masterpiece of Arabic prose." }
    ],
    facts: [
      "Panchatantra means 'Five Treatises': Loss of Friends, Winning Friends, Crows and Owls, Loss of Gains, and Ill-Considered Action.",
      "The stories use a frame narrative structure (nested stories) where characters in one story tell another story to prove a point.",
      "Almost all characters are anthropomorphic animals: Karataka and Damanaka are two jackals, Pingalaka is the lion king."
    ]
  },
  {
    id: "HER-014",
    name: "Konark Sun Temple",
    category: "Architecture",
    location: "Konark, Odisha",
    latitude: 19.8876,
    longitude: 86.0945,
    image_url: "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&w=800&q=80",
    description: "A 13th-century temple designed as a colossal chariot for the Sun God Surya, complete with 24 carved wheels drawn by seven horses.",
    history: "Built around 1250 AD by King Narasimhadeva I of the Eastern Ganga Dynasty. The construction took 12 years and required 1,200 sculptors. A heavy iron magnet at the top of the temple dome originally kept the main deity idol suspended in the air, but British engineers dismantled the dome later.",
    significance: "A masterpiece of Kalinga architecture and temple engineering. The temple's placement is mathematically designed to catch the first rays of the rising sun on its main portal.",
    traditions: [
      "Konark Dance Festival - A five-day classical dance festival held in December with the illuminated temple ruins as the backdrop.",
      "Chandrabhaga Mela - An annual holy bath festival in the nearby Chandrabhaga River."
    ],
    timeline: [
      { year: "1250 AD", event: "Temple Consecrated", details: "Completed after 12 years of craftsmanship." },
      { year: "1628 AD", event: "Deity Removed", details: "Temple attacked; priests relocate the Sun deity to Puri Jagannath Temple." },
      { year: "1984 AD", event: "UNESCO Inscription", details: "Declared a World Heritage Site." }
    ],
    facts: [
      "The 24 stone wheels are actually sundials that can be used to calculate the time of day accurate to the minute based on the shadow of the spokes.",
      "European sailors in the Bay of Bengal called it the 'Black Pagoda' because of its dark color and magnetic pull that wrecked ships near the coast, contrasting it with the 'White Pagoda' of Puri.",
      "The seven horses pulling the chariot represent the seven days of the week."
    ]
  },
  {
    id: "HER-015",
    name: "Ajanta Caves",
    category: "Architecture",
    location: "Aurangabad, Maharashtra",
    latitude: 20.5519,
    longitude: 75.7031,
    image_url: "https://images.unsplash.com/photo-1608958416733-5c02b28c50fa?auto=format&fit=crop&w=800&q=80",
    description: "A series of 30 rock-cut Buddhist cave monuments featuring exquisite wall murals, sculptures, and architectural rock engineering.",
    history: "Carved out of a horseshoe-shaped basalt cliff in two distinct phases between the 2nd century BCE and the 5th century CE. They served as monsoon retreats for Buddhist monks and were forgotten for centuries, covered by thick forest, until a British officer stumbled upon them in 1819 while hunting tigers.",
    significance: "Houses some of the finest surviving masterpieces of ancient Indian art, including the famous frescoes of Bodhisattvas Padmapani and Vajrapani. It is a UNESCO World Heritage Site.",
    traditions: [
      "Annual Ellora Ajanta International Festival celebrating classical music and dance.",
      "Traditional fresco restoration styles studied by artists worldwide."
    ],
    timeline: [
      { year: "200 BCE", event: "First Phase", details: "Early Hinayana Buddhist monks carve caves 9, 10, 12, 13, and 15A." },
      { year: "450 AD", event: "Second Phase", details: "Vakataka dynasty sponsors elaborate Mahayana cave expansions." },
      { year: "1819 AD", event: "Accidental Rediscovery", details: "John Smith discovers Cave 10 while tracking a tiger." }
    ],
    facts: [
      "The ancient artists painted the dark caves using reflection shields and mirrors to bounce sunlight inside.",
      "The murals were painted on dry plaster (fresco secco) made of clay, hay, cow dung, and lime plaster.",
      "The expressions on the faces of the figures change depending on the angle of lighting, showing advanced understanding of shadows."
    ]
  },
  {
    id: "HER-016",
    name: "Kanchipuram Silk Sarees",
    category: "Clothing",
    location: "Kanchipuram, Tamil Nadu",
    latitude: 12.8342,
    longitude: 79.7036,
    image_url: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
    description: "Traditional heavy silk sarees woven with pure mulberry silk thread and gold zari, featuring patterns inspired by temple sculptures.",
    history: "Weavers of Kanchipuram trace their lineage to Sage Markandeya, the master weaver of the Gods. The industry took root under the reign of King Krishna Deva Raya of the Vijayanagara Empire, who invited expert weavers from Andhra Pradesh to settle in Kanchipuram.",
    significance: "Known for their unique 'Korvai' weaving method where the border and body are woven separately and then joined with a zig-zag stitch, making the joint virtually unbreakable.",
    traditions: [
      "Passing down weavers' looms and hand-drawn catalogs within families.",
      "Essential attire for brides in South Indian weddings."
    ],
    timeline: [
      { year: "16th Century", event: "Community Settlement", details: "Migration of Devanga and Saligar weavers to Kanchipuram." },
      { year: "2005 AD", event: "GI Protection", details: "First product in South India to receive the Geographical Indication tag." }
    ],
    facts: [
      "The body of the saree and its border/pallu can have contrasting colors because of the separate Korvai weaving technique.",
      "The silk thread is dipped in rice starch and sun-dried before weaving to give the saree its signature stiff structure.",
      "In a genuine Kanchipuram saree, three strands of silk thread are twisted with a silver wire and gold thread, creating a fabric that lasts for generations."
    ]
  },
  {
    id: "HER-017",
    name: "Warli Tarpa Dance",
    category: "Dance",
    location: "Thane, Maharashtra",
    latitude: 19.9615,
    longitude: 72.8010,
    image_url: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80",
    description: "A vibrant, circular folk dance of the Warli tribe, performed to celebrate the new harvest and the spirit of community.",
    history: "A centuries-old tribal dance performed during the harvest season (around September-October). It is named after the 'Tarpa', a wind instrument made from dried gourd, bamboo, and palm leaves.",
    significance: "An egalitarian dance form where participants of all ages and genders hold hands in a giant spiral, moving around the tarpa player. It reflects the solar and lunar cycles.",
    traditions: [
      "Harvest festivals and tribal gatherings.",
      "Painted as circular diagrams on mud walls of houses."
    ],
    timeline: [
      { year: "Ancient", event: "Harvest Rituals", details: "Tribes celebrate the grain harvest by dancing around the fire." }
    ],
    facts: [
      "The dancers never turn their backs to the tarpa player, who stands in the center directing the tempo.",
      "Holding hands represents the interconnectedness of life; if one dancer trips, the group sustains them.",
      "The tarpa instrument is treated as a sacred object and is only played after offering grain prayers."
    ]
  },
  {
    id: "HER-018",
    name: "Phulkari Embroidery",
    category: "Clothing",
    location: "Amritsar, Punjab",
    latitude: 31.6340,
    longitude: 74.8723,
    image_url: "https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?auto=format&fit=crop&w=800&q=80",
    description: "A vibrant embroidery technique characterized by long darning stitches on coarse hand-spun cotton cloth (khaddar) using bright silk threads.",
    history: "Originating in ancient Punjab, the first mentions of Phulkari are in the love legend of Heer Ranjha. It was historically a domestic art where mothers and grandmothers embroidered shawls for their daughters' dowries.",
    significance: "Phulkari literally means 'flower work'. The embroidery is done from the reverse side of the fabric, requiring the weaver to count threads manually to create the pattern on the front.",
    traditions: [
      "Baghs (heavily embroidered shawls covering the entire fabric) are worn by Punjabi brides during wedding rituals."
    ],
    timeline: [
      { year: "15th Century", event: "Cultural Origins", details: "References appear in local Sufi poetry and Guru Nanak's texts." },
      { year: "2010 AD", event: "GI Recognition", details: "Granted GI status in India." }
    ],
    facts: [
      "Phulkari is embroidered from the back of the fabric using untwisted silk thread (Pat) which reflects light differently from different angles.",
      "A mother starts embroidering a 'Chope' (a special Phulkari shawl) the day her daughter is born.",
      "Traditional designs leave a tiny corner unfinished or include a black spot to ward off the 'evil eye' (Nazar)."
    ]
  },
  {
    id: "HER-019",
    name: "Durga Puja Dhunuchi Naach",
    category: "Dance",
    location: "Kolkata, West Bengal",
    latitude: 22.5726,
    longitude: 88.3639,
    image_url: "https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&w=800&q=80",
    description: "A devotional dance performed with burning clay censers (dhunuchis) filled with hot incense, dry coconut husks, and resin.",
    history: "Originating as a ritualistic dance before goddess Durga during the evening prayer. Dancers move to the high-tempo beat of Dhak drums, showing balancing skills by holding multiple burning pots in their hands and even their mouths.",
    significance: "A manifestation of absolute energy (Shakti) and synchronization of drum rhythms and breathing. It highlights community joy and physical balance.",
    traditions: [
      "Dhunuchi dance contests held on Saptami, Ashtami, and Navami nights of Durga Puja."
    ],
    timeline: [
      { year: "Ancient", event: "Ritual Origins", details: "Incense smoke used to purify temple air evolved into rhythmic worship." }
    ],
    facts: [
      "The clay pot, dhunuchi, is designed with a flared rim and a thick, heat-insulated stem to allow holding.",
      "Dancers place burning embers in their mouths or balance three pots simultaneously (two in hands, one on head).",
      "The smoke generated is from camphor and sal tree resin (dhuno), which has a distinctive sweet, woody fragrance."
    ]
  },
  {
    id: "HER-020",
    name: "Akbar and Birbal Tales",
    category: "Folklore",
    location: "Fatehpur Sikri, Uttar Pradesh",
    latitude: 27.0945,
    longitude: 77.6675,
    image_url: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=800&q=80",
    description: "A beloved body of humorous folk tales depicting the witty exchanges and problem-solving exploits of Emperor Akbar and his clever advisor Birbal.",
    history: "Birbal (born Mahesh Das) was one of the nine gems (Navaratnas) in the court of Emperor Akbar (16th century). While historical records show Birbal was a commander and poet, oral traditions transformed their relationship into a battle of wits where Birbal always wins with common sense.",
    significance: "Teaches moral values, lateral thinking, administrative justice, and the value of truth over flattery in a court environment.",
    traditions: [
      "Oral tales passed down to children, popularized in Amar Chitra Katha comic books."
    ],
    timeline: [
      { year: "1556-1605", event: "Akbar's Reign", details: "Mahesh Das serves as a royal advisor, received title 'Raja Birbal'." },
      { year: "19th Century", event: "Print Boom", details: "First published print versions of the tales appear in North India." }
    ],
    facts: [
      "The stories highlight Birbal's real name Mahesh Das, who was a Hindu advisor in a Muslim court, symbolizing Akbar's religious tolerance.",
      "One of the most famous stories 'Birbal's Khichdi' demonstrates the concept of hope and warm justice using a distant candle and a cooking pot hung high.",
      "Birbal was the only person other than Akbar to follow the Din-i-Ilahi religion founded by the emperor."
    ]
  },
  {
    id: "HER-021",
    name: "Tamil Language",
    category: "Languages",
    location: "Tamil Nadu",
    latitude: 11.1271,
    longitude: 78.6569,
    image_url: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80",
    description: "One of the longest-surviving classical languages in the world, with a rich literary history stretching back over two millennia.",
    history: "Documented from the 3rd century BCE with the Sangam literature (grand anthologies of poetry on love, war, and ethics). It belongs to the Dravidian language family and has retained its classical grammar rules and vocabulary virtually unchanged to the present day.",
    significance: "Declared the first Classical Language of India. It has an immense literary corpus including the Thirukkural, an ancient treatise on ethics, and grand epics like Silappatikaram.",
    traditions: [
      "Sangam assemblies - poetic academies where scholars debated literature and philosophy.",
      "Daily recitation of Thirukkural verses in classrooms."
    ],
    timeline: [
      { year: "300 BCE", event: "Sangam Literature Peak", details: "A collection of 2,381 poems composed by 473 poets." },
      { year: "1st Century BCE", event: "Thirukkural written", details: "Thiruvalluvar writes 1,330 couplets outlining secular ethics." },
      { year: "2004 AD", event: "Classical Status", details: "Official declaration as the first classical language of India." }
    ],
    facts: [
      "Tamil is personified as a goddess ('Tamil Thai') and has temples dedicated to her in Tamil Nadu.",
      "Tamil is an official language in India, Sri Lanka, and Singapore, and has significant speaker populations in Malaysia.",
      "The word 'Tamil' itself translates to 'sweetness' or 'pleasantness' in the language."
    ]
  }
];
