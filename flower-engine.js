/* ==========================================================================
   BESTIE FLOWER & PARTICLE ENGINE
   Uses the 6 exact flowers from the user's uploaded sticker sheet
   Features:
   1. Initial Full-Screen Flower Shower on Load (3 Seconds)
   2. Mandatory 3-Second Full-Page Flower Shower on EVERY Slide Transition
   3. Background Small Flower Scatter Layer (Bunga-bunga kecil penuh di background)
   4. Interactive Click/Tap Fountain of Hearts & Flowers
   ========================================================================== */

class BestieFlowerEngine {
    constructor() {
        this.container = null;
        this.ambientInterval = null;
        this.isInitialized = false;
    }

    init() {
        if (this.isInitialized) return;
        this.isInitialized = true;

        // Create persistent full-screen overlay for falling flower particles
        let layer = document.getElementById('bestie-flower-layer');
        if (!layer) {
            layer = document.createElement('div');
            layer.id = 'bestie-flower-layer';
            layer.className = 'bestie-flower-layer';
            document.body.appendChild(layer);
        }
        this.container = layer;

        // Generate tiny background scattered flowers (bunga-bunga kecil penuh di background)
        this.generateBackgroundScatteredFlowers(75);

        // Bind global tap / click sparkler
        this.setupClickSparkles();

        // Initial full-page shower on load for 3 seconds
        setTimeout(() => {
            this.triggerFullPageShower(3.0, 110);
        }, 200);
    }

    // Pick one of the 6 exact flowers randomly
    getRandomFlower() {
        if (!window.BESTIE_FLOWERS || window.BESTIE_FLOWERS.length === 0) {
            return null;
        }
        const idx = Math.floor(Math.random() * window.BESTIE_FLOWERS.length);
        return window.BESTIE_FLOWERS[idx];
    }

    // 1. BACKGROUND SMALL FLOWERS (Bunga-bunga kecil penuh menghiasi latar belakang)
    generateBackgroundScatteredFlowers(count = 75) {
        let bgScatterLayer = document.getElementById('bestie-bg-flower-scatter');
        if (!bgScatterLayer) {
            bgScatterLayer = document.createElement('div');
            bgScatterLayer.id = 'bestie-bg-flower-scatter';
            bgScatterLayer.className = 'bestie-bg-flower-scatter';
            document.body.insertBefore(bgScatterLayer, document.body.firstChild);
        }
        bgScatterLayer.innerHTML = '';

        for (let i = 0; i < count; i++) {
            const flowerSrc = this.getRandomFlower();
            if (!flowerSrc) continue;

            const el = document.createElement('div');
            el.className = 'bg-tiny-flower';

            // Size: small 20px to 42px
            const size = 20 + Math.random() * 22;
            const top = Math.random() * 96; // percentage
            const left = Math.random() * 96; // percentage
            const rot = Math.random() * 360;
            const opacity = (0.50 + Math.random() * 0.35).toFixed(2);
            const animDuration = (4 + Math.random() * 4).toFixed(1);
            const animDelay = (Math.random() * 3).toFixed(1);

            el.style.width = `${size}px`;
            el.style.height = `${size}px`;
            el.style.backgroundImage = `url("${flowerSrc}")`;
            el.style.top = `${top}%`;
            el.style.left = `${left}%`;
            el.style.opacity = opacity;
            el.style.transform = `rotate(${rot}deg)`;
            el.style.animation = `gentleFlowerBreathe ${animDuration}s ease-in-out ${animDelay}s infinite alternate`;

            bgScatterLayer.appendChild(el);
        }
    }

    // 2. FULL-PAGE FLOWER SHOWER FOR EXACTLY 3 SECONDS ON EVERY PAGE TRANSITION
    triggerFullPageShower(durationSeconds = 3.0, count = 110) {
        if (!this.container) return;

        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        const totalDurationMs = durationSeconds * 1000;

        // Create dense wave of flowers falling over 3 seconds
        for (let i = 0; i < count; i++) {
            // Stagger flower creation across the first 1.8 seconds so flowers continuously fall for 3 seconds
            const delayMs = Math.random() * (totalDurationMs * 0.6);

            setTimeout(() => {
                const flowerSrc = this.getRandomFlower();
                if (!flowerSrc) return;

                const el = document.createElement('div');
                el.className = 'falling-flower-item';

                // Size variation: 28px to 64px
                const size = 28 + Math.random() * 36;
                const startX = Math.random() * viewportWidth;
                const endX = startX + (Math.random() * 220 - 110);
                const flowerFallDuration = (1.4 + Math.random() * 1.3); // seconds for single flower to cross screen
                const rotStart = Math.random() * 360;
                const rotEnd = rotStart + (Math.random() > 0.5 ? 360 : -360) + (Math.random() * 180);

                el.style.width = `${size}px`;
                el.style.height = `${size}px`;
                el.style.backgroundImage = `url("${flowerSrc}")`;
                el.style.left = `${startX}px`;
                el.style.top = `-80px`;
                el.style.filter = `drop-shadow(0 4px 10px rgba(152, 84, 99, 0.28))`;
                el.style.opacity = '1';

                this.container.appendChild(el);

                if (el.animate) {
                    const animation = el.animate([
                        {
                            transform: `translate3d(0, 0, 0) rotate(${rotStart}deg) scale(0.7)`,
                            opacity: 0.95
                        },
                        {
                            transform: `translate3d(${Math.sin(i) * 50}px, ${viewportHeight * 0.45}px, 0) rotate(${rotStart + 180}deg) scale(1.08)`,
                            opacity: 1
                        },
                        {
                            transform: `translate3d(${endX - startX}px, ${viewportHeight + 110}px, 0) rotate(${rotEnd}deg) scale(0.85)`,
                            opacity: 0
                        }
                    ], {
                        duration: flowerFallDuration * 1000,
                        easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
                        fill: 'forwards'
                    });

                    animation.onfinish = () => el.remove();
                } else {
                    setTimeout(() => el.remove(), flowerFallDuration * 1000 + 100);
                }
            }, delayMs);
        }
    }

    // 3. INTERACTIVE CLICK / TAP FOUNTAIN OF HEARTS & FLOWERS
    setupClickSparkles() {
        const createClickBurst = (clientX, clientY) => {
            if (window.soundEngine) {
                window.soundEngine.playSparkle();
            }

            const particleCount = 14 + Math.floor(Math.random() * 6);
            const emojis = ['💖', '💕', '🌸', '✨', '🎀', '🌷'];

            for (let i = 0; i < particleCount; i++) {
                const el = document.createElement('div');
                el.className = 'click-sparkle-particle';

                const useFlowerImg = Math.random() > 0.5;
                if (useFlowerImg) {
                    const flowerSrc = this.getRandomFlower();
                    el.style.backgroundImage = `url("${flowerSrc}")`;
                    el.style.backgroundSize = 'contain';
                    el.style.backgroundRepeat = 'no-repeat';
                    el.style.width = '24px';
                    el.style.height = '24px';
                } else {
                    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
                    el.style.fontSize = `${16 + Math.random() * 14}px`;
                }

                el.style.left = `${clientX}px`;
                el.style.top = `${clientY}px`;
                document.body.appendChild(el);

                const angle = Math.random() * Math.PI * 2;
                const distance = 40 + Math.random() * 80;
                const destX = Math.cos(angle) * distance;
                const destY = Math.sin(angle) * distance - 25;

                if (el.animate) {
                    const anim = el.animate([
                        {
                            transform: `translate(-50%, -50%) translate3d(0, 0, 0) scale(0.5) rotate(0deg)`,
                            opacity: 1
                        },
                        {
                            transform: `translate(-50%, -50%) translate3d(${destX}px, ${destY}px, 0) scale(1.2) rotate(${Math.random() * 360}deg)`,
                            opacity: 0.95,
                            offset: 0.5
                        },
                        {
                            transform: `translate(-50%, -50%) translate3d(${destX * 1.3}px, ${destY + 45}px, 0) scale(0.2) rotate(${Math.random() * 720}deg)`,
                            opacity: 0
                        }
                    ], {
                        duration: 750 + Math.random() * 300,
                        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                        fill: 'forwards'
                    });

                    anim.onfinish = () => el.remove();
                } else {
                    setTimeout(() => el.remove(), 800);
                }
            }
        };

        window.addEventListener('pointerdown', (e) => {
            if (e.clientX && e.clientY) {
                createClickBurst(e.clientX, e.clientY);
            }
        }, { passive: true });
    }
}

// Global flower engine instance
window.flowerEngine = new BestieFlowerEngine();
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => window.flowerEngine.init());
} else {
    window.flowerEngine.init();
}
