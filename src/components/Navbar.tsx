import React, { useState } from 'react';
import { Heart, Sparkles, Volume2, VolumeX, Moon, Sun, Flower2, Calendar, BookOpen, PenTool, Award, Sliders } from 'lucide-react';
import { UserStats } from '../types';
import { ambientAudio } from '../services/ambientAudio';

interface NavbarProps {
  activeTab: 'home' | 'daily' | 'favorites' | 'write' | 'progress';
  setActiveTab: (tab: 'home' | 'daily' | 'favorites' | 'write' | 'progress') => void;
  userStats: UserStats;
  setUserStats: React.Dispatch<React.SetStateAction<UserStats>>;
  totalAvailable: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  userStats,
  setUserStats,
  totalAvailable,
}) => {
  const [showAudioMenu, setShowAudioMenu] = useState(false);

  const handleAudioToggle = () => {
    const newPlaying = ambientAudio.toggle();
    setUserStats(prev => ({ ...prev, ambientSound: newPlaying }));
  };

  const handleTrackChange = (track: 'piano' | 'rain' | 'fireplace' | 'chimes') => {
    ambientAudio.setTrack(track);
    setUserStats(prev => ({ ...prev, activeSoundTrack: track }));
    if (!userStats.ambientSound) {
      ambientAudio.play();
      setUserStats(prev => ({ ...prev, ambientSound: true }));
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    ambientAudio.setVolume(val);
    setUserStats(prev => ({ ...prev, soundVolume: val }));
  };

  const toggleTheme = () => {
    const themes: UserStats['theme'][] = ['dark', 'light', 'rose', 'twilight'];
    const nextTheme = themes[(themes.indexOf(userStats.theme) + 1) % themes.length];
    setUserStats(prev => ({ ...prev, theme: nextTheme }));
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-pink-500/10 bg-[#120D16]/80 backdrop-blur-xl transition-colors duration-500">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('home')}
          className="group flex cursor-pointer items-center space-x-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-pink-500 via-rose-400 to-amber-300 p-0.5 shadow-lg shadow-pink-500/20 group-hover:scale-105 transition-transform duration-300">
            <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#120D16]">
              <Sparkles className="h-5 w-5 text-pink-400 animate-pulse-glow" />
            </div>
          </div>
          <div>
            <span className="font-cinzel text-lg font-bold tracking-wider text-pink-100 sm:text-xl group-hover:text-pink-400 transition-colors">
              Letters For Every Version of You
            </span>
            <p className="font-quicksand text-xs font-light text-pink-200/70 hidden sm:block">
              A Premium Romantic Emotional Sanctuary
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden md:flex items-center space-x-1 rounded-full bg-white/5 p-1.5 border border-white/10 shadow-inner">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex items-center space-x-2 rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300 ${
              activeTab === 'home'
                ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-500/25'
                : 'text-pink-200/80 hover:text-white hover:bg-white/5'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Moods</span>
          </button>

          <button
            onClick={() => setActiveTab('daily')}
            className={`flex items-center space-x-2 rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300 ${
              activeTab === 'daily'
                ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-500/25'
                : 'text-pink-200/80 hover:text-white hover:bg-white/5'
            }`}
          >
            <Calendar className="h-3.5 w-3.5 text-amber-300" />
            <span>Daily Feature</span>
          </button>

          <button
            onClick={() => setActiveTab('favorites')}
            className={`flex items-center space-x-2 rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300 ${
              activeTab === 'favorites'
                ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-500/25'
                : 'text-pink-200/80 hover:text-white hover:bg-white/5'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${userStats.favorites.length > 0 ? 'fill-pink-400 text-pink-400 animate-bounce' : ''}`} />
            <span>Favorites</span>
            {userStats.favorites.length > 0 && (
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white/20 text-[10px]">
                {userStats.favorites.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('write')}
            className={`flex items-center space-x-2 rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300 ${
              activeTab === 'write'
                ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-500/25'
                : 'text-pink-200/80 hover:text-white hover:bg-white/5'
            }`}
          >
            <PenTool className="h-3.5 w-3.5 text-sky-300" />
            <span>Write a Note</span>
          </button>

          <button
            onClick={() => setActiveTab('progress')}
            className={`flex items-center space-x-2 rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300 ${
              activeTab === 'progress'
                ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-500/25'
                : 'text-pink-200/80 hover:text-white hover:bg-white/5'
            }`}
          >
            <Award className="h-3.5 w-3.5 text-emerald-300" />
            <span>Tracker</span>
          </button>
        </nav>

        {/* Right side Utility & Ambient Controls */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          
          {/* Progress quick pill */}
          <button 
            onClick={() => setActiveTab('progress')}
            className="hidden lg:flex items-center space-x-2 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 px-3.5 py-1.5 border border-pink-500/20 text-xs font-quicksand text-pink-200 hover:bg-pink-500/20 transition-all"
            title="Letters Unlocked Tracker"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-pink-400 animate-ping" />
            <span>{userStats.openedIds.length} of {totalAvailable} opened</span>
          </button>

          {/* Ambient Audio Synth Button & Dropdown */}
          <div className="relative">
            <div className="flex items-center rounded-full bg-white/5 p-1 border border-white/10">
              <button
                onClick={handleAudioToggle}
                className={`flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300 ${
                  userStats.ambientSound
                    ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md shadow-pink-500/30'
                    : 'text-pink-300/60 hover:text-white hover:bg-white/10'
                }`}
                title={userStats.ambientSound ? "Mute Ambient Ambiance" : "Play Romantic Soothing Ambiance"}
              >
                {userStats.ambientSound ? <Volume2 className="h-4 w-4 animate-pulse" /> : <VolumeX className="h-4 w-4" />}
              </button>

              <button
                onClick={() => setShowAudioMenu(!showAudioMenu)}
                className="flex h-8 w-8 items-center justify-center rounded-full text-pink-300/80 hover:bg-white/10 hover:text-white"
                title="Ambient Soundscape Adjuster"
              >
                <Sliders className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Audio Dropdown Modal */}
            {showAudioMenu && (
              <div className="absolute right-0 top-12 w-64 rounded-2xl bg-[#1A1322] p-4 border border-pink-500/30 shadow-2xl shadow-black/80 backdrop-blur-3xl z-50">
                <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
                  <span className="font-cinzel text-xs font-semibold tracking-wider text-pink-200">
                    Ambient Soundscape
                  </span>
                  <span className="flex items-center space-x-1 text-[10px] text-pink-400">
                    <Sparkles className="h-3 w-3" />
                    <span>Pure Web Audio</span>
                  </span>
                </div>

                {/* Track options */}
                <div className="space-y-1.5 mb-4 font-quicksand text-xs">
                  <button
                    onClick={() => handleTrackChange('piano')}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-all ${
                      userStats.activeSoundTrack === 'piano'
                        ? 'bg-pink-500/20 text-pink-300 border border-pink-500/30 font-medium'
                        : 'text-pink-200/70 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span>🎹 Gentle Ambient Piano</span>
                    {userStats.activeSoundTrack === 'piano' && userStats.ambientSound && (
                      <span className="flex space-x-0.5">
                        <span className="h-2 w-1 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                        <span className="h-2 w-1 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                        <span className="h-2 w-1 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                      </span>
                    )}
                  </button>

                  <button
                    onClick={() => handleTrackChange('rain')}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-all ${
                      userStats.activeSoundTrack === 'rain'
                        ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30 font-medium'
                        : 'text-pink-200/70 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span>🌧️ Soft Window Rain</span>
                  </button>

                  <button
                    onClick={() => handleTrackChange('fireplace')}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-all ${
                      userStats.activeSoundTrack === 'fireplace'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 font-medium'
                        : 'text-pink-200/70 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span>🔥 Cozy Fireplace Embers</span>
                  </button>

                  <button
                    onClick={() => handleTrackChange('chimes')}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-all ${
                      userStats.activeSoundTrack === 'chimes'
                        ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30 font-medium'
                        : 'text-pink-200/70 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span>✨ Starlight Wind Chimes</span>
                  </button>
                </div>

                {/* Volume Slider */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] text-pink-200/70">
                    <span>Soothing Volume</span>
                    <span>{Math.round(userStats.soundVolume * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={userStats.soundVolume}
                    onChange={handleVolumeChange}
                    className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-pink-500"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Theme switcher */}
          <button
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10 text-pink-200 hover:bg-white/10 hover:text-pink-400 transition-all duration-300"
            title={`Active Mood Theme: ${userStats.theme.toUpperCase()}`}
          >
            {userStats.theme === 'dark' ? <Moon className="h-4 w-4 text-indigo-300" /> :
             userStats.theme === 'light' ? <Sun className="h-4 w-4 text-amber-400" /> :
             userStats.theme === 'rose' ? <Flower2 className="h-4 w-4 text-pink-400" /> :
             <Sparkles className="h-4 w-4 text-purple-300 animate-spin" style={{ animationDuration: '8s' }} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation row */}
      <div className="flex md:hidden items-center justify-around border-t border-white/5 px-2 py-2 bg-black/40">
        <button
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center space-y-1 text-[10px] ${activeTab === 'home' ? 'text-pink-400 font-bold' : 'text-pink-200/60'}`}
        >
          <BookOpen className="h-4 w-4" />
          <span>Moods</span>
        </button>
        <button
          onClick={() => setActiveTab('daily')}
          className={`flex flex-col items-center space-y-1 text-[10px] ${activeTab === 'daily' ? 'text-pink-400 font-bold' : 'text-pink-200/60'}`}
        >
          <Calendar className="h-4 w-4" />
          <span>Daily</span>
        </button>
        <button
          onClick={() => setActiveTab('favorites')}
          className={`flex flex-col items-center space-y-1 text-[10px] ${activeTab === 'favorites' ? 'text-pink-400 font-bold' : 'text-pink-200/60'}`}
        >
          <div className="relative">
            <Heart className="h-4 w-4" />
            {userStats.favorites.length > 0 && (
              <span className="absolute -top-1 -right-2 h-3 w-3 bg-pink-500 rounded-full text-[8px] flex items-center justify-center text-white">
                {userStats.favorites.length}
              </span>
            )}
          </div>
          <span>Favs</span>
        </button>
        <button
          onClick={() => setActiveTab('write')}
          className={`flex flex-col items-center space-y-1 text-[10px] ${activeTab === 'write' ? 'text-pink-400 font-bold' : 'text-pink-200/60'}`}
        >
          <PenTool className="h-4 w-4" />
          <span>Write</span>
        </button>
        <button
          onClick={() => setActiveTab('progress')}
          className={`flex flex-col items-center space-y-1 text-[10px] ${activeTab === 'progress' ? 'text-pink-400 font-bold' : 'text-pink-200/60'}`}
        >
          <Award className="h-4 w-4" />
          <span>Tracker</span>
        </button>
      </div>
    </header>
  );
};
