export interface Benefit {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  tags: string[];
  features: string[];
  demoUrl?: string; // We can show an interactive simulated preview in the browser!
}

export interface Step {
  number: number;
  title: string;
  description: string;
  badge: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  text: string;
  rating: number;
  avatarUrl: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
