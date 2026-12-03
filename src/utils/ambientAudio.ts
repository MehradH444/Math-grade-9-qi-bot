import { AmbientSoundType } from '@/types/curriculum';

/**
 * سینت‌سایزر ۱۰۰٪ آفلاین مبتنی بر Web Audio API
 * تولید صدای باران ملایم (Filtered Pink Noise) و موج آلفای مغزی (Binaural 10Hz Alpha Wave)
 * بدون نیاز به دانلود فایل صوتی خارجی
 */
class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private activeNodes: AudioNode[] = [];
  private currentType: AmbientSoundType = 'none';
  private volume = 0.25;

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  public stop(): void {
    this.activeNodes.forEach((node) => {
      try {
        if ('stop' in node && typeof (node as AudioScheduledSourceNode).stop === 'function') {
          (node as AudioScheduledSourceNode).stop();
        }
        node.disconnect();
      } catch {
        // نادیده گرفتن خطای نودهای از قبل متوقف‌شده
      }
    });
    this.activeNodes = [];
    this.currentType = 'none';
  }

  public setVolume(newVolume: number): void {
    this.volume = Math.max(0, Math.min(1, newVolume));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.1);
    }
  }

  public play(type: AmbientSoundType): void {
    this.stop();
    if (type === 'none') return;

    const ctx = this.ensureContext();
    this.masterGain = ctx.createGain();
    this.masterGain.gain.setValueAtTime(this.volume, ctx.currentTime);
    this.masterGain.connect(ctx.destination);
    this.currentType = type;

    if (type === 'rain') {
      this.startRainGenerator(ctx, this.masterGain);
    } else if (type === 'alpha') {
      this.startAlphaWaveGenerator(ctx, this.masterGain);
    }
  }

  private startRainGenerator(ctx: AudioContext, destination: AudioNode): void {
    const bufferSize = 2 * ctx.sampleRate;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);

    // الگوریتم Paul Kellet برای تولید Pink Noise طبیعی صدای باران
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
      b6 = white * 0.115926;
    }

    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(1100, ctx.currentTime);

    whiteNoise.connect(lowpass);
    lowpass.connect(destination);
    whiteNoise.start(0);

    this.activeNodes.push(whiteNoise, lowpass);
  }

  private startAlphaWaveGenerator(ctx: AudioContext, destination: AudioNode): void {
    // موج حامل ۲۰۰ هرتز در گوش چپ و ۲۱۰ هرتز در گوش راست -> ایجاد ضربان دوگوشی ۱۰ هرتز (موج آلفای تمرکز عمیق)
    const leftOsc = ctx.createOscillator();
    const rightOsc = ctx.createOscillator();
    const merger = ctx.createChannelMerger(2);
    const subGain = ctx.createGain();

    leftOsc.type = 'sine';
    rightOsc.type = 'sine';
    leftOsc.frequency.setValueAtTime(200, ctx.currentTime);
    rightOsc.frequency.setValueAtTime(210, ctx.currentTime);

    subGain.gain.setValueAtTime(0.35, ctx.currentTime);

    leftOsc.connect(merger, 0, 0);
    rightOsc.connect(merger, 0, 1);
    merger.connect(subGain);
    subGain.connect(destination);

    leftOsc.start();
    rightOsc.start();

    this.activeNodes.push(leftOsc, rightOsc, merger, subGain);
  }

  public getCurrentType(): AmbientSoundType {
    return this.currentType;
  }
}

export const ambientAudio = new AmbientAudioEngine();
