// Sistem Audio Prosedural Web Audio API (Cute & Retro-Futuristic SFX)
export class SoundFX {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    return this.enabled;
  }

  playTone(freq, duration = 0.12, type = 'sine', volume = 0.12, slideTo = null) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playJump() {
    this.playTone(300, 0.16, 'triangle', 0.12, 680);
  }

  playOrb() {
    this.playTone(784, 0.09, 'sine', 0.12);
    setTimeout(() => this.playTone(1046.5, 0.14, 'sine', 0.12), 70);
  }

  playClick() {
    this.playTone(540, 0.06, 'triangle', 0.09, 680);
  }

  playOpenZone() {
    this.playTone(440, 0.09, 'triangle', 0.1);
    setTimeout(() => this.playTone(554.37, 0.09, 'triangle', 0.1), 70);
    setTimeout(() => this.playTone(659.25, 0.16, 'triangle', 0.11), 140);
  }

  playCorrect() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      setTimeout(() => this.playTone(n, 0.16, 'triangle', 0.13), i * 80);
    });
  }

  playWrong() {
    this.playTone(260, 0.16, 'sawtooth', 0.08, 190);
    setTimeout(() => this.playTone(185, 0.22, 'sawtooth', 0.08, 140), 140);
  }

  playGlitchPop() {
    this.playTone(620, 0.08, 'square', 0.06, 280);
    setTimeout(() => this.playTone(880, 0.1, 'sine', 0.08), 80);
  }

  playVictory() {
    const melody = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 110, 220, 330, 480, 600];
    melody.forEach((freq, idx) => {
      setTimeout(() => this.playTone(freq, 0.22, 'triangle', 0.14), times[idx]);
    });
  }
}
