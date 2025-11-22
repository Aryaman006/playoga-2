export interface YogaVideo {
  id: string;
  title: string;
  category: string;
  duration: number; // in minutes
  calories: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  instructor: string;
  thumbnail: string;
  tags: string[];
  description: string;
  rating: number;
  views: number;
  focus: string;
}

export interface YogaCategory {
  id: string;
  name: string;
  workoutCount: number;
  icon: string;
  color: string;
}

export const yogaCategories: YogaCategory[] = [
  { id: 'vinyasa', name: 'Vinyasa', workoutCount: 20, icon: '🧘', color: 'from-indigo-500 to-purple-500' },
  { id: 'jivamukti', name: 'Jivamukti', workoutCount: 15, icon: '🌊', color: 'from-blue-500 to-cyan-500' },
  { id: 'ashtanga', name: 'Ashtanga', workoutCount: 35, icon: '⚡', color: 'from-orange-500 to-red-500' },
  { id: 'iyengar', name: 'Iyengar', workoutCount: 12, icon: '🧘‍♀️', color: 'from-green-500 to-emerald-500' },
  { id: 'bikram', name: 'Bikram', workoutCount: 20, icon: '🔥', color: 'from-red-500 to-pink-500' },
  { id: 'kundalini', name: 'Kundalini', workoutCount: 10, icon: '✨', color: 'from-purple-500 to-pink-500' },
];

export const mockVideos: YogaVideo[] = [
  {
    id: '1',
    title: 'Warrior Pose - Virabhadrasana',
    category: 'Vinyasa',
    duration: 45,
    calories: 300,
    difficulty: 'Intermediate',
    instructor: 'Sarah Williams',
    thumbnail: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop',
    tags: ['Stretching', 'Evening'],
    description: 'Build strength and flexibility with this powerful warrior pose sequence. Perfect for evening practice.',
    rating: 4.8,
    views: 12500,
    focus: 'Strength Building',
  },
  {
    id: '2',
    title: 'Back Reliever Flow',
    category: 'Iyengar',
    duration: 15,
    calories: 125,
    difficulty: 'Beginner',
    instructor: 'Michael Chen',
    thumbnail: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop',
    tags: ['Back Pain', 'Quick'],
    description: 'Gentle movements to relieve back tension and improve posture.',
    rating: 4.9,
    views: 25000,
    focus: 'Pain Relief',
  },
  {
    id: '3',
    title: 'Fat Burner Sequence',
    category: 'Ashtanga',
    duration: 30,
    calories: 250,
    difficulty: 'Advanced',
    instructor: 'Emma Thompson',
    thumbnail: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&h=600&fit=crop',
    tags: ['Weight Loss', 'Cardio'],
    description: 'High-intensity yoga flow designed to burn calories and boost metabolism.',
    rating: 4.7,
    views: 18000,
    focus: 'Weight Loss',
  },
  {
    id: '4',
    title: 'Body Pain Remover',
    category: 'Vinyasa',
    duration: 20,
    calories: 150,
    difficulty: 'Beginner',
    instructor: 'Lisa Anderson',
    thumbnail: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=800&h=600&fit=crop',
    tags: ['Recovery', 'Gentle'],
    description: 'Therapeutic poses to ease body aches and promote healing.',
    rating: 5.0,
    views: 30000,
    focus: 'Recovery',
  },
  {
    id: '5',
    title: 'Deep Relax Meditation',
    category: 'Kundalini',
    duration: 25,
    calories: 100,
    difficulty: 'Beginner',
    instructor: 'David Kumar',
    thumbnail: 'https://images.unsplash.com/photo-1588286840104-8957b019727f?w=800&h=600&fit=crop',
    tags: ['Meditation', 'Relaxation'],
    description: 'Calm your mind and body with guided meditation and gentle stretches.',
    rating: 4.9,
    views: 22000,
    focus: 'Stress Relief',
  },
  {
    id: '6',
    title: 'Morning Energy Flow',
    category: 'Vinyasa',
    duration: 20,
    calories: 175,
    difficulty: 'Intermediate',
    instructor: 'Sarah Williams',
    thumbnail: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?w=800&h=600&fit=crop',
    tags: ['Morning', 'Energy'],
    description: 'Start your day with an energizing flow to awaken body and mind.',
    rating: 4.8,
    views: 15000,
    focus: 'Energy Boost',
  },
  {
    id: '7',
    title: 'Core Strength Builder',
    category: 'Bikram',
    duration: 35,
    calories: 280,
    difficulty: 'Advanced',
    instructor: 'James Rodriguez',
    thumbnail: 'https://images.unsplash.com/photo-1593810450967-f9c42742e326?w=800&h=600&fit=crop',
    tags: ['Core', 'Strength'],
    description: 'Intensive core-focused practice to build abdominal strength and stability.',
    rating: 4.6,
    views: 11000,
    focus: 'Core Strength',
  },
  {
    id: '8',
    title: 'Flexibility Master',
    category: 'Iyengar',
    duration: 40,
    calories: 200,
    difficulty: 'Intermediate',
    instructor: 'Nina Patel',
    thumbnail: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop',
    tags: ['Flexibility', 'Stretching'],
    description: 'Improve your flexibility with guided stretches and alignment focus.',
    rating: 4.9,
    views: 19000,
    focus: 'Flexibility',
  },
];

export const continueWatching = [
  {
    ...mockVideos[0],
    progress: 65,
  },
  {
    ...mockVideos[2],
    progress: 30,
  },
];

export const trainingPrograms = [
  {
    id: 'vinyasa-1week',
    name: 'Vinyasa',
    duration: '01 Week Training',
    thumbnail: 'https://images.unsplash.com/photo-1588286840104-8957b019727f?w=800&h=600&fit=crop',
    color: 'from-blue-600 to-blue-800',
  },
  {
    id: 'ashtanga-3week',
    name: 'Ashtanga',
    duration: '03 Week Training',
    thumbnail: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=800&h=600&fit=crop',
    color: 'from-orange-600 to-red-600',
  },
  {
    id: 'bikram-2week',
    name: 'Bikram',
    duration: '02 Week Training',
    thumbnail: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop',
    color: 'from-gray-600 to-gray-800',
  },
  {
    id: 'iyengar-12week',
    name: 'Iyengar',
    duration: '12 Week Training',
    thumbnail: 'https://images.unsplash.com/photo-1588286840104-8957b019727f?w=800&h=600&fit=crop',
    color: 'from-green-500 to-green-700',
  },
  {
    id: 'kundalini-2week',
    name: 'Kundalini',
    duration: '02 Week Training',
    thumbnail: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&h=600&fit=crop',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    id: 'jivamukti-4week',
    name: 'Jivamukti',
    duration: '04 Week Training',
    thumbnail: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop',
    color: 'from-cyan-600 to-blue-600',
  },
];

export const userStats = {
  name: 'Jennie Ruby',
  location: 'United States',
  weight: 65,
  height: 175,
  fatMass: 20,
  weeklyCalories: 12000,
  dailyCalories: [
    { day: 'Sun', value: 2100 },
    { day: 'Mon', value: 1800 },
    { day: 'Tue', value: 1500 },
    { day: 'Wed', value: 2000 },
    { day: 'Thu', value: 1900 },
    { day: 'Fri', value: 2200 },
    { day: 'Sat', value: 1500 },
  ],
  activities: [
    { name: 'Focus', calories: 325, icon: '🧘‍♀️' },
    { name: 'HIIT', calories: 437, icon: '🏋️' },
    { name: 'Treadmill', calories: 680, icon: '🏃' },
  ],
};
