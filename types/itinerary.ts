import { User } from './user';
import { Location } from './post';

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  locations: Location[];
  activities: string[];
  estimatedCost: number;
}

export interface Itinerary {
  id: string;
  author: User;
  title: string;
  description: string;
  coverImage: string;
  destination: string;
  duration: number;
  days: ItineraryDay[];
  totalCost: number;
  tags: string[];
  likes: number;
  saves: number;
  isLiked: boolean;
  isSaved: boolean;
  createdAt: Date;
}
