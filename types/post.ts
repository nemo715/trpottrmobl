import { User } from './user';

export interface Location {
  id: string;
  name: string;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
}

export interface MediaItem {
  id: string;
  type: 'photo' | 'video';
  url: string;
  thumbnail?: string;
}

export interface Comment {
  id: string;
  author: User;
  content: string;
  timestamp: Date;
  likes: number;
}

export interface Post {
  id: string;
  author: User;
  type: 'photo' | 'video' | 'carousel' | 'itinerary';
  media: MediaItem[];
  caption: string;
  location: Location;
  likes: number;
  comments: Comment[];
  timestamp: Date;
  tags: string[];
  isLiked: boolean;
  isSaved: boolean;
  viewCount: number;
}

export interface Story {
  id: string;
  author: User;
  media: MediaItem;
  timestamp: Date;
  isViewed: boolean;
}
