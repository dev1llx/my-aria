import React from 'react';
import { MOODS } from '../data/moods';
import { MoodType, Letter } from '../types';
import { Sparkles, Calendar, ArrowRight, Heart } from 'lucide-react';

interface MoodGridProps {
  onSelectMood: (mood: MoodType) => void;
  onSelectLetter: (letter: Letter) => void;
  dailyFeaturedLetter: Letter;
}

export const MoodGrid: React.FC<MoodGridProps> = ({
  onSelectMood,
  onSelectLetter,
  dailyFeaturedLetter,
}) => {
  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      
      {/* Hero Welcome Banner */}
      <div className="text-center mb-12 sm:mb-16">
        <div className="inline-flex items-center space-x-2 rounded-full bg-gradient-to-r from-pink-500/15 via-rose-400/10 to-purple-500/15 px-5 py-2 border border-pink-500/20 mb-6 shadow-xl shadow-pink-500/10">
          <Sparkles className="h-4 w-4 text-pink-400 animate-spin" style={{ animationDuration: '6s' }} />
          <span className="font-cinzel text-xs sm:text-sm font-medium tracking-widest text-pink-200">
            A SAFE EMOTIONAL SANCTUARY
          </span>
        </div>

        <h1 className="font-serif-elegant text-4xl sm:text-5xl md:text-7xl font-semibold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#F3EFEA] via-pink-200 to-amber-200 py-2">
          How are you feeling today, my love?
        </h1>
        
        <p className="font-quicksand text-base sm:text-lg md:text-xl text-pink-100/80 max-w-2xl mx-auto mt-4 font-light leading-relaxed">
          Whichever version of you walked into the room today, there is a beautiful, hand-sealed love letter waiting exactly for you.
        </p>
      </div>

      {/* Daily Featured Highlight Card */}
      <div className="mb-14 sm:mb-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-rose-950/40 via-purple-950/30 to-indigo-950/40 p-6 sm:p-10 border border-pink-500/30 shadow-2xl shadow-pink-950/50 backdrop-blur-2xl">
          
          <div className="absolute top-0 right-0 -mr-12 -mt-12 w-64 h-64 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-12 -mb-12 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-4 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 rounded-full bg-amber-400/10 px-4 py-1.5 border border-amber-400/30 text-amber-300 text-xs font-quicksand">
                <Calendar className="h-3.5 w-3.5" />
                <span>TODAY’S FEATURED LOVE NOTE</span>
              </div>
              
              <h3 className="font-serif-elegant text-2xl sm:text-3xl lg:text-4xl font-medium text-white">
                {dailyFeaturedLetter.title}
              </h3>
              
              <p className="font-quicksand text-sm sm:text-base text-pink-200/80 max-w-xl line-clamp-2 italic font-light">
                "{dailyFeaturedLetter.content[0]}"
              </p>
            </div>

            <button
              onClick={() => onSelectLetter(dailyFeaturedLetter)}
              className="group flex shrink-0 items-center space-x-3 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 px-8 py-4 text-sm font-semibold tracking-wide text-white shadow-xl shadow-pink-500/30 hover:scale-105 transition-all duration-300 active:scale-95"
            >
              <span>Open Hand-Sealed Letter</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Section Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="font-cinzel text-xl sm:text-2xl font-bold tracking-wide text-pink-100">
            Choose Your Current Mood
          </h2>
          <p className="font-quicksand text-xs sm:text-sm text-pink-200/70 mt-1 font-light">
            Select an emotion to receive your deeply comforting love note
          </p>
        </div>

        <div className="hidden sm:flex items-center space-x-2 text-xs font-quicksand text-pink-300/80 bg-white/5 px-4 py-2 rounded-full border border-white/10">
          <Heart className="h-3.5 w-3.5 text-pink-400 fill-pink-400" />
          <span>Over 1,000+ sealed letters inside</span>
        </div>
      </div>

      {/* 12 Gorgeous Interactive Mood Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
        {MOODS.map((mood) => {
          return (
            <div
              key={mood.id}
              onClick={() => onSelectMood(mood.id)}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-b ${mood.colorBg} p-6 border ${mood.colorBorder} glass-panel-dark glass-card-hover cursor-pointer`}
            >
              {/* Background ambient glow line */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-pink-400/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Emoji header circle */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 border border-white/20 text-3xl shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                  {mood.emoji}
                </div>

                <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-[11px] font-quicksand font-medium text-pink-200/80 border border-white/10">
                  100+ notes
                </span>
              </div>

              {/* Title and Subtitle */}
              <div className="space-y-1 my-3">
                <h3 className="font-serif-elegant text-2xl font-bold tracking-wide text-white group-hover:text-pink-300 transition-colors">
                  {mood.title}
                </h3>
                <p className="font-quicksand text-xs text-pink-200/70 font-light leading-snug">
                  {mood.subtitle}
                </p>
              </div>

              {/* Poetic quote snippet */}
              <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
                <p className="font-handwriting-2 text-base text-pink-300/90 line-clamp-1 italic group-hover:text-pink-200 transition-colors">
                  {mood.quote}
                </p>

                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-pink-500/20 text-pink-400 group-hover:bg-pink-500 group-hover:text-white transition-all">
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Promise */}
      <div className="mt-20 text-center border-t border-pink-500/20 pt-10">
        <div className="inline-flex items-center space-x-2 text-pink-300/80 text-sm font-quicksand mb-3">
          <Heart className="h-4 w-4 text-rose-500 fill-rose-500" />
          <span>Made with profound unconditional love for every single one of your seasons.</span>
        </div>
        <p className="text-xs text-pink-200/50 font-light">
          Your opened letters remain securely stored in your personal digital keepsake cabinet.
        </p>
      </div>
    </div>
  );
};
