export interface Freelancer {
  id: string;
  name: string;
  service: string;
  contact: string;
  email?: string;
  rate?: string;
  avatar?: string;
  description?: string;
  services: string[];
  rating?: number;
  reviewCount?: number;
  location?: string;
  experience?: string;
}

export interface Temple {
  id: string;
  name: string;
  deity: string;
  location: string;
  city: string;
  state: string;
  image: string;
  rating: number;
  reviewCount: number;
  timings: {
    morning: string;
    evening: string;
  };
  description: string;
  isPopular?: boolean;
  distance?: string;
  freelanceInformation?: string; // Deprecated, use freelancers instead
  freelancers?: Freelancer[];
  etiquettes?: string[];
  etiquetteOther?: string;
}

export interface Seva {
  id: string;
  templeId: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  category: 'archana' | 'abhishekam' | 'homam' | 'darshan' | 'special';
  availability: 'available' | 'limited' | 'booked';
  maxBookings: number;
  currentBookings: number;
  timings: string[];
  image?: string;
}

export interface TimeSlot {
  id: string;
  time: string;
  available: boolean;
  remainingSlots: number;
}

export interface FamilyMember {
  id: string;
  name: string;
  relationship: 'self' | 'spouse' | 'parent' | 'child' | 'sibling' | 'grandparent' | 'other';
  gotra?: string;
  rashi?: string;
  nakshatra?: string;
  dateOfBirth?: string;
}

export interface Booking {
  id: string;
  templeId: string;
  sevaId: string;
  userId: string;
  date: string;
  timeSlot: string;
  familyMembers: FamilyMember[];
  gotra: string;
  status: 'confirmed' | 'pending' | 'completed' | 'cancelled';
  qrCode: string;
  amount: number;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  avatar?: string;
  familyMembers: FamilyMember[];
  bookings: Booking[];
  credits: number;
  tier: 'silver' | 'gold' | 'platinum';
}

export interface EventParticipant {
  id: string;
  name: string;
  phone: string;
  email?: string;
  relationship?: string;
}

export interface EventRequirement {
  id: string;
  type: 'flowers' | 'food' | 'decoration' | 'photography' | 'priest' | 'music' | 'other';
  description: string;
  supplierId?: string;
  supplierName?: string;
  supplierPhone?: string;
  custom?: boolean;
  isManualSupplier?: boolean; // true if added manually by devotee, false if selected from existing list
}

export interface Event {
  id: string;
  occasion: string;
  date: string;
  location: string;
  templeId?: string;
  templeName?: string;
  participants: EventParticipant[];
  requirements: EventRequirement[];
  status: 'draft' | 'invited' | 'confirmed' | 'completed' | 'cancelled';
  creditsEarned?: number;
  createdAt: string;
  userId: string;
}
