/* ==========================================================================
   BESTIE APP - MASTER SLIDE & INTERACTION CONTROLLER (12 SLIDES)
   Features:
   - Smooth 12-Slide Navigation (Full Screen 100dvh)
   - Mandatory 3-Second Full-Screen Shower of 6 Flowers on EVERY Slide Transition
   - 3D Cake Tiup Lilin
   - Interactive Wordcloud from User Wishes
   - Moving Frame Story Carousel (Foto + Teks Keterangan)
   - Lightbox Modal for 8 Clean Aesthetic Photos
   - Bestie Love Meter (up to 9999%+++)
   - 6 Redeemable Friendship Coupons with Stamping
   - Bouquet Petal Rain
   - Interactive Gift Box Unbox + WhatsApp Reply
   ========================================================================== */

let currentSlide = 1;
const TOTAL_SLIDES = 12;
let cake3DInstance = null;
let currentStoryFrame = 0;
let loveMeterPercent = 0;
let loveMeterCapped = false;
let currentLightboxIdx = 0;

// Safe Startup check (Runs immediately if DOM already parsed)
function initAll() {
    hydrateConfigData();
    initApp();
    setupStoryFrames();
    setupBgmControls();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
} else {
    initAll();
}

// Hydrate DOM with config values
function hydrateConfigData() {
    const cfg = window.BESTIE_CONFIG;
    if (!cfg) return;

    // Replace text elements with .js-name, .js-sender, etc.
    document.querySelectorAll('.js-name').forEach(el => el.textContent = cfg.recipient.name);
    document.querySelectorAll('.js-nickname').forEach(el => el.textContent = cfg.recipient.nickname);
    document.querySelectorAll('.js-age').forEach(el => el.textContent = cfg.recipient.age);
    document.querySelectorAll('.js-sender').forEach(el => el.textContent = cfg.sender.name);
    document.querySelectorAll('.js-sender-nick').forEach(el => el.textContent = cfg.sender.nickname);
    document.querySelectorAll('.js-duration').forEach(el => el.textContent = cfg.sender.friendshipDuration);

    // Slide 1 elements
    const s1Question = document.getElementById('s1-question');
    if (s1Question) s1Question.textContent = cfg.slide1.question;
    const s1Subtitle = document.getElementById('s1-subtitle');
    if (s1Subtitle) s1Subtitle.textContent = cfg.slide1.subtitle;
    const s1Btn1 = document.getElementById('s1-btn-1');
    if (s1Btn1) s1Btn1.textContent = cfg.slide1.btnYes1;
    const s1Btn2 = document.getElementById('s1-btn-2');
    if (s1Btn2) s1Btn2.textContent = cfg.slide1.btnYes2;

    // Slide 8 video
    const videoIframe = document.getElementById('bestie-video-iframe');
    if (videoIframe && cfg.slide8.videoEmbedUrl) {
        videoIframe.src = cfg.slide8.videoEmbedUrl;
    }
}

function initApp() {
    // Start BGM on first interaction
    const startAudioOnFirstClick = () => {
        if (window.soundEngine && !window.soundEngine.isPlayingBGM) {
            window.soundEngine.startBGM();
        }
        window.removeEventListener('pointerdown', startAudioOnFirstClick);
    };
    window.addEventListener('pointerdown', startAudioOnFirstClick);

    // Initial Progress bar
    updateProgressBar(1);

    // Slide 1 question buttons: both lead enthusiastically to slide 2
    const btn1 = document.getElementById('s1-btn-1');
    const btn2 = document.getElementById('s1-btn-2');
    if (btn1) btn1.addEventListener('click', () => goToSlide(2));
    if (btn2) btn2.addEventListener('click', () => goToSlide(2));

    // Slide 4 Tiup Lilin Button
    const btnBlow = document.getElementById('btn-bestie-blow');
    if (btnBlow) {
        btnBlow.addEventListener('click', () => {
            if (cake3DInstance) {
                cake3DInstance.blowCandle();
            }
            if (window.soundEngine) {
                window.soundEngine.playBlowCandle();
            }
            btnBlow.disabled = true;
            btnBlow.textContent = "✨ Lilin Padam & Harapan Diterbangkan! ✨";
            const wishBox = document.getElementById('bestie-cake-wish-box');
            if (wishBox) wishBox.classList.add('active');
        });
    }

    // Slide 5 Wordcloud Wish Input
    const btnSubmitWish = document.getElementById('btn-submit-wish');
    const btnSkipWish = document.getElementById('btn-skip-wish');
    const wishInput = document.getElementById('user-wish-input');
    const wordcloudStage = document.getElementById('wordcloud-stage');
    const wishInputCard = document.getElementById('wish-input-card');
    const wishPostNav = document.getElementById('wish-post-nav');

    if (btnSubmitWish) {
        btnSubmitWish.addEventListener('click', () => {
            const val = wishInput ? wishInput.value.trim() : '';
            if (!val) {
                if (wishInput) {
                    wishInput.placeholder = "Ketik dulu sepatah dua kata impianmu yaa cantik... 🌸";
                    wishInput.focus();
                }
                return;
            }

            // Generate Wordcloud
            const wordcloudGen = new BestieWordcloud('wordcloud-display');
            wordcloudGen.render(val);

            // Animate transition
            if (wishInputCard) wishInputCard.style.display = 'none';
            if (wordcloudStage) wordcloudStage.classList.add('active');
            if (wishPostNav) wishPostNav.style.display = 'flex';

            if (window.soundEngine) window.soundEngine.playWishTwinkle();
            if (window.flowerEngine) window.flowerEngine.triggerFullPageShower(3.0, 50);

            if (window.confetti) {
                window.confetti({
                    particleCount: 75,
                    spread: 85,
                    origin: { y: 0.5 },
                    colors: ['#FFDBDF', '#F791A9', '#985463', '#fef08a']
                });
            }
        });
    }

    if (btnSkipWish) {
        btnSkipWish.addEventListener('click', () => {
            goToSlide(6);
        });
    }

    // Slide 9 Bestie Love Meter
    const btnBoostLove = document.getElementById('btn-boost-love-meter');
    if (btnBoostLove) {
        btnBoostLove.addEventListener('click', boostLoveMeter);
    }

    // Slide 11 Bouquet Rain Button
    const btnRainBouquet = document.getElementById('btn-rain-bouquet');
    if (btnRainBouquet) {
        btnRainBouquet.addEventListener('click', () => {
            if (window.soundEngine) window.soundEngine.playPetalShower();
            if (window.flowerEngine) window.flowerEngine.triggerFullPageShower(3.0, 75);
            if (window.confetti) {
                window.confetti({
                    particleCount: 95,
                    spread: 95,
                    origin: { y: 0.6 },
                    colors: ['#FFDBDF', '#F791A9', '#985463', '#ffffff']
                });
            }
        });
    }

    // Slide 12 Gift Box Unboxing
    const giftBox = document.getElementById('bestie-gift-box');
    if (giftBox) {
        giftBox.addEventListener('click', unboxGift);
    }
}

// ============================================================================
// SLIDE NAVIGATION CONTROLLER (12 SLIDES)
// CRITICAL: TRIPLE ACTION ON EVERY TRANSITION:
// 1. Full-Screen shower of the 6 flowers for EXACTLY 3 SECONDS!
// 2. Sound effect
// 3. Update steppers & progress
// ============================================================================
function goToSlide(targetSlide) {
    if (targetSlide < 1 || targetSlide > TOTAL_SLIDES) return;
    if (targetSlide === currentSlide) return;

    const currentEl = document.getElementById(`bestie-slide-${currentSlide}`);
    const nextEl = document.getElementById(`bestie-slide-${targetSlide}`);

    if (currentEl) currentEl.classList.remove('active');
    if (nextEl) {
        nextEl.classList.add('active');
        nextEl.scrollTop = 0;
    }

    currentSlide = targetSlide;

    // 1. CRITICAL: 3-SECOND FULL PAGE FLOWER SHOWER USING 6 EXACT USER FLOWERS!
    if (window.flowerEngine) {
        window.flowerEngine.triggerFullPageShower(3.0, 110);
    }

    // 2. Play transition audio
    if (window.soundEngine) {
        window.soundEngine.playSlideTransition();
    }

    // 3. Update Progress Bar & Stepper dots
    updateProgressBar(targetSlide);

    // 4. Special lazy initializers:
    // If entering Slide 4 (3D Cake)
    if (targetSlide === 4 && !cake3DInstance) {
        setTimeout(() => {
            cake3DInstance = new Bestie3DCake('bestie-cake-viewport');
            cake3DInstance.init();
        }, 150);
    }
}

function updateProgressBar(slideNum) {
    const fill = document.getElementById('bestie-progress-fill');
    if (fill) {
        const percent = ((slideNum - 1) / (TOTAL_SLIDES - 1)) * 100;
        fill.style.width = `${percent}%`;
    }

    // Update Stepper item pills
    document.querySelectorAll('.bestie-stepper-item').forEach(item => {
        const step = parseInt(item.getAttribute('data-step'), 10);
        if (step === slideNum) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Update Counter label
    const counterLabel = document.getElementById('bestie-step-counter');
    if (counterLabel) {
        counterLabel.textContent = `${slideNum} / ${TOTAL_SLIDES}`;
    }
}

// ============================================================================
// SLIDE 6: MOVING FRAME STORY CAROUSEL (FOTO + KETERANGAN)
// ============================================================================
function setupStoryFrames() {
    const btnNext = document.getElementById('btn-next-story-frame');
    const btnPrev = document.getElementById('btn-prev-story-frame');

    if (btnNext) {
        btnNext.addEventListener('click', () => {
            const nextIdx = (currentStoryFrame + 1) % 4;
            switchStoryFrame(nextIdx);
        });
    }

    if (btnPrev) {
        btnPrev.addEventListener('click', () => {
            const prevIdx = (currentStoryFrame - 1 + 4) % 4;
            switchStoryFrame(prevIdx);
        });
    }
}

function switchStoryFrame(index) {
    currentStoryFrame = index;
    const cards = document.querySelectorAll('.story-frame-card');
    const dots = document.querySelectorAll('.story-frame-dot');

    cards.forEach((c, i) => {
        if (i === index) c.classList.add('active');
        else c.classList.remove('active');
    });

    dots.forEach((d, i) => {
        if (i === index) d.classList.add('active');
        else d.classList.remove('active');
    });

    if (window.soundEngine) window.soundEngine.playSparkle(1.1);
}

// ============================================================================
// SLIDE 7: CLEAN AESTHETIC PHOTO GALLERY & LIGHTBOX MODAL
// ============================================================================
const GALLERY_PHOTOS = [
    {
        img: "assets/photos/foto1.jpg",
        fallback: " ",
        date: "Yourself 1",
        title: "Hai, Mba Qibti",
        desc: "Sahabatku yang paling sabar haha. Beruntung banget aku punya teman sesabar dirimu. Sellau melerai aku dan riska kalo kita berantem"
    },
    {
        img: "assets/photos/foto2.jpg",
        fallback: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80",
        date: "Yourself 2",
        title: "Dirimu yang ceria dan hangat",
        desc: "Salah satu foto terbaikmu! Wajah ceriamu selalu bisa bikin hari buruk orang lain jadi jauh lebih baik."
    },
    {
        img: "assets/photos/foto3.jpg",
        fallback: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80",
        date: "Yourself 3",
        title: "Senyum yang ringan",
        desc: "Kadang hari-harimu berat tapi kamu berusaha senyum, yah kaya difoto ituu padahal gatau kondisinya kaya apa"
    },
    {
        img: "assets/photos/foto4.jpg",
        fallback: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
        date: "Yourself 4",
        title: "Tatapan tegas, tanpa ragu",
        desc: "Didalam dirimu memang banyak keraguan tapi kamu selalu bisa meyakinkan dirimu untuk yakin berjalan diatas pilihanmu tanpa ragu"
    },
    {
        img: "assets/photos/foto5.jpg",
        fallback: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
        date: "Yourself 5",
        title: "Cantik, baik dan anggun",
        desc: "3 kata ini mewakili dirimu mba, kaya foto ini tampak anggun, cantik, dan aura baik hati terpancar sekali ya bu. Positif Vibes bangett"
    },
    {
        img: "assets/photos/foto6.jpg",
        fallback: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80",
        date: "Yourself 6",
        title: "Senyum ini lagi",
        desc: "Bahagia selalu ya mbab qibti, senyummuu manis, sayang kalo ga disedekahin hahah"
    },
    {
        img: "assets/photos/foto7.jpg",
        fallback: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=900&q=80",
        date: "Yourself 7",
        title: "Main dan berwisata",
        desc: "Besok kunjungi tempat-tempat indah dibumi ini bareng aku ya mba ihiihi"
    },
    {
        img: "assets/photos/foto8.jpg",
        fallback: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=900&q=80",
        date: "Yourself 8",
        title: "Look at yourself",
        desc: "Jangan pernah insecure ya mba, tidak fantash. Kamu adalah kamu jangan merubah apapun demi orang lain apalagi lelaki ya nono. You're best, love yourself. Jangan lupa self reward untuk dirimu yang udah bekerja keras berjuang sampe di titik ini. AKU BANGGA SAMA KAMU MBAA LUVV"
    }
];

function openBestieLightbox(index) {
    currentLightboxIdx = index;
    const p = GALLERY_PHOTOS[index];
    const modal = document.getElementById('bestie-lightbox-modal');
    const img = document.getElementById('lightbox-img');
    const title = document.getElementById('lightbox-title');
    const desc = document.getElementById('lightbox-desc');
    const date = document.getElementById('lightbox-date');

    if (!modal) return;

    if (img) {
        img.onerror = function() {
            this.onerror = null;
            if (p.fallback) this.src = p.fallback;
        };
        img.src = p.img;
    }
    if (title) title.textContent = p.title;
    if (desc) desc.textContent = p.desc;
    if (date) date.textContent = p.date;

    modal.classList.add('active');
    if (window.soundEngine) window.soundEngine.playSparkle();
}

function closeBestieLightbox() {
    const modal = document.getElementById('bestie-lightbox-modal');
    if (modal) modal.classList.remove('active');
}

function prevLightbox() {
    currentLightboxIdx = (currentLightboxIdx - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    openBestieLightbox(currentLightboxIdx);
}

function nextLightbox() {
    currentLightboxIdx = (currentLightboxIdx + 1) % GALLERY_PHOTOS.length;
    openBestieLightbox(currentLightboxIdx);
}

// ============================================================================
// SLIDE 9: BESTIE LOVE METER (PUMP UP TO 9999%+++)
// ============================================================================
function boostLoveMeter() {
    const display = document.getElementById('love-meter-display');
    const fill = document.getElementById('love-meter-fill');
    const heart = document.getElementById('love-meter-heart');
    const msg = document.getElementById('love-meter-status-msg');

    if (loveMeterCapped) {
        if (window.soundEngine) window.soundEngine.playLoveClimax();
        if (window.confetti) {
            window.confetti({ particleCount: 60, spread: 80 });
        }
        return;
    }

    const increments = [15, 25, 30, 45, 60, 100, 250, 500, 1500, 3000, 4500];
    const step = increments[Math.floor(Math.random() * increments.length)];
    loveMeterPercent += step;

    if (window.soundEngine) {
        window.soundEngine.playLoveMeterTick(loveMeterPercent);
    }

    if (heart) {
        heart.style.transform = 'scale(1.35) rotate(-6deg)';
        setTimeout(() => heart.style.transform = '', 200);
    }

    if (loveMeterPercent >= 9999) {
        loveMeterCapped = true;
        if (display) display.textContent = "9999%+++";
        if (fill) fill.style.width = "100%";
        if (msg) {
            msg.innerHTML = window.BESTIE_CONFIG.slide9.overflowMessage;
            msg.classList.add('active');
        }

        if (window.soundEngine) window.soundEngine.playLoveClimax();
        if (window.flowerEngine) window.flowerEngine.triggerFullPageShower(3.0, 65);
        if (window.confetti) {
            window.confetti({
                particleCount: 120,
                spread: 100,
                origin: { y: 0.6 },
                colors: ['#FFDBDF', '#F791A9', '#985463', '#ffffff']
            });
        }
    } else {
        if (display) display.textContent = `${loveMeterPercent}%`;
        if (fill) fill.style.width = `${Math.min(loveMeterPercent, 100)}%`;
    }
}

// ============================================================================
// SLIDE 10: OFFICIAL BESTIE COUPONS (CLICK TO CLAIM)
// ============================================================================
function claimCoupon(cardEl) {
    if (!cardEl) return;
    if (!cardEl.classList.contains('claimed')) {
        cardEl.classList.add('claimed');
        if (window.soundEngine) window.soundEngine.playStampSound();
        if (window.flowerEngine) window.flowerEngine.triggerFullPageShower(2.0, 30);
    }
}

// ============================================================================
// SLIDE 12: GIFT BOX UNBOXING & WHATSAPP GENERATION
// ============================================================================
function unboxGift() {
    const box = document.getElementById('bestie-gift-box');
    const revealed = document.getElementById('bestie-gift-revealed');
    const hint = document.getElementById('bestie-gift-hint');
    const cfg = window.BESTIE_CONFIG;

    if (!box || box.classList.contains('opened')) return;

    box.classList.add('shake');

    setTimeout(() => {
        box.classList.remove('shake');
        box.classList.add('opened');
        box.style.display = 'none';
        if (hint) hint.style.display = 'none';

        if (revealed) {
            revealed.classList.add('active');
        }

        const letterEl = document.getElementById('closing-letter-text');
        if (letterEl && cfg) letterEl.textContent = cfg.slide12.closingLetter;

        const waBtn = document.getElementById('btn-wa-reply');
        if (waBtn && cfg) {
            const waNumber = cfg.sender.whatsapp || '6281234567890';
            const defaultMsg = `Halo ${cfg.sender.nickname}! Aku udah buka website ulang tahun dari kamu 😭💖 Bagus dan terharu bgt beneran! Makasih banyakkk yaa sahabatku tersayang! I love you so much! ✨`;
            waBtn.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(defaultMsg)}`;
        }

        if (window.soundEngine) window.soundEngine.playGiftFanfare();
        if (window.flowerEngine) window.flowerEngine.triggerFullPageShower(3.0, 60);

        if (window.confetti) {
            window.confetti({
                particleCount: 100,
                spread: 90,
                origin: { y: 0.6 },
                colors: ['#FFDBDF', '#F791A9', '#985463', '#fef08a', '#ffffff']
            });
        }
    }, 600);
}

// ============================================================================
// BGM CONTROLS
// ============================================================================
function setupBgmControls() {
    const btn = document.getElementById('btn-bestie-music');
    if (!btn) return;

    btn.addEventListener('click', () => {
        if (!window.soundEngine) return;
        if (!window.soundEngine.isPlayingBGM) {
            window.soundEngine.startBGM();
            btn.innerHTML = `<span>🎵</span> <span>Musik: ON</span>`;
            btn.classList.add('active');
        } else {
            const isMuted = window.soundEngine.toggleMute();
            if (isMuted) {
                btn.innerHTML = `<span>🔇</span> <span>Musik: Mute</span>`;
                btn.classList.remove('active');
            } else {
                btn.innerHTML = `<span>🎵</span> <span>Musik: ON</span>`;
                btn.classList.add('active');
            }
        }
    });
}
