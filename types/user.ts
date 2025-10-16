export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt: Date;
}

export interface User {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  bio: string;
  stats: {
    countriesVisited: number;
    citiesVisited: number;
    totalTrips: number;
    followers: number;
    following: number;
    postsCount: number;
  };
  badges: Badge[];
  preferences: {
    travelStyle: string[];
    interests: string[];
  };
  isFollowing?: boolean;
  visitedCountries?: string[];
}
