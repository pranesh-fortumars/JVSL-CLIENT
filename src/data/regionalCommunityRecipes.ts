export type CommunityRecipeKit = {
  id: string;
  name: string;
  vernacularName: string;
  community: 'Gujarati' | 'Marathi' | 'Punjabi' | 'Sindhi';
  communityColor: string;
  description: string;
  heroVegetables: string[];
  singleServeGrams: number; // e.g. 150g per person
  boxOptions: {
    grams: number; // 250g or 500g
    approxServings: number;
    boxPrice: number;
  }[];
  prepStyle: string;
  chefNote: string;
};

export const REGIONAL_COMMUNITY_RECIPES: CommunityRecipeKit[] = [
  // GUJARATI
  {
    id: 'gujarati_undhiyu',
    name: 'Kathiyawadi / Surti Undhiyu Prep',
    vernacularName: 'સુરતી / કાઠિયાવાડી ઊંધિયું કટિંગ',
    community: 'Gujarati',
    communityColor: 'from-amber-500 to-emerald-600',
    description: 'Pre-trimmed Surti Papdi beans, small round purple brinjals (slit for stuffing), purple yam (kand), sweet potato cubes, and tender baby potatoes.',
    heroVegetables: ['Surti Papdi', 'Baby Brinjal', 'Kand (Purple Yam)', 'Sweet Potato', 'Baby Potato'],
    singleServeGrams: 250,
    boxOptions: [
      { grams: 250, approxServings: 1, boxPrice: 75 },
      { grams: 500, approxServings: 2, boxPrice: 140 },
    ],
    prepStyle: 'Uniform chunks & slit brinjals, unpeeled roots cleaned hygienically',
    chefNote: 'Zero cleaning or peeling hassle—ready to toss with fresh green garlic and fenugreek muthiyas.',
  },
  {
    id: 'gujarati_sev_tameta',
    name: 'Kathiyawadi Sev Tameta Shaak Kit',
    vernacularName: 'કાઠિયાવાડી સેવ ટામેટા કટિંગ',
    community: 'Gujarati',
    communityColor: 'from-red-500 to-amber-600',
    description: 'Freshly diced ripe country tomatoes, fine ginger batons, green chillies, and fresh green coriander.',
    heroVegetables: ['Country Tomato', 'Ginger', 'Green Chilli', 'Coriander'],
    singleServeGrams: 150,
    boxOptions: [
      { grams: 250, approxServings: 2, boxPrice: 45 },
      { grams: 500, approxServings: 4, boxPrice: 85 },
    ],
    prepStyle: 'Even medium dice for quick curry gravy',
    chefNote: 'Tangy and aromatic homestyle curry base in under 10 minutes.',
  },

  // MARATHI
  {
    id: 'marathi_misal_tarri',
    name: 'Kolhapuri Misal & Matki Usal Kit',
    vernacularName: 'कोल्हापुरी मटकी उसळ / मिसळ कटिंग',
    community: 'Marathi',
    communityColor: 'from-orange-500 to-red-600',
    description: 'Fine chopped red onions, ripe tomatoes, sprouted moth beans (matki), ginger-garlic aromatics, and fresh coriander.',
    heroVegetables: ['Sprouted Matki', 'Red Onion', 'Tomato', 'Ginger', 'Coriander'],
    singleServeGrams: 200,
    boxOptions: [
      { grams: 250, approxServings: 1.5, boxPrice: 65 },
      { grams: 500, approxServings: 3, boxPrice: 120 },
    ],
    prepStyle: 'Finely minced onion-tomato tadka base',
    chefNote: 'Balanced spicy rassa and protein-dense breakfast ready with zero early morning chopping.',
  },
  {
    id: 'marathi_bharli_vangi',
    name: 'Maharashtrian Bharli Vangi (Stuffed Brinjal)',
    vernacularName: 'गावरान भरली वांगी मिक्स',
    community: 'Marathi',
    communityColor: 'from-purple-600 to-indigo-700',
    description: 'Stem-retained small spiny tender brinjals 4-way cross slit with onion-garlic masala prep base.',
    heroVegetables: ['Small Brinjal', 'Onion', 'Garlic', 'Coriander'],
    singleServeGrams: 200,
    boxOptions: [
      { grams: 250, approxServings: 1.5, boxPrice: 55 },
      { grams: 500, approxServings: 3, boxPrice: 105 },
    ],
    prepStyle: 'Cross slit (4-way) brinjals immersed in salted natural moisture-seal pouch',
    chefNote: 'Ready to fill with roasted peanut-sesame masala and simmer.',
  },

  // PUNJABI
  {
    id: 'punjabi_sarson_saag',
    name: 'Pind Style Sarson Saag & Palak Mix',
    vernacularName: 'ਪੰਜਾਬੀ ਸਰ੍ਹੋਂ ਦਾ ਸਾਗ ਮਿਕਸ',
    community: 'Punjabi',
    communityColor: 'from-emerald-600 to-green-700',
    description: 'Washed, de-stemmed and finely shredded young mustard greens (sarson), tender spinach (palak), and bathua leaves with ginger and garlic pods.',
    heroVegetables: ['Sarson Leaves', 'Palak', 'Bathua', 'Ginger Pods', 'Garlic'],
    singleServeGrams: 250,
    boxOptions: [
      { grams: 250, approxServings: 1, boxPrice: 70 },
      { grams: 500, approxServings: 2, boxPrice: 130 },
    ],
    prepStyle: 'Hygienically washed 3-stage leaves, shredded fine for hand churning',
    chefNote: 'Saves 45 minutes of tedious leaf cleaning and dirt washing in cold mornings.',
  },
  {
    id: 'punjabi_rajma_tadka',
    name: 'Homestyle Punjabi Rajma Gravy Base',
    vernacularName: 'ਪੰਜਾਬੀ ਰਾਜਮਾ ਤੜਕਾ ਬੇਸ',
    community: 'Punjabi',
    communityColor: 'from-amber-600 to-red-700',
    description: 'Grated red onions, crushed ripe desi tomatoes, pure ginger paste batons, and slit green chillies.',
    heroVegetables: ['Desi Tomato', 'Red Onion', 'Ginger Batons', 'Green Chilli'],
    singleServeGrams: 150,
    boxOptions: [
      { grams: 250, approxServings: 2, boxPrice: 50 },
      { grams: 500, approxServings: 4, boxPrice: 95 },
    ],
    prepStyle: 'Grated and pureed fine for slow simmering gravies',
    chefNote: 'Rich Punjabi aroma without teary eyes from peeling and chopping onions.',
  },

  // SINDHI
  {
    id: 'sindhi_kadhi',
    name: 'Authentic Sindhi Kadhi Mixed Veg Pack',
    vernacularName: 'سنڌي ڪڙهي سبزي مڪس / સિંધી કઢી શાકભાજી',
    community: 'Sindhi',
    communityColor: 'from-yellow-500 to-amber-700',
    description: 'Traditional lotus stem (bhee/kamal kakdi) slices, fresh drumstick batons, cluster beans (gwar), diced potatoes, ladyfingers (bhindi), and colocasia (arbi).',
    heroVegetables: ['Kamal Kakdi (Lotus Stem)', 'Drumstick', 'Arbi', 'Gwar Phali', 'Bhindi', 'Potato'],
    singleServeGrams: 200,
    boxOptions: [
      { grams: 250, approxServings: 1.5, boxPrice: 80 },
      { grams: 500, approxServings: 3, boxPrice: 155 },
    ],
    prepStyle: 'Peeled, scraped, mud-free lotus stems sliced diagonally with whole okra caps trimmed',
    chefNote: 'Eliminates the hardest prep job in Indian cooking: scrubbing and boiling lotus stem cleanly.',
  },
  {
    id: 'sindhi_sai_bhaji',
    name: 'Sindhi Sai Bhaji Green Nutrition Pot',
    vernacularName: 'سائي ڀاڄي مڪس / સાઈ ભાજી મિક્સ',
    community: 'Sindhi',
    communityColor: 'from-teal-600 to-emerald-700',
    description: 'Chuva / Khatta saag, tender spinach leaves, fresh methi, green sorrel, diced potatoes, tomatoes, and soaked chana dal seasoning base.',
    heroVegetables: ['Spinach', 'Khatta Saag', 'Methi', 'Brinjal', 'Tomato', 'Dill Leaves'],
    singleServeGrams: 250,
    boxOptions: [
      { grams: 250, approxServings: 1, boxPrice: 75 },
      { grams: 500, approxServings: 2, boxPrice: 140 },
    ],
    prepStyle: 'De-stemmed leafy green blend chopped fine for one-pot pressure cooking',
    chefNote: 'Nutrient-rich ancient Sindhi comfort food ready with zero vegetable sorting.',
  },
];
