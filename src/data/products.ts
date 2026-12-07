export type ProductCategory =
  | 'All'
  | 'Gym & Fitness'
  | 'Commercial & Entrance'
  | 'Agricultural & Wet Zones'
  | 'Kids & Play';

export type SurfaceProfileType =
  | 'solid-top'
  | 'cow-mat'
  | 'puzzle-gym'
  | 'epdm-roll'
  | 'four-side-interlock'
  | 'rubber-tile'
  | 'eva-puzzle'
  | 'wooden-texture'
  | 'amoeba-top'
  | 'rubber-hollow'
  | 'polypropylene-door';

export interface FlooringProduct {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  sizes: string;
  thicknesses: string;
  thicknessOptions: string[];
  features: string[];
  image?: string;
  profileType: SurfaceProfileType;
  surfaceCode: string;
}

export const BRAND_CONTACT = {
  company: 'Mooverrub',
  email: 'moverrub@gmail.com',
  phoneDisplay: '8075486075',
  phoneHref: 'tel:+918075486075',
  whatsappUrl: 'https://wa.me/918075486075',
  instagramUrl: 'https://www.instagram.com/mooverrub?hvrq=MXNjZ3hsZHV6YXRzMw%3D%3D',
  logoPath: '/assets/aistudio/e941600f-b559-4b68-86c2-0ad64abfd322_98109b9d.jpg',
  heroImagePath: '/src/assets/images/hero_commercial_gym_1796649155782.jpg',
};

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'All',
  'Gym & Fitness',
  'Commercial & Entrance',
  'Agricultural & Wet Zones',
  'Kids & Play',
];

export const PRODUCTS: FlooringProduct[] = [
  {
    id: 'solid-top-gym-mats',
    name: 'Solid Top Gym Mats',
    category: 'Gym & Fitness',
    sizes: 'Standard gym slab sizes & custom dimensions available',
    thicknesses: '15mm, 20mm, 25mm / custom',
    thicknessOptions: ['15mm', '20mm', '25mm', 'Custom'],
    features: [
      'Smooth, high-density solid top surface',
      'Superior shock and barbell impact absorption',
      'Noise and vibration reduction',
      'Easy to clean and highly durable',
    ],
    image: '/src/assets/images/solid_top_gym_mat_1796649156761.jpg',
    profileType: 'solid-top',
    surfaceCode: 'MR-STG',
  },
  {
    id: 'cow-mats',
    name: 'Cow Mats',
    category: 'Agricultural & Wet Zones',
    sizes: 'Standard livestock stall dimensions & custom sizes available',
    thicknesses: '17mm, 22mm',
    thicknessOptions: ['17mm', '22mm'],
    features: [
      'Ergonomic cushioning for cattle comfort and joint protection',
      'Anti-slip top surface to prevent injuries',
      'Moisture-resistant, hygienic, and easy to wash',
    ],
    image: '/src/assets/images/cow_mat_livestock_1796649157240.jpg',
    profileType: 'cow-mat',
    surfaceCode: 'MR-CM',
  },
  {
    id: 'rubber-puzzle-gym-mats',
    name: 'Rubber Puzzle Gym Mats',
    category: 'Gym & Fitness',
    sizes: 'Modular interlocking puzzle tile sizes (e.g., 1m x 1m / custom)',
    thicknesses: '12mm, 15mm, 20mm',
    thicknessOptions: ['12mm', '15mm', '20mm'],
    features: [
      'Precision puzzle-edge locking for seamless, gap-free installation',
      'Shock-absorbing and slip-resistant',
      'Quick assembly and easy reconfiguration without adhesives',
    ],
    image: '/src/assets/images/puzzle_gym_mat_1796649156820.jpg',
    profileType: 'puzzle-gym',
    surfaceCode: 'MR-RPG',
  },
  {
    id: 'rubber-gym-epdm-roll',
    name: 'Rubber Gym EPDM Roll',
    category: 'Gym & Fitness',
    sizes: 'Continuous roll widths with custom roll lengths available',
    thicknesses: '6mm, 8mm, 10mm',
    thicknessOptions: ['6mm', '8mm', '10mm'],
    features: [
      'Premium EPDM fleck/color finish for modern fitness studios and functional zones',
      'Seamless wall-to-wall coverage with minimal joints',
      'High wear and abrasion resistance',
    ],
    image: '/src/assets/images/epdm_rubber_roll_1796649157573.jpg',
    profileType: 'epdm-roll',
    surfaceCode: 'MR-EPDM',
  },
  {
    id: '4-side-interlocking-mat',
    name: '4-Side Interlocking Mat',
    category: 'Gym & Fitness',
    sizes: 'Modular square tile sizes & custom dimensions available',
    thicknesses: '15mm, 20mm',
    thicknessOptions: ['15mm', '20mm'],
    features: [
      'Secure interlocking tabs on all four sides to prevent tile shifting under intense movement',
      'High load-bearing capacity',
      'Easy installation and individual tile replacement',
    ],
    profileType: 'four-side-interlock',
    surfaceCode: 'MR-4SI',
  },
  {
    id: 'rubber-tile-type-mat',
    name: 'Rubber Tile Type Mat',
    category: 'Gym & Fitness',
    sizes: 'Precision-cut square/rectangular tile sizes & custom dimensions',
    thicknesses: '15mm, 25mm, 30mm',
    thicknessOptions: ['15mm', '25mm', '30mm'],
    features: [
      'Heavy-duty modular tile design for free-weight zones and commercial spaces',
      'Excellent impact and sound insulation',
      'Clean, uniform geometric finish',
    ],
    profileType: 'rubber-tile',
    surfaceCode: 'MR-RTT',
  },
  {
    id: 'eva-puzzle-kids-mat',
    name: 'EVA Puzzle (Kids Mat)',
    category: 'Kids & Play',
    sizes: 'Modular interlocking play tile sizes & custom coverage sets',
    thicknesses: '10mm, 12mm, 15mm',
    thicknessOptions: ['10mm', '12mm', '15mm'],
    features: [
      "Soft, lightweight, cushioned surface ideal for kids' play areas, nurseries, and schools",
      'Interlocking puzzle edges',
      'Safe, non-slip, and easy to wipe clean',
    ],
    profileType: 'eva-puzzle',
    surfaceCode: 'MR-EVA',
  },
  {
    id: 'wooden-texture-gym-mat',
    name: 'Wooden Texture Gym Mat',
    category: 'Gym & Fitness',
    sizes: 'Modular mat / plank-style tile sizes & custom dimensions',
    thicknesses: '12mm, 15mm, 20mm',
    thicknessOptions: ['12mm', '15mm', '20mm'],
    features: [
      'Realistic wooden texture aesthetic combined with the shock absorption and durability of rubber',
      'Ideal for boutique studios, functional areas, and commercial interiors',
      'Low maintenance',
    ],
    image: '/src/assets/images/wooden_texture_gym_mat_1796649158476.jpg',
    profileType: 'wooden-texture',
    surfaceCode: 'MR-WTG',
  },
  {
    id: 'amoeba-top',
    name: 'Amoeba Top',
    category: 'Commercial & Entrance',
    sizes: 'Standard commercial mat sizes & custom cut sizes available',
    thicknesses: '12mm, 16mm',
    thicknessOptions: ['12mm', '16mm'],
    features: [
      'Distinctive amoeba-patterned anti-slip surface for multi-directional traction',
      'High durability and underfoot comfort',
      'Suitable for high-traffic commercial and utility areas',
    ],
    profileType: 'amoeba-top',
    surfaceCode: 'MR-AT',
  },
  {
    id: 'rubber-hollow-mat',
    name: 'Rubber Hollow Mat',
    category: 'Agricultural & Wet Zones',
    sizes: 'Standard drainage mat sizes & custom lengths available',
    thicknesses: '12mm, 16mm, 22mm',
    thicknessOptions: ['12mm', '16mm', '22mm'],
    features: [
      'Open hollow-hole design for rapid drainage of water, mud, and debris',
      'Anti-fatigue cushioning and high slip resistance in wet zones, entrances, kitchens, and workstations',
    ],
    profileType: 'rubber-hollow',
    surfaceCode: 'MR-RHM',
  },
  {
    id: 'polypropylene-door-mat',
    name: 'Polypropylene Door Mat',
    category: 'Commercial & Entrance',
    sizes: 'Standard entrance mat sizes & custom doorway sizes available',
    thicknesses: '6mm, 8mm, 10mm',
    thicknessOptions: ['6mm', '8mm', '10mm'],
    features: [
      'High-scrape polypropylene surface that effectively traps dirt, dust, and moisture at entryways',
      'Sturdy non-slip backing',
      'Weather-resistant and easy to clean',
    ],
    profileType: 'polypropylene-door',
    surfaceCode: 'MR-PPD',
  },
];
