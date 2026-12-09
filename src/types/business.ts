export type PageRoute = 'home' | 'about' | 'services' | 'contact';

export type ServiceCategory = 'all' | 'jewelry' | 'accessories' | 'gifts' | 'styling';

export type CurrencyCode = 'AFN' | 'USD';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  timeline: string;
  priceAfn: number;
  priceUsd: number;
  isFree?: boolean;
  availability: string;
  imageSrc?: string;
  imageAlt?: string;
  visualType?: 'jewelry' | 'silk' | 'giftbox' | 'styling';
}

export interface CartItem {
  service: ServiceItem;
  quantity: number;
}

export interface CaseStudy {
  id: string;
  client: string;
  sector: string;
  serviceRef: string;
  metric: string;
  timeframe: string;
  summary: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  serviceUsed: string;
  quote: string;
  outcome: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
}

export interface ConsultationRequest {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  serviceId: string;
  serviceTitle: string;
  budgetRange: string;
  message: string;
  createdAt: string;
}
