
import React from 'react';
import { MembershipPlan, Trainer, Transformation } from './types';

export const GYM_NAME = "Prime Elite Gym";
export const CONTACT_PHONE = "9682524865";
export const LOCATION = "Ludhiana, Punjab";

export const INITIAL_MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: '1',
    name: 'Standard Monthly',
    price: 1500,
    billing: 'monthly',
    features: ['Access to Gym', 'General Training', 'Locker Facility', 'Ludhiana Exclusive Access']
  },
  {
    id: '2',
    name: 'Elite Quarterly',
    price: 4000,
    billing: 'quarterly',
    features: ['Access to Gym', 'CrossFit Sessions', 'Diet Consultation', 'Steam Bath Access']
  },
  {
    id: '3',
    name: 'Pro Yearly',
    price: 12000,
    billing: 'yearly',
    features: ['Full 24/7 Access', 'Personal Training (4 sessions/mo)', 'Premium Locker', 'Merchandise Kit', 'All-India Network Access']
  }
];

export const INITIAL_TRAINERS: Trainer[] = [
  { id: 't1', name: 'Vikram Singh', specialty: 'Bodybuilding & Powerlifting', image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&h=600&fit=crop' },
  { id: 't2', name: 'Sanya Malhotra', specialty: 'Yoga & Functional Training', image: 'https://images.unsplash.com/photo-1548690312-e3b507d17a12?w=400&h=600&fit=crop' },
  { id: 't3', name: 'Rahul Verma', specialty: 'Weight Loss Specialist', image: 'https://images.unsplash.com/photo-1491756975177-a13d74ed1e2f?w=400&h=600&fit=crop' },
];

export const INITIAL_TRANSFORMATIONS: Transformation[] = [
  { id: 'tr1', title: 'Lost 25kg in 6 Months', before: 'https://picsum.photos/seed/before1/400/400', after: 'https://picsum.photos/seed/after1/400/400', description: 'Sunil transformed his physique through strict diet and consistent CrossFit sessions.' },
  { id: 'tr2', title: 'Muscle Mass Gain', before: 'https://picsum.photos/seed/before2/400/400', after: 'https://picsum.photos/seed/after2/400/400', description: 'Aniket gained 10kg of lean muscle in under a year with our personal trainers.' },
];
