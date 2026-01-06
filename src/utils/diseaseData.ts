export interface DiseaseInfo {
  name: string;
  description: string;
  treatmentSteps: TreatmentStep[];
  prevention: string[];
}

export interface TreatmentStep {
  step: number;
  title: string;
  description: string;
  icon: string;
}

export const diseaseDatabase: Record<string, DiseaseInfo> = {
  'Powdery Mildew': {
    name: 'Powdery Mildew',
    description: 'A fungal disease that appears as white or gray powdery spots on leaves, stems, and flowers. It thrives in warm, dry conditions with high humidity.',
    treatmentSteps: [
      {
        step: 1,
        title: 'Remove Affected Leaves',
        description: 'Carefully remove and dispose of severely infected leaves to prevent spread. Do not compost infected material.',
        icon: 'delete',
      },
      {
        step: 2,
        title: 'Apply Baking Soda Solution',
        description: 'Mix 1 tablespoon of baking soda, 1/2 teaspoon of liquid soap, and 1 gallon of water. Spray on affected areas every 7-10 days.',
        icon: 'spray',
      },
      {
        step: 3,
        title: 'Use Neem Oil',
        description: 'Apply neem oil solution (2 tablespoons per gallon of water) to all plant surfaces. Repeat every 7-14 days until symptoms clear.',
        icon: 'oil',
      },
      {
        step: 4,
        title: 'Improve Air Circulation',
        description: 'Prune dense foliage and space plants properly to increase air flow around leaves.',
        icon: 'wind',
      },
      {
        step: 5,
        title: 'Water at Base',
        description: 'Avoid overhead watering. Water plants at the base early in the morning to allow leaves to dry quickly.',
        icon: 'water',
      },
      {
        step: 6,
        title: 'Apply Milk Solution',
        description: 'Mix 1 part milk with 9 parts water and spray on plants weekly. The proteins in milk help prevent fungal growth.',
        icon: 'milk',
      },
    ],
    prevention: [
      'Plant resistant varieties when available',
      'Ensure proper spacing between plants',
      'Water early in the morning',
      'Avoid overhead watering',
      'Maintain good air circulation',
    ],
  },
  'Leaf Spot': {
    name: 'Leaf Spot',
    description: 'Circular or irregular brown, black, or yellow spots on leaves caused by fungal or bacterial infections. Can cause premature leaf drop.',
    treatmentSteps: [
      {
        step: 1,
        title: 'Remove Infected Leaves',
        description: 'Prune and dispose of leaves showing spots. Clean pruning tools between cuts with rubbing alcohol.',
        icon: 'delete',
      },
      {
        step: 2,
        title: 'Apply Copper Fungicide',
        description: 'Use organic copper-based fungicide according to package directions. Apply every 7-10 days during wet weather.',
        icon: 'spray',
      },
      {
        step: 3,
        title: 'Use Cinnamon Solution',
        description: 'Mix 2 tablespoons of cinnamon powder in 1 gallon of warm water. Let steep overnight, strain, and spray on affected areas.',
        icon: 'spice',
      },
      {
        step: 4,
        title: 'Improve Drainage',
        description: 'Ensure soil drains well. Add organic matter or raise planting beds if water pools around plants.',
        icon: 'drain',
      },
      {
        step: 5,
        title: 'Avoid Wetting Foliage',
        description: 'Water at the base of plants only. Use soaker hoses or drip irrigation to keep leaves dry.',
        icon: 'water',
      },
      {
        step: 6,
        title: 'Apply Compost Tea',
        description: 'Spray compost tea on leaves weekly to boost beneficial microorganisms that fight pathogens.',
        icon: 'tea',
      },
    ],
    prevention: [
      'Water plants at the base, not overhead',
      'Space plants for good air circulation',
      'Remove fallen leaves and debris',
      'Avoid working with plants when wet',
      'Rotate crops annually',
    ],
  },
  'Rust': {
    name: 'Rust',
    description: 'Orange, yellow, or brown powdery pustules on the undersides of leaves. A fungal disease that weakens plants over time.',
    treatmentSteps: [
      {
        step: 1,
        title: 'Remove Infected Plant Parts',
        description: 'Prune away heavily infected leaves and stems. Dispose of them in sealed bags, not in compost.',
        icon: 'delete',
      },
      {
        step: 2,
        title: 'Apply Sulfur Spray',
        description: 'Use wettable sulfur powder mixed according to directions. Apply early in the morning when temperatures are below 80°F.',
        icon: 'spray',
      },
      {
        step: 3,
        title: 'Use Garlic Spray',
        description: 'Blend 10 garlic cloves with 1 quart of water. Strain and add 1 teaspoon of liquid soap. Spray on affected areas.',
        icon: 'garlic',
      },
      {
        step: 4,
        title: 'Improve Air Flow',
        description: 'Thin out dense plantings and prune to allow better air circulation around all plant surfaces.',
        icon: 'wind',
      },
      {
        step: 5,
        title: 'Water Management',
        description: 'Water early in the day so leaves dry quickly. Avoid splashing water on leaves.',
        icon: 'water',
      },
      {
        step: 6,
        title: 'Apply Neem Oil',
        description: 'Mix neem oil (2 tablespoons per gallon) and spray thoroughly, including leaf undersides. Repeat every 7-10 days.',
        icon: 'oil',
      },
    ],
    prevention: [
      'Plant rust-resistant varieties',
      'Ensure good air circulation',
      'Water at base of plants',
      'Remove and destroy infected plant debris',
      'Avoid overhead irrigation',
    ],
  },
  'Blight': {
    name: 'Blight',
    description: 'Rapid browning and death of plant tissue, often starting with leaves and spreading to stems. Can be caused by fungi or bacteria.',
    treatmentSteps: [
      {
        step: 1,
        title: 'Immediate Removal',
        description: 'Quickly remove and destroy all infected plant parts. Place in sealed bags and dispose of away from garden.',
        icon: 'delete',
      },
      {
        step: 2,
        title: 'Apply Copper Fungicide',
        description: 'Use copper-based fungicide immediately, following label directions. Reapply every 7-10 days as needed.',
        icon: 'spray',
      },
      {
        step: 3,
        title: 'Use Hydrogen Peroxide',
        description: 'Mix 1 part 3% hydrogen peroxide with 9 parts water. Spray on affected areas to kill pathogens.',
        icon: 'peroxide',
      },
      {
        step: 4,
        title: 'Improve Soil Health',
        description: 'Add compost and organic matter to boost beneficial soil microorganisms that compete with pathogens.',
        icon: 'soil',
      },
      {
        step: 5,
        title: 'Reduce Moisture',
        description: 'Ensure proper drainage and avoid overwatering. Use mulch to prevent soil splash onto leaves.',
        icon: 'drain',
      },
      {
        step: 6,
        title: 'Apply Bacillus Subtilis',
        description: 'Use beneficial bacteria products containing Bacillus subtilis to outcompete harmful pathogens.',
        icon: 'bacteria',
      },
      {
        step: 7,
        title: 'Sanitize Tools',
        description: 'Clean all gardening tools with 10% bleach solution or rubbing alcohol after working with infected plants.',
        icon: 'clean',
      },
    ],
    prevention: [
      'Practice crop rotation',
      'Use disease-free seeds and plants',
      'Maintain proper spacing',
      'Water at base, avoid wetting foliage',
      'Remove plant debris regularly',
      'Choose resistant varieties',
    ],
  },
  'Healthy': {
    name: 'Healthy',
    description: 'Your plant appears to be in good health! Continue with regular care and monitoring.',
    treatmentSteps: [
      {
        step: 1,
        title: 'Maintain Regular Watering',
        description: 'Continue your current watering schedule. Most plants prefer consistent moisture, not too wet or too dry.',
        icon: 'water',
      },
      {
        step: 2,
        title: 'Provide Adequate Light',
        description: 'Ensure your plant receives the appropriate amount of sunlight for its species.',
        icon: 'light',
      },
      {
        step: 3,
        title: 'Fertilize Appropriately',
        description: 'Apply organic fertilizer according to plant needs and growing season.',
        icon: 'fertilizer',
      },
      {
        step: 4,
        title: 'Monitor for Pests',
        description: 'Regularly inspect leaves, stems, and soil for early signs of pests or disease.',
        icon: 'monitor',
      },
      {
        step: 5,
        title: 'Prune as Needed',
        description: 'Remove dead or damaged leaves and stems to maintain plant health and appearance.',
        icon: 'prune',
      },
    ],
    prevention: [
      'Maintain consistent care routine',
      'Monitor plant regularly',
      'Provide optimal growing conditions',
      'Keep plants stress-free',
      'Practice good garden hygiene',
    ],
  },
};

