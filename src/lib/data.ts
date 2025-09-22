import type { Product, Testimonial, BlogPost, HowToUseStep, NavLink } from '@/lib/types';
import { ShieldCheck, Recycle, SprayCan, Sparkles, CircleDot } from 'lucide-react';

export const navLinks: NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/how-to-use', label: 'How to Use' },
  { href: '/where-to-buy', label: 'Where to Buy' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export const products: Product[] = [
  {
    id: '1',
    slug: 'gentle-liquid-handwash',
    name: 'Gentle Liquid Handwash',
    tagline: 'Mild, fast-foaming formula that cleanses without drying.',
    category: 'Handwash',
    description: 'Avershine Gentle Liquid Handwash is a mild, fast-foaming formula that cleanses without drying. Enriched with moisturizers and mild antiseptic agents to keep your hands soft, clean, and healthy.',
    features: ['pH Balanced', 'Dermatologically Tested', 'Enriched with Moisturizers', 'Pleasant Fragrance'],
    safetyNotes: 'For external use only. Avoid contact with eyes. In case of contact, rinse thoroughly with water.',
    ingredients: 'Aqua, Sodium Laureth Sulfate, Cocamidopropyl Betaine, Glycerin, Fragrance, Disodium EDTA, CI 42090.',
    image: 'product-handwash',
    size: '500ml',
  },
  {
    id: '2',
    slug: 'power-toilet-cleaner',
    name: 'Power Toilet Cleaner',
    tagline: 'Concentrated formula for removing limescale and stains.',
    category: 'Toilet Cleaner',
    description: 'Avershine Toilet Cleaner features a concentrated formula for removing tough limescale and stains. It leaves a fresh fragrance and a hygienically clean surface, even under the rim.',
    features: ['Kills 99.9% of Germs', 'Removes Tough Stains', 'Fresh Fragrance', 'Thick Gel Formula'],
    safetyNotes: 'Use only for toilet bowls. Keep out of reach of children. If in contact with skin or eyes, wash immediately with water.',
    ingredients: 'Hydrochloric Acid, Cetyl Trimethyl Ammonium Chloride, Perfume, CI 42090, Water.',
    image: 'product-toilet-cleaner',
    size: '500ml',
  },
  {
    id: '3',
    slug: 'multi-surface-cleaner',
    name: 'Multi-Surface Cleaner',
    tagline: 'Removes grease and grime while being safe on various surfaces.',
    category: 'Surface Cleaner',
    description: 'Avershine Multi-surface cleaner is perfect for kitchen and home. It effectively removes grease and grime while being safe on painted and laminated surfaces, leaving a streak-free shine.',
    features: ['Cuts through Grease', 'Streak-free Shine', 'Safe for Multiple Surfaces', 'Fresh Lemon Scent'],
    safetyNotes: 'Test on a small, inconspicuous area before use. Do not use on untreated wood.',
    ingredients: 'Aqua, Isopropyl Alcohol, Surfactants, Fragrance, CI 19140.',
    image: 'product-surface-cleaner',
    size: '500ml',
  },
  {
    id: '4',
    slug: 'eco-refill-pouch',
    name: 'Eco Refill Pouch',
    tagline: 'Less plastic, same powerful formula.',
    category: 'Refills',
    description: 'Economical refill pouch for Avershine handwash and surface cleaners. Our eco-friendly pouch uses 80% less plastic than a standard bottle, offering the same powerful formula you trust.',
    features: ['80% Less Plastic', 'Economical and Eco-friendly', 'Easy to Pour', 'Compatible with Handwash & Surface Cleaner'],
    safetyNotes: 'Store in a cool, dry place. Pour carefully into an empty, clean Avershine bottle.',
    ingredients: 'Varies based on product. See original product for details.',
    image: 'product-refill',
    size: '1L',
  },
];

export const testimonials: Testimonial[] = [
  {
    quote: 'Avershine products are a staple in our store. Our customers appreciate the quality and effectiveness, especially the handwash.',
    author: 'Ravi Sharma',
    company: 'Modern Mart, Delhi',
  },
  {
    quote: 'As a mother, I trust Avershine to keep my home clean and my family safe. The products are gentle but powerful.',
    author: 'Priya Singh',
    company: 'Homemaker, Mumbai',
  },
  {
    quote: 'The distributor support from Avershine is excellent. Their products are in high demand, making it a great business partnership.',
    author: 'Anil Kumar',
    company: 'Hygiene Supplies Co., Bangalore',
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: '5-tips-for-a-sparkling-clean-kitchen',
    title: '5 Tips for a Sparkling Clean Kitchen',
    excerpt: 'Discover our top tips for keeping your kitchen hygienic and sparkling with Avershine products.',
    imageUrl: 'blog-post-1',
    date: '2024-07-15',
  },
  {
    id: 2,
    slug: 'why-refills-are-the-future-of-home-cleaning',
    title: 'Why Refills Are the Future of Home Cleaning',
    excerpt: 'Learn about the environmental and economic benefits of switching to our eco-friendly refill pouches.',
    imageUrl: 'blog-post-2',
    date: '2024-07-10',
  },
  {
    id: 3,
    slug: 'the-importance-of-hand-hygiene-for-your-family',
    title: 'The Importance of Hand Hygiene for Your Family',
    excerpt: 'A deep dive into why proper handwashing is crucial for preventing illness and how Avershine can help.',
    imageUrl: 'blog-post-3',
    date: '2024-07-05',
  },
];

export const howToUseSteps: HowToUseStep[] = [
  {
    icon: SprayCan,
    title: 'Step 1: Apply',
    description: 'Apply the cleaner directly onto the surface or a cloth for effective cleaning.',
  },
  {
    icon: Sparkles,
    title: 'Step 2: Wipe & Clean',
    description: 'Wipe away dirt and grime. For tough stains, let it sit for a few minutes.',
  },
  {
    icon: ShieldCheck,
    title: 'Step 3: Enjoy Hygiene',
    description: 'Enjoy a sparkling clean, hygienic, and fresh-smelling home.',
  },
];

export const trustBadges = [
  { icon: CircleDot, text: "Made in India" },
  { icon: ShieldCheck, text: "Dermatologically Tested" },
  { icon: Recycle, text: "Environmentally Conscious" },
];
