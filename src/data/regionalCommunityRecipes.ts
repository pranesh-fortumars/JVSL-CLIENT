export type VegetableExplodedPortion = {
  vegName: string;
  ratioPercent: number; // Percentage share in the recipe box (e.g., 30%)
  prepCutStyle: string; // e.g., 'Medium diced', 'Fine shredded', '4-way slit'
  recommendedDailyGramPerHead: number; // e.g., 50g
};

export type CommunityRecipeKit = {
  id: string;
  name: string;
  vernacularName: string;
  community: 'Gujarati' | 'Marathi' | 'Punjabi' | 'Sindhi';
  communityColor: string;
  state: 'Gujarat' | 'Maharashtra' | 'Punjab' | 'Sindh (Heritage)';
  language: 'Gujarati' | 'Marathi' | 'Punjabi' | 'Sindhi';
  description: string;
  heroVegetables: string[];
  explodedIngredients: VegetableExplodedPortion[];
  singleServeGrams: number; // Standard balanced grams per adult serving
  boxOptions: {
    grams: number; // 250g or 500g
    approxServings: number;
    boxPrice: number;
  }[];
  prepStyle: string;
  chefNote: string;
  recipeVideoUrl?: string; // YouTube / Vimeo embed or link
  hasVideoTutorial: boolean;
  cookingTimeMinutes: number;
};

// Common vegetables that sync across regional cuisines (for cross-community clubbing)
export const COMMON_CROSS_COMMUNITY_VEGETABLES = [
  {
    name: 'Desi Country Tomato',
    vernacular: 'દેશી ટામેટાં / गावरान टोमॅटो / ਦੇਸੀ ਟਮਾਟਰ',
    cuisines: ['Gujarati Sev Tameta', 'Marathi Kolhapuri Misal', 'Punjabi Rajma Tadka', 'Sindhi Kadhi'],
    role: 'Essential tangy base for homestyle gravy and dal tempering.',
  },
  {
    name: 'Small Tender Purple Brinjal',
    vernacular: 'રીંગણ / वांगी / ਬੈਂਗਣ / ڳڙها واڱڻ',
    cuisines: ['Gujarati Surti Undhiyu', 'Marathi Bharli Vangi', 'Sindhi Sai Bhaji'],
    role: 'Tender baby aubergine ideal for slits and spice stuffing.',
  },
  {
    name: 'Fresh Leafy Spinach & Greens',
    vernacular: 'પાલક / पालक / ਸਰ੍ਹੋਂ-ਪਾਲਕ / سائي ڀاڄي',
    cuisines: ['Punjabi Sarson Saag', 'Sindhi Sai Bhaji', 'Gujarati Palak Muthia'],
    role: 'High iron, washed & de-stemmed leafy green foundation.',
  },
  {
    name: 'Fresh Ginger & Green Chilli Batons',
    vernacular: 'આદુ-મરચાં / आले-मिरची / ਅਦਰਕ-ਹਰੀ ਮਿਰਚ',
    cuisines: ['Gujarati Dal Tadka', 'Marathi Misal', 'Punjabi Gravy', 'Sindhi Kadhi'],
    role: 'Universal Indian kitchen aromatics pre-cut to save prep tears.',
  },
];

export const REGIONAL_COMMUNITY_RECIPES: CommunityRecipeKit[] = [
  // GUJARATI
  {
    id: 'gujarati_undhiyu',
    name: 'Kathiyawadi / Surti Undhiyu Prep',
    vernacularName: 'સુરતી / કાઠિયાવાડી ઊંધિયું કટિંગ',
    community: 'Gujarati',
    communityColor: 'from-amber-500 to-emerald-600',
    state: 'Gujarat',
    language: 'Gujarati',
    description: 'Pre-trimmed Surti Papdi beans, small round purple brinjals (slit for stuffing), purple yam (kand), sweet potato cubes, and tender baby potatoes.',
    heroVegetables: ['Surti Papdi', 'Baby Brinjal', 'Kand (Purple Yam)', 'Sweet Potato', 'Baby Potato'],
    explodedIngredients: [
      { vegName: 'Surti Papdi (Stringed & Shelled)', ratioPercent: 30, prepCutStyle: 'De-stringed whole pods & beans', recommendedDailyGramPerHead: 75 },
      { vegName: 'Small Purple Brinjal', ratioPercent: 25, prepCutStyle: 'Cross slit for spice stuffing', recommendedDailyGramPerHead: 60 },
      { vegName: 'Kand (Purple Yam)', ratioPercent: 20, prepCutStyle: '1-inch firm cubes', recommendedDailyGramPerHead: 50 },
      { vegName: 'Sweet Potato', ratioPercent: 15, prepCutStyle: 'Uniform chunks', recommendedDailyGramPerHead: 40 },
      { vegName: 'Tender Baby Potatoes', ratioPercent: 10, prepCutStyle: 'Peeled & poked', recommendedDailyGramPerHead: 25 },
    ],
    singleServeGrams: 250,
    boxOptions: [
      { grams: 250, approxServings: 1, boxPrice: 75 },
      { grams: 500, approxServings: 2, boxPrice: 140 },
    ],
    prepStyle: 'Uniform chunks & slit brinjals, unpeeled roots cleaned hygienically',
    chefNote: 'Zero cleaning or peeling hassle—ready to toss with fresh green garlic and fenugreek muthiyas.',
    cookingTimeMinutes: 40,
    hasVideoTutorial: true,
    recipeVideoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'gujarati_sev_tameta',
    name: 'Kathiyawadi Sev Tameta Shaak Kit',
    vernacularName: 'કાઠિયાવાડી સેવ ટામેટા કટિંગ',
    community: 'Gujarati',
    communityColor: 'from-red-500 to-amber-600',
    state: 'Gujarat',
    language: 'Gujarati',
    description: 'Freshly diced ripe country tomatoes, fine ginger batons, green chillies, and fresh green coriander.',
    heroVegetables: ['Country Tomato', 'Ginger', 'Green Chilli', 'Coriander'],
    explodedIngredients: [
      { vegName: 'Ripe Country Tomato', ratioPercent: 75, prepCutStyle: 'Medium uniform dice', recommendedDailyGramPerHead: 110 },
      { vegName: 'Fresh Ginger Batons', ratioPercent: 10, prepCutStyle: 'Matchstick juliennes', recommendedDailyGramPerHead: 15 },
      { vegName: 'Green Chillies', ratioPercent: 5, prepCutStyle: 'Fine diagonal slit', recommendedDailyGramPerHead: 10 },
      { vegName: 'Desi Coriander', ratioPercent: 10, prepCutStyle: 'De-stemmed fine chop', recommendedDailyGramPerHead: 15 },
    ],
    singleServeGrams: 150,
    boxOptions: [
      { grams: 250, approxServings: 2, boxPrice: 45 },
      { grams: 500, approxServings: 4, boxPrice: 85 },
    ],
    prepStyle: 'Even medium dice for quick curry gravy',
    chefNote: 'Tangy and aromatic homestyle curry base in under 10 minutes.',
    cookingTimeMinutes: 15,
    hasVideoTutorial: true,
    recipeVideoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
  },

  // MARATHI
  {
    id: 'marathi_misal_tarri',
    name: 'Kolhapuri Misal & Matki Usal Kit',
    vernacularName: 'कोल्हापुरी मटकी उसळ / मिसळ कटिंग',
    community: 'Marathi',
    communityColor: 'from-orange-500 to-red-600',
    state: 'Maharashtra',
    language: 'Marathi',
    description: 'Fine chopped red onions, ripe tomatoes, sprouted moth beans (matki), ginger-garlic aromatics, and fresh coriander.',
    heroVegetables: ['Sprouted Matki', 'Red Onion', 'Tomato', 'Ginger', 'Coriander'],
    explodedIngredients: [
      { vegName: 'Clean Sprouted Matki (Moth Beans)', ratioPercent: 40, prepCutStyle: 'Freshly sprouted whole', recommendedDailyGramPerHead: 80 },
      { vegName: 'Red Onion', ratioPercent: 30, prepCutStyle: 'Fine mince for tarri gravy', recommendedDailyGramPerHead: 60 },
      { vegName: 'Country Tomato', ratioPercent: 20, prepCutStyle: 'Fine dice', recommendedDailyGramPerHead: 40 },
      { vegName: 'Ginger-Garlic Aromatics', ratioPercent: 10, prepCutStyle: 'Fine crushed mix', recommendedDailyGramPerHead: 20 },
    ],
    singleServeGrams: 200,
    boxOptions: [
      { grams: 250, approxServings: 1.5, boxPrice: 65 },
      { grams: 500, approxServings: 3, boxPrice: 120 },
    ],
    prepStyle: 'Finely minced onion-tomato tadka base',
    chefNote: 'Balanced spicy rassa and protein-dense breakfast ready with zero early morning chopping.',
    cookingTimeMinutes: 25,
    hasVideoTutorial: true,
    recipeVideoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'marathi_bharli_vangi',
    name: 'Maharashtrian Bharli Vangi (Stuffed Brinjal)',
    vernacularName: 'गावरान भरली वांगी मिक्स',
    community: 'Marathi',
    communityColor: 'from-purple-600 to-indigo-700',
    state: 'Maharashtra',
    language: 'Marathi',
    description: 'Stem-retained small spiny tender brinjals 4-way cross slit with onion-garlic masala prep base.',
    heroVegetables: ['Small Brinjal', 'Onion', 'Garlic', 'Coriander'],
    explodedIngredients: [
      { vegName: 'Spiny Baby Brinjals (Stem Retained)', ratioPercent: 60, prepCutStyle: '4-way deep cross slit', recommendedDailyGramPerHead: 120 },
      { vegName: 'Red Onion Mince', ratioPercent: 25, prepCutStyle: 'Fine mince for stuffing', recommendedDailyGramPerHead: 50 },
      { vegName: 'Peeled Garlic Pods & Coriander', ratioPercent: 15, prepCutStyle: 'Coarse crush', recommendedDailyGramPerHead: 30 },
    ],
    singleServeGrams: 200,
    boxOptions: [
      { grams: 250, approxServings: 1.5, boxPrice: 55 },
      { grams: 500, approxServings: 3, boxPrice: 105 },
    ],
    prepStyle: 'Cross slit (4-way) brinjals immersed in salted natural moisture-seal pouch',
    chefNote: 'Ready to fill with roasted peanut-sesame masala and simmer.',
    cookingTimeMinutes: 30,
    hasVideoTutorial: true,
    recipeVideoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
  },

  // PUNJABI
  {
    id: 'punjabi_sarson_saag',
    name: 'Pind Style Sarson Saag & Palak Mix',
    vernacularName: 'ਪੰਜਾਬੀ ਸਰ੍ਹੋਂ ਦਾ ਸਾਗ ਮਿਕਸ',
    community: 'Punjabi',
    communityColor: 'from-emerald-600 to-green-700',
    state: 'Punjab',
    language: 'Punjabi',
    description: 'Washed, de-stemmed and finely shredded young mustard greens (sarson), tender spinach (palak), and bathua leaves with ginger and garlic pods.',
    heroVegetables: ['Sarson Leaves', 'Palak', 'Bathua', 'Ginger Pods', 'Garlic'],
    explodedIngredients: [
      { vegName: 'Sarson (Mustard Greens)', ratioPercent: 50, prepCutStyle: 'Thoroughly washed, fine shredded', recommendedDailyGramPerHead: 125 },
      { vegName: 'Desi Palak (Spinach)', ratioPercent: 30, prepCutStyle: 'De-stemmed shredded leaves', recommendedDailyGramPerHead: 75 },
      { vegName: 'Bathua Leaves', ratioPercent: 10, prepCutStyle: 'Tender picked leaves', recommendedDailyGramPerHead: 25 },
      { vegName: 'Ginger & Garlic Pods', ratioPercent: 10, prepCutStyle: 'Peeled whole for pressure boiling', recommendedDailyGramPerHead: 25 },
    ],
    singleServeGrams: 250,
    boxOptions: [
      { grams: 250, approxServings: 1, boxPrice: 70 },
      { grams: 500, approxServings: 2, boxPrice: 130 },
    ],
    prepStyle: 'Hygienically washed 3-stage leaves, shredded fine for hand churning',
    chefNote: 'Saves 45 minutes of tedious leaf cleaning and dirt washing in cold mornings.',
    cookingTimeMinutes: 45,
    hasVideoTutorial: true,
    recipeVideoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'punjabi_rajma_tadka',
    name: 'Homestyle Punjabi Rajma Gravy Base',
    vernacularName: 'ਪੰਜਾਬੀ ਰਾਜਮਾ ਤੜਕਾ ਬੇਸ',
    community: 'Punjabi',
    communityColor: 'from-amber-600 to-red-700',
    state: 'Punjab',
    language: 'Punjabi',
    description: 'Grated red onions, crushed ripe desi tomatoes, pure ginger paste batons, and slit green chillies.',
    heroVegetables: ['Desi Tomato', 'Red Onion', 'Ginger Batons', 'Green Chilli'],
    explodedIngredients: [
      { vegName: 'Crushed Country Tomato Puree Cut', ratioPercent: 50, prepCutStyle: 'Coarse crush with skin retained', recommendedDailyGramPerHead: 75 },
      { vegName: 'Grated Red Onion', ratioPercent: 35, prepCutStyle: 'Fine grate for slow caramelization', recommendedDailyGramPerHead: 50 },
      { vegName: 'Ginger Batons & Slit Green Chillies', ratioPercent: 15, prepCutStyle: 'Thin batons', recommendedDailyGramPerHead: 25 },
    ],
    singleServeGrams: 150,
    boxOptions: [
      { grams: 250, approxServings: 2, boxPrice: 50 },
      { grams: 500, approxServings: 4, boxPrice: 95 },
    ],
    prepStyle: 'Grated and pureed fine for slow simmering gravies',
    chefNote: 'Rich Punjabi aroma without teary eyes from peeling and chopping onions.',
    cookingTimeMinutes: 20,
    hasVideoTutorial: true,
    recipeVideoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
  },

  // SINDHI
  {
    id: 'sindhi_kadhi',
    name: 'Authentic Sindhi Kadhi Mixed Veg Pack',
    vernacularName: 'سنڌي ڪڙهي سبزي مڪس / સિંધી કઢી શાકભાજી',
    community: 'Sindhi',
    communityColor: 'from-yellow-500 to-amber-700',
    state: 'Sindh (Heritage)',
    language: 'Sindhi',
    description: 'Traditional lotus stem (bhee/kamal kakdi) slices, fresh drumstick batons, cluster beans (gwar), diced potatoes, ladyfingers (bhindi), and colocasia (arbi).',
    heroVegetables: ['Kamal Kakdi (Lotus Stem)', 'Drumstick', 'Arbi', 'Gwar Phali', 'Bhindi', 'Potato'],
    explodedIngredients: [
      { vegName: 'Kamal Kakdi (Lotus Stem / Bhee)', ratioPercent: 25, prepCutStyle: 'Scraped, mud-free diagonal 1/2 inch discs', recommendedDailyGramPerHead: 50 },
      { vegName: 'Fresh Drumstick Batons', ratioPercent: 20, prepCutStyle: '2.5 inch batons with string scored', recommendedDailyGramPerHead: 40 },
      { vegName: 'Arbi (Colocasia)', ratioPercent: 20, prepCutStyle: 'Peeled & halved', recommendedDailyGramPerHead: 40 },
      { vegName: 'Gwar Phali (Cluster Beans)', ratioPercent: 15, prepCutStyle: 'Snapped whole batons', recommendedDailyGramPerHead: 30 },
      { vegName: 'Okra (Bhindi)', ratioPercent: 10, prepCutStyle: 'Stem-trimmed whole', recommendedDailyGramPerHead: 20 },
      { vegName: 'Diced Potato', ratioPercent: 10, prepCutStyle: 'Medium cubes', recommendedDailyGramPerHead: 20 },
    ],
    singleServeGrams: 200,
    boxOptions: [
      { grams: 250, approxServings: 1.5, boxPrice: 80 },
      { grams: 500, approxServings: 3, boxPrice: 155 },
    ],
    prepStyle: 'Peeled, scraped, mud-free lotus stems sliced diagonally with whole okra caps trimmed',
    chefNote: 'Eliminates the hardest prep job in Indian cooking: scrubbing and boiling lotus stem cleanly.',
    cookingTimeMinutes: 35,
    hasVideoTutorial: true,
    recipeVideoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'sindhi_sai_bhaji',
    name: 'Sindhi Sai Bhaji Green Nutrition Pot',
    vernacularName: 'سائي ڀاڄي مڪس / સાઈ ભાજી મિક્સ',
    community: 'Sindhi',
    communityColor: 'from-teal-600 to-emerald-700',
    state: 'Sindh (Heritage)',
    language: 'Sindhi',
    description: 'Chuva / Khatta saag, tender spinach leaves, fresh methi, green sorrel, diced potatoes, tomatoes, and soaked chana dal seasoning base.',
    heroVegetables: ['Spinach', 'Khatta Saag', 'Methi', 'Brinjal', 'Tomato', 'Dill Leaves'],
    explodedIngredients: [
      { vegName: 'Tender Spinach (Palak)', ratioPercent: 40, prepCutStyle: 'Shredded fine', recommendedDailyGramPerHead: 100 },
      { vegName: 'Khatta Saag (Sorrel Leaves)', ratioPercent: 20, prepCutStyle: 'De-stemmed & washed', recommendedDailyGramPerHead: 50 },
      { vegName: 'Fresh Methi & Dill (Sowa)', ratioPercent: 15, prepCutStyle: 'Fine chopped aromatics', recommendedDailyGramPerHead: 35 },
      { vegName: 'Brinjal & Potato Cubes', ratioPercent: 15, prepCutStyle: '1/2 inch dice', recommendedDailyGramPerHead: 35 },
      { vegName: 'Country Tomato', ratioPercent: 10, prepCutStyle: 'Coarse dice', recommendedDailyGramPerHead: 30 },
    ],
    singleServeGrams: 250,
    boxOptions: [
      { grams: 250, approxServings: 1, boxPrice: 75 },
      { grams: 500, approxServings: 2, boxPrice: 140 },
    ],
    prepStyle: 'De-stemmed leafy green blend chopped fine for one-pot pressure cooking',
    chefNote: 'Nutrient-rich ancient Sindhi comfort food ready with zero vegetable sorting.',
    cookingTimeMinutes: 30,
    hasVideoTutorial: true,
    recipeVideoUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
  },
];
