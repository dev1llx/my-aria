import React, { useState } from 'react';
import { UserStats, AchievementBadge } from '../types';
import { Award, BookOpen, Heart, Trophy, Sparkles, CheckCircle2, RotateCcw, Unlock } from 'lucide-react';
import { MOODS } from '../data/moods';

interface ProgressPageProps {
  userStats: UserStats;
  setUserStats: React.Dispatch<React.SetStateAction<UserStats>>;
  totalAvailable: number;
}

export const ProgressPage: React.FC<ProgressPageProps> = ({
  userStats,
  setUserStats,
  totalAvailable,
}) => {
  const [showConfirmReset, setShowConfirmReset] = useState(false);

  const openedCount = userStats.openedIds.length;
  const percentage = Math.min(100, Math.round((openedCount / totalAvailable) * 100));

  // Determine achievement badges status
  const getBadges = (): AchievementBadge[] => {
    const cantSleepOpened = userStats.openedIds.filter(id => id.includes('cant-sleep')).length;
    const happyOpened = userStats.openedIds.filter(id => id.includes('happy')).length;
    const sadCryOpened = userStats.openedIds.filter(id => id.includes('sad') || id.includes('want-to-cry')).length;
    
    return [
      {
        id: 'first-whisper',
        title: 'First Whisper',
        description: 'Unseal your very first magical envelope.',
        icon: '💌',
        unlocked: openedCount >= 1,
        progress: Math.min(1, openedCount),
        maxProgress: 1,
      },
      {
        id: 'devoted-reader',
        title: 'Devoted Reader',
        description: 'Unseal 10 handcrafted or procedural love letters.',
        icon: '📖',
        unlocked: openedCount >= 10,
        progress: Math.min(10, openedCount),
        maxProgress: 10,
      },
      {
        id: 'collector-of-stars',
        title: 'Collector of Stars',
        description: 'Unseal 50 deep comforting love notes.',
        icon: '⭐',
        unlocked: openedCount >= 50,
        progress: Math.min(50, openedCount),
        maxProgress: 50,
      },
      {
        id: 'night-owl',
        title: 'Midnight Guardian',
        description: 'Read 3+ "Can\'t Sleep" or "Tired" starlit letters.',
        icon: '🌙',
        unlocked: cantSleepOpened >= 3,
        progress: Math.min(3, cantSleepOpened),
        maxProgress: 3,
      },
      {
        id: 'joy-radiance',
        title: 'Golden Radiance',
        description: 'Celebrate your bliss by reading 3+ "Happy" letters.',
        icon: '☀️',
        unlocked: happyOpened >= 3,
        progress: Math.min(3, happyOpened),
        maxProgress: 3,
      },
      {
        id: 'healer-of-sorrow',
        title: 'Healer of Sorrow',
        description: 'Find unconditional shelter in 3+ "Sad" or "Want to Cry" notes.',
        icon: '🕊️',
        unlocked: sadCryOpened >= 3,
        progress: Math.min(3, sadCryOpened),
        maxProgress: 3,
      },
      {
        id: 'personal-scribe',
        title: 'Personal Scribe',
        description: 'Write your own personal love letter or future comfort note.',
        icon: '✍️',
        unlocked: userStats.customLetters.length >= 1,
        progress: Math.min(1, userStats.customLetters.length),
        maxProgress: 1,
      },
      {
        id: 'heart-keeper',
        title: 'Heart Keeper',
        description: 'Save 3+ exquisite letters in your favorites cabinet.',
        icon: '❤️',
        unlocked: userStats.favorites.length >= 3,
        progress: Math.min(3, userStats.favorites.length),
        maxProgress: 3,
      },
    ];
  };

  const badges = getBadges();
  const unlockedBadgesCount = badges.filter(b => b.unlocked).length;

  const handleResetProgress = () => {
    setUserStats(prev => ({ ...prev, openedIds: [] }));
    setShowConfirmReset(false);
    alert('Reading tracker successfully reset. Enjoy experiencing the magic afresh!');
  };

  const handleUnlockBonusTen = () => {
    // Pick 10 random unread procedural IDs
    const extraIds: string[] = [];
    MOODS.forEach((m) => {
      extraIds.push(`letter-${m.id.toLowerCase().replace(/\s+/g, '-')}-${Math.floor(Math.random() * 50) + 1}`);
    });
    setUserStats(prev => ({
      ...prev,
      openedIds: Array.from(new Set([...prev.openedIds, ...extraIds]))
    }));
  };

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-in">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-8 border-b border-pink-500/20">
        <div>
          <div className="inline-flex items-center space-x-2 text-emerald-300 text-xs font-quicksand mb-2 bg-emerald-500/10 px-3.5 py-1 rounded-full border border-emerald-500/20">
            <Award className="h-3.5 w-3.5" />
            <span>COLLECTIVE JOURNEY & MILESTONES</span>
          </div>
          <h1 className="font-serif-elegant text-4xl sm:text-5xl font-bold text-white">
            Reading Progress Tracker
          </h1>
          <p className="font-quicksand text-sm sm:text-base text-pink-200/70 mt-2 font-light max-w-xl">
            Every unsealed envelope adds another spark of light to your personal emotional landscape. Track your unlocked milestones below.
          </p>
        </div>

        {/* Quick Testing Actions */}
        <div className="flex items-center space-x-2 self-start md:self-auto">
          <button
            onClick={handleUnlockBonusTen}
            className="flex items-center space-x-2 rounded-2xl bg-white/10 px-4 py-3 text-xs font-quicksand font-medium text-pink-200 border border-white/10 hover:bg-white/20 transition-all"
            title="Instantly simulates unsealing 12 extra random letters"
          >
            <Unlock className="h-4 w-4 text-amber-300" />
            <span>Unlock 12 Random Notes</span>
          </button>

          <button
            onClick={() => setShowConfirmReset(true)}
            className="flex items-center space-x-2 rounded-2xl bg-rose-500/10 px-4 py-3 text-xs font-quicksand font-medium text-rose-300 border border-rose-500/20 hover:bg-rose-500 hover:text-white transition-all"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Confirm reset Modal */}
      {showConfirmReset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-md">
          <div className="w-full max-w-md rounded-3xl bg-[#1A1322] p-8 border border-rose-500/40 shadow-2xl text-center">
            <h3 className="font-serif-elegant text-3xl font-bold text-white mb-3">
              Reset All Reading Progress?
            </h3>
            <p className="font-quicksand text-sm text-pink-200/70 font-light mb-8">
              This will reset your opened letters counter from {openedCount} back to 0. Your custom written love letters and saved favorites will remain protected.
            </p>
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => setShowConfirmReset(false)}
                className="rounded-2xl bg-white/10 px-6 py-3 text-sm font-quicksand text-white hover:bg-white/20"
              >
                Cancel
              </button>
              <button
                onClick={handleResetProgress}
                className="rounded-2xl bg-rose-500 px-6 py-3 text-sm font-quicksand font-semibold text-white shadow-lg shadow-rose-500/30 hover:scale-105"
              >
                Yes, Reset Tracker
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Centerpiece Visual Stat Counters */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
        
        {/* Total Opened Display */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-pink-500/20 via-purple-500/10 to-indigo-500/20 p-8 border border-pink-500/30 glass-panel-dark flex flex-col justify-between shadow-2xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-center justify-between mb-4">
            <span className="font-cinzel text-xs font-semibold tracking-wider text-pink-200">
              TOTAL LETTERS UNSEALED
            </span>
            <BookOpen className="h-5 w-5 text-pink-400" />
          </div>

          <div className="my-6">
            <div className="flex items-baseline space-x-2">
              <span className="font-serif-elegant text-6xl sm:text-7xl font-bold text-white">
                {openedCount}
              </span>
              <span className="font-quicksand text-lg sm:text-xl text-pink-200/60 font-light">
                of {totalAvailable}
              </span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-quicksand text-pink-200/80">
              <span>Sanctuary Unlocked</span>
              <span>{percentage}%</span>
            </div>
            <div className="h-3 w-full bg-black/40 rounded-full overflow-hidden border border-white/10 p-0.5">
              <div 
                className="h-full bg-gradient-to-r from-pink-500 via-rose-400 to-amber-300 rounded-full transition-all duration-1000 shadow-lg"
                style={{ width: `${Math.max(3, percentage)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Total Bookmarked */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-rose-500/20 via-pink-500/10 to-red-500/20 p-8 border border-rose-500/30 glass-panel-dark flex flex-col justify-between shadow-2xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-center justify-between mb-4">
            <span className="font-cinzel text-xs font-semibold tracking-wider text-rose-200">
              FAVORITE KEEPSAKES SAVED
            </span>
            <Heart className="h-5 w-5 text-rose-400 fill-rose-400 animate-pulse" />
          </div>

          <div className="my-6">
            <span className="font-serif-elegant text-6xl sm:text-7xl font-bold text-white">
              {userStats.favorites.length}
            </span>
            <span className="font-quicksand text-sm text-pink-200/60 block mt-1 font-light">
              Stored securely in local cabinet
            </span>
          </div>

          <div className="inline-flex items-center space-x-1.5 text-xs font-quicksand text-pink-300 bg-white/5 px-4 py-2 rounded-full border border-white/10 self-start">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            <span>Preserved for difficult hours</span>
          </div>
        </div>

        {/* Achievements stats */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-500/20 via-purple-500/10 to-gold-500/20 p-8 border border-amber-400/30 glass-panel-dark flex flex-col justify-between shadow-2xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-center justify-between mb-4">
            <span className="font-cinzel text-xs font-semibold tracking-wider text-amber-200">
              ACHIEVEMENTS UNLOCKED
            </span>
            <Trophy className="h-5 w-5 text-amber-400" />
          </div>

          <div className="my-6">
            <div className="flex items-baseline space-x-2">
              <span className="font-serif-elegant text-6xl sm:text-7xl font-bold text-white">
                {unlockedBadgesCount}
              </span>
              <span className="font-quicksand text-lg sm:text-xl text-pink-200/60 font-light">
                of {badges.length}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-[-8px]">
            {badges.filter(b => b.unlocked).map((b, idx) => (
              <span key={idx} className="flex h-8 w-8 items-center justify-center rounded-full bg-[#231B2A] border-2 border-amber-400 text-sm shadow-md" title={b.title}>
                {b.icon}
              </span>
            ))}
            {unlockedBadgesCount === 0 && (
              <span className="text-xs font-quicksand text-pink-200/50">Unseal envelopes to earn badges</span>
            )}
          </div>
        </div>

      </div>

      {/* Category Breakdown Progress Bars */}
      <div className="rounded-3xl bg-[#17101E]/90 p-8 sm:p-10 border border-pink-500/20 shadow-2xl mb-14">
        <h2 className="font-cinzel text-2xl font-bold text-white mb-6">
          Emotional Mood Breakdown
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {MOODS.map(mood => {
            const countInMood = userStats.openedIds.filter(id => {
              // Procedural ID or core ID check
              const slug = mood.id.toLowerCase().replace(/\s+/g, '-');
              return id.includes(slug) || id === `${slug}-1` || id === `${slug}-2`;
            }).length;

            const maxPerMood = 105;
            const percentageMood = Math.min(100, Math.round((countInMood / maxPerMood) * 100));

            return (
              <div key={mood.id} className="space-y-2 bg-white/5 p-4 rounded-2xl border border-white/5">
                <div className="flex items-center justify-between text-xs font-quicksand">
                  <span className="flex items-center space-x-2 font-semibold text-white">
                    <span>{mood.emoji}</span>
                    <span>{mood.title}</span>
                  </span>
                  <span className="text-pink-300 font-medium">
                    {countInMood} unlocked
                  </span>
                </div>
                
                <div className="h-2 w-full bg-black/50 rounded-full overflow-hidden border border-white/5">
                  <div 
                    className="h-full bg-gradient-to-r from-pink-500 to-amber-300 rounded-full transition-all duration-700"
                    style={{ width: `${Math.max(4, percentageMood)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Flagship Achievement Badges Gallery */}
      <div>
        <h2 className="font-cinzel text-2xl font-bold text-white mb-2">
          Romantic Milestones & Badges
        </h2>
        <p className="font-quicksand text-xs sm:text-sm text-pink-200/70 mb-8 font-light">
          Unlock beautiful collector badges as you deeply immerse yourself in the emotional experiences.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map(badge => {
            return (
              <div
                key={badge.id}
                className={`relative overflow-hidden rounded-3xl p-6 border transition-all duration-500 flex flex-col justify-between ${
                  badge.unlocked
                    ? 'bg-gradient-to-br from-[#231B2A] to-[#1D1623] border-amber-400/40 shadow-xl shadow-amber-500/5'
                    : 'bg-black/30 border-white/5 opacity-60 filter grayscale hover:grayscale-0'
                }`}
              >
                {badge.unlocked && (
                  <div className="absolute -top-12 -right-12 w-32 h-32 bg-amber-400/5 rounded-full blur-2xl pointer-events-none" />
                )}

                <div className="flex items-start justify-between mb-4">
                  <div className={`flex h-16 w-16 items-center justify-center rounded-2xl text-3xl shadow-lg border ${
                    badge.unlocked ? 'bg-amber-400/10 border-amber-400/30' : 'bg-white/5 border-white/10'
                  }`}>
                    {badge.icon}
                  </div>

                  {badge.unlocked && (
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-400/20 text-amber-300">
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                  )}
                </div>

                <div className="space-y-1 my-2">
                  <h3 className={`font-serif-elegant text-2xl font-bold ${badge.unlocked ? 'text-white' : 'text-gray-400'}`}>
                    {badge.title}
                  </h3>
                  <p className="font-quicksand text-xs text-pink-200/70 font-light leading-snug">
                    {badge.description}
                  </p>
                </div>

                {/* Badge progress */}
                <div className="mt-4 pt-4 border-t border-white/5">
                  <div className="flex justify-between text-[11px] font-quicksand text-pink-200/60 mb-1">
                    <span>Progress</span>
                    <span>{badge.progress} / {badge.maxProgress}</span>
                  </div>
                  <div className="h-1.5 w-full bg-black/60 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all ${badge.unlocked ? 'bg-amber-400' : 'bg-pink-500/40'}`}
                      style={{ width: `${(badge.progress / badge.maxProgress) * 100}%` }}
                    />
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
