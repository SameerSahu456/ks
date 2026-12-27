export type PhotoCategory = 'Moments' | 'Travel' | 'Celebrations' | 'Uploaded';

export interface PhotoMemory {
  id: string;
  title: string;
  date: string;
  location: string;
  category: PhotoCategory;
  caption: string;
  imageUrl: string;
  imagePosition?: string; // CSS object-position for cropped frames
  aspect: 'portrait' | 'landscape' | 'wide';
  isUserAdded?: boolean;
  cameraNote?: string;
}

export interface StoryChapter {
  id: string;
  number: string;
  title: string;
  date: string;
  location: string;
  summary: string;
  body: string;
  imageUrl: string;
  imagePosition?: string; // CSS object-position for cropped frames
  personalNote: string;
}

export interface LoveLetter {
  id: string;
  label: string;
  salutation: string;
  dateLabel: string;
  openingLine: string;
  body: string[];
  closing: string;
  signature: string;
  isOpened?: boolean;
}

export type DateMood = 'Cozy Evening' | 'Golden Hour' | 'Spontaneous' | 'Candlelit';

export interface DateIdea {
  id: string;
  title: string;
  mood: DateMood;
  duration: string;
  description: string;
  littleTouch: string;
}

export type BucketCategory = 'Travel' | 'Home' | 'Rituals';

export interface BucketItem {
  id: string;
  title: string;
  category: BucketCategory;
  completed: boolean;
  note?: string;
  imageUrl?: string;
  imagePosition?: string;
}

export interface TimeCapsule {
  id: string;
  title: string;
  unlockDate: string;
  author: 'Sameer' | 'Kaveri';
  message: string;
  createdAt: string;
}

export interface MilestoneDates {
  metDate: string;       // YYYY-MM-DD
  weddingDate: string;   // YYYY-MM-DD
  weddingLabel: string;
}

export interface KeepsakeState {
  milestones: MilestoneDates;
  chapters: StoryChapter[];
  photos: PhotoMemory[];
  letters: LoveLetter[];
  bucketList: BucketItem[];
  capsules: TimeCapsule[];
}
