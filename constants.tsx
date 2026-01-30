
import { PGItem, Testimonial, Amenity } from './types';

export const COLORS = {
  primary: '#05070A', // Deep Obsidian
  secondary: '#F8F5F0', // Cream White
  accent: '#D4AF37', // Gold
  mutedGold: '#B8860B',
  surface: '#111418', // Rich Charcoal Surface
  border: 'rgba(255, 255, 255, 0.05)',
};

export const FEATURED_PGS: PGItem[] = [
  {
    id: '1',
    name: 'The Azure Heights',
    location: 'Koramangala, Bangalore',
    price: '₹22,000',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=800&auto=format',
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=800&auto=format',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format'
    ],
    tag: 'Premium',
    category: 'Co-living'
  },
  {
    id: '2',
    name: 'Vanguard Suites',
    location: 'Cyber City, Gurgaon',
    price: '₹18,500',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=800&auto=format',
      'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=800&auto=format',
      'https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?q=80&w=800&auto=format'
    ],
    tag: 'Safe',
    category: 'Boys'
  },
  {
    id: '3',
    name: 'Serenity Garden',
    location: 'Vile Parle, Mumbai',
    price: '₹25,000',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=800&auto=format',
      'https://images.unsplash.com/photo-1536376074432-bf121770998a?q=80&w=800&auto=format',
      'https://images.unsplash.com/photo-1620626011761-9963d7521476?q=80&w=800&auto=format'
    ],
    tag: 'Top Rated',
    category: 'Girls'
  },
  {
    id: '4',
    name: 'Elite Habitat',
    location: 'HSR Layout, Bangalore',
    price: '₹16,000',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=800&auto=format',
    images: [
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=800&auto=format',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=800&auto=format'
    ],
    tag: 'Trending',
    category: 'Co-living'
  },
  {
    id: '5',
    name: 'Zen Residence',
    location: 'Banjara Hills, Hyderabad',
    price: '₹20,000',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=800&auto=format',
    images: [
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=800&auto=format',
      'https://images.unsplash.com/photo-1512918766775-84100223932e?q=80&w=800&auto=format',
      'https://images.unsplash.com/photo-1507652313519-d45ad33b0553?q=80&w=800&auto=format'
    ],
    tag: 'Quiet',
    category: 'Boys'
  },
  {
    id: '6',
    name: 'Majestic Living',
    location: 'Salt Lake, Kolkata',
    price: '₹14,500',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=800&auto=format',
    images: [
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=800&auto=format',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format',
      'https://images.unsplash.com/photo-1560184897-67f4a3f9a7fa?q=80&w=800&auto=format'
    ],
    tag: 'Classic',
    category: 'Girls'
  }
];

export const AMENITIES: Amenity[] = [
  { id: '1', name: 'Ultra-Fast Wi-Fi', icon: '📡' },
  { id: '2', name: 'Gourmet Meals', icon: '🍱' },
  { id: '3', name: '3-Tier Security', icon: '🛡️' },
  { id: '4', name: 'Power Backup', icon: '⚡' },
  { id: '5', name: 'Laundry Service', icon: '🧺' },
  { id: '6', name: 'Fitness Center', icon: '🏋️' }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Ananya Sharma',
    role: 'Software Engineer',
    text: "LuxStay completely changed my perspective on co-living. The booking was seamless, and the property exceeds my expectations every day.",
    avatar: 'https://picsum.photos/seed/ananya/100/100'
  },
  {
    id: '2',
    name: 'Rohan Mehra',
    role: 'MBA Student',
    text: "The verification process is what sold me. I knew exactly what I was getting into before I even visited. Truly premium service.",
    avatar: 'https://picsum.photos/seed/rohan/100/100'
  },
  {
    id: '3',
    name: 'Sanya Gupta',
    role: 'UX Designer',
    text: "Modern, clean, and zero brokerage. The app interface itself is a joy to use, reflecting the quality of the stays they offer.",
    avatar: 'https://picsum.photos/seed/sanya/100/100'
  }
];

export const WHO_WE_SERVE = [
  {
    id: 'boys',
    title: 'Boys Stays',
    desc: 'Community and comfort for young men.',
    image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=800&auto=format',
    side: 'left'
  },
  {
    id: 'girls',
    title: 'Girls Stays',
    desc: 'Prioritizing safety and elegance.',
    image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=800&auto=format',
    side: 'left'
  },
  {
    id: 'coliving',
    title: 'Co-Living',
    desc: 'Modern mixed spaces for urbanites.',
    image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=800&auto=format',
    side: 'right'
  },
  {
    id: 'pros',
    title: 'Professionals',
    desc: 'Quiet hubs for the career-focused.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format',
    side: 'right'
  }
];
