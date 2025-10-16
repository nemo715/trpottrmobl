import { User } from './user';
import { Post } from './post';

export interface Tribe {
  id: string;
  name: string;
  description: string;
  coverImage: string;
  memberCount: number;
  createdBy: User;
  category: string;
  isPrivate: boolean;
  members: User[];
  posts: Post[];
  createdAt: Date;
  activityLevel: 'high' | 'medium' | 'low';
  isMember?: boolean;
}

export interface TribeEvent {
  id: string;
  tribeId: string;
  title: string;
  description: string;
  location: string;
  date: Date;
  attendees: User[];
}
