import { Product, FoodPairing, Ingredient, Testimonial } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'blaze-single-250',
    name: 'BLAZE CHILI OIL',
    subtitle: 'Signature Heat Formula',
    volume: '250 ML',
    price: 699,
    originalPrice: 799,
    tag: 'ORIGINAL SIGNATURE',
    description: 'Deep crimson chili oil packed with bold heat, rich texture and unapologetic flavor. Hand-crafted in small batches with cold-pressed aromatics and crunchy toasted Sichuan chilies.',
    features: [
      '01 — DEEP HEAT: A slow-building, lingering chili kick.',
      '02 — RICH FLAVOR: Savory, aromatic and intensely flavorful.',
      '03 — CRISPY CHILI: Texture that stays crisp on the plate.',
      '04 — GOES EVERYWHERE: Noodles. Eggs. Pizza. Rice. Everything.'
    ],
    heatLevel: 5,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'blaze-duo-pack',
    name: 'BLAZE DUO — SHARE THE HEAT',
    subtitle: 'Two Bottle Reserve Pack',
    volume: '2 × 250 ML',
    price: 1299,
    originalPrice: 1398,
    tag: 'SAVE ₹99 • MOST POPULAR',
    description: 'One bottle for the kitchen counter, one for late-night emergency cravings. Keep one, gift one, or blaze through both.',
    features: [
      'Double the crispy crunch and slow-burn crimson oil',
      'Custom embossed matte black collector gift box',
      'Free express domestic shipping across India',
      'Zero preservatives, 100% natural infusion'
    ],
    heatLevel: 5,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'blaze-triple-crate',
    name: 'THE BLAZE SYNDICATE CRATE',
    subtitle: 'Triple Batch + Matte Black Drizzle Spoon',
    volume: '3 × 250 ML + Spoon',
    price: 1799,
    originalPrice: 2097,
    tag: 'LIMITED RUN • COLLECTOR EDITION',
    description: 'The ultimate collector edition for true heat purists. Includes 3 full bottles of BLAZE Chili Oil and a laser-engraved matte black titanium drizzle spoon.',
    features: [
      '3 full-size 250ml bottles of BLAZE signature oil',
      'Custom laser-engraved titanium drizzle spoon',
      'Numbered batch certificate of heat purity',
      'Priority restock access on limited small-batch drops'
    ],
    heatLevel: 5,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=1200&auto=format&fit=crop'
  }
];

export const FOOD_PAIRINGS: FoodPairing[] = [
  {
    id: 'spicy-noodles',
    name: 'SPICY NOODLES',
    tagline: 'Silk, Crunch, Slow Burn',
    description: 'Glossy hand-pulled wheat noodles tossed in hot wok-seared scallions, dark soy, and three generous spoonfuls of BLAZE chili crunch.',
    heatProfile: 'High heat, deep savory umami glaze',
    chefTip: 'Pour 2 tablespoons over hot noodles and stir vigorously so the red chili oil coats every strand.',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'crispy-eggs',
    name: 'CRISPY EGGS',
    tagline: 'Lacy Edges, Molten Yolk',
    description: 'Sunny-side-up organic eggs fried directly in blistering hot chili oil until the edges bubble and turn golden-crisp with liquid gold yolks.',
    heatProfile: 'Crisp texture with rich creamy yolk contrast',
    chefTip: 'Fry the egg in 1 tbsp of BLAZE oil, then drizzle an extra spoonful right over the molten yolk.',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'charred-pizza',
    name: 'PIZZA',
    tagline: 'Wood-Fired Crust, Crimson Drizzle',
    description: 'Artisan leopard-spotted sourdough pizza topped with aged mozzarella, blistered tomatoes, and finished with a hot crimson spiral of BLAZE.',
    heatProfile: 'Smoky, charred crust with hot aromatic kick',
    chefTip: 'Never bake the chili oil; always drizzle it fresh the second the pizza leaves the 900° wood fire oven.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'fried-rice',
    name: 'FRIED RICE',
    tagline: 'Wok Hei & Crispy Garlic Flakes',
    description: 'Jasmine rice tossed in a smoking carbon steel wok with charred scallions, dark tamari, and heavy spoonfuls of crispy chili sediments.',
    heatProfile: 'Complex aromatic crunch with lingering warmth',
    chefTip: 'Fold in the crispy chili flakes during the final 30 seconds of high-heat wok tossing.',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=1200&auto=format&fit=crop'
  }
];

export const INGREDIENTS: Ingredient[] = [
  {
    id: 'chili-peppers',
    name: 'GUNTUR & SICHUAN CHILIES',
    role: 'THE BASE HEAT',
    origin: 'Andhra Pradesh & Sichuan Valley',
    description: 'Sun-dried premium whole red chilies selected for deep fiery crimson color, fierce heat, and subtle smoky undertones.',
    image: 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'toasted-garlic',
    name: 'SLOW-ROASTED GARLIC',
    role: 'THE CRUNCH',
    origin: 'Himachal Pradesh',
    description: 'Thinly slivered mountain garlic fried slowly in small copper kettles to achieve a shatteringly crisp texture and sweet, nutty savoriness.',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'chili-flakes',
    name: 'COARSE CHILI FLAKES & SEEDS',
    role: 'THE TEXTURE',
    origin: 'Slow Stone Ground',
    description: 'Crushed into chunky uneven flakes and toasted chili seeds that stay distinct and crunchy in every bite without turning soggy.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'cold-pressed-oil',
    name: 'COLD-PRESSED AROMATICS',
    role: 'THE VEHICLE',
    origin: 'Star Anise, Cassia Bark, Black Cardamom',
    description: 'High smoke-point cold-pressed golden oil infused at precisely 130°C with star anise, cinnamon bark, and scallion roots for 4 hours.',
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?q=80&w=1000&auto=format&fit=crop'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    quote: '“MY NOODLES HAVE NEVER RECOVERED. I PUT THIS ON EVERYTHING I TOUCH.”',
    author: 'VIKRAM S.',
    location: 'MUMBAI, IN',
    verified: true,
    favoriteDish: 'Garlic Scallion Noodles'
  },
  {
    id: 'test-2',
    quote: '“REPLACED EVERY HOT SAUCE ON MY COUNTERTOP. THE CRISP TEXTURE IS ADDICTIVE.”',
    author: 'PRIYA M.',
    location: 'BENGALURU, IN',
    verified: true,
    favoriteDish: 'Crispy Fried Eggs'
  },
  {
    id: 'test-3',
    quote: '“THIS IS NOT A CONDIMENT. THIS IS PURE CULINARY REBELLION. UNBELIEVABLE DEPTH.”',
    author: 'MARCUS L.',
    location: 'DELHI, IN',
    verified: true,
    favoriteDish: 'Wood-Fired Neapolitan Pizza'
  },
  {
    id: 'test-4',
    quote: '“THE HEAT IS REAL AND LINGERS BEAUTIFULLY WITHOUT SACRIFICING AN OUNCE OF FLAVOR.”',
    author: 'ANANYA R.',
    location: 'HYDERABAD, IN',
    verified: true,
    favoriteDish: 'Midnight Egg Fried Rice'
  }
];
