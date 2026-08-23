import { GalleryItem } from '../types';

export const galleryData: GalleryItem[] = [
  // ==========================================
  // 1. TEA & COFFEE
  // ==========================================
  {
    id: "tc-1",
    title: "South Indian Filter Kaapi in Brass Davara",
    tamilName: "கும்பகோணம் டிகிரி பில்டர் காபி",
    category: "Tea & Coffee",
    description: "First-pour decoction extracted from freshly roasted Arabica & Chicory beans, pulled high with boiling frothy farm milk in traditional brassware.",
    foodType: "Beverage",
    image: "/images/hero-filter-kaapi.jpg",
    aspectRatio: "wide",
    featured: true,
    combo: "Signature Brew",
    tags: ["Filter Kaapi", "Brass Davara", "Signature", "Morning Ritual"],
    pairing: "Pairs exquisitely with hot Medhu Vada or Ghee Podi Idli",
    prepDetails: "Fresh decoction dripped every 30 minutes in stainless steel percolators"
  },
  {
    id: "tc-2",
    title: "Traditional Brass Davara & Tumbler Set",
    tamilName: "பாரம்பரிய பித்தளை டவரா செட்",
    category: "Tea & Coffee",
    description: "The timeless gold-tinted brass dabara set, preserving the heat and natural aroma of degree filter coffee with a velvety golden crema crown.",
    foodType: "Beverage",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "square",
    featured: true,
    tags: ["Heritage", "Brassware", "Degree Kaapi"],
    pairing: "Perfect with hot Mysore Bonda or Banana Bajji"
  },
  {
    id: "tc-3",
    title: "Madras Cutting Tea in Glass Tumbler",
    tamilName: "மெட்ராஸ் கட்டிங் டீ",
    category: "Tea & Coffee",
    description: "Strong Assam and Nilgiri CTC tea leaves brewed briskly, aerated with a high pour into ribbed glass tumblers for velvety froth.",
    foodType: "Beverage",
    image: "https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "square",
    combo: "Madras Special",
    tags: ["Cutting Chai", "Nilgiri Dust", "Evening Chai"],
    pairing: "Best enjoyed with 4 PM crispy Onion Bajjis"
  },
  {
    id: "tc-4",
    title: "Inji Elachi Masala Chai",
    tamilName: "இஞ்சி ஏலக்காய் மசாலா டீ",
    category: "Tea & Coffee",
    description: "Slow-simmered rich tea infused with hand-crushed ginger roots, green cardamom pods, cloves, and Ceylon cinnamon.",
    foodType: "Beverage",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "square",
    tags: ["Masala Chai", "Immunity", "Aromatic Spices"],
    pairing: "Pairs with crunchy Ribbon Pakoda or Cashew Pakoda"
  },
  {
    id: "tc-5",
    title: "Chilled Madras Filter Cold Kaapi",
    tamilName: "குளிர்ந்த பில்டர் காபி",
    category: "Tea & Coffee",
    description: "Double-strength Kumbakonam filter coffee decoction shaken over ice with thick condensed milk and dairy cream.",
    foodType: "Beverage",
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "square",
    featured: true,
    combo: "Cold Brew",
    tags: ["Cold Brew", "Cold Coffee", "Summer Special"]
  },
  {
    id: "tc-6",
    title: "Fresh Mint & Honey Lemon Tea",
    tamilName: "எலுமிச்சை புதினா டீ",
    category: "Tea & Coffee",
    description: "Bright sunshine brew of brewed Nilgiri orthodox black tea, fresh squeezed lemon juice, organic wild honey, and garden mint.",
    foodType: "Beverage",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "square",
    tags: ["Lemon Tea", "Refreshing", "Antioxidant"]
  },

  // ==========================================
  // 2. BAJJI & BONDA (EVENING SNACKS)
  // ==========================================
  {
    id: "bb-1",
    title: "Crispy Golden Onion Bajji & Hot Tea",
    tamilName: "சுடச்சுட வெங்காய பஜ்ஜி & டீ",
    category: "Bajji & Bonda",
    description: "Crispy, lacy onion slices coated in spiced carom-scented gram flour batter, deep-fried to golden amber perfection.",
    foodType: "Veg",
    image: "/images/hero-bajji-tea.jpg",
    aspectRatio: "wide",
    featured: true,
    combo: "Tea + Bajji",
    tags: ["Onion Bajji", "4 PM Sizzle", "Tea Companion"],
    pairing: "The iconic 4 PM evening pairing with hot Madras Cutting Chai"
  },
  {
    id: "bb-2",
    title: "Spiced Potato (Urulaikizhangu) Bajji",
    tamilName: "உருளைக்கிழங்கு பஜ்ஜி",
    category: "Bajji & Bonda",
    description: "Thin discs of mountain potatoes dipped in turmeric-chili besan batter and fried golden crisp with tender melt-in-mouth centers.",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "square",
    tags: ["Aloo Bajji", "Crispy", "Allam Chutney"],
    pairing: "Served with fiery allam ginger chutney"
  },
  {
    id: "bb-3",
    title: "Fluffy Mysore Bonda & Filter Kaapi",
    tamilName: "மைசூர் போண்டா & பில்டர் காபி",
    category: "Bajji & Bonda",
    description: "Crispy golden exterior giving way to a pillow-soft, airy interior flavored with crushed black pepper, fresh coconut bits, and ginger.",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "square",
    featured: true,
    combo: "Filter Coffee + Bonda",
    tags: ["Mysore Bonda", "Fluffy", "Coffee Combo"],
    pairing: "Legendary combination with brass davara filter kaapi"
  },
  {
    id: "bb-4",
    title: "Crunchy Masala Pattani Vada",
    tamilName: "மசால் வடை",
    category: "Bajji & Bonda",
    description: "Coarsely ground chana dal fritters packed with crunchy shallots, fennel seeds, dry red chillies, and fresh curry leaves.",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "square",
    tags: ["Masala Vada", "Chana Dal", "Crunchy Tea Snack"],
    pairing: "The quintessential Tamil tea stall companion"
  },
  {
    id: "bb-5",
    title: "Fiery Stuffed Milagai (Mirchi) Bajji",
    tamilName: "கார மிளகாய் பஜ்ஜி",
    category: "Bajji & Bonda",
    description: "Long plump Bhavnagri green chillies slit, deseeded, seasoned with roasted cumin-amchur powder, and enveloped in golden crispy batter.",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "square",
    tags: ["Mirchi Bajji", "Spicy", "Crispy Crust"]
  },
  {
    id: "bb-6",
    title: "Cashew Ribbon Pakoda & Masala Chai",
    tamilName: "முந்திரி ரிப்பன் பக்கோடா & டீ",
    category: "Bajji & Bonda",
    description: "Thin, crispy ribbon pakoda strands extruded through brass moulds with whole roasted cashews, crushed garlic, and curry leaves.",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "square",
    combo: "Masala Tea + Pakoda",
    tags: ["Ribbon Pakoda", "Cashew", "Evening Crunch"]
  },

  // ==========================================
  // 3. SOUTH INDIAN TIFFIN
  // ==========================================
  {
    id: "st-1",
    title: "Grand South Indian Tiffin Feast on Banana Leaf",
    tamilName: "வாழை இலை டிபன் விருந்து",
    category: "South Indian Tiffin",
    description: "Golden cone-folded Ghee Roast Masala Dosa, steamed white idlis, and crispy medu vada served on fresh banana leaf with aromatic sambar and 3 chutneys.",
    foodType: "Veg",
    image: "/images/hero-tiffin-feast.jpg",
    aspectRatio: "wide",
    featured: true,
    tags: ["Tiffin Feast", "Banana Leaf", "Pure Ghee", "Signature Dosa"],
    pairing: "Accompanied by hot Kumbakonam filter coffee in brassware"
  },
  {
    id: "st-2",
    title: "Neyyi (Ghee) Roast Masala Dosa",
    tamilName: "நெய் ரோஸ்ட் மசாலா தோசை",
    category: "South Indian Tiffin",
    description: "Paper-thin crispy crepe roasted in pure golden country ghee, filled with turmeric-tempered mustard potato mash and served with shallot sambar.",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "square",
    featured: true,
    tags: ["Masala Dosa", "Pure Ghee", "Potato Masala"]
  },
  {
    id: "st-3",
    title: "Crispy Golden Paper Plain Dosa",
    tamilName: "மொறுமொறு பிளைன் தோசை",
    category: "South Indian Tiffin",
    description: "Classic golden-brown fermented crepe roasted thin and crisp on a seasoned iron tawa with fragrant sesame oil.",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "square",
    tags: ["Plain Dosa", "Crispy", "Tawa Fresh"]
  },
  {
    id: "st-4",
    title: "Madurai Bun Parotta with Kurma & Salna",
    tamilName: "மதுரை பன் பரோட்டா & சால்னா",
    category: "South Indian Tiffin",
    description: "Fluffy, multi-layered spiral bun parotta roasted golden on the tawa. Served with rich spicy tomato-onion vegetarian salna.",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "square",
    featured: true,
    tags: ["Bun Parotta", "Madurai Salna", "Layered Bread"]
  },

  // ==========================================
  // 4. BAKERY & PUFFS
  // ==========================================
  {
    id: "bk-1",
    title: "Oven-Fresh Tamil Nadu Bakery Puffs Showcase",
    tamilName: "சுடச்சுட பேக்கரி பப்ஸ் தட்டு",
    category: "Bakery Items",
    description: "Golden, multi-layered puff pastries freshly pulled from the deck oven: loaded Egg Puffs with boiled egg roast, spicy Chicken Pepper Puffs, and garden Veg Puffs.",
    foodType: "Veg",
    image: "/images/hero-bakery-puffs.jpg",
    aspectRatio: "wide",
    featured: true,
    tags: ["Bakery Showcase", "Egg Puff", "Chicken Puff", "Veg Puff"],
    pairing: "The quintessential afternoon snack with cutting chai"
  },
  {
    id: "bk-2",
    title: "Crispy Multi-Layered Golden Puff Pastry",
    tamilName: "மொறுமொறு பேக்கரி பப்ஸ்",
    category: "Bakery Items",
    description: "Dozens of flaky golden pastry layers baked to a delicate crisp, encasing savory spiced fillings made fresh every morning.",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "square",
    featured: true,
    tags: ["Veg Puff", "Flaky Pastry", "Deck Oven"]
  },
  {
    id: "bk-3",
    title: "Traditional Coconut Sweet Bun (Thengai Bun)",
    tamilName: "தேங்காய் பன் & வெண்ணெய் பன்",
    category: "Bakery Items",
    description: "Pillowy sweet bun filled with freshly grated coconut, cardamom sugar, tutti-frutti, and golden butter.",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "square",
    tags: ["Coconut Bun", "Thengai Bun", "Nostalgic Bakery"]
  },
  {
    id: "bk-4",
    title: "Iyengar Bakery Butter Cream Bun",
    tamilName: "வெண்ணெய் கிரீம் பன்",
    category: "Bakery Items",
    description: "Nostalgic South Indian bakery bun dusted with granulated sugar crystals, split and piped with rich vanilla buttercream.",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "square",
    featured: true,
    tags: ["Cream Bun", "Iyengar Style", "Sweet Pastry"]
  },

  // ==========================================
  // 5. SWEETS & DESSERTS
  // ==========================================
  {
    id: "sw-1",
    title: "Saffron Pure Ghee Mysore Pak",
    tamilName: "நெய் மைசூர் பாக்",
    category: "Sweets & Desserts",
    description: "Royal Tamil sweet made from roasted gram flour, pure country cow ghee, and saffron strands. Melts gently on your tongue.",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "square",
    featured: true,
    tags: ["Mysore Pak", "Pure Ghee", "Saffron Sweet"]
  },
  {
    id: "sw-2",
    title: "Rich Almond & Saffron Badam Halwa",
    tamilName: "குங்குமப்பூ பாதாம் அல்வா",
    category: "Sweets & Desserts",
    description: "Slow-stirred California almond paste simmered with country ghee, saffron infusion, and toasted cardamom cashew slivers.",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "square",
    tags: ["Badam Halwa", "Almond Sweet", "Festive"]
  },

  // ==========================================
  // 6. CAFE ATMOSPHERE & CRAFT
  // ==========================================
  {
    id: "ca-1",
    title: "Suvaitham Teakwood Cafe & Roastery Ambiance",
    tamilName: "சுவைதம் காபே & பேக்கரி முகப்பு",
    category: "Cafe Atmosphere",
    description: "Contemporary South Indian cafe sanctuary featuring warm natural Indian teakwood, polished brass accents, and glass-encased bakery counters.",
    foodType: "Beverage",
    image: "/images/hero-cafe-interior.jpg",
    aspectRatio: "wide",
    featured: true,
    tags: ["Cafe Sanctuary", "Teakwood", "Brass Accents", "Ambiance"]
  },
  {
    id: "ca-2",
    title: "Artisanal Coffee Roasting & Decoction Station",
    tamilName: "காபி வறுக்கும் இடம்",
    category: "Cafe Atmosphere",
    description: "Precision small-batch drum roasting of Chikmagalur Arabica and Robusta beans for the perfect rich body and golden crema.",
    foodType: "Beverage",
    image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "square",
    tags: ["Coffee Roasting", "Micro-Lot", "Barista Station"]
  },
  {
    id: "ca-3",
    title: "Warm Teakwood Sanctuary & Dining Alcove",
    tamilName: "அமைதியான உணவு கூடம்",
    category: "Cafe Atmosphere",
    description: "Cozy rattan chairs, warm pendant lighting, and gentle acoustic Tamil melodies creating the ideal setting for conversations and kaapi.",
    foodType: "Beverage",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "square",
    tags: ["Dining Alcove", "Pendant Lights", "Warm Vibe"]
  },
  {
    id: "ca-4",
    title: "Handcrafted Coffee Grinds & Brassware",
    tamilName: "பாரம்பரிய பித்தளை கைவினை",
    category: "Cafe Atmosphere",
    description: "Fresh stone-ground Arabica coffee grinds ready for the morning decoction drip in heavy brass filter chambers.",
    foodType: "Beverage",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "square",
    tags: ["Brassware", "Barista Craft", "Arabica Beans"]
  }
];
