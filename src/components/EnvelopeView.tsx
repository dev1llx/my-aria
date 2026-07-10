import React, { useState, useEffect } from 'react';
import { Letter, MoodType, UserStats, FontStyle } from '../types';
import { ambientAudio } from '../services/ambientAudio';
import { FloatingParticles } from './FloatingParticles';
import { 
  Heart, Sparkles, Shuffle, Home, Bookmark, Share2, ZoomIn, ZoomOut, Check, Play, Pause 
} from 'lucide-react';
import { MOODS } from '../data/moods';

interface EnvelopeViewProps {
  letter: Letter;
  onClose: () => void;
  onNextLetter: (mood?: MoodType) => void;
  userStats: UserStats;
  setUserStats: React.Dispatch<React.SetStateAction<UserStats>>;
}

type CinematicStep = 'envelope-sealed' | 'seal-breaking' | 'unfolding' | 'reading';

export const EnvelopeView: React.FC<EnvelopeViewProps> = ({
  letter,
  onClose,
  onNextLetter,
  userStats,
  setUserStats,
}) => {
  const [step, setStep] = useState<CinematicStep>('envelope-sealed');
  
  // Custom reading overrides
  const [activeFont, setActiveFont] = useState<FontStyle>(letter.fontStyle || 'handwriting-1');
  const [textSize, setTextSize] = useState<'sm' | 'md' | 'lg' | 'xl'>('md');
  const [copied, setCopied] = useState(false);
  
  // Typewriter effect states
  const [typewriterIndex, setTypewriterIndex] = useState(0);
  const [typedParagraphs, setTypedParagraphs] = useState<string[]>([]);
  const [currentParagraphIndex, setCurrentParagraphIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDoneTyping, setIsDoneTyping] = useState(false);

  // Voice text-to-speech states
  const [isSpeaking, setIsSpeaking] = useState(false);
  const synth = window.speechSynthesis;

  // Metadata
  const moodInfo = MOODS.find(m => m.id === letter.mood) || MOODS[0];
  const isFavorite = userStats.favorites.includes(letter.id);

  // Sync letter opened status
  useEffect(() => {
    if (!userStats.openedIds.includes(letter.id)) {
      setUserStats(prev => ({
        ...prev,
        openedIds: [...prev.openedIds, letter.id]
      }));
    }
    // Update active font if letter changes
    setActiveFont(letter.fontStyle || 'handwriting-1');
    setStep('envelope-sealed');
    setIsDoneTyping(false);
    setTypedParagraphs([]);
    setCurrentParagraphIndex(0);
    setCurrentText('');
    setTypewriterIndex(0);
    if (isSpeaking && synth) {
      synth.cancel();
      setIsSpeaking(false);
    }
  }, [letter.id]);

  // Break seal handler
  const handleBreakSeal = () => {
    if (step !== 'envelope-sealed') return;
    
    // Play satisfying sound & pop
    ambientAudio.playWaxSealBreak();
    if (!userStats.ambientSound) {
      ambientAudio.play();
      setUserStats(prev => ({ ...prev, ambientSound: true }));
    }

    setStep('seal-breaking');

    // Wait 1.2s for seal cracking animation, then start unfolding
    setTimeout(() => {
      setStep('unfolding');
      
      // Wait 1.6s for paper lifting and unfolding, then start reading
      setTimeout(() => {
        setStep('reading');
      }, 1600);
    }, 1200);
  };

  // Typewriter Engine
  useEffect(() => {
    if (step !== 'reading') return;

    if (userStats.typewriterSpeed === 'instant') {
      setTypedParagraphs(letter.content);
      setIsDoneTyping(true);
      return;
    }

    const currentFullParagraph = letter.content[currentParagraphIndex];
    if (!currentFullParagraph) {
      setIsDoneTyping(true);
      return;
    }

    if (typewriterIndex < currentFullParagraph.length) {
      const speedMap = { slow: 45, medium: 25, fast: 10, instant: 0 };
      const ms = speedMap[userStats.typewriterSpeed] || 25;

      const timer = setTimeout(() => {
        setCurrentText(prev => prev + currentFullParagraph.charAt(typewriterIndex));
        setTypewriterIndex(prev => prev + 1);
      }, ms + (Math.random() * 15 - 7)); // Slight natural speed variance

      return () => clearTimeout(timer);
    } else {
      // Finished paragraph
      setTypedParagraphs(prev => [...prev, currentFullParagraph]);
      setCurrentText('');
      setTypewriterIndex(0);
      setCurrentParagraphIndex(prev => prev + 1);
    }
  }, [step, currentParagraphIndex, typewriterIndex, userStats.typewriterSpeed, letter.content]);

  // Skip Typewriter Animation
  const handleSkipTyping = () => {
    setTypedParagraphs(letter.content);
    setCurrentText('');
    setIsDoneTyping(true);
  };

  // Text-to-speech Voice Reader
  const toggleSpeech = () => {
    if (!synth) return;
    if (isSpeaking) {
      synth.cancel();
      setIsSpeaking(false);
      return;
    }

    const fullText = [
      letter.greeting || '',
      ...letter.content,
      letter.valediction || '',
      letter.author || '',
      letter.ps || ''
    ].join('. ');

    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.rate = 0.9; // Calm soothing pacing
    utterance.pitch = 1.0;
    
    // Pick softest available female or melodic english voice
    const voices = synth.getVoices();
    const goodVoice = voices.find(v => v.lang.includes('en') && (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Serena') || v.name.includes('Oliver'))) || voices[0];
    if (goodVoice) utterance.voice = goodVoice;

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    synth.speak(utterance);
    setIsSpeaking(true);
  };

  // Toggle Favorite
  const toggleFavorite = () => {
    if (isFavorite) {
      setUserStats(prev => ({
        ...prev,
        favorites: prev.favorites.filter(id => id !== letter.id)
      }));
    } else {
      setUserStats(prev => ({
        ...prev,
        favorites: [...prev.favorites, letter.id]
      }));
    }
  };

  // Copy letter to share
  const handleCopyShare = () => {
    const textToCopy = [
      letter.greeting || '',
      '',
      ...letter.content,
      '',
      letter.valediction || '',
      letter.author || '',
      letter.ps ? `\n${letter.ps}` : '',
      '',
      '💌 Received via Letters For Every Version of You'
    ].join('\n');

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  // Font class mapping
  const getFontClass = (font: FontStyle) => {
    switch (font) {
      case 'handwriting-1': return 'font-handwriting-1 tracking-normal';
      case 'handwriting-2': return 'font-handwriting-2 tracking-wide';
      case 'handwriting-3': return 'font-handwriting-3 text-3xl tracking-normal';
      case 'serif': return 'font-serif-elegant tracking-wide';
      case 'quicksand': return 'font-quicksand font-light';
    }
  };

  // Text size mapping
  const getTextSizeClass = (size: 'sm' | 'md' | 'lg' | 'xl', font: FontStyle) => {
    if (font === 'handwriting-3') {
      // Great Vibes needs slightly larger baseline
      switch(size) {
        case 'sm': return 'text-2xl leading-relaxed';
        case 'md': return 'text-3xl leading-relaxed';
        case 'lg': return 'text-4xl leading-relaxed';
        case 'xl': return 'text-5xl leading-relaxed';
      }
    }
    switch(size) {
      case 'sm': return 'text-sm sm:text-base leading-relaxed';
      case 'md': return 'text-base sm:text-lg md:text-xl leading-relaxed';
      case 'lg': return 'text-lg sm:text-xl md:text-2xl leading-relaxed';
      case 'xl': return 'text-xl sm:text-2xl md:text-3xl leading-relaxed';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/90 px-4 py-8 backdrop-blur-2xl transition-all">
      
      {/* Dynamic Romantic Floating Particles */}
      <FloatingParticles active={true} intensity="letter" />

      {/* Cinematic Phase 1 & 2: Sealed Envelope */}
      {(step === 'envelope-sealed' || step === 'seal-breaking' || step === 'unfolding') && (
        <div className="relative z-20 flex flex-col items-center justify-center min-h-[80vh] max-w-xl w-full mx-auto select-none">
          
          {/* Subtle instructions */}
          <div className="absolute -top-16 text-center animate-bounce">
            <span className="inline-flex items-center space-x-2 rounded-full bg-white/10 px-5 py-2 text-xs font-quicksand text-pink-200 border border-white/20 shadow-xl">
              <Sparkles className="h-4 w-4 text-amber-300" />
              <span>A romantic sealed message for your {letter.mood} soul</span>
            </span>
          </div>

          {/* The Beautiful Interactive Envelope Container */}
          <div className="relative w-full max-w-md aspect-[1.5/1] sm:max-w-lg cursor-pointer perspective-1000">
            
            {/* Ambient Golden Shadow */}
            <div className="absolute -inset-4 bg-gradient-to-r from-pink-500/20 via-rose-500/20 to-amber-500/20 rounded-3xl blur-2xl animate-pulse" />

            {/* Main Envelope Body */}
            <div 
              onClick={handleBreakSeal}
              className={`relative h-full w-full rounded-2xl bg-gradient-to-br from-[#E6D7C3] via-[#D8C5AB] to-[#C4AF92] p-6 shadow-2xl shadow-black/80 border-2 border-[#F0E6D8]/50 overflow-hidden transition-all duration-700 ${
                step === 'envelope-sealed' ? 'animate-float-slow hover:scale-105 hover:shadow-pink-500/30' : 'scale-100'
              }`}
            >
              
              {/* Envelope Texture Lines / Fold Seams */}
              <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#8C7558_1px,transparent_1px)] [background-size:16px_16px]" />
              
              {/* Bottom Envelope Triangle Flap */}
              <div className="absolute inset-0 flex items-end justify-center pointer-events-none">
                <div className="w-0 h-0 border-l-[220px] sm:border-l-[260px] border-l-transparent border-r-[220px] sm:border-r-[260px] border-r-transparent border-b-[180px] sm:border-b-[210px] border-b-[#C9B395] filter drop-shadow-md" />
              </div>

              {/* Side Flaps */}
              <div className="absolute inset-0 flex justify-between pointer-events-none">
                <div className="w-0 h-0 border-t-[180px] sm:border-t-[210px] border-t-transparent border-b-[180px] sm:border-b-[210px] border-b-transparent border-l-[200px] sm:border-l-[240px] border-l-[#D2BEA2] filter drop-shadow" />
                <div className="w-0 h-0 border-t-[180px] sm:border-t-[210px] border-t-transparent border-b-[180px] sm:border-b-[210px] border-b-transparent border-r-[200px] sm:border-r-[240px] border-r-[#D2BEA2] filter drop-shadow" />
              </div>

              {/* Top Flap (Opens upwards during unfolding phase) */}
              <div 
                className={`absolute top-0 inset-x-0 flex justify-center origin-top transition-transform duration-1000 ease-in-out pointer-events-none z-30 ${
                  step === 'unfolding' ? '-rotate-x-180 transform opacity-0' : 'rotate-x-0'
                }`}
              >
                <div className="w-0 h-0 border-l-[220px] sm:border-l-[260px] border-l-transparent border-r-[220px] sm:border-r-[260px] border-r-transparent border-t-[160px] sm:border-t-[190px] border-t-[#E2D2BC] filter drop-shadow-xl" />
              </div>

              {/* Folded Paper Letter Inside (Rises up during unfolding) */}
              <div 
                className={`absolute inset-x-8 bottom-4 top-12 bg-[#FDFBF7] rounded-lg p-6 shadow-inner transition-all duration-1000 ease-in-out z-20 flex flex-col justify-between overflow-hidden border border-[#E0D5C1] ${
                  step === 'unfolding' ? '-translate-y-48 scale-110 opacity-100' : 'translate-y-12 opacity-0'
                }`}
              >
                <div className="h-3 w-1/2 bg-[#E6DCCA] rounded-full mb-3 mx-auto" />
                <div className="space-y-2">
                  <div className="h-2 w-full bg-[#E6DCCA]/60 rounded-full" />
                  <div className="h-2 w-5/6 bg-[#E6DCCA]/60 rounded-full" />
                  <div className="h-2 w-4/6 bg-[#E6DCCA]/60 rounded-full" />
                </div>
                <div className="h-4 w-8 bg-rose-400/30 rounded-full self-end" />
              </div>

              {/* Gorgeous Wax Seal Centerpiece */}
              <div className="absolute inset-0 flex items-center justify-center z-40">
                <div className="relative group/seal">
                  
                  {/* Outer Glowing Ring */}
                  <div className={`absolute -inset-3 rounded-full bg-red-600/30 blur-md transition-all ${
                    step === 'envelope-sealed' ? 'group-hover/seal:scale-125 group-hover/seal:bg-amber-400/40 animate-ping' : ''
                  }`} />

                  {/* The Wax Seal Button */}
                  <div className={`relative flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full bg-gradient-to-tr from-red-900 via-rose-700 to-red-600 p-1 shadow-2xl shadow-red-950/90 border border-red-400/40 transition-all duration-500 ${
                    step === 'envelope-sealed' ? 'group-hover/seal:scale-110 group-hover/seal:rotate-12' : ''
                  } ${step === 'seal-breaking' ? 'scale-150 rotate-45 opacity-0 filter blur-sm' : ''}`}>
                    
                    {/* Wax Stamp Emblem Details */}
                    <div className="flex h-full w-full items-center justify-center rounded-full border-2 border-dashed border-red-300/40 bg-gradient-to-br from-rose-800 to-red-950 shadow-inner">
                      <div className="text-center">
                        <Heart className="h-10 w-10 sm:h-12 sm:w-12 text-amber-300 fill-amber-300 mx-auto drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]" />
                        <span className="font-cinzel text-[9px] sm:text-[10px] font-bold tracking-widest text-amber-200 block mt-1 drop-shadow">
                          SEALED
                        </span>
                      </div>
                    </div>

                    {/* Seal breaking particle sparks */}
                    {step === 'seal-breaking' && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="absolute h-4 w-4 bg-amber-400 rounded-full animate-ping" />
                        <div className="absolute -top-10 h-3 w-3 bg-rose-500 rounded-full animate-bounce" />
                        <div className="absolute -bottom-10 h-3 w-3 bg-amber-300 rounded-full animate-bounce" />
                        <div className="absolute -left-10 h-3 w-3 bg-red-500 rounded-full animate-bounce" />
                        <div className="absolute -right-10 h-3 w-3 bg-white rounded-full animate-bounce" />
                      </div>
                    )}
                  </div>

                </div>
              </div>

            </div>

          </div>

          {/* Prompt under envelope */}
          <div className="mt-10 text-center z-20">
            <button
              onClick={handleBreakSeal}
              className="rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 px-8 py-3 text-sm font-semibold tracking-wider text-white shadow-xl shadow-pink-500/30 hover:scale-105 transition-all active:scale-95"
            >
              Click Wax Seal to Open Letter
            </button>
          </div>

        </div>
      )}

      {/* Cinematic Phase 4: Reading Unfolded Letter */}
      {step === 'reading' && (
        <div className="relative z-20 w-full max-w-3xl mx-auto flex flex-col min-h-[90vh] py-6 animate-fade-in">
          
          {/* Premium Top Reading Utility Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 bg-[#1A1322]/90 p-4 rounded-2xl border border-pink-500/20 shadow-xl backdrop-blur-xl">
            
            {/* Left side actions */}
            <div className="flex items-center space-x-2">
              <button
                onClick={onClose}
                className="flex items-center space-x-2 rounded-xl bg-white/5 px-3.5 py-2 text-xs font-quicksand text-pink-200 hover:bg-white/10 hover:text-white transition-all"
                title="Return to Moods Homepage"
              >
                <Home className="h-4 w-4" />
                <span className="hidden sm:inline">Moods</span>
              </button>

              <button
                onClick={toggleFavorite}
                className={`flex items-center space-x-2 rounded-xl px-3.5 py-2 text-xs font-quicksand transition-all ${
                  isFavorite 
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' 
                    : 'bg-white/5 text-pink-200 hover:bg-white/10 hover:text-white'
                }`}
                title={isFavorite ? "Remove from Favorites" : "Save to Favorites"}
              >
                <Bookmark className={`h-4 w-4 ${isFavorite ? 'fill-rose-400 text-rose-400' : ''}`} />
                <span className="hidden sm:inline">{isFavorite ? 'Saved' : 'Favorite'}</span>
              </button>

              <button
                onClick={toggleSpeech}
                className={`flex items-center space-x-2 rounded-xl px-3.5 py-2 text-xs font-quicksand transition-all ${
                  isSpeaking 
                    ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 animate-pulse' 
                    : 'bg-white/5 text-pink-200 hover:bg-white/10 hover:text-white'
                }`}
                title="Read Aloud Voiceover"
              >
                {isSpeaking ? <Pause className="h-4 w-4 text-purple-400" /> : <Play className="h-4 w-4 text-emerald-400" />}
                <span className="hidden sm:inline">{isSpeaking ? 'Pause Voice' : 'Read Aloud'}</span>
              </button>
            </div>

            {/* Middle: Font Style Quick Selector */}
            <div className="flex items-center space-x-1 bg-black/40 p-1 rounded-xl border border-white/10">
              <span className="text-[10px] text-pink-300/70 px-2 font-quicksand hidden md:inline">Handwriting:</span>
              {(['handwriting-1', 'handwriting-2', 'handwriting-3', 'serif', 'quicksand'] as FontStyle[]).map((f, idx) => (
                <button
                  key={f}
                  onClick={() => setActiveFont(f)}
                  className={`px-2.5 py-1 rounded-lg text-xs transition-all ${
                    activeFont === f
                      ? 'bg-pink-500 text-white font-medium shadow-md shadow-pink-500/30'
                      : 'text-pink-200/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {idx === 0 ? 'Classic' : idx === 1 ? 'Casual' : idx === 2 ? 'Elegant' : idx === 3 ? 'Serif' : 'Clean'}
                </button>
              ))}
            </div>

            {/* Right side: Zoom & Skip */}
            <div className="flex items-center space-x-2">
              <div className="flex items-center bg-white/5 rounded-xl p-1 border border-white/10">
                <button
                  onClick={() => {
                    const sizes: ('sm' | 'md' | 'lg' | 'xl')[] = ['sm', 'md', 'lg', 'xl'];
                    const next = sizes[Math.max(0, sizes.indexOf(textSize) - 1)];
                    setTextSize(next);
                  }}
                  className="p-1.5 text-pink-200 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                  title="Smaller Text"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <span className="text-[11px] font-quicksand text-pink-200/80 px-1">{textSize.toUpperCase()}</span>
                <button
                  onClick={() => {
                    const sizes: ('sm' | 'md' | 'lg' | 'xl')[] = ['sm', 'md', 'lg', 'xl'];
                    const next = sizes[Math.min(sizes.length - 1, sizes.indexOf(textSize) + 1)];
                    setTextSize(next);
                  }}
                  className="p-1.5 text-pink-200 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                  title="Larger Text"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
              </div>

              {!isDoneTyping && (
                <button
                  onClick={handleSkipTyping}
                  className="rounded-xl bg-pink-500/20 px-3 py-2 text-xs font-quicksand font-medium text-pink-300 border border-pink-500/30 hover:bg-pink-500 hover:text-white transition-all animate-pulse"
                >
                  Instant
                </button>
              )}
            </div>

          </div>

          {/* The Gorgeous Unfolded Parchment Paper Letter */}
          <div className="relative w-full flex-grow rounded-3xl paper-texture-light p-8 sm:p-14 md:p-16 text-[#2D241C] transition-all duration-500 shadow-2xl shadow-black/80">
            
            {/* Elegant Vintage Corner Embellishments */}
            <div className="absolute top-4 left-4 h-8 w-8 border-t-2 border-l-2 border-[#B8A384]/40 rounded-tl-xl pointer-events-none" />
            <div className="absolute top-4 right-4 h-8 w-8 border-t-2 border-r-2 border-[#B8A384]/40 rounded-tr-xl pointer-events-none" />
            <div className="absolute bottom-4 left-4 h-8 w-8 border-b-2 border-l-2 border-[#B8A384]/40 rounded-bl-xl pointer-events-none" />
            <div className="absolute bottom-4 right-4 h-8 w-8 border-b-2 border-r-2 border-[#B8A384]/40 rounded-br-xl pointer-events-none" />

            {/* Letter Metadata Pill */}
            <div className="flex items-center justify-between border-b border-[#D8C9B2]/60 pb-6 mb-8">
              <div className="flex items-center space-x-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-pink-500/10 border border-pink-500/20 text-xl shadow-sm">
                  {moodInfo.emoji}
                </span>
                <div>
                  <h3 className="font-serif-elegant text-xl sm:text-2xl font-bold tracking-tight text-[#3A2C21]">
                    {letter.title}
                  </h3>
                  <p className="font-quicksand text-xs font-medium text-[#7C6752]">
                    For Your {letter.mood} Soul
                  </p>
                </div>
              </div>

              <div className="text-right hidden sm:block">
                <span className="font-cinzel text-xs font-medium tracking-widest text-[#8C7A65]">
                  DATE: {letter.dateAdded ? new Date(letter.dateAdded).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : 'Eternal'}
                </span>
              </div>
            </div>

            {/* Letter Greeting */}
            {letter.greeting && (
              <div className={`mb-6 ${getFontClass(activeFont)} ${getTextSizeClass(textSize, activeFont)} font-semibold text-[#3D2D20]`}>
                {letter.greeting}
              </div>
            )}

            {/* Letter Body Contents */}
            <div className="space-y-6 min-h-[220px]">
              {typedParagraphs.map((para, idx) => (
                <p key={idx} className={`${getFontClass(activeFont)} ${getTextSizeClass(textSize, activeFont)} text-[#3A2E25] font-normal whitespace-pre-line leading-relaxed`}>
                  {para}
                </p>
              ))}

              {/* Active typing paragraph */}
              {!isDoneTyping && (
                <p className={`${getFontClass(activeFont)} ${getTextSizeClass(textSize, activeFont)} text-[#3A2E25] font-normal leading-relaxed`}>
                  {currentText}
                  <span className="inline-block h-5 w-1.5 bg-pink-500 ml-1 animate-pulse" />
                </p>
              )}
            </div>

            {/* Valediction, Author, and Wax Stamp Sign-off */}
            {(isDoneTyping || userStats.typewriterSpeed === 'instant') && (
              <div className="mt-12 pt-8 border-t border-[#D8C9B2]/60 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 animate-fade-in">
                
                <div className="space-y-2">
                  {letter.valediction && (
                    <p className={`${getFontClass(activeFont)} ${getTextSizeClass(textSize, activeFont)} text-[#6E543C] font-semibold`}>
                      {letter.valediction}
                    </p>
                  )}
                  {letter.author && (
                    <p className={`${getFontClass(activeFont)} ${getTextSizeClass(textSize, activeFont)} text-[#3A2C21] font-bold`}>
                      {letter.author}
                    </p>
                  )}
                  {letter.ps && (
                    <p className="font-quicksand text-xs sm:text-sm text-[#7D6653] italic font-light max-w-lg mt-4 pt-4 border-t border-[#D8C9B2]/40">
                      {letter.ps}
                    </p>
                  )}
                </div>

                {/* Bottom Wax Seal Signature */}
                <div className="flex items-center space-x-3 shrink-0 self-center sm:self-auto">
                  <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-tr from-rose-900 to-red-600 p-0.5 shadow-xl rotate-[-8deg] hover:rotate-0 transition-transform">
                    <div className="flex h-full w-full items-center justify-center rounded-full border border-dashed border-red-300/40 bg-gradient-to-br from-red-800 to-rose-950 text-center p-1">
                      <div>
                        <Heart className="h-6 w-6 text-amber-300 fill-amber-300 mx-auto" />
                        <span className="font-cinzel text-[7px] font-bold tracking-widest text-amber-200 block mt-1">
                          LOVE YOU
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            )}

          </div>

          {/* Post-Letter Action Center Bar */}
          <div className="mt-8 sticky bottom-4 z-40">
            <div className="mx-auto flex flex-wrap items-center justify-center gap-3 rounded-3xl bg-[#120D16]/95 p-4 border border-pink-500/40 shadow-2xl shadow-black/90 backdrop-blur-3xl">
              
              <button
                onClick={() => onNextLetter(letter.mood)}
                className="group flex items-center space-x-2 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-wide text-white shadow-lg shadow-pink-500/30 hover:scale-105 transition-all active:scale-95"
              >
                <Heart className="h-4 w-4 fill-white animate-bounce" />
                <span>Another {letter.mood} Letter</span>
              </button>

              <button
                onClick={() => onNextLetter()}
                className="flex items-center space-x-2 rounded-2xl bg-white/10 px-5 py-3.5 text-xs sm:text-sm font-quicksand font-medium text-pink-100 border border-white/10 hover:bg-white/20 hover:text-white transition-all active:scale-95"
              >
                <Shuffle className="h-4 w-4 text-amber-300" />
                <span>Surprise Me</span>
              </button>

              <button
                onClick={toggleFavorite}
                className={`flex items-center space-x-2 rounded-2xl px-5 py-3.5 text-xs sm:text-sm font-quicksand transition-all active:scale-95 ${
                  isFavorite
                    ? 'bg-rose-500 text-white font-semibold shadow-lg shadow-rose-500/30'
                    : 'bg-white/10 text-pink-100 hover:bg-white/20 hover:text-white border border-white/10'
                }`}
              >
                <Bookmark className={`h-4 w-4 ${isFavorite ? 'fill-white' : ''}`} />
                <span>{isFavorite ? 'Saved to Favorites' : 'Save Keepsake'}</span>
              </button>

              <button
                onClick={handleCopyShare}
                className="flex items-center space-x-2 rounded-2xl bg-white/10 px-5 py-3.5 text-xs sm:text-sm font-quicksand font-medium text-pink-100 border border-white/10 hover:bg-white/20 hover:text-white transition-all active:scale-95"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Share2 className="h-4 w-4 text-sky-300" />}
                <span>{copied ? 'Copied Letter!' : 'Share Note'}</span>
              </button>

              <button
                onClick={onClose}
                className="flex items-center space-x-2 rounded-2xl bg-purple-500/20 px-5 py-3.5 text-xs sm:text-sm font-quicksand font-medium text-purple-200 border border-purple-500/30 hover:bg-purple-500 hover:text-white transition-all active:scale-95"
              >
                <Home className="h-4 w-4" />
                <span>Different Mood</span>
              </button>

            </div>
          </div>

        </div>
      )}

    </div>
  );
};
