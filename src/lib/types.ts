export type NavLink = {
  href: string;
  label: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: 'Handwash' | 'Toilet Cleaner' | 'Surface Cleaner' | 'Refills';
  description: string;
  features: string[];
  safetyNotes: string;
  ingredients: string;
  image: string; // id from placeholder-images.json
  size: string;
};

export type Testimonial = {
  quote: string;
  author: string;
  company?: string;
};

export type BlogPost = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  imageUrl: string; // id from placeholder-images.json
  date: string;
};

export type HowToUseStep = {
  icon: React.ElementType;
  title: string;
  description: string;
};
