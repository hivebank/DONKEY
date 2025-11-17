// Audio Manager for Donkey Kong
class AudioManager {
  constructor() {
    this.enabled = true;
    this.sounds = {};
    this.music = null;
    this.setupAudio();
  }

  setupAudio() {
    // Create simple beep sounds using Web Audio API
    this.context = new (window.AudioContext || window.webkitAudioContext)();

    // Pre-generate sound buffers
    this.createSoundEffects();
  }

  createSoundEffects() {
    // We'll use simple oscillators for arcade-style sounds
    this.soundConfigs = {
      jump: { freq: 400, duration: 0.1, type: 'square' },
      walk: { freq: 200, duration: 0.05, type: 'square' },
      climb: { freq: 300, duration: 0.05, type: 'square' },
      barrel: { freq: 150, duration: 0.2, type: 'sawtooth' },
      hammer: { freq: 500, duration: 0.15, type: 'square' },
      smash: { freq: 100, duration: 0.2, type: 'sawtooth' },
      death: { freq: 200, duration: 0.5, type: 'triangle' },
      win: { freq: 600, duration: 0.3, type: 'sine' },
      coin: { freq: 800, duration: 0.1, type: 'sine' },
      bonus: { freq: 1000, duration: 0.15, type: 'sine' }
    };
  }

  playSound(soundName) {
    if (!this.enabled || !this.soundConfigs[soundName]) return;

    try {
      const config = this.soundConfigs[soundName];
      const oscillator = this.context.createOscillator();
      const gainNode = this.context.createGain();

      oscillator.type = config.type;
      oscillator.frequency.setValueAtTime(config.freq, this.context.currentTime);

      gainNode.gain.setValueAtTime(0.3, this.context.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + config.duration);

      oscillator.connect(gainNode);
      gainNode.connect(this.context.destination);

      oscillator.start(this.context.currentTime);
      oscillator.stop(this.context.currentTime + config.duration);
    } catch (e) {
      console.error('Audio error:', e);
    }
  }

  playJump() { this.playSound('jump'); }
  playWalk() { this.playSound('walk'); }
  playClimb() { this.playSound('climb'); }
  playBarrel() { this.playSound('barrel'); }
  playHammer() { this.playSound('hammer'); }
  playSmash() { this.playSound('smash'); }
  playDeath() { this.playSound('death'); }
  playWin() { this.playSound('win'); }
  playCoin() { this.playSound('coin'); }
  playBonus() { this.playSound('bonus'); }

  playBackgroundMusic() {
    if (!this.enabled) return;

    // Simple background music using oscillators
    // The classic DK theme would go here
    // For now, just a placeholder
  }

  stopBackgroundMusic() {
    if (this.music) {
      this.music.stop();
      this.music = null;
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    if (!this.enabled) {
      this.stopBackgroundMusic();
    }
    return this.enabled;
  }
}

// Global instance
const audioManager = new AudioManager();
