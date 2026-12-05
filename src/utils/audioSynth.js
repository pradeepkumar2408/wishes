// Web Audio API synthesizer for interactive sounds and soothing background music
class BirthdayAudioEngine {
  constructor() {
    this.ctx = null;
    this.isMuted = true;
    this.isPlayingBg = false;
    this.melodyInterval = null;
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContext();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggleMute() {
    this.init();
    this.isMuted = !this.isMuted;
    if (this.isMuted) {
      this.stopMelody();
    } else {
      this.startMelody();
      this.playSparkle();
    }
    return !this.isMuted;
  }

  playPop() {
    if (this.isMuted) return;
    this.init();
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(450, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(80, this.ctx.currentTime + 0.12);
      
      gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.12);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start();
      osc.stop(this.ctx.currentTime + 0.12);
    } catch (e) {
      console.warn('Audio play error:', e);
    }
  }

  playSparkle() {
    if (this.isMuted) return;
    this.init();
    try {
      const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51]; // C5, E5, G5, C6, E6
      notes.forEach((freq, index) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const startTime = this.ctx.currentTime + index * 0.06;
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, startTime);
        
        gain.gain.setValueAtTime(0.12, startTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.35);
        
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.start(startTime);
        osc.stop(startTime + 0.35);
      });
    } catch (e) {
      console.warn('Sparkle audio error:', e);
    }
  }

  playBlowCandle() {
    if (this.isMuted) return;
    this.init();
    try {
      // Gentle white noise puff + chime
      const bufferSize = this.ctx.sampleRate * 0.4;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.15));
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, this.ctx.currentTime);
      filter.frequency.linearRampToValueAtTime(200, this.ctx.currentTime + 0.4);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.4);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      noise.start();
      setTimeout(() => this.playSparkle(), 200);
    } catch (e) {
      console.warn('Candle audio error:', e);
    }
  }

  playTone(freq, duration, type = 'sine', volume = 0.1) {
    if (this.isMuted) return;
    this.init();
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(volume, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      console.warn('Tone audio error:', e);
    }
  }

  startMelody() {
    if (this.isPlayingBg) return;
    this.isPlayingBg = true;

    // Music Box "Happy Birthday" Notes & Timings
    const melody = [
      { note: 261.63, dur: 0.35, delay: 0 },    // C4
      { note: 261.63, dur: 0.35, delay: 400 },  // C4
      { note: 293.66, dur: 0.7, delay: 800 },   // D4
      { note: 261.63, dur: 0.7, delay: 1600 },  // C4
      { note: 349.23, dur: 0.7, delay: 2400 },  // F4
      { note: 329.63, dur: 1.2, delay: 3200 },  // E4

      { note: 261.63, dur: 0.35, delay: 4600 }, // C4
      { note: 261.63, dur: 0.35, delay: 5000 }, // C4
      { note: 293.66, dur: 0.7, delay: 5400 },  // D4
      { note: 261.63, dur: 0.7, delay: 6200 },  // C4
      { note: 392.00, dur: 0.7, delay: 7000 },  // G4
      { note: 349.23, dur: 1.2, delay: 7800 },  // F4

      { note: 261.63, dur: 0.35, delay: 9200 }, // C4
      { note: 261.63, dur: 0.35, delay: 9600 }, // C4
      { note: 523.25, dur: 0.7, delay: 10000 }, // C5
      { note: 440.00, dur: 0.7, delay: 10800 }, // A4
      { note: 349.23, dur: 0.7, delay: 11600 }, // F4
      { note: 329.63, dur: 0.7, delay: 12400 }, // E4
      { note: 293.66, dur: 1.0, delay: 13200 }, // D4

      { note: 466.16, dur: 0.35, delay: 14600 }, // Bb4
      { note: 466.16, dur: 0.35, delay: 15000 }, // Bb4
      { note: 440.00, dur: 0.7, delay: 15400 },  // A4
      { note: 349.23, dur: 0.7, delay: 16200 },  // F4
      { note: 392.00, dur: 0.7, delay: 17000 },  // G4
      { note: 349.23, dur: 1.5, delay: 17800 },  // F4
    ];

    const playFullTune = () => {
      if (!this.isPlayingBg || this.isMuted) return;
      melody.forEach(item => {
        setTimeout(() => {
          if (this.isPlayingBg && !this.isMuted) {
            this.playMusicBoxNote(item.note, item.dur);
          }
        }, item.delay);
      });
    };

    playFullTune();
    this.melodyInterval = setInterval(() => {
      playFullTune();
    }, 20500);
  }

  playMusicBoxNote(freq, dur) {
    if (this.isMuted || !this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      // Kalimba / music box bell tone (sine with subtle harmonic)
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      
      gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + dur * 1.5);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start();
      osc.stop(this.ctx.currentTime + dur * 1.5);
    } catch (e) {
      console.warn('Melody note error:', e);
    }
  }

  stopMelody() {
    this.isPlayingBg = false;
    if (this.melodyInterval) {
      clearInterval(this.melodyInterval);
      this.melodyInterval = null;
    }
  }
}

export const audioEngine = new BirthdayAudioEngine();
