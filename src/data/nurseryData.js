/**
 * Central configuration & catalog for Garden Easy Nursery.
 * Update SITE_CONFIG with your exact phone number, shop address,
 * Google Maps share link, and social profile URLs before going live.
 */
export const SITE_CONFIG = {
  businessName: 'Garden Easy Nursery',
  tagline: 'Wanowrie, Pune · Est. 10+ Years',
  yearsExperience: '10+',
  // Enter digits only with country code (91 for India) — no '+' or spaces.
  whatsappNumber: '919822000000',
  displayPhone: '+91 98220 00000',
  email: 'hello@gardeneasynursery.in',
  addressLine1: 'Near Jagtap Chowk, Wanowrie',
  addressLine2: 'Pune, Maharashtra 411040',
  hours: 'Open Daily · 8:30 AM – 8:00 PM',
  // Replace with your exact Google Business Profile / Maps link
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Wanowrie+Pune+Maharashtra+411040',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Wanowrie,Pune,Maharashtra,411040&t=&z=14&ie=UTF8&iwloc=&output=embed',
  socials: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
    googleBusiness: 'https://www.google.com/maps/search/?api=1&query=Garden+Easy+Nursery+Wanowrie+Pune',
  },
  defaultWhatsAppMessage:
    "Hi Garden Easy Nursery! I visited your website and would like to enquire about plants & gardening supplies.",
};

export function buildWhatsAppUrl(message = SITE_CONFIG.defaultWhatsAppMessage) {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const CATEGORIES = [
  { id: 'all', label: 'All Offerings' },
  { id: 'indoor', label: 'Indoor Plants' },
  { id: 'exotic', label: 'Orchids & Succulents' },
  { id: 'outdoor', label: 'Outdoor & Flowering' },
  { id: 'supplies', label: 'Tools & Supplies' },
];

export const CATALOG_ITEMS = [
  {
    id: 'phalaenopsis-orchids',
    category: 'exotic',
    categoryLabel: 'Exotic Plants',
    name: 'Exotic Phalaenopsis Orchids',
    priceHint: 'From ₹650',
    badge: 'Specialty',
    careTags: ['Bright Indirect Light', 'Long-Lasting Blooms'],
    image: './images/exotic-orchids.jpg',
    description:
      'Hand-picked blooming orchids in white, magenta, and blush tones—acclimatized for Pune homes and ideal for living rooms or gifting.',
  },
  {
    id: 'succulent-collection',
    category: 'exotic',
    categoryLabel: 'Exotic Plants',
    name: 'Curated Succulent & Cactus Trio',
    priceHint: 'From ₹180',
    badge: 'Low Water',
    careTags: ['Sunny Sill', 'Beginner Friendly'],
    image: './images/succulents-collection.jpg',
    description:
      'Echeveria, Haworthia, Crassula Jade, and Aloe varieties potted in breathable terracotta & stoneware with gritty cactus mix.',
  },
  {
    id: 'monstera-indoor',
    category: 'indoor',
    categoryLabel: 'Indoor Plants',
    name: 'Monstera & Designer Foliage',
    priceHint: 'From ₹350',
    badge: 'Bestseller',
    careTags: ['Medium Light', 'Air Purifying'],
    image: './images/indoor-plants.jpg',
    description:
      'Lush Monstera Deliciosa, Fiddle Leaf Fig, Peace Lily, and Snake Plants grown strong for apartments, balconies, and offices.',
  },
  {
    id: 'air-purifying-pack',
    category: 'indoor',
    categoryLabel: 'Indoor Plants',
    name: 'Air-Purifying Indoor Set',
    priceHint: 'From ₹250',
    badge: 'Low Maintenance',
    careTags: ['Low Light OK', 'Apartment Ready'],
    image: './images/air-purifying-plants.jpg',
    description:
      'Resilient ZZ Plant, Sansevieria, Money Plant, and Areca Palm varieties that thrive indoors with minimal weekly watering.',
  },
  {
    id: 'outdoor-bloomers',
    category: 'outdoor',
    categoryLabel: 'Outdoor & Flowering',
    name: 'Bougainvillea & Hibiscus Blooms',
    priceHint: 'From ₹150',
    badge: 'Full Sun',
    careTags: ['Balcony & Terrace', 'Year-Round Color'],
    image: './images/outdoor-flowers.jpg',
    description:
      'Sun-loving flowering shrubs including multi-shade Bougainvillea, Hibiscus, Mogra jasmine, and seasonal marigold & rose bushes.',
  },
  {
    id: 'terrace-herbs',
    category: 'outdoor',
    categoryLabel: 'Outdoor & Flowering',
    name: 'Kitchen Herbs & Fruit Saplings',
    priceHint: 'From ₹120',
    badge: 'Fresh Harvest',
    careTags: ['Organic Ready', 'Terrace Friendly'],
    image: './images/terrace-herbs.jpg',
    description:
      'Healthy Curry Leaf, Tulsi, Mint, Lemongrass, Chilli, and grafted Lime & Guava saplings ready for Pune terrace gardens.',
  },
  {
    id: 'gardening-tools-kit',
    category: 'supplies',
    categoryLabel: 'Tools & Supplies',
    name: 'Pruning Shears & Hand Tool Kit',
    priceHint: 'From ₹220',
    badge: 'Durable Steel',
    careTags: ['Rust Resistant', 'Ergonomic Grip'],
    image: './images/gardening-tools-supplies.jpg',
    description:
      'Sharp bypass secateurs, steel trowels, cultivators, watering cans, and spray bottles trusted by home gardeners and landscapers.',
  },
  {
    id: 'soil-pots-supplies',
    category: 'supplies',
    categoryLabel: 'Tools & Supplies',
    name: 'Organic Soil, Compost & Planters',
    priceHint: 'From ₹90',
    badge: 'Complete Care',
    careTags: ['Coco Peat & Vermicompost', 'Terracotta & Ceramic'],
    image: './images/terracotta-planters.jpg',
    description:
      'Nutrient-rich vermicompost, washed coco peat, perlite, orchid bark, neem cake, organic fertilizers, and breathable planters.',
  },
];

export const SPECIALTIES = [
  {
    title: 'Indoor & Air-Purifying Greens',
    description:
      'Shaded-grown foliage suited for Wanowrie and Pune apartments—from low-light Snake Plants to statement Monsteras and palms.',
    accent: 'Home & Office',
  },
  {
    title: 'Exotic Orchids & Succulents',
    description:
      'Rare blooming Phalaenopsis & Dendrobium orchids, desert roses, and sculptural succulents cared for by experienced horticulturists.',
    accent: 'Collector Favorites',
  },
  {
    title: 'Outdoor Flowering & Landscaping',
    description:
      'Sun-hardy Bougainvillea, fragrant Mogra, Hibiscus, hedging plants, and seasonal blooms for balconies, bungalows, and terraces.',
    accent: 'Sun-Hardy Stock',
  },
  {
    title: 'Tools, Soils & Horticultural Supplies',
    description:
      'Everything from terracotta & ceramic pots to organic vermicompost, coco peat, orchid media, neem oil, and precision pruning tools.',
    accent: 'One-Stop Shop',
  },
];

export const TRUST_PILLARS = [
  {
    stat: '10+ Years',
    label: 'Serving Wanowrie & Pune',
    detail: 'Over a decade of neighborhood trust helping families, apartment balconies, and landscapers grow thriving gardens.',
  },
  {
    stat: 'Pune-Acclimatized',
    label: 'Healthy Nursery Stock',
    detail: 'Plants are nurtured in local light and humidity conditions so they transition smoothly to your home.',
  },
  {
    stat: 'Guided Care',
    label: 'Honest Horticultural Advice',
    detail: 'Unsure which pot, soil mix, or sunlight spot fits? Chat with us on WhatsApp or visit in person for tailored guidance.',
  },
  {
    stat: 'Direct WhatsApp',
    label: 'Fast Personal Ordering',
    detail: 'No complicated checkout—message us directly to check fresh stock, see live photos of current plants, and arrange pickup or local delivery.',
  },
];
