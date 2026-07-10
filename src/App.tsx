import React, { useState, useEffect } from 'react';
import { MoodType, Letter, UserStats } from './types';
import { MOODS } from './data/moods';
import { 
  getRandomUnreadLetter, getDailyFeaturedLetter, 
  getTotalAvailableLettersCount 
} from './data/letterGenerator';

import { Navbar } from './components/Navbar';
import { FloatingParticles } from './components/FloatingParticles';
import { MoodGrid } from './components/MoodGrid';
import { EnvelopeView } from './components/EnvelopeView';
import { FavoritesPage } from './components/FavoritesPage';
import { DailyFeaturedPage } from './components/DailyFeaturedPage';
import { ProgressPage } from './components/ProgressPage';
import { CustomLetterWriter } from './components/CustomLetterWriter';
import { Heart } from 'lucide-react';

export const App: React.FC = () => {
  // Load UserStats from localStorage
  const [userStats, setUserStats] = useState<UserStats>(() => {
    try {
      const saved = localStorage.getItem('letters_every_version_user_stats');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to parse user stats from local storage', e);
    }
    return {
      openedIds: [],
      favorites: [],
      dailyLetterId: 'happy-1',
      dailyLetterDate: new Date().toISOString().split('T')[0],
      customLetters: [],
      theme: 'dark',
      typewriterSpeed: 'medium',
      ambientSound: false,
      activeSoundTrack: 'piano',
      soundVolume: 0.5,
      bgParticles: true,
    };
  });

  // Save to local storage whenever UserStats changes
  useEffect(() => {
    try {
      localStorage.setItem('letters_every_version_user_stats', JSON.stringify(userStats));
    } catch (e) {
      console.error('Failed to save user stats to local storage', e);
    }
  }, [userStats]);

  // Main active tab
  const [activeTab, setActiveTab] = useState<'home' | 'daily' | 'favorites' | 'write' | 'progress'>('home');
  
  // Cinematic active envelope / letter viewing
  const [selectedLetter, setSelectedLetter] = useState<Letter | null>(null);

  // Daily Featured Letter instance
  const dailyFeaturedLetter = getDailyFeaturedLetter();

  // Total calculated pool
  const totalAvailable = getTotalAvailableLettersCount(userStats.customLetters);

  // Handle Mood click from Homepage
  const handleSelectMood = (mood: MoodType) => {
    const unread = getRandomUnreadLetter(mood, userStats.openedIds, userStats.customLetters);
    setSelectedLetter(unread);
  };

  // Switch to another letter (same mood or totally random)
  const handleNextLetter = (specificMood?: MoodType) => {
    if (specificMood) {
      const next = getRandomUnreadLetter(specificMood, userStats.openedIds, userStats.customLetters);
      setSelectedLetter(next);
    } else {
      // Pick entirely random mood
      const randomIndex = Math.floor(Math.random() * MOODS.length);
      const randomMood = MOODS[randomIndex].id;
      const next = getRandomUnreadLetter(randomMood, userStats.openedIds, userStats.customLetters);
      setSelectedLetter(next);
    }
  };

  // Close cinematic envelope view
  const handleCloseEnvelope = () => {
    setSelectedLetter(null);
  };

  // Custom written letter created handler
  const handleCustomLetterCreated = (newLetter: Letter) => {
    setSelectedLetter(newLetter);
  };

  // Theme styling generator
  const getThemeWrapperClass = () => {
    switch (userStats.theme) {
      case 'dark':
        return 'bg-[#120D16] text-[#F3EFEA] selection:bg-pink-500 selection:text-white';
      case 'light':
        return 'bg-[#F9F7F2] text-[#2D241C] selection:bg-amber-400 selection:text-[#2D241C]';
      case 'rose':
        return 'bg-[#211119] text-[#FAF0F4] selection:bg-rose-500 selection:text-white';
      case 'twilight':
        return 'bg-[#151226] text-[#E8E6F5] selection:bg-purple-500 selection:text-white';
    }
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans-premium transition-colors duration-1000 ${getThemeWrapperClass()}`}>
      
      {/* Universal Soft Generative Background Particles */}
      <FloatingParticles active={userStats.bgParticles} intensity={selectedLetter ? 'letter' : 'gentle'} />

      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userStats={userStats}
        setUserStats={setUserStats}
        totalAvailable={totalAvailable}
      />

      {/* Main Body Content Layer */}
      <main className="flex-grow flex flex-col justify-center relative z-10 pb-16">
        
        {activeTab === 'home' && (
          <MoodGrid
            onSelectMood={handleSelectMood}
            onSelectLetter={(letter) => setSelectedLetter(letter)}
            dailyFeaturedLetter={dailyFeaturedLetter}
          />
        )}

        {activeTab === 'daily' && (
          <DailyFeaturedPage
            dailyLetter={dailyFeaturedLetter}
            onSelectLetter={(letter) => setSelectedLetter(letter)}
            userStats={userStats}
            setUserStats={setUserStats}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'favorites' && (
          <FavoritesPage
            userStats={userStats}
            setUserStats={setUserStats}
            onSelectLetter={(letter) => setSelectedLetter(letter)}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'write' && (
          <CustomLetterWriter
            userStats={userStats}
            setUserStats={setUserStats}
            onCreated={handleCustomLetterCreated}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'progress' && (
          <ProgressPage
            userStats={userStats}
            setUserStats={setUserStats}
            totalAvailable={totalAvailable}
          />
        )}

      </main>

      {/* Flagship Interactive Cinematic Envelope Modal */}
      {selectedLetter && (
        <EnvelopeView
          letter={selectedLetter}
          onClose={handleCloseEnvelope}
          onNextLetter={handleNextLetter}
          userStats={userStats}
          setUserStats={setUserStats}
        />
      )}

      {/* Elegant Premium Footer */}
      <footer className="relative z-10 mt-auto border-t border-pink-500/10 bg-black/40 backdrop-blur-md py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-quicksand text-pink-200/60">
          
          <div className="flex items-center space-x-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-pink-500/20 text-pink-400 font-serif">
              L
            </div>
            <span className="font-cinzel tracking-wider font-semibold text-pink-200">
              Letters For Every Version of You
            </span>
          </div>

          <div className="flex items-center space-x-6">
            <button onClick={() => setActiveTab('home')} className="hover:text-pink-300 transition-colors">Moods</button>
            <button onClick={() => setActiveTab('daily')} className="hover:text-pink-300 transition-colors">Daily Feature</button>
            <button onClick={() => setActiveTab('favorites')} className="hover:text-pink-300 transition-colors">Favorites</button>
            <button onClick={() => setActiveTab('write')} className="hover:text-pink-300 transition-colors">Write Note</button>
          </div>

          <div className="flex items-center space-x-1">
            <span>&copy; 2026 Preserved with profound tenderness.</span>
            <Heart className="h-3 w-3 text-rose-500 fill-rose-500 inline mx-0.5" />
          </div>

        </div>
      </footer>

    </div>
  );
};
export default App;
