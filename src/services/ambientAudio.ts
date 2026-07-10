// Web Audio API ambient soothing synthesizer and sound generator

class AmbientAudioService {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private masterGain: GainNode | null = null;
  private soundTrack: 'piano' | 'rain' | 'fireplace' | 'chimes' = 'piano';
  private timerId: any = null;
  private volume: number = 0.5;

  private init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.2);
    }
  }

  public setTrack(track: 'piano' | 'rain' | 'fireplace' | 'chimes') {
    this.soundTrack = track;
    if (this.isPlaying) {
      this.stop();
      this.play();
    }
  }

  public play() {
    if (this.isPlaying) return;
    this.init();
    this.isPlaying = true;
    
    if (this.soundTrack === 'piano') {
      this.startAmbientPiano();
    } else if (this.soundTrack === 'rain') {
      this.startRainSound();
    } else if (this.soundTrack === 'fireplace') {
      this.startFireplaceSound();
    } else if (this.soundTrack === 'chimes') {
      this.startMagicalChimes();
    }
  }

  public stop() {
    this.isPlaying = false;
    if (this.timerId) {
      clearInterval(this.timerId);
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.play();
    }
    return this.isPlaying;
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  // Play a beautiful soft satisfying chime when wax seal breaks
  public playWaxSealBreak() {
    this.init();
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    // Sweet resonant pop & chime
    const freqs = [528, 660, 792]; // Love frequencies
    freqs.forEach((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      
      gain.gain.setValueAtTime(0, now + idx * 0.08);
      gain.gain.linearRampToValueAtTime(0.3, now + idx * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.8);

      osc.connect(gain);
      gain.connect(this.masterGain!);

      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.9);
    });
  }

  // --- Ambient Piano / Warm Pad ---
  private startAmbientPiano() {
    if (!this.ctx || !this.masterGain) return;
    
    // Play warm comforting generative chords
    const chords = [
      [261.63, 329.63, 392.00, 523.25], // C maj9
      [220.00, 261.63, 329.63, 440.00], // Am7
      [174.61, 220.00, 261.63, 349.23], // F maj7
      [196.00, 246.94, 293.66, 392.00]  // G add9
    ];

    let chordIndex = 0;
    
    const playNextChord = () => {
      if (!this.isPlaying || !this.ctx || !this.masterGain) return;

      const now = this.ctx.currentTime;
      const currentChord = chords[chordIndex % chords.length];
      chordIndex++;

      currentChord.forEach((freq, noteIdx) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();

        // Warm sine/triangle mix
        osc.type = (noteIdx % 2 === 0) ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now + noteIdx * 0.3); // Strum gentle notes

        gain.gain.setValueAtTime(0, now + noteIdx * 0.3);
        gain.gain.linearRampToValueAtTime(0.12, now + noteIdx * 0.3 + 1.5);
        gain.gain.exponentialRampToValueAtTime(0.001, now + noteIdx * 0.3 + 7.5);

        osc.connect(gain);
        gain.connect(this.masterGain!);

        osc.start(now + noteIdx * 0.3);
        osc.stop(now + noteIdx * 0.3 + 8.0);
      });

      this.timerId = setTimeout(playNextChord, 6000);
    };

    playNextChord();
  }

  // --- Rain Sound ---
  private startRainSound() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    // White noise generator filtered to sound like gentle rain
    const bufferSize = this.ctx.sampleRate * 2;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    // Filter for soft pink/brown rain tone
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, now);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.2, now);

    whiteNoise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    whiteNoise.start(now);

    this.timerId = setInterval(() => {
      if (!this.isPlaying && whiteNoise) {
        whiteNoise.stop();
      }
    }, 1000);
  }

  // --- Fireplace Sound ---
  private startFireplaceSound() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    // Base rumble
    const rumbleOsc = this.ctx.createOscillator();
    const rumbleGain = this.ctx.createGain();
    rumbleOsc.type = 'triangle';
    rumbleOsc.frequency.setValueAtTime(60, now);
    rumbleGain.gain.setValueAtTime(0.15, now);
    rumbleOsc.connect(rumbleGain);
    rumbleGain.connect(this.masterGain);
    rumbleOsc.start(now);

    // Random pops for embers
    const createPop = () => {
      if (!this.isPlaying || !this.ctx || !this.masterGain) return;
      const popTime = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(150 + Math.random() * 300, popTime);
      gain.gain.setValueAtTime(0, popTime);
      gain.gain.linearRampToValueAtTime(0.2, popTime + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, popTime + 0.08);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(popTime);
      osc.stop(popTime + 0.1);

      this.timerId = setTimeout(createPop, 200 + Math.random() * 1500);
    };

    createPop();
  }

  // --- Magical Chimes ---
  private startMagicalChimes() {
    if (!this.ctx || !this.masterGain) return;
    
    const pentatonic = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50]; // Beautiful ethereal chimes
    
    const playChime = () => {
      if (!this.isPlaying || !this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      const freq = pentatonic[Math.floor(Math.random() * pentatonic.length)];

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.15, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 3.0);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 3.2);

      this.timerId = setTimeout(playChime, 800 + Math.random() * 2500);
    };

    playChime();
  }
}

export const ambientAudio = new AmbientAudioService();
