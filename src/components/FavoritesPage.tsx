import React, { useState } from 'react';
import { Letter, UserStats, MoodType } from '../types';
import { getLetterById } from '../data/letterGenerator';
import { Heart, Search, Download, Trash2, BookOpen, Sparkles, ArrowRight } from 'lucide-react';
import { MOODS } from '../data/moods';

interface FavoritesPageProps {
  userStats: UserStats;
  setUserStats: React.Dispatch<React.SetStateAction<UserStats>>;
  onSelectLetter: (letter: Letter) => void;
  setActiveTab: (tab: 'home' | 'daily' | 'favorites' | 'write' | 'progress') => void;
}

export const FavoritesPage: React.FC<FavoritesPageProps> = ({
  userStats,
  setUserStats,
  onSelectLetter,
  setActiveTab,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMoodFilter, setSelectedMoodFilter] = useState<MoodType | 'All'>('All');

  // Load favorite letters
  const favoriteLetters: Letter[] = userStats.favorites
    .map(id => getLetterById(id, userStats.customLetters))
    .filter((l): l is Letter => l !== undefined);

  // Filter
  const filteredLetters = favoriteLetters.filter(letter => {
    const matchesMood = selectedMoodFilter === 'All' || letter.mood === selectedMoodFilter;
    const matchesSearch = 
      letter.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      letter.content.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesMood && matchesSearch;
  });

  const handleRemoveFavorite = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setUserStats(prev => ({
      ...prev,
      favorites: prev.favorites.filter(favId => favId !== id)
    }));
  };

  const handleExportAll = () => {
    if (favoriteLetters.length === 0) return;
    
    const exportText = favoriteLetters.map((l, idx) => `
=========================================
LETTER #${idx + 1}: ${l.title}
MOOD: For Your ${l.mood} Soul
=========================================
${l.greeting || ''}

${l.content.join('\n\n')}

${l.valediction || ''}
${l.author || ''}
${l.ps ? `\n${l.ps}` : ''}
`).join('\n\n');

    const blob = new Blob([exportText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `My_Romantic_Letters_Keepsake_${new Date().toISOString().split('T')[0]}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const activeMoods: MoodType[] = Array.from(new Set(favoriteLetters.map(l => l.mood)));

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-in">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-8 border-b border-pink-500/20">
        <div>
          <div className="inline-flex items-center space-x-2 text-pink-400 text-xs font-quicksand mb-2 bg-pink-500/10 px-3.5 py-1 rounded-full border border-pink-500/20">
            <Heart className="h-3.5 w-3.5 fill-pink-400" />
            <span>PERSONAL DIGITAL KEEPSAKE BOX</span>
          </div>
          <h1 className="font-serif-elegant text-4xl sm:text-5xl font-bold text-white">
            Your Saved Love Letters
          </h1>
          <p className="font-quicksand text-sm sm:text-base text-pink-200/70 mt-2 font-light max-w-xl">
            A permanent sanctuary of every letter that spoke directly to your heart. Re-read them exactly when you need warmth.
          </p>
        </div>

        {favoriteLetters.length > 0 && (
          <button
            onClick={handleExportAll}
            className="flex items-center space-x-2 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-wide text-white shadow-lg shadow-pink-500/30 hover:scale-105 transition-all active:scale-95 self-start md:self-auto"
          >
            <Download className="h-4 w-4" />
            <span>Export Keepsake File</span>
          </button>
        )}
      </div>

      {/* Empty State */}
      {favoriteLetters.length === 0 ? (
        <div className="text-center py-20 px-4 rounded-3xl glass-panel-dark border border-pink-500/20 max-w-2xl mx-auto my-12">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-pink-500/10 border border-pink-500/20 text-rose-400 mx-auto mb-6 shadow-xl shadow-pink-500/10">
            <BookOpen className="h-10 w-10 animate-pulse" />
          </div>
          <h3 className="font-serif-elegant text-3xl font-medium text-white mb-3">
            Your Keepsake Box is Empty
          </h3>
          <p className="font-quicksand text-sm text-pink-200/70 font-light max-w-md mx-auto mb-8 leading-relaxed">
            As you explore the mood letters, click the "Save Keepsake" bookmark icon on any letter to preserve it here for eternity.
          </p>
          <button
            onClick={() => setActiveTab('home')}
            className="inline-flex items-center space-x-3 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-pink-500/30 hover:scale-105 transition-all"
          >
            <Sparkles className="h-4 w-4" />
            <span>Discover Love Letters</span>
          </button>
        </div>
      ) : (
        <>
          {/* Controls Bar: Filters and Search */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-8">
            
            {/* Mood filter buttons */}
            <div className="flex items-center space-x-1.5 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
              <button
                onClick={() => setSelectedMoodFilter('All')}
                className={`px-4 py-2 rounded-full text-xs font-quicksand whitespace-nowrap transition-all ${
                  selectedMoodFilter === 'All'
                    ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold shadow-md shadow-pink-500/25'
                    : 'bg-white/5 text-pink-200 hover:bg-white/10 hover:text-white border border-white/5'
                }`}
              >
                All Favs ({favoriteLetters.length})
              </button>

              {activeMoods.map(mood => {
                const moodMeta = MOODS.find(m => m.id === mood);
                return (
                  <button
                    key={mood}
                    onClick={() => setSelectedMoodFilter(mood)}
                    className={`flex items-center space-x-1 px-4 py-2 rounded-full text-xs font-quicksand whitespace-nowrap transition-all ${
                      selectedMoodFilter === mood
                        ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold shadow-md shadow-pink-500/25'
                        : 'bg-white/5 text-pink-200 hover:bg-white/10 hover:text-white border border-white/5'
                    }`}
                  >
                    <span>{moodMeta?.emoji}</span>
                    <span>{mood}</span>
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative min-w-[280px]">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-pink-300/60" />
              <input
                type="text"
                placeholder="Search favorite letters or quotes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-2xl bg-white/5 py-2.5 pl-10 pr-4 text-xs font-quicksand text-pink-100 placeholder-pink-300/50 border border-white/10 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-500/20 transition-all"
              />
            </div>
          </div>

          {/* Favorites Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredLetters.map(letter => {
              const moodMeta = MOODS.find(m => m.id === letter.mood) || MOODS[0];
              return (
                <div
                  key={letter.id}
                  onClick={() => onSelectLetter(letter)}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#1E1525] via-[#181120] to-[#140E1B] p-7 border border-pink-500/20 glass-card-hover cursor-pointer shadow-xl"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/5 rounded-full blur-2xl pointer-events-none" />

                  {/* Top Bar */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="flex items-center space-x-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-quicksand text-pink-200 border border-white/10">
                      <span>{moodMeta.emoji}</span>
                      <span>{letter.mood}</span>
                    </span>

                    <button
                      onClick={(e) => handleRemoveFavorite(e, letter.id)}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-pink-300/60 hover:bg-rose-500 hover:text-white transition-all"
                      title="Remove from Saved"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Letter Title & Preview */}
                  <div className="space-y-3 my-4">
                    <h3 className="font-serif-elegant text-2xl font-bold text-white group-hover:text-pink-300 transition-colors">
                      {letter.title}
                    </h3>
                    
                    <p className="font-handwriting-2 text-base text-pink-200/80 line-clamp-3 italic font-normal leading-relaxed">
                      "{letter.content[0]}"
                    </p>
                  </div>

                  {/* Card Bottom / Open link */}
                  <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="text-xs font-quicksand text-pink-300/60 group-hover:text-pink-300 flex items-center space-x-1">
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>{letter.content.join(' ').length} words</span>
                    </span>

                    <span className="flex items-center space-x-1.5 text-xs font-semibold text-pink-400 group-hover:translate-x-1 transition-transform">
                      <span>Open Letter</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredLetters.length === 0 && searchQuery && (
            <div className="text-center py-12 text-pink-200/70 font-quicksand text-sm">
              No favorite letters found matching "{searchQuery}".
            </div>
          )}
        </>
      )}

    </div>
  );
};
