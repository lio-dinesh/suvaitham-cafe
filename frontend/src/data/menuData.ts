import { MenuItem } from '../types';

export const menuData: MenuItem[] = [
  // ==========================================
  // 1. TEA & COFFEE
  // ==========================================
  {
    id: "tc1",
    name: "Kumbakonam Degree Filter Coffee",
    tamilName: "கும்பகோணம் டிகிரி காபி",
    description: "Rich first-decoction Arabica & Chicory blend poured from height into a heavy brass davara-tumbler set with frothy boiled milk.",
    price: 60,
    category: "Tea & Coffee",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
    featured: true,
    dietary: ["Signature", "Traditional Recipe"],
    prepTime: "2 mins",
    serving: "Served in Traditional Brass Davara"
  },
  {
    id: "tc2",
    name: "Madras Cutting Tea",
    tamilName: "மெட்ராஸ் டீ",
    description: "Strong CTC dust tea brewed with fresh ginger, crushed cardamom, and rich milk, pulled high for velvety froth.",
    price: 45,
    category: "Tea & Coffee",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?auto=format&fit=crop&w=800&q=80",
    featured: true,
    dietary: ["Traditional Recipe"],
    prepTime: "3 mins",
    serving: "Glass Tumbler"
  },
  {
    id: "tc3",
    name: "Inji Elachi (Ginger-Cardamom) Masala Chai",
    tamilName: "இஞ்சி ஏலக்காய் மசாலா டீ",
    description: "Aromatic black tea simmered with freshly crushed ginger roots, green cardamom, cloves, and holy tulsi.",
    price: 55,
    category: "Tea & Coffee",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80",
    featured: false,
    dietary: ["Immunity Booster"],
    prepTime: "4 mins",
    serving: "Claypot Kulhad"
  },
  {
    id: "tc4",
    name: "Fresh Lemon Honey Mint Tea",
    tamilName: "எலுமிச்சை தேன் டீ",
    description: "Steaming Nilgiri leaf tea infused with freshly squeezed lemon juice, wild raw honey, and fresh mint sprigs.",
    price: 50,
    category: "Tea & Coffee",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80",
    featured: false,
    dietary: ["Refreshing"],
    prepTime: "3 mins"
  },
  {
    id: "tc5",
    name: "Chilled Madras Filter Cold Kaapi",
    tamilName: "குளிர்ந்த பில்டர் காபி",
    description: "Thick filter coffee decoction blended with condensed milk, ice cubes, and rich cream for an invigorating cold rush.",
    price: 90,
    category: "Tea & Coffee",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80",
    featured: true,
    dietary: ["Best Seller"],
    prepTime: "2 mins"
  },

  // ==========================================
  // 2. SOUTH INDIAN TIFFIN
  // ==========================================
  {
    id: "st1",
    name: "Neyyi (Ghee) Roast Masala Dosa",
    tamilName: "நெய் ரோஸ்ட் மசாலா தோசை",
    description: "Golden, crispy paper-thin fermented rice crepe roasted in aromatic country cow ghee, stuffed with turmeric-potato mash. Served with 3 chutneys & drumstick sambar.",
    price: 130,
    category: "South Indian Tiffin",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
    featured: true,
    dietary: ["Pure Ghee", "Signature"],
    prepTime: "8 mins",
    serving: "Served on Fresh Banana Leaf"
  },
  {
    id: "st2",
    name: "Thatte Ghee Podi Idli (2 pcs)",
    tamilName: "தட்டே நெய் பொடி இட்லி",
    description: "Large, ultra-soft steamed rice cakes bathed in pure melted country ghee and smothered in spicy homemade Karuveppilai Podi.",
    price: 95,
    category: "South Indian Tiffin",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
    featured: true,
    dietary: ["Gluten-Free", "Pure Ghee"],
    prepTime: "4 mins",
    spiceLevel: "Medium"
  },
  {
    id: "st3",
    name: "Medu Vada with Sambar Dip (2 pcs)",
    tamilName: "மெது வடை சாம்பார்",
    description: "Crispy golden black-gram fritters studded with crushed black pepper, fresh ginger, and curry leaves, soaked in piping hot sambar.",
    price: 75,
    category: "South Indian Tiffin",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80",
    featured: true,
    dietary: ["Crispy", "Traditional Recipe"],
    prepTime: "4 mins"
  },
  {
    id: "st4",
    name: "Ghee Cashew Ven Pongal",
    tamilName: "நெய் முந்திரி வெண் பொங்கல்",
    description: "Steaming aromatic rice and moong dal mash tempered with black pepper, whole cumin, grated ginger, and roasted cashews in ghee.",
    price: 110,
    category: "South Indian Tiffin",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
    featured: false,
    dietary: ["Comfort Food", "Gluten-Free"],
    prepTime: "5 mins"
  },
  {
    id: "st5",
    name: "Madurai Bun Parotta with Kurma / Salna (2 pcs)",
    tamilName: "மதுரை பன் பரோட்டா & சால்னா",
    description: "Fluffy, multi-layered spiral bun parotta roasted golden on the tawa. Served with rich spicy tomato-onion vegetarian salna.",
    price: 120,
    category: "South Indian Tiffin",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
    featured: true,
    dietary: ["Madurai Specialty"],
    prepTime: "8 mins",
    spiceLevel: "Medium"
  },
  {
    id: "st6",
    name: "Poori Masala with Potato Kizhangu (3 pcs)",
    tamilName: "பூரி மசால்",
    description: "Puffy golden whole-wheat pooris served with lightly spiced onion, tomato, and potato yellow gravy.",
    price: 100,
    category: "South Indian Tiffin",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
    featured: false,
    dietary: ["Popular Breakfast"],
    prepTime: "6 mins"
  },

  // ==========================================
  // 3. EVENING SNACKS (BAJJI & BONDA)
  // ==========================================
  {
    id: "es1",
    name: "Crispy Golden Onion Bajji (4 pcs)",
    tamilName: "வெங்காய பஜ்ஜி",
    description: "Sliced sweet onions dipped in spiced carom-scented besan batter and fried crisp in fresh groundnut oil. Served with coconut and tomato-onion chutneys.",
    price: 70,
    category: "Evening Snacks (Bajji & Bonda)",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
    featured: true,
    dietary: ["4 PM Fresh", "Tea-Time Classic"],
    prepTime: "5 mins",
    spiceLevel: "Medium",
    serving: "Served with 2 Fresh Chutneys"
  },
  {
    id: "es2",
    name: "Fluffy Mysore Bonda (4 pcs)",
    tamilName: "மைசூர் போண்டா",
    description: "Pillowy soft inside and crisp outside batter fritters laced with chopped ginger, green chillies, crushed peppercorns, and fresh coconut bits.",
    price: 75,
    category: "Evening Snacks (Bajji & Bonda)",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80",
    featured: true,
    dietary: ["Tea-Time Classic"],
    prepTime: "5 mins",
    serving: "Served with Allam Ginger Chutney"
  },
  {
    id: "es3",
    name: "Milagai (Mirchi) Bajji with Onion Filling (3 pcs)",
    tamilName: "மிளகாய் பஜ்ஜி",
    description: "Plump mild green Bhavnagri chillies slit and stuffed with tamarind-spiced masala, dipped in golden batter and fried.",
    price: 80,
    category: "Evening Snacks (Bajji & Bonda)",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
    featured: false,
    dietary: ["Spicy Favorite"],
    prepTime: "6 mins",
    spiceLevel: "Spicy"
  },
  {
    id: "es4",
    name: "Vazhaikkai (Raw Plantain) Bajji (4 pcs)",
    tamilName: "வாழைக்காய் பஜ்ஜி",
    description: "Thinly sliced raw banana dipped in hing-cumin seasoned gram flour batter, fried golden and crunchy.",
    price: 65,
    category: "Evening Snacks (Bajji & Bonda)",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
    featured: false,
    dietary: ["Traditional Recipe"],
    prepTime: "5 mins"
  },
  {
    id: "es5",
    name: "Urulaikizhangu (Potato) Bajji (4 pcs)",
    tamilName: "உருளைக்கிழங்கு பஜ்ஜி",
    description: "Thin round potato slices coated in crunchy spiced batter and fried to golden perfection.",
    price: 70,
    category: "Evening Snacks (Bajji & Bonda)",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
    featured: false,
    dietary: ["Kids Favorite"],
    prepTime: "5 mins"
  },
  {
    id: "es6",
    name: "Madras Ribbon Pakoda & Kara Boondi Basket",
    tamilName: "ரிப்பன் பக்கோடா",
    description: "Crunchy ribbon murukku strips tossed with roasted curry leaves, whole peanuts, and crushed garlic flakes.",
    price: 60,
    category: "Evening Snacks (Bajji & Bonda)",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
    featured: false,
    dietary: ["Snack Pack"],
    prepTime: "Ready to serve"
  },

  // ==========================================
  // 4. BAKERY & PUFFS (TAMIL NADU BAKERY HERITAGE)
  // ==========================================
  {
    id: "bp1",
    name: "Bakery Crispy Veg Puff",
    tamilName: "வெஜ் பஃப்",
    description: "Flaky, multi-layered golden puff pastry loaded with spiced carrots, green peas, beans, and mashed potato masala.",
    price: 45,
    category: "Bakery & Puffs",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
    featured: true,
    dietary: ["Bakery Classic"],
    prepTime: "Freshly baked / Warmed"
  },
  {
    id: "bp2",
    name: "Spiced Masala Veg Bun",
    tamilName: "மசாலா வெஜ் பன்",
    description: "Soft sweet-savory bakery bread roll stuffed with tempered potato, onion, and green peas filling.",
    price: 40,
    category: "Bakery & Puffs",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
    featured: false,
    dietary: ["Bakery Classic"],
    prepTime: "Freshly baked"
  },
  {
    id: "bp3",
    name: "Traditional Coconut Sweet Bun (Thengai Bun)",
    tamilName: "தேங்காய் பன்",
    description: "Pillowy sweet bun filled with freshly grated coconut, cardamom sugar, tutti-frutti, and butter.",
    price: 50,
    category: "Bakery & Puffs",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
    featured: true,
    dietary: ["Nostalgic Favorite"],
    prepTime: "Freshly baked"
  },
  {
    id: "bp4",
    name: "Classic Sweet Butter Cream Bun",
    tamilName: "கிரீம் பன்",
    description: "Nostalgic long bakery bun split and piped with light vanilla butter cream and dusted with caster sugar.",
    price: 45,
    category: "Bakery & Puffs",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80",
    featured: false,
    dietary: ["Sweet Tooth"],
    prepTime: "Freshly baked"
  },
  {
    id: "bp5",
    name: "Tutti-Frutti Sweet Jam Bun",
    tamilName: "ஜாம் பன்",
    description: "Soft golden bun layered with sweet mixed-fruit jam and colorful candied papaya bits.",
    price: 40,
    category: "Bakery & Puffs",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
    featured: false,
    dietary: ["Kids Favorite"],
    prepTime: "Freshly baked"
  },

  // ==========================================
  // 5. EGG & NON-VEG BAKERY ITEMS
  // ==========================================
  {
    id: "nv1",
    name: "Authentic Bakery Egg Puff",
    tamilName: "முட்டை பஃப்",
    description: "Crispy, multi-layered flaky puff pastry wrapped around a hard-boiled egg half and spicy caramelised onion-tomato masala.",
    price: 55,
    category: "Egg & Non-Veg",
    foodType: "Egg",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
    featured: true,
    dietary: ["Bakery Legend", "Egg"],
    prepTime: "Freshly baked / Warmed"
  },
  {
    id: "nv2",
    name: "Crispy Egg Bonda with Chutney (2 pcs)",
    tamilName: "முட்டை போண்டா",
    description: "Hard-boiled egg halves wrapped in spiced onion paste, dipped in golden besan batter and fried crisp.",
    price: 65,
    category: "Egg & Non-Veg",
    foodType: "Egg",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80",
    featured: true,
    dietary: ["Tea-Shop Hit", "Egg"],
    prepTime: "5 mins"
  },
  {
    id: "nv3",
    name: "Flaky Chicken Pepper Puff",
    tamilName: "சிக்கன் பஃப்",
    description: "Mouth-melting golden pastry stuffed with tender shredded chicken slow-cooked in black pepper, shallots, and curry leaf masala.",
    price: 75,
    category: "Egg & Non-Veg",
    foodType: "Non-Veg",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
    featured: true,
    dietary: ["Non-Veg", "Chef Special"],
    prepTime: "Freshly baked / Warmed",
    spiceLevel: "Medium"
  },
  {
    id: "nv4",
    name: "Madras Spiced Chicken Bun",
    tamilName: "சிக்கன் பன்",
    description: "Soft sweet-crusted bun filled with spicy Chettinad style minced chicken masala.",
    price: 70,
    category: "Egg & Non-Veg",
    foodType: "Non-Veg",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
    featured: false,
    dietary: ["Non-Veg"],
    prepTime: "Freshly baked",
    spiceLevel: "Medium"
  },
  {
    id: "nv5",
    name: "Crunchy Chicken Spring Roll (2 pcs)",
    tamilName: "சிக்கன் ரோல்",
    description: "Golden crispy fried rolls stuffed with minced chicken, crunchy cabbage, spring onions, and roasted spices.",
    price: 85,
    category: "Egg & Non-Veg",
    foodType: "Non-Veg",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
    featured: false,
    dietary: ["Non-Veg"],
    prepTime: "6 mins",
    serving: "Served with Spicy Tomato Dip"
  },

  // ==========================================
  // 6. TRADITIONAL SWEETS & CAKES
  // ==========================================
  {
    id: "sw1",
    name: "Saffron Pure Ghee Mysore Pak (2 pcs)",
    tamilName: "நெய் மைசூர் பாக்",
    description: "Royal Tamil sweet made from roasted gram flour, pure country cow ghee, and saffron strands. Melts gently on your tongue.",
    price: 90,
    category: "Traditional Sweets & Cakes",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    featured: true,
    dietary: ["Pure Ghee", "Signature Sweet"],
    prepTime: "Ready to serve"
  },
  {
    id: "sw2",
    name: "Warm Pineapple Ghee Rava Kesari",
    tamilName: "அன்னாசி ரவா கேசரி",
    description: "Golden semolina dessert slow-roasted in pure ghee with real pineapple bits, crushed cardamom, and whole cashews.",
    price: 75,
    category: "Traditional Sweets & Cakes",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80",
    featured: false,
    dietary: ["Pure Ghee"],
    prepTime: "Warm"
  },
  {
    id: "sw3",
    name: "Spiced Rich Bakery Plum Cake Slice",
    tamilName: "பிளம் கேக்",
    description: "Rich traditional dark plum cake soaked with dry raisins, candied peel, tutty fruity, and aromatic spices.",
    price: 60,
    category: "Traditional Sweets & Cakes",
    foodType: "Egg",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    featured: false,
    dietary: ["Bakery Classic", "Egg"],
    prepTime: "Ready to serve"
  },
  {
    id: "sw4",
    name: "Dutch Truffle Chocolate Pastry Slice",
    tamilName: "சாக்லேட் பேஸ்ட்ரி",
    description: "Decadent dark chocolate sponge layered with rich silky chocolate ganache.",
    price: 85,
    category: "Traditional Sweets & Cakes",
    foodType: "Egg",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    featured: false,
    dietary: ["Chocolate Special", "Egg"],
    prepTime: "Chilled"
  },
  {
    id: "sw5",
    name: "Hot Gulab Jamun in Rose Syrup (2 pcs)",
    tamilName: "குலாப் ஜாமூன்",
    description: "Soft khoya dumplings deep fried and soaked in warm cardamom-rose scented saffron sugar syrup.",
    price: 65,
    category: "Traditional Sweets & Cakes",
    foodType: "Veg",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80",
    featured: false,
    dietary: ["Hot Dessert"],
    prepTime: "Warm"
  }
];
