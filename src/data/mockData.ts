import { Temple, Seva, FamilyMember, Freelancer } from '@/types/temple';

export const mockTemples: Temple[] = [
  {
    id: '1',
    name: 'Sri Venkateswara Temple',
    deity: 'Lord Venkateswara',
    location: 'Tirumala Hills',
    city: 'Tirupati',
    state: 'Andhra Pradesh',
    image: '/placeholder.svg',
    rating: 4.9,
    reviewCount: 15420,
    timings: {
      morning: '3:00 AM - 12:00 PM',
      evening: '12:00 PM - 9:00 PM'
    },
    description: 'One of the most sacred and visited temples in India, dedicated to Lord Venkateswara, a form of Vishnu.',
    isPopular: true,
    distance: '2.5 km'
  },
  {
    id: '2',
    name: 'Meenakshi Amman Temple',
    deity: 'Goddess Meenakshi',
    location: 'Temple City',
    city: 'Madurai',
    state: 'Tamil Nadu',
    image: '/placeholder.svg',
    rating: 4.8,
    reviewCount: 12350,
    timings: {
      morning: '5:00 AM - 12:30 PM',
      evening: '4:00 PM - 9:30 PM'
    },
    description: 'Historic Hindu temple dedicated to Goddess Meenakshi and Lord Sundareswarar, known for its stunning architecture.',
    isPopular: true,
    distance: '5.8 km'
  },
  {
    id: '3',
    name: 'Somnath Temple',
    deity: 'Lord Shiva',
    location: 'Prabhas Patan',
    city: 'Veraval',
    state: 'Gujarat',
    image: '/placeholder.svg',
    rating: 4.7,
    reviewCount: 8920,
    timings: {
      morning: '6:00 AM - 12:00 PM',
      evening: '5:00 PM - 9:00 PM'
    },
    description: 'First among the twelve Jyotirlinga shrines of Lord Shiva, located on the western coast of Gujarat.',
    isPopular: true,
    distance: '12.3 km'
  },
  {
    id: '4',
    name: 'Siddhivinayak Temple',
    deity: 'Lord Ganesha',
    location: 'Prabhadevi',
    city: 'Mumbai',
    state: 'Maharashtra',
    image: '/placeholder.svg',
    rating: 4.8,
    reviewCount: 18750,
    timings: {
      morning: '5:30 AM - 12:00 PM',
      evening: '12:00 PM - 9:50 PM'
    },
    description: 'Famous Ganesha temple known for granting wishes. One of the richest temples in Mumbai.',
    distance: '3.2 km'
  },
  {
    id: '5',
    name: 'Kashi Vishwanath Temple',
    deity: 'Lord Shiva',
    location: 'Varanasi Ghats',
    city: 'Varanasi',
    state: 'Uttar Pradesh',
    image: '/placeholder.svg',
    rating: 4.9,
    reviewCount: 21340,
    timings: {
      morning: '3:00 AM - 11:00 AM',
      evening: '12:00 PM - 9:00 PM'
    },
    description: 'One of the most famous Hindu temples dedicated to Lord Shiva, located in the spiritual capital of India.',
    isPopular: true,
    distance: '8.7 km'
  },
  {
    id: '6',
    name: 'Golden Temple',
    deity: 'Guru Granth Sahib',
    location: 'Amritsar',
    city: 'Amritsar',
    state: 'Punjab',
    image: '/placeholder.svg',
    rating: 4.9,
    reviewCount: 28650,
    timings: {
      morning: '4:00 AM - 11:00 PM',
      evening: 'Open 24 hours'
    },
    description: 'The holiest Gurdwara of Sikhism, known for its golden dome and stunning architecture.',
    distance: '15.4 km'
  }
];

export const mockSevas: Seva[] = [
  {
    id: 's1',
    templeId: '1',
    name: 'Suprabhatam Seva',
    description: 'Early morning wake-up prayer service for Lord Venkateswara',
    price: 300,
    duration: '45 mins',
    category: 'archana',
    availability: 'limited',
    maxBookings: 50,
    currentBookings: 42,
    timings: ['3:00 AM', '4:00 AM']
  },
  {
    id: 's2',
    templeId: '1',
    name: 'Abhishekam',
    description: 'Sacred bathing ritual with milk, honey, and holy water',
    price: 750,
    duration: '1 hour',
    category: 'abhishekam',
    availability: 'available',
    maxBookings: 30,
    currentBookings: 18,
    timings: ['5:00 AM', '6:00 AM', '7:00 AM']
  },
  {
    id: 's3',
    templeId: '1',
    name: 'Kalyanam Seva',
    description: 'Divine celestial wedding ceremony of Lord Venkateswara',
    price: 2500,
    duration: '2 hours',
    category: 'special',
    availability: 'limited',
    maxBookings: 20,
    currentBookings: 18,
    timings: ['6:00 AM', '11:00 AM']
  },
  {
    id: 's4',
    templeId: '1',
    name: 'VIP Darshan',
    description: 'Priority darshan with minimal waiting time',
    price: 500,
    duration: '30 mins',
    category: 'darshan',
    availability: 'available',
    maxBookings: 100,
    currentBookings: 65,
    timings: ['7:00 AM', '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM']
  },
  {
    id: 's5',
    templeId: '1',
    name: 'Sahasranama Archana',
    description: 'Recitation of 1000 names of Lord Vishnu with offerings',
    price: 200,
    duration: '30 mins',
    category: 'archana',
    availability: 'available',
    maxBookings: 75,
    currentBookings: 30,
    timings: ['8:00 AM', '10:00 AM', '4:00 PM']
  },
  {
    id: 's6',
    templeId: '2',
    name: 'Abishekam to Goddess',
    description: 'Sacred bathing ritual for Goddess Meenakshi',
    price: 500,
    duration: '1 hour',
    category: 'abhishekam',
    availability: 'available',
    maxBookings: 25,
    currentBookings: 12,
    timings: ['5:30 AM', '6:30 AM']
  },
  {
    id: 's7',
    templeId: '2',
    name: 'Special Pooja',
    description: 'Elaborate pooja with flowers and prasadam',
    price: 350,
    duration: '45 mins',
    category: 'archana',
    availability: 'available',
    maxBookings: 40,
    currentBookings: 22,
    timings: ['7:00 AM', '9:00 AM', '5:00 PM']
  }
];

export const mockFamilyMembers: FamilyMember[] = [
  {
    id: 'f1',
    name: 'Ramesh Kumar',
    relationship: 'self',
    gotra: 'Bharadwaja',
    rashi: 'Mesha',
    nakshatra: 'Ashwini'
  },
  {
    id: 'f2',
    name: 'Lakshmi Devi',
    relationship: 'spouse',
    gotra: 'Kashyapa',
    rashi: 'Vrishabha',
    nakshatra: 'Rohini'
  },
  {
    id: 'f3',
    name: 'Suresh Kumar',
    relationship: 'parent',
    gotra: 'Bharadwaja',
    rashi: 'Simha',
    nakshatra: 'Magha'
  }
];

export const rashiOptions = [
  'Mesha (Aries)', 'Vrishabha (Taurus)', 'Mithuna (Gemini)', 
  'Karka (Cancer)', 'Simha (Leo)', 'Kanya (Virgo)',
  'Tula (Libra)', 'Vrishchika (Scorpio)', 'Dhanu (Sagittarius)',
  'Makara (Capricorn)', 'Kumbha (Aquarius)', 'Meena (Pisces)'
];

export const nakshatraOptions = [
  'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 
  'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha', 'Magha',
  'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra',
  'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha', 'Mula',
  'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta',
  'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati'
];

export const gotraOptions = [
  'Bharadwaja', 'Kashyapa', 'Vashishtha', 'Vishwamitra', 
  'Gautama', 'Jamadagni', 'Atri', 'Agastya', 'Bhrigu',
  'Angirasa', 'Pulastya', 'Pulaha', 'Kratu', 'Marichi'
];

export const mockFreelancers: Freelancer[] = [
  {
    id: 'f1',
    name: 'Priest Ramesh Kumar',
    service: 'Priest Services',
    contact: '+91 98765 43210',
    email: 'ramesh.priest@example.com',
    rate: '₹500/hr',
    description: 'Experienced priest with 15+ years of service. Specializes in all types of poojas, abhishekam, and homam ceremonies.',
    services: ['Pooja Services', 'Abhishekam', 'Homam', 'Archana', 'Marriage Ceremonies'],
    rating: 4.8,
    reviewCount: 125,
    location: 'Tirupati, Andhra Pradesh',
    experience: '15 years'
  },
  {
    id: 'f2',
    name: 'Flower Decorator Lakshmi',
    service: 'Flower Decoration',
    contact: '+91 98765 43211',
    email: 'lakshmi.flowers@example.com',
    rate: '₹2000/event',
    description: 'Expert in traditional and modern flower decorations for temple events, weddings, and festivals.',
    services: ['Garland Making', 'Mandap Decoration', 'Temple Decoration', 'Festival Arrangements'],
    rating: 4.7,
    reviewCount: 89,
    location: 'Madurai, Tamil Nadu',
    experience: '10 years'
  },
  {
    id: 'f3',
    name: 'Prasadam Chef Venkatesh',
    service: 'Prasadam Preparation',
    contact: '+91 98765 43212',
    email: 'venkatesh.prasadam@example.com',
    rate: '₹3000/event',
    description: 'Traditional prasadam preparation for temple events. Specializes in South Indian temple cuisine.',
    services: ['Prasadam Cooking', 'Naivedyam', 'Annadanam', 'Festival Meals'],
    rating: 4.9,
    reviewCount: 156,
    location: 'Tirupati, Andhra Pradesh',
    experience: '12 years'
  },
  {
    id: 'f4',
    name: 'Photographer Suresh',
    service: 'Event Photography',
    contact: '+91 98765 43213',
    email: 'suresh.photo@example.com',
    rate: '₹5000/event',
    description: 'Professional temple event photography and videography. Captures all sacred moments beautifully.',
    services: ['Event Photography', 'Videography', 'Photo Editing', 'Album Design'],
    rating: 4.6,
    reviewCount: 67,
    location: 'Mumbai, Maharashtra',
    experience: '8 years'
  },
  {
    id: 'f5',
    name: 'Musician Anjali',
    service: 'Devotional Music',
    contact: '+91 98765 43214',
    email: 'anjali.music@example.com',
    rate: '₹4000/event',
    description: 'Classical devotional music for temple ceremonies. Plays veena, mridangam, and provides vocal support.',
    services: ['Bhajan Singing', 'Instrumental Music', 'Aarti Music', 'Kirtan'],
    rating: 4.8,
    reviewCount: 98,
    location: 'Varanasi, Uttar Pradesh',
    experience: '11 years'
  },
  {
    id: 'f6',
    name: 'Decorator Rajesh',
    service: 'Temple Decoration',
    contact: '+91 98765 43215',
    email: 'rajesh.decor@example.com',
    rate: '₹3500/event',
    description: 'Specialized in temple and mandap decorations for religious ceremonies and festivals.',
    services: ['Mandap Decoration', 'Temple Setup', 'Festival Decor', 'Lighting'],
    rating: 4.5,
    reviewCount: 73,
    location: 'Delhi, NCR',
    experience: '9 years'
  }
];
