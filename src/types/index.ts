export type MoodType = 
  | 'Happy' 
  | 'Sad' 
  | 'Lonely' 
  | 'Needs Love' 
  | 'Overthinking' 
  | 'Stressed' 
  | 'Angry' 
  | 'Tired' 
  | "Can't Sleep" 
  | 'Want to Cry' 
  | 'Empty' 
  | 'Random Surprise';

export interface MoodCardInfo {
  id: MoodType;
  emoji: string;
  title: string;
  subtitle: string;
  colorBg: string;
  colorBorder: string;
  accentGlow: string;
  count: number;
  description: string;
  quote: string;
}

export type FontStyle = 'handwriting-1' | 'handwriting-2' | 'handwriting-3' | 'serif' | 'quicksand';

export interface Letter {
  id: string;
  mood: MoodType;
  title: string;
  greeting?: string;
  content: string[];
  valediction?: string;
  author?: string;
  ps?: string;
  fontStyle?: FontStyle;
  dateAdded?: string;
  isCustom?: boolean;
}

export type ThemeMode = 'dark' | 'light' | 'rose' | 'twilight';

export interface UserStats {
  openedIds: string[];
  favorites: string[];
  dailyLetterId: string;
  dailyLetterDate: string;
  customLetters: Letter[];
  theme: ThemeMode;
  typewriterSpeed: 'slow' | 'medium' | 'fast' | 'instant';
  ambientSound: boolean;
  activeSoundTrack: 'piano' | 'rain' | 'fireplace' | 'chimes';
  soundVolume: number;
  bgParticles: boolean;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress: number;
  maxProgress: number;
}
