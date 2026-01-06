export interface ChatbotQA {
  keywords: string[];
  question: string;
  answer: string;
}

export const chatbotData: ChatbotQA[] = [
  {
    keywords: ['water', 'watering', 'how often', 'when to water', 'dry', 'moisture'],
    question: 'How often should I water my plants?',
    answer: 'Watering frequency depends on plant type, season, and environment. Most houseplants need water when the top 1-2 inches of soil feels dry. Outdoor plants typically need 1-2 inches of water per week. Always check soil moisture before watering - overwatering is a common mistake!',
  },
  {
    keywords: ['soil', 'dirt', 'potting mix', 'drainage', 'compost'],
    question: 'What type of soil should I use?',
    answer: 'Use well-draining potting mix for container plants. Mix should contain organic matter (compost), perlite or vermiculite for drainage, and peat or coco coir for moisture retention. For garden beds, amend native soil with compost. Different plants have different needs - succulents need sandy soil, while vegetables prefer rich, loamy soil.',
  },
  {
    keywords: ['fertilizer', 'fertilize', 'nutrients', 'feeding', 'compost'],
    question: 'How do I fertilize my plants?',
    answer: 'Use organic fertilizers like compost, worm castings, or fish emulsion. Apply during growing season (spring/summer) every 4-6 weeks. Follow package directions - more is not better! Over-fertilizing can burn roots. For houseplants, reduce or stop fertilizing in fall/winter when growth slows.',
  },
  {
    keywords: ['sunlight', 'sun', 'light', 'shade', 'bright', 'indirect'],
    question: 'How much sunlight do plants need?',
    answer: 'Light needs vary by plant. Full sun means 6+ hours direct sunlight. Partial sun/shade means 3-6 hours. Full shade means less than 3 hours. Most houseplants prefer bright, indirect light (near a window but not in direct sun). Check your plant\'s specific requirements - too much or too little light causes problems.',
  },
  {
    keywords: ['pests', 'bugs', 'insects', 'aphids', 'spider mites', 'mealybugs'],
    question: 'How do I deal with plant pests?',
    answer: 'For organic pest control: 1) Remove pests manually when possible, 2) Spray with neem oil or insecticidal soap, 3) Use beneficial insects like ladybugs, 4) Keep plants healthy - stressed plants attract more pests. Isolate infected plants to prevent spread. Regular inspection helps catch problems early.',
  },
  {
    keywords: ['yellow leaves', 'yellowing', 'brown leaves', 'dropping'],
    question: 'Why are my plant leaves turning yellow?',
    answer: 'Yellow leaves can indicate several issues: overwatering (most common), underwatering, nutrient deficiency, too much/little light, or natural aging. Check soil moisture first. If soil is soggy, reduce watering. If dry, increase watering. Remove yellow leaves and address the underlying cause.',
  },
  {
    keywords: ['repot', 'repotting', 'pot', 'container', 'transplant'],
    question: 'When should I repot my plant?',
    answer: 'Repot when: roots are growing out drainage holes, plant is top-heavy, growth has slowed, or soil dries very quickly. Best time is spring/early summer. Choose a pot 1-2 inches larger. Use fresh potting mix. Water thoroughly after repotting and avoid fertilizing for a few weeks.',
  },
  {
    keywords: ['prune', 'pruning', 'trim', 'cut', 'deadhead'],
    question: 'How do I prune my plants?',
    answer: 'Prune to remove dead/damaged growth, shape plants, and encourage new growth. Use clean, sharp tools. Cut just above a leaf node or branch junction. For flowering plants, deadhead spent blooms. Best time is usually spring, but remove dead material anytime. Don\'t remove more than 1/3 of plant at once.',
  },
  {
    keywords: ['winter', 'cold', 'frost', 'freeze', 'season'],
    question: 'How do I protect plants in winter?',
    answer: 'For outdoor plants: mulch around base, cover with frost cloth on cold nights, move containers to protected areas. For houseplants: reduce watering, stop fertilizing, provide adequate light, avoid cold drafts. Some plants go dormant - this is normal. Research your plant\'s cold hardiness zone.',
  },
  {
    keywords: ['seed', 'seeds', 'germinate', 'sprout', 'planting'],
    question: 'How do I start plants from seeds?',
    answer: 'Use seed-starting mix in trays or pots. Plant seeds at depth recommended on packet (usually 2-3 times seed width). Keep soil moist but not soggy. Provide warmth (70-75°F) and light. Most seeds need 6-8 hours light daily. Transplant when seedlings have 2-3 true leaves. Harden off before moving outdoors.',
  },
  {
    keywords: ['compost', 'composting', 'organic matter'],
    question: 'How do I make compost?',
    answer: 'Layer green materials (kitchen scraps, grass) with brown materials (leaves, paper). Keep pile moist like a wrung-out sponge. Turn regularly for aeration. Compost is ready when dark, crumbly, and earthy-smelling (3-6 months). Use finished compost to enrich soil. Avoid meat, dairy, and diseased plants.',
  },
  {
    keywords: ['disease', 'fungus', 'mold', 'spots', 'wilting'],
    question: 'How do I prevent plant diseases?',
    answer: 'Prevent diseases by: 1) Watering at base, not overhead, 2) Ensuring good air circulation, 3) Using disease-free plants/seeds, 4) Practicing crop rotation, 5) Removing infected material promptly, 6) Keeping tools clean, 7) Avoiding working with wet plants. Healthy plants resist disease better!',
  },
  {
    keywords: ['indoor', 'houseplant', 'house plants', 'apartment'],
    question: 'What are the best plants for indoors?',
    answer: 'Great beginner houseplants: pothos, snake plant, ZZ plant, spider plant, peace lily. These tolerate low light and irregular watering. For bright areas: fiddle leaf fig, monstera, rubber plant. Choose based on your light conditions. Most houseplants prefer 60-75°F and moderate humidity.',
  },
  {
    keywords: ['vegetable', 'vegetables', 'garden', 'growing food', 'edible'],
    question: 'How do I start a vegetable garden?',
    answer: 'Start with easy crops: lettuce, radishes, tomatoes, peppers, beans. Choose a sunny location (6+ hours sun). Prepare soil with compost. Plant according to seed packet directions. Water consistently. Use organic mulch to retain moisture and suppress weeds. Start small and expand as you learn!',
  },
  {
    keywords: ['herbs', 'herb', 'basil', 'rosemary', 'mint'],
    question: 'How do I grow herbs?',
    answer: 'Most herbs need full sun (6+ hours) and well-draining soil. Water when soil feels dry. Pinch back regularly to encourage bushy growth. Harvest in morning when oils are strongest. Perennial herbs (rosemary, thyme) can live years. Annual herbs (basil, cilantro) need replanting. Many herbs grow well in containers!',
  },
  {
    keywords: ['succulent', 'succulents', 'cactus', 'cacti'],
    question: 'How do I care for succulents?',
    answer: 'Succulents need: bright light (south-facing window or grow lights), well-draining soil (add sand/perlite), infrequent but deep watering (let soil dry completely between), good drainage (pot must have holes). Overwatering is the #1 killer. Most prefer 60-80°F. Fertilize lightly in growing season.',
  },
  {
    keywords: ['mulch', 'mulching', 'ground cover'],
    question: 'Should I use mulch?',
    answer: 'Yes! Mulch conserves moisture, suppresses weeds, moderates soil temperature, and adds organic matter. Use 2-4 inches of organic mulch (wood chips, straw, leaves) around plants, keeping it away from stems. Replenish as it decomposes. Mulch is especially important in hot, dry climates.',
  },
  {
    keywords: ['pH', 'acidic', 'alkaline', 'soil test'],
    question: 'What is soil pH and why does it matter?',
    answer: 'pH measures soil acidity (0-14, 7 is neutral). Most plants prefer 6.0-7.0. Some (blueberries, azaleas) need acidic soil (4.5-5.5). Test soil with a kit. Lower pH with sulfur or peat moss. Raise pH with lime. pH affects nutrient availability - wrong pH means plants can\'t absorb nutrients even if present in soil.',
  },
  {
    keywords: ['transplant', 'transplanting', 'move', 'relocate'],
    question: 'How do I transplant a plant?',
    answer: 'Best time is early spring or fall. Water plant well before transplanting. Dig wide hole (2x root ball). Gently remove plant, keeping root ball intact. Place in new hole at same depth as before. Fill with soil, water thoroughly. Provide shade for a few days. Keep well-watered until established (2-4 weeks).',
  },
  {
    keywords: ['organic', 'pesticide', 'herbicide', 'chemical'],
    question: 'Are organic methods better?',
    answer: 'Organic gardening focuses on soil health, biodiversity, and natural processes. Benefits: safer for people/pets, builds healthy soil long-term, supports beneficial insects, produces healthier food. Organic methods may take longer but create sustainable gardens. Many organic solutions are as effective as chemicals when used correctly.',
  },
  {
    keywords: ['beginner', 'start', 'new', 'first time', 'easy'],
    question: 'I\'m new to gardening. Where do I start?',
    answer: 'Start small! Choose 2-3 easy plants (herbs, lettuce, or houseplants). Learn their specific needs. Don\'t overwater - it\'s the most common mistake. Observe your plants daily. Join a local gardening group. Read plant tags/care guides. Don\'t be discouraged by failures - every gardener kills plants while learning!',
  },
];

export function findAnswer(query: string): string {
  const lowerQuery = query.toLowerCase();
  
  // Find best match by counting keyword matches
  let bestMatch: ChatbotQA | null = null;
  let maxMatches = 0;
  
  for (const qa of chatbotData) {
    const matches = qa.keywords.filter(keyword => 
      lowerQuery.includes(keyword)
    ).length;
    
    if (matches > maxMatches) {
      maxMatches = matches;
      bestMatch = qa;
    }
  }
  
  if (bestMatch && maxMatches > 0) {
    return bestMatch.answer;
  }
  
  // Fallback response
  return 'I\'m here to help with your gardening questions! Try asking about watering, soil, pests, diseases, or plant care. You can also use the plant scan feature to diagnose plant health issues.';
}

