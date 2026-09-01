export interface Course {
  slug: string;
  title: string;
  description: string;
  category: string;
  rating: number;
  reviewCount: number;
  moduleCount: number;
  imageUrl: string;
  imageAlt: string;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  avatarUrl: string;
  avatarAlt: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface NavLink {
  label: string;
  href: string;
}
