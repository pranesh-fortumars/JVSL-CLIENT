export interface CentralProductConfig {
  showInCatalogue: boolean;
  showInSurvey: boolean;
  enablePosBilling: boolean;
  featureOnHomepage: boolean;
  enableInventoryTracking: boolean;
  isPerishable: boolean;
  isNonReturnable: boolean;
  isLoyaltyEligible: boolean;
  allowAdvanceOrdering: boolean;
}

export interface AmulDairyProductSpec {
  id: string;
  name: string;
  subcategory: 'Packet Milk' | 'Dahi / Curd' | 'Chaas / Buttermilk' | 'Paneer';
  unit: string;
  packagingType: 'Pouch / Packet' | 'Pack';
  isTetraPak: false; // Strictly excluded per client requirement
  soldBy: string;
  countryOfOrigin: string;
  storageConditions: string;
  imageUrl: string;
  config: CentralProductConfig;
}

export const AMUL_DAIRY_CATALOG: AmulDairyProductSpec[] = [
  {
    id: 'amul-cow-milk-500ml',
    name: 'Amul Cow Milk (500 ml Packet)',
    subcategory: 'Packet Milk',
    unit: '500 ml pouch',
    packagingType: 'Pouch / Packet',
    isTetraPak: false,
    soldBy: 'Jagatpati Vigneshwara LSD LLP (JVLSD-FD)',
    countryOfOrigin: 'India',
    storageConditions: 'Keep refrigerated at 4°C or below',
    imageUrl: '/categories/dairy-breakfast.jpg',
    config: {
      showInCatalogue: true,
      showInSurvey: true,
      enablePosBilling: true,
      featureOnHomepage: false,
      enableInventoryTracking: true,
      isPerishable: true,
      isNonReturnable: true,
      isLoyaltyEligible: false,
      allowAdvanceOrdering: true,
    },
  },
  {
    id: 'amul-desi-cow-milk-500ml',
    name: 'Amul Desi Cow Milk (500 ml Packet)',
    subcategory: 'Packet Milk',
    unit: '500 ml pouch',
    packagingType: 'Pouch / Packet',
    isTetraPak: false,
    soldBy: 'Jagatpati Vigneshwara LSD LLP (JVLSD-FD)',
    countryOfOrigin: 'India',
    storageConditions: 'Keep refrigerated at 4°C or below',
    imageUrl: '/categories/dairy-breakfast.jpg',
    config: {
      showInCatalogue: true,
      showInSurvey: true,
      enablePosBilling: true,
      featureOnHomepage: false,
      enableInventoryTracking: true,
      isPerishable: true,
      isNonReturnable: true,
      isLoyaltyEligible: false,
      allowAdvanceOrdering: true,
    },
  },
  {
    id: 'amul-taaza-milk-500ml',
    name: 'Amul Taaza Milk (500 ml Packet)',
    subcategory: 'Packet Milk',
    unit: '500 ml pouch',
    packagingType: 'Pouch / Packet',
    isTetraPak: false,
    soldBy: 'Jagatpati Vigneshwara LSD LLP (JVLSD-FD)',
    countryOfOrigin: 'India',
    storageConditions: 'Keep refrigerated at 4°C or below',
    imageUrl: '/categories/dairy-breakfast.jpg',
    config: {
      showInCatalogue: true,
      showInSurvey: true,
      enablePosBilling: true,
      featureOnHomepage: false,
      enableInventoryTracking: true,
      isPerishable: true,
      isNonReturnable: true,
      isLoyaltyEligible: false,
      allowAdvanceOrdering: true,
    },
  },
  {
    id: 'amul-shakti-milk-500ml',
    name: 'Amul Shakti Milk (500 ml Packet)',
    subcategory: 'Packet Milk',
    unit: '500 ml pouch',
    packagingType: 'Pouch / Packet',
    isTetraPak: false,
    soldBy: 'Jagatpati Vigneshwara LSD LLP (JVLSD-FD)',
    countryOfOrigin: 'India',
    storageConditions: 'Keep refrigerated at 4°C or below',
    imageUrl: '/categories/dairy-breakfast.jpg',
    config: {
      showInCatalogue: true,
      showInSurvey: true,
      enablePosBilling: true,
      featureOnHomepage: false,
      enableInventoryTracking: true,
      isPerishable: true,
      isNonReturnable: true,
      isLoyaltyEligible: false,
      allowAdvanceOrdering: true,
    },
  },
  {
    id: 'amul-gold-milk-500ml',
    name: 'Amul Gold Milk (500 ml Packet)',
    subcategory: 'Packet Milk',
    unit: '500 ml pouch',
    packagingType: 'Pouch / Packet',
    isTetraPak: false,
    soldBy: 'Jagatpati Vigneshwara LSD LLP (JVLSD-FD)',
    countryOfOrigin: 'India',
    storageConditions: 'Keep refrigerated at 4°C or below',
    imageUrl: '/categories/dairy-breakfast.jpg',
    config: {
      showInCatalogue: true,
      showInSurvey: true,
      enablePosBilling: true,
      featureOnHomepage: false,
      enableInventoryTracking: true,
      isPerishable: true,
      isNonReturnable: true,
      isLoyaltyEligible: false,
      allowAdvanceOrdering: true,
    },
  },
  {
    id: 'amul-dahi',
    name: 'Amul Dahi',
    subcategory: 'Dahi / Curd',
    unit: 'pack',
    packagingType: 'Pack',
    isTetraPak: false,
    soldBy: 'Jagatpati Vigneshwara LSD LLP (JVLSD-FD)',
    countryOfOrigin: 'India',
    storageConditions: 'Keep refrigerated at 4°C or below',
    imageUrl: '/categories/dairy-breakfast.jpg',
    config: {
      showInCatalogue: true,
      showInSurvey: true,
      enablePosBilling: true,
      featureOnHomepage: false,
      enableInventoryTracking: true,
      isPerishable: true,
      isNonReturnable: true,
      isLoyaltyEligible: false,
      allowAdvanceOrdering: true,
    },
  },
  {
    id: 'amul-chaas',
    name: 'Amul Chaas',
    subcategory: 'Chaas / Buttermilk',
    unit: 'pack',
    packagingType: 'Pack',
    isTetraPak: false,
    soldBy: 'Jagatpati Vigneshwara LSD LLP (JVLSD-FD)',
    countryOfOrigin: 'India',
    storageConditions: 'Keep refrigerated at 4°C or below',
    imageUrl: '/categories/dairy-breakfast.jpg',
    config: {
      showInCatalogue: true,
      showInSurvey: true,
      enablePosBilling: true,
      featureOnHomepage: false,
      enableInventoryTracking: true,
      isPerishable: true,
      isNonReturnable: true,
      isLoyaltyEligible: false,
      allowAdvanceOrdering: true,
    },
  },
  {
    id: 'amul-paneer',
    name: 'Amul Paneer',
    subcategory: 'Paneer',
    unit: 'pack',
    packagingType: 'Pack',
    isTetraPak: false,
    soldBy: 'Jagatpati Vigneshwara LSD LLP (JVLSD-FD)',
    countryOfOrigin: 'India',
    storageConditions: 'Keep refrigerated at 4°C or below',
    imageUrl: '/categories/dairy-breakfast.jpg',
    config: {
      showInCatalogue: true,
      showInSurvey: true,
      enablePosBilling: true,
      featureOnHomepage: false,
      enableInventoryTracking: true,
      isPerishable: true,
      isNonReturnable: true,
      isLoyaltyEligible: false,
      allowAdvanceOrdering: true,
    },
  },
];
