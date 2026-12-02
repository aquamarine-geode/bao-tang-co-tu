// Hệ thống Âm Thanh Bảo Tàng & Nhạc Khí Cơ Tu tổng hợp bằng Web Audio API
// Tạo hiệu ứng tiếng bước chân, âm vang cồng chiêng đại ngàn và âm thanh nhận thưởng Sao

export class MuseumAudio {
  constructor() {
    this.ctx = null;
    this.isMuted = false;
    this.volume = 0.6;
    this.masterGain = null;
    this.ambientGain = null;
    this.isInitialized = false;
    this.lastFootstepTime = 0;
    this.footstepInterval = 380;
  }

  init() {
    if (this.isInitialized) return;

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      this.setupAmbience();
      this.isInitialized = true;
    } catch (e) {
      console.warn("Web Audio not supported or blocked by browser:", e);
    }
  }

  // Âm vang trầm ấm không gian nhà Gươl & gió đại ngàn
  setupAmbience() {
    if (!this.ctx) return;

    const bufferSize = this.ctx.sampleRate * 2;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.007;
      b6 = white * 0.115926;
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    const lowpass = this.ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(180, this.ctx.currentTime);

    this.ambientGain = this.ctx.createGain();
    this.ambientGain.gain.setValueAtTime(0.25, this.ctx.currentTime);

    whiteNoise.connect(lowpass);
    lowpass.connect(this.ambientGain);
    this.ambientGain.connect(this.masterGain);

    whiteNoise.start(0);
  }

  // Tiếng bước chân trên sàn
  playFootstep(isSprinting = false) {
    if (!this.ctx || this.isMuted) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();

    const now = performance.now();
    const interval = isSprinting ? 260 : 380;
    if (now - this.lastFootstepTime < interval) return;
    this.lastFootstepTime = now;

    const t = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    const freq = 110 + Math.random() * 30;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    osc.frequency.exponentialRampToValueAtTime(30, t + 0.07);

    oscGain.gain.setValueAtTime(0.16, t);
    oscGain.gain.exponentialRampToValueAtTime(0.001, t + 0.07);

    osc.connect(oscGain);
    oscGain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.08);
  }

  // Tiếng chuông thanh nhã khi mở xem chi tiết tác phẩm
  playInspectSound() {
    if (!this.ctx || this.isMuted) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();

    const t = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 (Hợp âm Ngũ Cung)
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t + idx * 0.05);

      gain.gain.setValueAtTime(0.1, t + idx * 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.05 + 0.5);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(t + idx * 0.05);
      osc.stop(t + idx * 0.05 + 0.55);
    });
  }

  // Âm thanh khi trả lời ĐÚNG & Nhận được SAO ⭐ (Celebration Gong & Chime)
  playCorrectSound() {
    if (!this.ctx || this.isMuted) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();

    const t = this.ctx.currentTime;

    // 1. Tiếng Chiêng Cổ (Gong Resonance)
    const gongOsc = this.ctx.createOscillator();
    const gongGain = this.ctx.createGain();
    gongOsc.type = 'sine';
    gongOsc.frequency.setValueAtTime(261.63, t); // C4
    gongOsc.frequency.exponentialRampToValueAtTime(255, t + 1.2);

    gongGain.gain.setValueAtTime(0.22, t);
    gongGain.gain.exponentialRampToValueAtTime(0.001, t + 1.4);

    gongOsc.connect(gongGain);
    gongGain.connect(this.masterGain);
    gongOsc.start(t);
    gongOsc.stop(t + 1.5);

    // 2. Tiếng chuông ngân chúc mừng sao vàng lấp lánh (Sparkle Arpeggio)
    const starNotes = [523.25, 659.25, 783.99, 1046.50, 1318.51]; // C5, E5, G5, C6, E6
    starNotes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t + 0.08 + i * 0.08);

      gain.gain.setValueAtTime(0.15, t + 0.08 + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08 + i * 0.08 + 0.7);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(t + 0.08 + i * 0.08);
      osc.stop(t + 0.08 + i * 0.08 + 0.75);
    });
  }

  // Âm thanh khi trả lời chưa chính xác (Soft wood tap)
  playIncorrectSound() {
    if (!this.ctx || this.isMuted) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(180, t);
    osc.frequency.exponentialRampToValueAtTime(90, t + 0.18);

    gain.gain.setValueAtTime(0.12, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.2);
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime);
    }
    return this.isMuted;
  }
}
