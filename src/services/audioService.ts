export class AmbientAudioEngine {
  private context = new AudioContext();
  private gain = this.context.createGain();

  constructor() {
    this.gain.connect(this.context.destination);
  }

  setVolume(value: number): void {
    this.gain.gain.value = Math.max(0, Math.min(1, value));
  }
}
