export interface Service {
  id: string;
  name: string;
  category: 'plumbing' | 'heating' | 'ac' | 'electric';
  description: string;
  features: string[];
  startingPrice?: string;
}

export interface Review {
  id: string;
  author: string;
  role: string;
  rating: number;
  text: string;
  response?: string;
  source: string;
  time: string;
  avatar?: string;
  tags?: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface QuoteRequest {
  serviceType: string;
  urgency: string;
  name: string;
  phone: string;
  email: string;
  zipCode: string;
  message: string;
}
