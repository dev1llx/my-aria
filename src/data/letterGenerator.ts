import { Letter, MoodType, FontStyle } from '../types';
import { CORE_LETTERS } from './letters';

// Poetic fragments for procedural Generation to ensure 1,200+ unique, beautiful letters
const GREETINGS = [
  "My Absolute Love,", "My Precious Darling,", "My Dearest Gentle Soul,", 
  "My Beautiful Treasure,", "My Sweetest Beloved,", "To The Keeper of My Heart,", 
  "My Beautiful Darling,", "My Everything,"
];

const VALEDICTIONS = [
  "With infinite adoration,", "Yours in every reality,", "Holding you softly in my heart,", 
  "Entirely yours,", "Forever your safe harbor,", "Loving you through all eternity,", 
  "With unwavering devotion,"
];

const AUTHORS = [
  "Your Devoted Guardian", "The One Who Adores You", "Your Forever Admirer", 
  "Someone Who Loves You Unconditionally", "Your Safe Haven", "Your Starlight Keeper", 
  "Your Protector"
];

const POETIC_OPENINGS: Record<MoodType, string[]> = {
  'Happy': [
    "Your radiant joy today feels like morning sunlight reflecting off calm crystal waters.",
    "Seeing your beautiful spirit dance with such pure happiness brings a melody to my soul.",
    "The world is truly a better place when your laughter echoes through it."
  ],
  'Sad': [
    "I wish I could gently wipe away the heavy silver rain clouds from your beautiful eyes.",
    "When your spirit hurts, my heart aches right alongside you in profound empathy.",
    "It is completely okay to let your tears fall. Think of them as liquid courage cleansing your soul."
  ],
  'Lonely': [
    "Look up at the starlit sky right now, my love. We are resting under the exact same cosmic canopy.",
    "Across the quiet distance between us, I am wrapping my arms around your beautiful shoulders.",
    "The quiet may feel vast, but my unwavering thoughts of you bridge every mile between us."
  ],
  'Needs Love': [
    "If you ever doubt your magnificent worth, please see yourself through my admiring eyes.",
    "You are a breathtaking masterpiece composed of gentleness, resilience, and irresistible grace.",
    "My adoration for you runs deeper than the profound silence of the ocean."
  ],
  'Overthinking': [
    "Let us pause the fast spinning wheels of your anxious thoughts and breathe in perfect calm together.",
    "Take a gentle exhale. The future is an unwritten page, and you do not have to solve it tonight.",
    "Come back to the solid ground. You are safe, you are protected, and you are cherished."
  ],
  'Stressed': [
    "Lower your tense shoulders, unclench your jaw, and let the frantic urgency of the world melt away.",
    "You are allowed to step off the fast rushing carousel and just exist in quiet peace with me.",
    "In the center of this frantic storm, remember that your internal tranquility is inviolable."
  ],
  'Angry': [
    "I honor your fierce, fiery passion. Your feelings are powerful, truthful, and entirely valid.",
    "Let the raw flames burn out what needs to be said, but do not let the smoke dim your beautiful peace.",
    "I am standing right beside you, unwavering, holding a tranquil space while your calm spirit returns."
  ],
  'Tired': [
    "You have worked so beautifully hard today. It is time to let your tired armor gently fall.",
    "Collapse into the softest velvet pillows of my unconditional care and let yourself be carried.",
    "May sleep greet you like a gentle mother and heal your exhausted frame."
  ],
  "Can't Sleep": [
    "The midnight clock ticks softly while we share this starlit wakeful hour in beautiful harmony.",
    "Do not battle the sleeplessness. Let us just listen to the gentle nocturnal breeze together.",
    "I am whispering sweet starlight stories to your spirit until your eyes finally grow heavy."
  ],
  'Want to Cry': [
    "My arms are an absolute open sanctuary for your deepest sorrow. Let every sob be released.",
    "There is immense, radiant bravery in being completely vulnerable and honest with your grief.",
    "I am holding you with unmatched tenderness, kissing the top of your forehead until the storm breaks."
  ],
  'Empty': [
    "The hollow quiet inside you is simply your beautiful soul asking for a tender, restorative pause.",
    "Do not feel pressured to fill the blank stillness. Even the deepest quiet holds the seed of rebirth.",
    "I am gently kindling a tiny, warm golden ember of absolute love right in your sacred center."
  ],
  'Random Surprise': [
    "Serendipity led you to open this exact message at this very moment in our infinite universe.",
    "I just wanted to interrupt your day with an unexpected, sudden shower of pure adoration.",
    "You are my favorite coincidence and my most cherished eternal certainty."
  ]
};

const POETIC_MIDDLES = [
  "Every single challenge you encounter only highlights the extraordinary depth of your wonderful resilience.",
  "When you speak, it is as if flowers bloom in the quiet corners of the world.",
  "I want you to know that your existence alone is a miraculous gift to everyone fortunate enough to know you.",
  "Your tender heart and unwavering kindness make this complex world so much brighter and softer.",
  "There is a sublime elegance in the way you navigate both your proudest triumphs and your deepest storms.",
  "You carry a magical spark inside you that no shadow or passing difficulty can ever extinguish."
];

const POETIC_ENDINGS = [
  "Hold your head up with gentle pride today, knowing you are wrapped in an invincible blanket of love.",
  "Take this moment to honor exactly where you are, and trust that your path is unfolding beautifully.",
  "Whenever the wind blows softly against your cheek, imagine it is a gentle kiss from my lips.",
  "Keep your spirit open to the magic of tomorrow, because your future is remarkably bright.",
  "I am sending you a thousand warm invisible hugs to sustain you through whatever comes next."
];

const PS_NOTES = [
  "P.S. Drink a glass of fresh water and give yourself a gentle stretch.",
  "P.S. You look absolutely stunning when you are at peace.",
  "P.S. I am incredibly proud of the beautiful person you are becoming.",
  "P.S. Save this letter in your favorites whenever you need a quiet reminder.",
  "P.S. You are cherished more than words could ever capture."
];

const FONTS: FontStyle[] = ['handwriting-1', 'handwriting-2', 'handwriting-3', 'serif', 'quicksand'];

// Helper to reliably generate one of 100 letters per mood
export function generateProceduralLetter(mood: MoodType, index: number): Letter {
  const seed = mood.charCodeAt(0) + index * 997;
  
  const getRand = (arr: any[]) => arr[Math.abs(seed ^ (index * 31)) % arr.length];
  const getRand2 = (arr: any[]) => arr[Math.abs((seed * 17) ^ index) % arr.length];
  const getRand3 = (arr: any[]) => arr[Math.abs((seed * 73) ^ (index * 13)) % arr.length];

  const greeting = getRand(GREETINGS);
  const opening = POETIC_OPENINGS[mood][index % POETIC_OPENINGS[mood].length];
  const middle = getRand2(POETIC_MIDDLES);
  const ending = getRand3(POETIC_ENDINGS);
  const valediction = getRand(VALEDICTIONS);
  const author = getRand2(AUTHORS);
  const ps = (index % 3 === 0) ? getRand3(PS_NOTES) : undefined;
  const fontStyle = FONTS[(index + mood.length) % FONTS.length];

  return {
    id: `letter-${mood.toLowerCase().replace(/\s+/g, '-')}-${index}`,
    mood,
    title: `${mood} Love Note #${index}`,
    greeting,
    content: [opening, middle, ending],
    valediction,
    author,
    ps,
    fontStyle,
    dateAdded: new Date(Date.now() - (index * 3600 * 1000 * 24)).toISOString().split('T')[0],
  };
}

// Global cached collection or on-demand fetcher
export function getAllLettersForMood(mood: MoodType, customLetters: Letter[] = []): Letter[] {
  const customForMood = customLetters.filter(l => l.mood === mood);
  const coreForMood = CORE_LETTERS.filter(l => l.mood === mood);
  
  // Generate up to 100 letters per mood dynamically
  const procedural: Letter[] = [];
  for (let i = 1; i <= 100; i++) {
    procedural.push(generateProceduralLetter(mood, i));
  }

  return [...customForMood, ...coreForMood, ...procedural];
}

// Get total count across all moods
export function getTotalAvailableLettersCount(customLetters: Letter[] = []): number {
  // 12 moods * 100 procedural = 1200 + core + custom
  return 1200 + CORE_LETTERS.length + customLetters.length;
}

// Select a random unread letter, or reset if all opened
export function getRandomUnreadLetter(mood: MoodType, openedIds: string[], customLetters: Letter[] = []): Letter {
  const allInMood = getAllLettersForMood(mood, customLetters);
  const unread = allInMood.filter(letter => !openedIds.includes(letter.id));

  // If all opened in this mood, pick from all, but least opened
  if (unread.length === 0) {
    const randomIndex = Math.floor(Math.random() * allInMood.length);
    return allInMood[randomIndex];
  }

  // Randomly pick one from the unread list
  const randomIndex = Math.floor(Math.random() * unread.length);
  return unread[randomIndex];
}

export function getLetterById(id: string, customLetters: Letter[] = []): Letter | undefined {
  // Check custom
  const cust = customLetters.find(l => l.id === id);
  if (cust) return cust;

  // Check core
  const core = CORE_LETTERS.find(l => l.id === id);
  if (core) return core;

  // Parse ID if procedural
  // Format: letter-[mood]-index
  const match = id.match(/^letter-(.+)-(\d+)$/);
  if (match) {
    const moodSlug = match[1];
    const index = parseInt(match[2], 10);
    
    // Map slug to MoodType
    const moods: MoodType[] = ['Happy', 'Sad', 'Lonely', 'Needs Love', 'Overthinking', 'Stressed', 'Angry', 'Tired', "Can't Sleep", 'Want to Cry', 'Empty', 'Random Surprise'];
    const foundMood = moods.find(m => m.toLowerCase().replace(/\s+/g, '-') === moodSlug);
    if (foundMood) {
      return generateProceduralLetter(foundMood, index);
    }
  }

  return undefined;
}

// Daily featured letter
export function getDailyFeaturedLetter(): Letter {
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24);
  const allCore = CORE_LETTERS;
  const letter = allCore[dayOfYear % allCore.length];
  return letter || CORE_LETTERS[0];
}
