import { Service, Staff, Product, Review } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    name: 'Signature Haircut',
    category: 'Hair',
    description: 'A bespoke haircutting experience tailored to your face shape and style preferences by our master stylists.',
    duration: 60,
    price: 2500,
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '2',
    name: 'Luxury Gold Facial',
    category: 'Skin',
    description: 'Rejuvenate your skin with our 24k gold infused facial, designed to brighten and tighten for a youthful glow.',
    duration: 90,
    price: 5500,
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '3',
    name: 'Royal Grooming Ritual',
    category: 'Grooming',
    description: 'The ultimate grooming experience including a haircut, beard trim, and a relaxing head massage.',
    duration: 120,
    price: 4000,
    image: 'https://images.unsplash.com/photo-1621605815841-2dddb39742a3?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '4',
    name: 'Artistic Manicure',
    category: 'Nails',
    description: 'Precision nail shaping and cuticle care followed by high-end gel polish application.',
    duration: 45,
    price: 1800,
    image: 'https://images.unsplash.com/photo-1604654894610-df490668711d?auto=format&fit=crop&q=80&w=800',
  },
];

export const STAFF: Staff[] = [
  {
    id: 's1',
    name: 'Arjun Mehta',
    role: 'Master Stylist',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    rating: 4.9,
  },
  {
    id: 's2',
    name: 'Priya Sharma',
    role: 'Senior Aesthetician',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    rating: 4.8,
  },
  {
    id: 's3',
    name: 'Vikram Singh',
    role: 'Barber Specialist',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
    rating: 5.0,
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Oribe Gold Lust Repair & Restore Shampoo',
    brand: 'Oribe',
    price: 4200,
    image: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&q=80&w=400',
    description: 'Reawaken your hair to its glossiest, healthiest prime.',
    category: 'Haircare',
  },
  {
    id: 'p2',
    name: 'La Mer Crème de la Mer',
    brand: 'La Mer',
    price: 18500,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=400',
    description: 'The moisturizer that started it all.',
    category: 'Skincare',
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    userName: 'Ananya K.',
    rating: 5,
    comment: 'The best salon experience I have had in Mumbai. The service is truly world-class.',
    date: '2024-05-15',
  },
  {
    id: 'r2',
    userName: 'Rohan S.',
    rating: 5,
    comment: 'Vikram is a master of his craft. Highly recommend the Royal Grooming Ritual.',
    date: '2024-05-10',
  },
];
