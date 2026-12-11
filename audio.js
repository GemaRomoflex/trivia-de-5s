/**
 * Motor de audio navideño y efectos de sonido 100% Web Audio API.
 * No requiere archivos MP3 externos ni conexión a internet.
 * Compatible con tablets iOS / Android (se desbloquea al primer toque).
 */

class TriviaAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.activeNodes = [];
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  unlock() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted) {
      this.stopAll();
    }
    return this.muted;
  }

  stopAll() {
    this.activeNodes.forEach((node) => {
      try {
        node.stop();
      } catch (_) {}
      try {
        node.disconnect();
      } catch (_) {}
    });
    this.activeNodes = [];
  }

  trackNode(node) {
    this.activeNodes.push(node);
    node.onended = () => {
      this.activeNodes = this.activeNodes.filter((n) => n !== node);
    };
  }

  /**
   * Sonido de clic/clavija cuando la ruleta gira
   */
  playWheelTick(velocityRatio = 0.5) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    const baseFreq = 650 + velocityRatio * 380;
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.045);

    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);

    this.trackNode(osc);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  /**
   * Campanilla navideña breve cuando cae en una categoría
   */
  playCategoryLand() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
    notes.forEach((freq, idx) => {
      const start = now + idx * 0.07;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.16, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);

      this.trackNode(osc);
      osc.start(start);
      osc.stop(start + 0.38);
    });
  }

  /**
   * Tic-tac del temporizador (más agudo en los últimos 5 segundos)
   */
  playTimerTick(urgent = false) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = urgent ? 'square' : 'sine';
    osc.frequency.setValueAtTime(urgent ? 980 : 620, now);

    gain.gain.setValueAtTime(urgent ? 0.09 : 0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + (urgent ? 0.09 : 0.05));

    osc.connect(gain);
    gain.connect(ctx.destination);

    this.trackNode(osc);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  /**
   * Efecto de cascabeles (sleigh bells) navideños sintetizados con ruido filtrado
   */
  playSleighBellBurst(startTime, duration = 0.22, volume = 0.1) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.45));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(6200, startTime);
    filter.Q.setValueAtTime(3.2, startTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    this.trackNode(noise);
    noise.start(startTime);
    noise.stop(startTime + duration);
  }

  /**
   * ¡CELEBRACIÓN NAVIDEÑA! Melodía alegre estilo Jingle Bells + fanfarria + cascabeles
   */
  playCelebration() {
    this.stopAll();
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + 0.04;

    // Frase alegre inspirada en Jingle Bells (en Do mayor) + cierre triunfal
    const melody = [
      // E5, E5, E5
      { f: 659.25, t: 0.00, d: 0.14 },
      { f: 659.25, t: 0.16, d: 0.14 },
      { f: 659.25, t: 0.32, d: 0.28 },
      // E5, E5, E5
      { f: 659.25, t: 0.64, d: 0.14 },
      { f: 659.25, t: 0.80, d: 0.14 },
      { f: 659.25, t: 0.96, d: 0.28 },
      // E5, G5, C5, D5, E5
      { f: 659.25, t: 1.28, d: 0.15 },
      { f: 783.99, t: 1.44, d: 0.15 },
      { f: 523.25, t: 1.60, d: 0.18 },
      { f: 587.33, t: 1.80, d: 0.12 },
      { f: 659.25, t: 1.94, d: 0.45 },
      // Brillo final triunfal G5 -> C6
      { f: 783.99, t: 2.42, d: 0.16 },
      { f: 1046.50, t: 2.60, d: 0.72 }
    ];

    // Acordes cálidos de acompañamiento
    const chords = [
      { notes: [261.63, 329.63, 392.0], t: 0.0, d: 0.60 },
      { notes: [261.63, 329.63, 392.0], t: 0.64, d: 0.60 },
      { notes: [261.63, 392.0, 523.25], t: 1.28, d: 1.10 },
      { notes: [261.63, 329.63, 392.0, 523.25], t: 2.60, d: 0.85 }
    ];

    melody.forEach((n) => {
      const start = now + n.t;
      // Timbre tipo campana navideña brillante (sine + armónico)
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = 'triangle';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(n.f, start);
      osc2.frequency.setValueAtTime(n.f * 2, start);

      const g2 = ctx.createGain();
      g2.gain.setValueAtTime(0.28, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.22, start + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.001, start + n.d + 0.12);

      osc1.connect(gain);
      osc2.connect(g2);
      g2.connect(gain);
      gain.connect(ctx.destination);

      this.trackNode(osc1);
      this.trackNode(osc2);
      osc1.start(start);
      osc2.start(start);
      osc1.stop(start + n.d + 0.15);
      osc2.stop(start + n.d + 0.15);
    });

    chords.forEach((c) => {
      const start = now + c.t;
      c.notes.forEach((freq) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.055, start + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, start + c.d + 0.15);

        osc.connect(gain);
        gain.connect(ctx.destination);

        this.trackNode(osc);
        osc.start(start);
        osc.stop(start + c.d + 0.2);
      });
    });

    // Cascabeles rítmicos
    [0.0, 0.32, 0.64, 0.96, 1.28, 1.60, 1.94, 2.60].forEach((offset) => {
      this.playSleighBellBurst(now + offset, 0.22, 0.09);
    });
  }

  /**
   * MÚSICA TRISTE: Clásico "Wah-wah-wah-waaaah" (trombón triste) + cajita musical melancólica
   */
  playSadMusic() {
    this.stopAll();
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + 0.04;

    // 1) Trombón triste descendente cromático: D4 -> C#4 -> C4 -> B3 (con vibrato y caída)
    const tromboneNotes = [
      { f: 293.66, t: 0.00, d: 0.36, slideTo: null },
      { f: 277.18, t: 0.40, d: 0.36, slideTo: null },
      { f: 261.63, t: 0.80, d: 0.36, slideTo: null },
      { f: 246.94, t: 1.22, d: 1.25, slideTo: 224.0 }
    ];

    tromboneNotes.forEach((n) => {
      const start = now + n.t;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(n.f, start);

      if (n.slideTo) {
        // Caída melancólica con ligero vibrato al final
        osc.frequency.setValueAtTime(n.f, start + 0.25);
        osc.frequency.linearRampToValueAtTime(n.slideTo, start + n.d);

        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.setValueAtTime(5.2, start);
        lfoGain.gain.setValueAtTime(3.8, start);
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        this.trackNode(lfo);
        lfo.start(start + 0.15);
        lfo.stop(start + n.d + 0.05);
      }

      // Filtro estilo "wah" apagado de trombón con sordina
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(420, start);
      filter.frequency.linearRampToValueAtTime(1150, start + 0.12);
      filter.frequency.exponentialRampToValueAtTime(360, start + n.d);
      filter.Q.setValueAtTime(4.2, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.22, start + 0.04);
      gain.gain.setValueAtTime(0.19, start + n.d * 0.72);
      gain.gain.exponentialRampToValueAtTime(0.001, start + n.d + 0.05);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      this.trackNode(osc);
      osc.start(start);
      osc.stop(start + n.d + 0.08);
    });

    // 2) Breve frase triste de cajita musical navideña en modo menor al cierre
    const sadBox = [
      { f: 440.00, t: 2.45, d: 0.35 }, // A4
      { f: 392.00, t: 2.82, d: 0.35 }, // G4
      { f: 349.23, t: 3.19, d: 0.40 }, // F4
      { f: 329.63, t: 3.62, d: 0.90 }  // E4
    ];

    sadBox.forEach((n) => {
      const start = now + n.t;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.f, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.11, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + n.d);

      osc.connect(gain);
      gain.connect(ctx.destination);

      this.trackNode(osc);
      osc.start(start);
      osc.stop(start + n.d + 0.05);
    });
  }
}

window.triviaAudio = new TriviaAudio();
