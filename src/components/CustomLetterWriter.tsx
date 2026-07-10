import React, { useState } from 'react';
import { Letter, MoodType, UserStats, FontStyle } from '../types';
import { PenTool, Heart, Sparkles, Send, Check, BookOpen, ArrowRight } from 'lucide-react';
import { MOODS } from '../data/moods';

interface CustomLetterWriterProps {
  userStats: UserStats;
  setUserStats: React.Dispatch<React.SetStateAction<UserStats>>;
  onCreated: (newLetter: Letter) => void;
  setActiveTab: (tab: 'home' | 'daily' | 'favorites' | 'write' | 'progress') => void;
}

export const CustomLetterWriter: React.FC<CustomLetterWriterProps> = ({
  userStats,
  setUserStats,
  onCreated,
  setActiveTab,
}) => {
  const [mood, setMood] = useState<MoodType>('Needs Love');
  const [title, setTitle] = useState('');
  const [greeting, setGreeting] = useState('');
  const [contentText, setContentText] = useState('');
  const [valediction, setValediction] = useState('');
  const [author, setAuthor] = useState('');
  const [ps, setPs] = useState('');
  const [fontStyle, setFontStyle] = useState<FontStyle>('handwriting-1');
  
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !contentText.trim()) {
      alert('Please fill out a beautiful title and message content for your letter.');
      return;
    }

    const paragraphs = contentText
      .split('\n')
      .map(p => p.trim())
      .filter(p => p.length > 0);

    const newLetter: Letter = {
      id: `custom-letter-${Date.now()}`,
      mood,
      title: title.trim(),
      greeting: greeting.trim() || undefined,
      content: paragraphs,
      valediction: valediction.trim() || undefined,
      author: author.trim() || 'Someone Who Deeply Cares',
      ps: ps.trim() || undefined,
      fontStyle,
      dateAdded: new Date().toISOString().split('T')[0],
      isCustom: true,
    };

    setUserStats(prev => ({
      ...prev,
      customLetters: [newLetter, ...prev.customLetters],
      // automatically mark as opened and add to favorites so they see it instantly!
      openedIds: [...prev.openedIds, newLetter.id],
      favorites: [...prev.favorites, newLetter.id],
    }));

    setSuccess(true);
    setTimeout(() => {
      onCreated(newLetter);
    }, 1500);
  };

  // Pre-fill helper
  const loadPromptInspiration = (inspirationType: 'future-self' | 'partner' | 'healing' | 'anniversary') => {
    if (inspirationType === 'future-self') {
      setMood('Overthinking');
      setTitle('To My Future Beautiful Self');
      setGreeting('My Dearest Future Me,');
      setContentText('When you read this, I hope you are standing in the beautiful sunlight of your dreams accomplished.\n\nI want to remind you of how amazingly hard we fought today, how much love we poured into the world, and how brave we were when the night felt uncertain.\n\nNever forget the magic that resides deep inside your magnificent heart.');
      setValediction('With so much self-adoration,');
      setAuthor('Your Present Self');
      setPs('P.S. Keep blooming beautifully.');
      setFontStyle('handwriting-2');
    } else if (inspirationType === 'partner') {
      setMood('Needs Love');
      setTitle('You Are My Cosmic Certainty');
      setGreeting('My Sweet Absolute Love,');
      setContentText('In this infinite sprawling cosmos of billions of stars, finding your soul is the single greatest miracle I could ever ask for.\n\nEvery time you walk into the room, my entire universe lights up with warm gold. I adore your laughter, your quiet kindness, and the pristine warmth of your embrace.\n\nThank you for choosing me in every single timeline.');
      setValediction('Entirely and endlessly yours,');
      setAuthor('Your Devoted Partner');
      setPs('P.S. I am leaving a thousand gentle kisses right here.');
      setFontStyle('handwriting-3');
    } else if (inspirationType === 'healing') {
      setMood('Want to Cry');
      setTitle('A Gentle Whisper for Heavy Days');
      setGreeting('My Precious Resilient Soul,');
      setContentText('It is okay if all you did today was simply survive and breathe in the quiet room. You do not always have to be unbreakable.\n\nLay down your tired armor. The storm outside will eventually exhaust its fury, and the cleanest, most magnificent morning sun will return to warm your cheeks.\n\nI am holding you in pure unconditional safety.');
      setValediction('Wrapping you in peaceful starlight,');
      setAuthor('Your Internal Safe Harbor');
      setFontStyle('handwriting-1');
    }
  };

  const getFontPreviewClass = (font: FontStyle) => {
    switch (font) {
      case 'handwriting-1': return 'font-handwriting-1 text-2xl';
      case 'handwriting-2': return 'font-handwriting-2 text-xl';
      case 'handwriting-3': return 'font-handwriting-3 text-3xl';
      case 'serif': return 'font-serif-elegant text-xl';
      case 'quicksand': return 'font-quicksand text-base';
    }
  };

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-in">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-8 border-b border-pink-500/20">
        <div>
          <div className="inline-flex items-center space-x-2 text-sky-300 text-xs font-quicksand mb-2 bg-sky-500/10 px-3.5 py-1 rounded-full border border-sky-500/20">
            <PenTool className="h-3.5 w-3.5" />
            <span>EXQUISITE CUSTOM SANCTUARY</span>
          </div>
          <h1 className="font-serif-elegant text-4xl sm:text-5xl font-bold text-white">
            Write Your Own Love Letter
          </h1>
          <p className="font-quicksand text-sm sm:text-base text-pink-200/70 mt-2 font-light max-w-xl">
            Compose a timeless romantic note to your future self, your partner, or someone who deeply needs comfort. Your letter will be beautifully sealed and preserved in your digital keepsake cabinet.
          </p>
        </div>

        {/* Templates */}
        <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
          <span className="text-[11px] font-quicksand text-pink-300/70 block w-full md:w-auto mb-1 md:mb-0">Inspiration Templates:</span>
          <button
            type="button"
            onClick={() => loadPromptInspiration('partner')}
            className="rounded-xl bg-pink-500/20 px-3.5 py-2 text-xs font-quicksand font-medium text-pink-200 border border-pink-500/30 hover:bg-pink-500 hover:text-white transition-all"
          >
            To Partner 🌹
          </button>
          <button
            type="button"
            onClick={() => loadPromptInspiration('future-self')}
            className="rounded-xl bg-purple-500/20 px-3.5 py-2 text-xs font-quicksand font-medium text-purple-200 border border-purple-500/30 hover:bg-purple-500 hover:text-white transition-all"
          >
            Future Me ✨
          </button>
          <button
            type="button"
            onClick={() => loadPromptInspiration('healing')}
            className="rounded-xl bg-sky-500/20 px-3.5 py-2 text-xs font-quicksand font-medium text-sky-200 border border-sky-500/30 hover:bg-sky-500 hover:text-white transition-all"
          >
            Healing 🕊️
          </button>
        </div>
      </div>

      {/* Main Grid: Writer Form vs Parchment Live Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Writer Form */}
        <div className="lg:col-span-7 rounded-3xl bg-[#1A1322]/90 p-6 sm:p-10 border border-pink-500/30 shadow-2xl glass-panel-dark">
          
          {success ? (
            <div className="text-center py-16 space-y-6">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/20 border-2 border-emerald-400 text-emerald-300 mx-auto animate-bounce shadow-xl shadow-emerald-500/20">
                <Check className="h-10 w-10" />
              </div>
              <h3 className="font-serif-elegant text-3xl font-bold text-white">
                Letter Beautifully Hand-Sealed
              </h3>
              <p className="font-quicksand text-sm text-pink-200/80 max-w-md mx-auto leading-relaxed">
                We have added your custom letter to your personal digital keepsake cabinet (Total saved: {userStats.favorites.length}). Your wax seal is applied and ready.
              </p>
              <div className="flex justify-center space-x-4">
                <button
                  onClick={() => setActiveTab('favorites')}
                  className="inline-flex items-center space-x-2 rounded-2xl bg-white/10 px-6 py-3.5 text-sm font-quicksand font-semibold text-white hover:bg-white/20 transition-all"
                >
                  <span>Go to Favorites Box</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Emotion Category Selector */}
              <div>
                <label className="block text-xs font-cinzel font-semibold text-pink-200 tracking-wider mb-2">
                  1. Which Mood Emotion Is This Letter For?
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                  {MOODS.map(m => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMood(m.id)}
                      className={`flex items-center space-x-2 p-2.5 rounded-xl text-xs font-quicksand transition-all text-left ${
                        mood === m.id
                          ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold shadow-md shadow-pink-500/30 scale-105'
                          : 'bg-white/5 text-pink-200/80 hover:bg-white/10 hover:text-white border border-white/5'
                      }`}
                    >
                      <span className="text-base">{m.emoji}</span>
                      <span className="truncate">{m.title}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Title & Greeting Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-cinzel font-semibold text-pink-200 tracking-wider mb-2">
                    2. Beautiful Title
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. The Sunlight of Your Smile"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    className="w-full rounded-2xl bg-white/5 px-4 py-3 text-sm font-quicksand text-white placeholder-pink-300/40 border border-white/10 focus:border-pink-500 focus:outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-cinzel font-semibold text-pink-200 tracking-wider mb-2">
                    3. Greeting (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. My Absolute Darling,"
                    value={greeting}
                    onChange={e => setGreeting(e.target.value)}
                    className="w-full rounded-2xl bg-white/5 px-4 py-3 text-sm font-quicksand text-white placeholder-pink-300/40 border border-white/10 focus:border-pink-500 focus:outline-none transition-all"
                  />
                </div>
              </div>

              {/* Message Contents */}
              <div>
                <label className="block text-xs font-cinzel font-semibold text-pink-200 tracking-wider mb-2">
                  4. Heartfelt Letter Body Content
                </label>
                <textarea
                  required
                  rows={8}
                  placeholder="Write your beautiful comforting love message here. Press Enter to separate into graceful paragraphs..."
                  value={contentText}
                  onChange={e => setContentText(e.target.value)}
                  className="w-full rounded-2xl bg-white/5 px-4 py-3 text-sm font-quicksand text-white placeholder-pink-300/40 border border-white/10 focus:border-pink-500 focus:outline-none transition-all leading-relaxed"
                />
              </div>

              {/* Sign-off Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-cinzel font-semibold text-pink-200 tracking-wider mb-2 truncate">
                    5. Sign-off Valediction
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Entirely yours,"
                    value={valediction}
                    onChange={e => setValediction(e.target.value)}
                    className="w-full rounded-2xl bg-white/5 px-4 py-3 text-sm font-quicksand text-white placeholder-pink-300/40 border border-white/10 focus:border-pink-500 focus:outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-cinzel font-semibold text-pink-200 tracking-wider mb-2">
                    Author Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Your Partner"
                    value={author}
                    onChange={e => setAuthor(e.target.value)}
                    className="w-full rounded-2xl bg-white/5 px-4 py-3 text-sm font-quicksand text-white placeholder-pink-300/40 border border-white/10 focus:border-pink-500 focus:outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-cinzel font-semibold text-pink-200 tracking-wider mb-2">
                    P.S. Note
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Keep smiling."
                    value={ps}
                    onChange={e => setPs(e.target.value)}
                    className="w-full rounded-2xl bg-white/5 px-4 py-3 text-sm font-quicksand text-white placeholder-pink-300/40 border border-white/10 focus:border-pink-500 focus:outline-none transition-all"
                  />
                </div>
              </div>

              {/* Font Selector */}
              <div>
                <label className="block text-xs font-cinzel font-semibold text-pink-200 tracking-wider mb-2">
                  6. Choose Elegant Handwriting Script
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {(['handwriting-1', 'handwriting-2', 'handwriting-3', 'serif', 'quicksand'] as FontStyle[]).map(f => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFontStyle(f)}
                      className={`p-3 rounded-2xl text-center transition-all ${
                        fontStyle === f
                          ? 'bg-pink-500 text-white font-medium shadow-lg shadow-pink-500/30 ring-2 ring-white'
                          : 'bg-white/5 text-pink-200/80 hover:bg-white/10'
                      }`}
                    >
                      <span className={`block ${getFontPreviewClass(f)} mb-1`}>Love</span>
                      <span className="text-[10px] font-quicksand block opacity-80">
                        {f === 'handwriting-1' ? 'Dancing Script' : f === 'handwriting-2' ? 'Caveat' : f === 'handwriting-3' ? 'Great Vibes' : f === 'serif' ? 'Garamond' : 'Clean'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full group flex items-center justify-center space-x-3 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 px-8 py-5 text-base font-semibold tracking-wide text-white shadow-xl shadow-pink-500/30 hover:scale-[1.02] transition-all active:scale-98 cursor-pointer"
                >
                  <Sparkles className="h-5 w-5 animate-spin" style={{ animationDuration: '6s' }} />
                  <span>Seal With Wax & Save To Keepsake Box</span>
                  <Send className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

            </form>
          )}

        </div>

        {/* Live Interactive Parchment Preview */}
        <div className="lg:col-span-5 sticky top-24">
          <div className="rounded-3xl bg-gradient-to-b from-amber-500/10 to-rose-500/10 p-1 border border-pink-500/30 shadow-2xl">
            <div className="rounded-[22px] bg-[#120D16] p-6">
              
              <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-3">
                <span className="font-cinzel text-xs font-semibold tracking-widest text-amber-300 flex items-center space-x-1">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>LIVE PARCHMENT PREVIEW</span>
                </span>
                <span className="text-[11px] font-quicksand text-pink-300/80 bg-white/10 px-3 py-1 rounded-full">
                  {mood}
                </span>
              </div>

              {/* Simulated Paper */}
              <div className="rounded-2xl paper-texture-light p-6 sm:p-8 text-[#2D241C] min-h-[360px] flex flex-col justify-between shadow-lg">
                
                <div>
                  <h4 className="font-serif-elegant text-2xl font-bold tracking-tight text-[#3A2C21] mb-4 border-b border-[#D8C9B2]/60 pb-3">
                    {title || 'Your Beautiful Title Here'}
                  </h4>

                  {greeting && (
                    <div className={`${getFontPreviewClass(fontStyle)} font-semibold text-[#3D2D20] mb-3`}>
                      {greeting}
                    </div>
                  )}

                  <div className={`${getFontPreviewClass(fontStyle)} text-[#3A2E25] font-normal whitespace-pre-line leading-relaxed line-clamp-8`}>
                    {contentText || 'Start composing your exquisite romantic message in the form on the left. Watch your beautiful words effortlessly take shape in your chosen handwriting style right here...'}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-[#D8C9B2]/60 flex items-end justify-between">
                  <div>
                    {valediction && (
                      <p className={`${getFontPreviewClass(fontStyle)} text-[#6E543C] font-semibold`}>
                        {valediction}
                      </p>
                    )}
                    {author && (
                      <p className={`${getFontPreviewClass(fontStyle)} text-[#3A2C21] font-bold`}>
                        {author}
                      </p>
                    )}
                    {ps && (
                      <p className="font-quicksand text-[11px] text-[#7D6653] italic mt-2">
                        {ps}
                      </p>
                    )}
                  </div>

                  {/* Wax Stamp mini */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-800 text-amber-300 shadow-md rotate-[-6deg] p-0.5 shrink-0">
                    <Heart className="h-5 w-5 fill-amber-300" />
                  </div>
                </div>

              </div>

              <div className="mt-4 text-center">
                <span className="text-[11px] font-quicksand text-pink-200/50">
                  When you submit, your letter is safely stored in your browser's localStorage for perpetuity.
                </span>
              </div>

            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
