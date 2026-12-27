/* ==========================================================================
   BESTIE SOUND ENGINE - WEB AUDIO API PROCEDURAL SYNTHESIZER
   100% Self-Contained (Zero External Audio File Dependencies)
   Provides: Gentle Acoustic Bestie BGM + Interactive Sound FX
   ========================================================================== */

class BestieSoundEngine {
    constructor() {
        this.ctx = null;
        this.bgmGain = null;
        this.sfxGain = null;
        this.isPlayingBGM = false;
        this.bgmInterval = null;
        this.bgmStep = 0;
        this.isMuted = false;
    }

    init() {
        if (!this.ctx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.ctx = new AudioContext();

            // Master gains
            this.bgmGain = this.ctx.createGain();
            this.bgmGain.gain.setValueAtTime(0.18, this.ctx.currentTime);
            this.bgmGain.connect(this.ctx.destination);

            this.sfxGain = this.ctx.createGain();
            this.sfxGain.gain.setValueAtTime(0.32, this.ctx.currentTime);
            this.sfxGain.connect(this.ctx.destination);
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    toggleMute() {
        this.init();
        this.isMuted = !this.isMuted;
        if (this.bgmGain) {
            this.bgmGain.gain.setValueAtTime(this.isMuted ? 0 : 0.18, this.ctx.currentTime);
        }
        if (this.sfxGain) {
            this.sfxGain.gain.setValueAtTime(this.isMuted ? 0 : 0.32, this.ctx.currentTime);
        }
        return this.isMuted;
    }

    // Gentle Acoustic Melody (Sweet, emotional, soft music for bestie)
    startBGM() {
        this.init();
        if (this.isPlayingBGM) return;
        this.isPlayingBGM = true;

        // F major / C major / D minor / Bb major warm chord progression
        // Notes in Hz
        const melodyChords = [
            // F Maj
            [349.23, 440.00, 523.25, 698.46],
            // C Maj
            [261.63, 329.63, 392.00, 523.25],
            // D min
            [293.66, 349.23, 440.00, 587.33],
            // Bb Maj
            [233.08, 293.66, 349.23, 466.16],
            // A min
            [220.00, 261.63, 329.63, 440.00],
            // G min
            [196.00, 233.08, 293.66, 392.00],
            // C Maj
            [261.63, 329.63, 392.00, 523.25],
            // F Maj resolve
            [349.23, 440.00, 523.25, 698.46]
        ];

        let chordIdx = 0;
        let noteInChord = 0;

        const playArpNote = () => {
            if (!this.isPlayingBGM || this.isMuted) return;

            const now = this.ctx.currentTime;
            const currentChord = melodyChords[chordIdx];
            const freq = currentChord[noteInChord];

            // Primary soft sine
            const osc = this.ctx.createOscillator();
            const noteGain = this.ctx.createGain();

            // Warm electric piano / marimba tone
            osc.type = noteInChord === 0 ? 'sine' : 'triangle';
            osc.frequency.setValueAtTime(freq, now);

            // Gentle soft attack and decay
            noteGain.gain.setValueAtTime(0.0001, now);
            noteGain.gain.linearRampToValueAtTime(0.12, now + 0.08);
            noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

            osc.connect(noteGain);
            noteGain.connect(this.bgmGain);

            osc.start(now);
            osc.stop(now + 1.25);

            noteInChord++;
            if (noteInChord >= currentChord.length) {
                noteInChord = 0;
                chordIdx = (chordIdx + 1) % melodyChords.length;
            }
        };

        this.bgmInterval = setInterval(playArpNote, 420);
    }

    stopBGM() {
        if (this.bgmInterval) {
            clearInterval(this.bgmInterval);
            this.bgmInterval = null;
        }
        this.isPlayingBGM = false;
    }

    // SFX: Click Sparkle / Love particle burst
    playSparkle(pitchShift = 1) {
        if (this.isMuted) return;
        this.init();
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(880 * pitchShift, now);
        osc.frequency.exponentialRampToValueAtTime(1760 * pitchShift, now + 0.12);

        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

        osc.connect(gain);
        gain.connect(this.sfxGain);

        osc.start(now);
        osc.stop(now + 0.16);
    }

    // SFX: Page slide transition whoosh & flower shower sound
    playSlideTransition() {
        if (this.isMuted) return;
        this.init();
        const now = this.ctx.currentTime;

        // Chime cascade
        const freqs = [523.25, 659.25, 783.99, 1046.50];
        freqs.forEach((f, idx) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(f, now + idx * 0.06);

            gain.gain.setValueAtTime(0.0001, now + idx * 0.06);
            gain.gain.linearRampToValueAtTime(0.14, now + idx * 0.06 + 0.04);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.06 + 0.45);

            osc.connect(gain);
            gain.connect(this.sfxGain);

            osc.start(now + idx * 0.06);
            osc.stop(now + idx * 0.06 + 0.5);
        });
    }

    // SFX: Candle blow (wind noise + chime)
    playBlowCandle() {
        if (this.isMuted) return;
        this.init();
        const now = this.ctx.currentTime;

        // White noise for whoosh
        const bufferSize = this.ctx.sampleRate * 0.8;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }

        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(600, now);
        filter.frequency.linearRampToValueAtTime(250, now + 0.7);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.28, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.75);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.sfxGain);

        noise.start(now);
        noise.stop(now + 0.8);

        // Success twinkle
        setTimeout(() => {
            this.playWishTwinkle();
        }, 400);
    }

    // SFX: Wish Wordcloud Twinkle
    playWishTwinkle() {
        if (this.isMuted) return;
        this.init();
        const now = this.ctx.currentTime;
        const notes = [659.25, 830.61, 987.77, 1318.51, 1661.22];

        notes.forEach((freq, i) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + i * 0.08);

            gain.gain.setValueAtTime(0.18, now + i * 0.08);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 0.6);

            osc.connect(gain);
            gain.connect(this.sfxGain);

            osc.start(now + i * 0.08);
            osc.stop(now + i * 0.08 + 0.65);
        });
    }

    // SFX: Love meter tick with rising pitch
    playLoveMeterTick(level = 0) {
        if (this.isMuted) return;
        this.init();
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        const baseFreq = 350 + Math.min(level * 4, 1200);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(baseFreq, now);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.5, now + 0.09);

        gain.gain.setValueAtTime(0.24, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

        osc.connect(gain);
        gain.connect(this.sfxGain);

        osc.start(now);
        osc.stop(now + 0.11);
    }

    // SFX: Climax Explosion for 9999% Love Meter
    playLoveClimax() {
        if (this.isMuted) return;
        this.init();
        const now = this.ctx.currentTime;

        const freqs = [440, 554.37, 659.25, 880, 1108.73, 1318.51];
        freqs.forEach((f, i) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(f, now + i * 0.07);

            gain.gain.setValueAtTime(0.25, now + i * 0.07);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.07 + 0.8);

            osc.connect(gain);
            gain.connect(this.sfxGain);

            osc.start(now + i * 0.07);
            osc.stop(now + i * 0.07 + 0.85);
        });
    }

    // SFX: Coupon Claim Stamp
    playStampSound() {
        if (this.isMuted) return;
        this.init();
        const now = this.ctx.currentTime;

        // Low thud
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(180, now);
        osc.frequency.exponentialRampToValueAtTime(45, now + 0.12);

        gain.gain.setValueAtTime(0.45, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

        osc.connect(gain);
        gain.connect(this.sfxGain);

        osc.start(now);
        osc.stop(now + 0.16);

        // High shimmer bell
        setTimeout(() => {
            this.playSparkle(1.5);
        }, 60);
    }

    // SFX: Bouquet petal shower
    playPetalShower() {
        if (this.isMuted) return;
        this.init();
        const now = this.ctx.currentTime;
        const freqs = [587.33, 739.99, 880.00, 1174.66, 1479.98];

        freqs.forEach((f, idx) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(f, now + idx * 0.05);

            gain.gain.setValueAtTime(0.2, now + idx * 0.05);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.05 + 0.6);

            osc.connect(gain);
            gain.connect(this.sfxGain);

            osc.start(now + idx * 0.05);
            osc.stop(now + idx * 0.05 + 0.65);
        });
    }

    // SFX: Gift Box Unbox Fanfare
    playGiftFanfare() {
        if (this.isMuted) return;
        this.init();
        const now = this.ctx.currentTime;
        const notes = [392.00, 523.25, 659.25, 783.99, 1046.50, 1318.51];

        notes.forEach((f, i) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(f, now + i * 0.09);

            gain.gain.setValueAtTime(0.3, now + i * 0.09);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.09 + 0.9);

            osc.connect(gain);
            gain.connect(this.sfxGain);

            osc.start(now + i * 0.09);
            osc.stop(now + i * 0.09 + 1.0);
        });
    }
}

// Global singleton instance
window.soundEngine = new BestieSoundEngine();
