/* ==========================================================================
   Opt-in Ambient Water & Warm Drone Soundscape (Web Audio API)
   Siempre inicia apagado; sin archivos MP3 externos ni auto-reproducción.
   ========================================================================== */

window.Soliva = window.Soliva || {};

(function () {
  let ctx = null;
  let masterGain = null;
  let isPlaying = false;
  let initialized = false;

  function buildGraph() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    ctx = new AudioCtx();
    masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;
    masterGain.connect(ctx.destination);

    // 1. Ruido rosa filtrado (brisa de agua suave)
    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
      b6 = white * 0.115926;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    filter.Q.value = 0.7;

    // LFO muy lento para simular oleaje sereno
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.09;
    lfoGain.gain.value = 140;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.55;
    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(masterGain);

    // 2. Acorde armónico cálido y tenue (136.1 Hz & 204.15 Hz)
    const freqs = [136.1, 204.15];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = f;
      oscGain.gain.value = idx === 0 ? 0.045 : 0.022;
      osc.connect(oscGain);
      oscGain.connect(masterGain);
      osc.start();
    });

    noise.start();
    lfo.start();
    initialized = true;
    return true;
  }

  function updateButtons() {
    document.querySelectorAll('[data-audio-toggle]').forEach((btn) => {
      btn.classList.toggle('is-playing', isPlaying);
      btn.setAttribute('aria-pressed', String(isPlaying));
      btn.setAttribute(
        'aria-label',
        isPlaying ? 'Pausar sonido ambiental' : 'Activar sonido ambiental suave'
      );
      btn.setAttribute('title', isPlaying ? 'Sonido activo (pausar)' : 'Sonido ambiental opcional');
    });
  }

  function toggle() {
    if (!initialized) {
      if (!buildGraph()) {
        window.Soliva.toast('Tu navegador no admite audio ambiental sintetizado.');
        return;
      }
    }
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    const now = ctx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), now);

    if (isPlaying) {
      masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
      isPlaying = false;
      window.Soliva.toast('Ambiente sonoro pausado');
    } else {
      masterGain.gain.exponentialRampToValueAtTime(0.32, now + 1.4);
      isPlaying = true;
      window.Soliva.toast('Ambiente termal activado');
    }
    updateButtons();
  }

  window.Soliva.audio = { toggle, updateButtons };
})();
