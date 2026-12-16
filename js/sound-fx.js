/**
 * Zero-Dependency Web Audio Micro-SFX Engine (Earshot-inspired)
 * Synthesizes crisp, whisper-quiet UI feedback cues purely in code.
 */
(function () {
  "use strict";

  const STORAGE_KEY = "portfolio-sound";
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let ctx = null;
  let enabled = true;

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "off") enabled = false;
  } catch (e) {}

  if (prefersReducedMotion) enabled = false;

  function ensureContext() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone({ freqStart, freqEnd, duration, gainPeak, type = "sine", delay = 0 }) {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd && freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  const SoundFX = {
    isEnabled() {
      return enabled;
    },
    setEnabled(next) {
      enabled = Boolean(next);
      try {
        localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off");
      } catch (e) {}
      if (enabled) {
        this.tick();
      }
      return enabled;
    },
    toggle() {
      return this.setEnabled(!enabled);
    },
    tick() {
      playTone({ freqStart: 780, freqEnd: 460, duration: 0.045, gainPeak: 0.028, type: "triangle" });
    },
    chime() {
      playTone({ freqStart: 587.33, freqEnd: 587.33, duration: 0.14, gainPeak: 0.025, type: "sine", delay: 0 });
      playTone({ freqStart: 880.0, freqEnd: 880.0, duration: 0.18, gainPeak: 0.022, type: "sine", delay: 0.055 });
    },
    dismiss() {
      playTone({ freqStart: 520, freqEnd: 340, duration: 0.08, gainPeak: 0.022, type: "sine" });
    },
    success() {
      playTone({ freqStart: 659.25, freqEnd: 659.25, duration: 0.1, gainPeak: 0.026, type: "sine", delay: 0 });
      playTone({ freqStart: 987.77, freqEnd: 987.77, duration: 0.16, gainPeak: 0.026, type: "sine", delay: 0.07 });
    },
  };

  window.PortfolioSFX = SoundFX;
})();
