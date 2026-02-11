
export enum Page {
  Home = 'home',
  About = 'about',
  Programs = 'programs',
  Membership = 'membership',
  Contact = 'contact',
  AIHub = 'ai-hub',
  Admin = 'admin'
}

export interface Trainer {
  id: string;
  name: string;
  specialty: string;
  image: string;
}

export interface Transformation {
  id: string;
  title: string;
  before: string;
  after: string;
  description: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  date: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  price: number;
  features: string[];
  billing: 'monthly' | 'quarterly' | 'yearly';
}

export interface UserProgress {
  date: string;
  weight: number;
  bodyFat?: number;
}
