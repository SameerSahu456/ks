/**
 * Delicate synthesized ambient piano-pad loop using the Web Audio API.
 * Plays a warm, dreamy Fmaj7 -> Am7 -> Dm9 -> Bbmaj7 progression with zero external audio dependencies.
 */
class RomanticAmbientAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private intervalId: number | null = null;
  private step = 0;
  private playing = false;

  // Gentle romantic chord frequencies in Hz (warm lower-mid voicing)
  private chords: number[][] = [
    [174.61, 220.0, 261.63, 329.63, 392.0], // Fmaj9
    [164.81, 220.0, 261.63, 329.63, 392.0], // Am7/E
    [146.83, 220.0, 261.63, 329.63, 349.23], // Dm9
    [116.54, 174.61, 220.0, 293.66, 349.23], // Bbmaj7
  ];

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 920;
      filter.Q.value = 0.7;
      this.masterGain.connect(filter);
      filter.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private playChord(notes: number[]) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const duration = 5.4;

    notes.forEach((freq, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const oscHarm = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.16);
      oscHarm.type = 'triangle';
      oscHarm.frequency.setValueAtTime(freq * 1.002, now + idx * 0.16);

      const harmGain = this.ctx.createGain();
      harmGain.gain.value = 0.12;

      const peak = idx === 0 ? 0.12 : 0.075;
      noteGain.gain.setValueAtTime(0.0001, now + idx * 0.16);
      noteGain.gain.exponentialRampToValueAtTime(peak, now + idx * 0.16 + 0.9);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.16 + duration);

      osc.connect(noteGain);
      oscHarm.connect(harmGain);
      harmGain.connect(noteGain);
      noteGain.connect(this.masterGain);

      osc.start(now + idx * 0.16);
      oscHarm.start(now + idx * 0.16);
      osc.stop(now + idx * 0.16 + duration + 0.2);
      oscHarm.stop(now + idx * 0.16 + duration + 0.2);
    });
  }

  start(): void {
    const ctx = this.ensureContext();
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    if (this.playing) return;
    this.playing = true;

    if (this.masterGain) {
      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.32, now + 0.9);
    }

    this.playChord(this.chords[this.step % this.chords.length]);
    this.step += 1;

    this.intervalId = window.setInterval(() => {
      if (!this.playing) return;
      this.playChord(this.chords[this.step % this.chords.length]);
      this.step += 1;
    }, 4800);
  }

  stop(): void {
    this.playing = false;
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.7);
    }
  }
}

export const ambientAudio = new RomanticAmbientAudio();
