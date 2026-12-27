/* ==========================================================================
   BESTIE WORDCLOUD GENERATOR (SLIDE 5)
   Parses user typed wishes & renders a dynamic floating interactive wordcloud
   Colors: Palette #985463, #F791A9, #FFDBDF, and gold accents
   ========================================================================== */

class BestieWordcloud {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
    }

    render(text) {
        if (!this.container) return;
        this.container.innerHTML = '';

        // Extract words & phrases
        const rawWords = text
            .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"'\n]/g, ' ')
            .split(/\s+/)
            .map(w => w.trim())
            .filter(w => w.length > 2);

        // Predefined positive blessing words to ensure wordcloud is lush and full
        const blessings = [
            'Bahagia 💖', 'Sehat Selalu 🕊️', 'Kaya Raya 💸', 'Karir Sukses 🌟',
            'Glow Up ✨', 'Anti Overthinking 🧘‍♀️', 'Banyak Rezeki 🌸', 'Liburan Bareng ✈️',
            'Disayang Semesta 🥰', 'Penuh Cinta 💐', 'Dikelilingi Orang Baik 👭', 'Makin Kuat 💪'
        ];

        // Combine user words with top blessings
        const combined = [];
        // Put user words first with bigger emphasis
        rawWords.forEach((word, idx) => {
            combined.push({
                text: word.toUpperCase(),
                isUserWord: true,
                weight: Math.max(1.3, 2.2 - idx * 0.1)
            });
        });

        // Add blessings to reach at least 15-18 cloud pills
        const needed = Math.max(8, 16 - combined.length);
        for (let i = 0; i < needed; i++) {
            combined.push({
                text: blessings[i % blessings.length],
                isUserWord: false,
                weight: 0.9 + Math.random() * 0.7
            });
        }

        // Shuffle slightly for organic look
        combined.sort(() => Math.random() - 0.5);

        // Color palette for cloud items
        const colors = [
            '#985463', // Deep rose plum
            '#f791a9', // Pastel rose
            '#e11d48', // Bright berry
            '#be185d', // Deep pink
            '#b45309', // Warm amber
            '#86198f'  // Violet plum
        ];

        const bgPills = [
            'rgba(255, 219, 223, 0.75)',
            'rgba(247, 145, 169, 0.22)',
            'rgba(255, 255, 255, 0.95)',
            'rgba(254, 240, 138, 0.45)'
        ];

        // Create wordcloud wrapper
        const cloudBox = document.createElement('div');
        cloudBox.className = 'wordcloud-display-grid';

        combined.forEach((item, index) => {
            const pill = document.createElement('span');
            pill.className = `wordcloud-pill ${item.isUserWord ? 'user-highlight' : ''}`;
            pill.textContent = item.text;

            const fontSize = (0.85 + item.weight * 0.55).toFixed(2);
            const color = colors[index % colors.length];
            const bg = bgPills[index % bgPills.length];
            const delay = (index * 0.06).toFixed(2);
            const duration = (2.4 + Math.random() * 1.8).toFixed(2);

            pill.style.fontSize = `${fontSize}rem`;
            pill.style.color = color;
            pill.style.backgroundColor = bg;
            pill.style.animationDelay = `${delay}s`;
            pill.style.animationDuration = `${duration}s`;

            // Interactive tap on words
            pill.addEventListener('pointerdown', () => {
                if (window.soundEngine) window.soundEngine.playSparkle(1.2);
                pill.style.transform = 'scale(1.25) rotate(-3deg)';
                setTimeout(() => {
                    pill.style.transform = '';
                }, 300);
            });

            cloudBox.appendChild(pill);
        });

        this.container.appendChild(cloudBox);
    }
}

window.BestieWordcloud = BestieWordcloud;
