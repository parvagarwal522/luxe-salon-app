export interface Service {
  id: string;
  name: string;
  category: 'Hair' | 'Skin' | 'Nails' | 'Makeup' | 'Grooming';
  description: string;
  duration: number; // in minutes
  price: number;
  image: string;
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  description: string;
  category: string;
}

export interface Booking {
  id: string;
  serviceId: string;
  staffId: string;
  date: string;
  time: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  price: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  points: number;
  membership: 'Standard' | 'Premium' | 'Elite';
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}
