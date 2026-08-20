// Web Audio API interactive preview synthesizer for real music playback

class SimpleSynth {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private timer: number | null = null;

  private initCtx() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioContextClass();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Play a beautiful harmonious chord progression
  playTrackPreview(genre: string = 'pop', onStop?: () => void) {
    this.stop();
    this.initCtx();
    if (!this.ctx) return;

    this.isPlaying = true;
    const now = this.ctx.currentTime;

    // Chords frequencies (I - V - vi - IV progression)
    const chords = [
      [261.63, 329.63, 392.00], // C
      [196.00, 246.94, 293.66], // G
      [220.00, 261.63, 329.63], // Am
      [174.61, 220.00, 261.63], // F
    ];

    let chordIdx = 0;
    const stepDuration = 1.2;
    const totalSteps = 8;

    const playChordStep = (time: number, chord: number[]) => {
      if (!this.ctx || !this.isPlaying) return;

      chord.forEach((freq, i) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = genre === 'acoustic' ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, time);

        // Add subtle vibrato / warmth
        gain.gain.setValueAtTime(0.001, time);
        gain.gain.linearRampToValueAtTime(0.12 / (i + 1), time + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, time + stepDuration * 0.95);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(time);
        osc.stop(time + stepDuration);
      });
    };

    for (let step = 0; step < totalSteps; step++) {
      const time = now + step * stepDuration;
      const currentChord = chords[chordIdx % chords.length];
      playChordStep(time, currentChord);
      chordIdx++;
    }

    const totalTimeMs = totalSteps * stepDuration * 1000;
    this.timer = window.setTimeout(() => {
      this.isPlaying = false;
      if (onStop) onStop();
    }, totalTimeMs);
  }

  stop() {
    this.isPlaying = false;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  getStatus() {
    return this.isPlaying;
  }
}

export const musicSynth = new SimpleSynth();
