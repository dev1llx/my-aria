import React, { useState, useEffect } from 'react';
import { Letter, UserStats } from '../types';
import { Sparkles, ArrowRight, Share2, Bookmark, Clock, BookOpen } from 'lucide-react';
import { MOODS } from '../data/moods';

interface DailyFeaturedPageProps {
  dailyLetter: Letter;
  onSelectLetter: (letter: Letter) => void;
  userStats: UserStats;
  setUserStats: React.Dispatch<React.SetStateAction<UserStats>>;
  setActiveTab: (tab: 'home' | 'daily' | 'favorites' | 'write' | 'progress') => void;
}

export const DailyFeaturedPage: React.FC<DailyFeaturedPageProps> = ({
  dailyLetter,
  onSelectLetter,
  userStats,
  setUserStats,
  setActiveTab,
}) => {
  const [timeLeft, setTimeLeft] = useState('');
  const isFavorite = userStats.favorites.includes(dailyLetter.id);
  const moodMeta = MOODS.find(m => m.id === dailyLetter.mood) || MOODS[0];

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      const diff = tomorrow.getTime() - now.getTime();

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleFavorite = () => {
    if (isFavorite) {
      setUserStats(prev => ({
        ...prev,
        favorites: prev.favorites.filter(id => id !== dailyLetter.id)
      }));
    } else {
      setUserStats(prev => ({
        ...prev,
        favorites: [...prev.favorites, dailyLetter.id]
      }));
    }
  };

  const handleShare = () => {
    const textToCopy = [
      `🌟 Today's Daily Love Letter: "${dailyLetter.title}"`,
      `For Your ${dailyLetter.mood} Soul`,
      '',
      `"${dailyLetter.content[0]}"`,
      '',
      'Read the full beautiful letter at Letters For Every Version of You 💌'
    ].join('\n');
    navigator.clipboard.writeText(textToCopy);
    alert('Copied Today’s Daily Love Note preview to share! ❤️');
  };

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-in">
      
      {/* Top Banner / Breadcrumb */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-8 border-b border-pink-500/20">
        <div>
          <div className="inline-flex items-center space-x-2 text-amber-300 text-xs font-quicksand mb-2 bg-amber-400/10 px-3.5 py-1 rounded-full border border-amber-400/20">
            <Sparkles className="h-3.5 w-3.5 text-amber-300 animate-pulse" />
            <span>SPECIAL DAILY ROTATION</span>
          </div>
          <h1 className="font-serif-elegant text-4xl sm:text-5xl font-bold text-white">
            Today's Featured Love Letter
          </h1>
          <p className="font-quicksand text-sm sm:text-base text-pink-200/70 mt-2 font-light max-w-xl">
            Every day, our celestial system picks one profoundly magical letter to illuminate the entire collective sanctuary.
          </p>
        </div>

        {/* Countdown */}
        <div className="flex items-center space-x-3 rounded-2xl bg-[#1A1322] px-6 py-4 border border-amber-400/30 shadow-xl shadow-amber-500/10 self-start md:self-auto">
          <Clock className="h-5 w-5 text-amber-400 animate-spin" style={{ animationDuration: '12s' }} />
          <div>
            <span className="font-quicksand text-[10px] text-pink-200/60 block font-medium uppercase tracking-wider">
              Next Daily Letter In
            </span>
            <span className="font-cinzel text-sm sm:text-base font-bold text-amber-300">
              {timeLeft}
            </span>
          </div>
        </div>
      </div>

      {/* Centerpiece Showcase Container */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-rose-950/40 via-[#1A1120] to-indigo-950/40 p-8 sm:p-14 border border-pink-500/40 shadow-2xl shadow-pink-950/80 backdrop-blur-3xl max-w-4xl mx-auto my-6">
        
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center text-center">
          
          {/* Mood Badge */}
          <span className="flex items-center space-x-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-quicksand font-medium text-pink-100 border border-white/20 mb-6 shadow-md">
            <span className="text-base">{moodMeta.emoji}</span>
            <span>For Your {dailyLetter.mood} Soul</span>
          </span>

          {/* Letter Title */}
          <h2 className="font-serif-elegant text-3xl sm:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-pink-100 to-amber-200 mb-6 max-w-2xl">
            {dailyLetter.title}
          </h2>

          {/* Opening Paragraph Snippet */}
          <div className="relative max-w-2xl mx-auto my-6">
            <span className="absolute -top-6 -left-6 text-5xl text-pink-500/20 font-serif font-black select-none">“</span>
            <p className="font-handwriting-2 text-2xl sm:text-3xl text-pink-200/90 leading-relaxed italic font-normal">
              {dailyLetter.content[0]}
            </p>
            <span className="absolute -bottom-10 -right-6 text-5xl text-pink-500/20 font-serif font-black select-none">”</span>
          </div>

          <div className="h-0.5 w-24 bg-gradient-to-r from-transparent via-amber-400/50 to-transparent my-8" />

          {/* Deeper Reflection note */}
          <p className="font-quicksand text-xs sm:text-sm text-pink-200/70 max-w-xl font-light leading-relaxed mb-10">
            When was the last time you truly paused to let words of absolute encouragement wash over your exhausted frame? Click below to unseal this beautiful envelope and watch the exquisite typewriter handwriting appear.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 w-full">
            <button
              onClick={() => onSelectLetter(dailyLetter)}
              className="group flex items-center space-x-3 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-pink-500/30 hover:scale-105 transition-all"
            >
              <BookOpen className="h-4 w-4" />
              <span>Open Full Sealed Letter</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={toggleFavorite}
              className={`flex items-center space-x-2 rounded-2xl px-6 py-4 text-sm font-quicksand transition-all ${
                isFavorite
                  ? 'bg-rose-500 text-white font-semibold shadow-lg shadow-rose-500/30'
                  : 'bg-white/10 text-pink-100 hover:bg-white/20 hover:text-white border border-white/10'
              }`}
            >
              <Bookmark className={`h-4 w-4 ${isFavorite ? 'fill-white' : ''}`} />
              <span>{isFavorite ? 'Saved Daily Favorite' : 'Save to Favs'}</span>
            </button>

            <button
              onClick={handleShare}
              className="flex items-center space-x-2 rounded-2xl bg-white/10 px-6 py-4 text-sm font-quicksand font-medium text-pink-100 border border-white/10 hover:bg-white/20 hover:text-white transition-all"
            >
              <Share2 className="h-4 w-4 text-sky-300" />
              <span>Share Preview</span>
            </button>
          </div>

        </div>
      </div>

      {/* Bottom invitation */}
      <div className="mt-16 text-center">
        <button
          onClick={() => setActiveTab('home')}
          className="inline-flex items-center space-x-2 text-xs text-pink-300 hover:text-pink-100 transition-colors font-quicksand"
        >
          <span>Explore all 12 moods and 1,000+ sealed letters</span>
          <ArrowRight className="h-3 w-3" />
        </button>
      </div>

    </div>
  );
};
