
export type PGCategory = 'Boys' | 'Girls' | 'Co-living';

export interface PGItem {
  id: string;
  name: string;
  location: string;
  price: string;
  rating: number;
  image: string; // Featured image
  images: string[]; // Multiple images (Room, Bed, Washroom, etc.)
  tag?: string;
  category: PGCategory;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  avatar: string;
}

export interface Amenity {
  id: string;
  name: string;
  icon: string;
}
