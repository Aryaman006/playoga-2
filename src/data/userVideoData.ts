// Mock API data for user-specific videos

export interface WatchHistory {
  videoId: string;
  title: string;
  thumbnail: string;
  watchedAt: string;
  progress: number;
  duration: number;
  category: string;
  instructor: string;
}

export interface WishlistItem {
  videoId: string;
  title: string;
  thumbnail: string;
  addedAt: string;
  duration: number;
  calories: number;
  difficulty: string;
  category: string;
  instructor: string;
  rating: number;
}

export interface Subscription {
  id: string;
  name: string;
  description: string;
  price: number;
  interval: 'monthly' | 'yearly';
  features: string[];
  status: 'active' | 'canceled' | 'expired';
  startDate: string;
  endDate?: string;
  autoRenew: boolean;
}

// Mock watch history
export const watchHistory: WatchHistory[] = [
  {
    videoId: '1',
    title: 'Warrior Pose - Virabhadrasana',
    thumbnail: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop',
    watchedAt: '2024-01-20T14:30:00Z',
    progress: 65,
    duration: 45,
    category: 'Vinyasa',
    instructor: 'Sarah Williams',
  },
  {
    videoId: '2',
    title: 'Back Reliever Flow',
    thumbnail: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop',
    watchedAt: '2024-01-19T09:15:00Z',
    progress: 100,
    duration: 15,
    category: 'Iyengar',
    instructor: 'Michael Chen',
  },
  {
    videoId: '5',
    title: 'Deep Relax Meditation',
    thumbnail: 'https://images.unsplash.com/photo-1588286840104-8957b019727f?w=800&h=600&fit=crop',
    watchedAt: '2024-01-18T20:00:00Z',
    progress: 100,
    duration: 25,
    category: 'Kundalini',
    instructor: 'David Kumar',
  },
  {
    videoId: '6',
    title: 'Morning Energy Flow',
    thumbnail: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?w=800&h=600&fit=crop',
    watchedAt: '2024-01-17T07:30:00Z',
    progress: 45,
    duration: 20,
    category: 'Vinyasa',
    instructor: 'Sarah Williams',
  },
  {
    videoId: '3',
    title: 'Fat Burner Sequence',
    thumbnail: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&h=600&fit=crop',
    watchedAt: '2024-01-16T16:45:00Z',
    progress: 30,
    duration: 30,
    category: 'Ashtanga',
    instructor: 'Emma Thompson',
  },
];

// Mock wishlist
export const wishlistItems: WishlistItem[] = [
  {
    videoId: '7',
    title: 'Core Strength Builder',
    thumbnail: 'https://images.unsplash.com/photo-1593810450967-f9c42742e326?w=800&h=600&fit=crop',
    addedAt: '2024-01-15T10:00:00Z',
    duration: 35,
    calories: 280,
    difficulty: 'Advanced',
    category: 'Bikram',
    instructor: 'James Rodriguez',
    rating: 4.6,
  },
  {
    videoId: '8',
    title: 'Flexibility Master',
    thumbnail: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop',
    addedAt: '2024-01-14T15:30:00Z',
    duration: 40,
    calories: 200,
    difficulty: 'Intermediate',
    category: 'Iyengar',
    instructor: 'Nina Patel',
    rating: 4.9,
  },
  {
    videoId: '4',
    title: 'Body Pain Remover',
    thumbnail: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=800&h=600&fit=crop',
    addedAt: '2024-01-13T12:00:00Z',
    duration: 20,
    calories: 150,
    difficulty: 'Beginner',
    category: 'Vinyasa',
    instructor: 'Lisa Anderson',
    rating: 5.0,
  },
  {
    videoId: '1',
    title: 'Warrior Pose - Virabhadrasana',
    thumbnail: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop',
    addedAt: '2024-01-12T18:20:00Z',
    duration: 45,
    calories: 300,
    difficulty: 'Intermediate',
    category: 'Vinyasa',
    instructor: 'Sarah Williams',
    rating: 4.8,
  },
];

// Mock subscriptions
export const userSubscriptions: Subscription[] = [
  {
    id: 'sub_1',
    name: 'Playoga Premium',
    description: 'Unlimited access to all yoga classes and premium content',
    price: 29.99,
    interval: 'monthly',
    features: [
      'Unlimited access to 1000+ yoga classes',
      'Personalized workout plans',
      'Download videos for offline viewing',
      'Ad-free experience',
      'Priority customer support',
      'Access to exclusive live sessions',
    ],
    status: 'active',
    startDate: '2024-01-01T00:00:00Z',
    autoRenew: true,
  },
];

export const availableSubscriptions: Subscription[] = [
  {
    id: 'plan_basic',
    name: 'Basic Plan',
    description: 'Perfect for beginners starting their yoga journey',
    price: 9.99,
    interval: 'monthly',
    features: [
      'Access to 100+ beginner classes',
      'Weekly new content',
      'Mobile app access',
      'Community support',
    ],
    status: 'active',
    startDate: '',
    autoRenew: false,
  },
  {
    id: 'plan_premium',
    name: 'Premium Plan',
    description: 'For dedicated practitioners seeking comprehensive training',
    price: 29.99,
    interval: 'monthly',
    features: [
      'Unlimited access to 1000+ classes',
      'Personalized workout plans',
      'Download for offline viewing',
      'Ad-free experience',
      'Priority support',
      'Exclusive live sessions',
    ],
    status: 'active',
    startDate: '',
    autoRenew: false,
  },
  {
    id: 'plan_premium_yearly',
    name: 'Premium Yearly',
    description: 'Save 40% with annual billing',
    price: 179.99,
    interval: 'yearly',
    features: [
      'All Premium Plan features',
      'Save $180 per year',
      '2 months free',
      'Priority feature requests',
      'Annual wellness report',
    ],
    status: 'active',
    startDate: '',
    autoRenew: false,
  },
  {
    id: 'plan_pro',
    name: 'Pro Plan',
    description: 'For instructors and advanced practitioners',
    price: 49.99,
    interval: 'monthly',
    features: [
      'All Premium features',
      'Instructor certification courses',
      'Create custom playlists',
      'Advanced analytics',
      'Private coaching sessions (2/month)',
      'Early access to new content',
    ],
    status: 'active',
    startDate: '',
    autoRenew: false,
  },
];

// Simulated API calls
export const fetchWatchHistory = async (): Promise<WatchHistory[]> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 800));
  return watchHistory;
};

export const fetchWishlist = async (): Promise<WishlistItem[]> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 600));
  return wishlistItems;
};

export const fetchUserSubscriptions = async (): Promise<Subscription[]> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 700));
  return userSubscriptions;
};

export const fetchAvailableSubscriptions = async (): Promise<Subscription[]> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  return availableSubscriptions;
};

export const removeFromWishlist = async (videoId: string): Promise<void> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));
  console.log(`Removed video ${videoId} from wishlist`);
};

export const cancelSubscription = async (subscriptionId: string): Promise<void> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  console.log(`Canceled subscription ${subscriptionId}`);
};
