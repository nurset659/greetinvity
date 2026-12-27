/* ==========================================================================
   BESTIE BIRTHDAY CONFIGURATION
   Pusat Kontrol Personalisasi Ucapan Ulang Tahun Sahabat Wanita
   Warna Utama: #FFDBDF (Soft Blush), #F791A9 (Warm Rose), #985463 (Berry Mauve)
   ========================================================================== */

const BESTIE_CONFIG = {
    // 1. Identitas Sahabat yang Berulang Tahun
    recipient: {
        name: "Mb Qibti",
        nickname: "Mb Qibtiii",
        age: 24,
        gender: "female",
        avatar: "🌸👑"
    },

    // 2. Identitas Pengirim (Sahabat)
    sender: {
        name: "Nuyy",
        nickname: "Nuyy",
        whatsapp: "6281234567890", // Ganti nomor WhatsApp pengirim (diawali 62)
        friendshipDuration: "10 Tahun Bersama"
    },

    // 3. Konten Bab 1: Interrogasi Ulang Tahun Lucu
    slide1: {
        badge: "✨ CONFIDENTIAL BESTIE DETECTOR ✨",
        question: "Hai kamu, beneran hari ini lagi ulang tahun ya? 👀✨",
        subtitle: "Konfirmasi dulu dong, jangan-jangan cuma mau minta ditraktir haha! Pilih salah satu ya:",
        btnYes1: "Iya bener banget! 🥳",
        btnYes2: "Iya dong pastinya! ✨"
    },

    // 4. Konten Bab 2: Sambutan Ulang Tahun Utama
    slide2: {
        badge: "✨ OFFICIAL BIRTHDAY OF MY FAVORITE HUMAN ✨",
        title: "Happy Level Up, Bestie Cantik! 🎂✨",
        leadText: "Hari ini semesta libur berputar sebentar demi merayakan ulang tahun manusia paling baik, paling cantik, dan paling berharga di hidupku!",
        quote: "“Dunia boleh seramai ini, tapi sosok sepertimu cuma ada satu. Selamat bertambah usia ya sayangku!” 💖"
    },

    // 5. Konten Bab 3: Surat Tulus dari Sahabat
    slide3: {
        badge: "BAB 3 DARI 12 • DARI HATI SEORANG SAHABAT 💌",
        title: "Sepucuk Surat Buat Kamu 🕊️",
        intro: "Kadang kita terlalu sibuk menjalani hari sampai lupa bilang betapa bersyukurnya aku punya sahabat sepertimu:",
        paragraphs: [
            "Terima kasih sudah selalu ada di setiap fase hidupku. Dari jaman kita masih konyol, tertawa untuk hal-hal gak penting, makan seblak bareng sambil curhat nangis-nangis, sampai sekarang kita sama-sama belajar jadi wanita dewasa.",
            "Terima kasih sudah tidak pernah menghakimi kekuranganku, selalu menjadi telinga ternyaman saat duniaku sedang berisik, dan selalu mengingatkan aku untuk tetap kuat.",
            "Di hari ulang tahunmu ini, aku cuma mau kamu tahu: kamu adalah anugerah terindah yang Tuhan kirim ke lingkaran hidupku. Aku sayang banget sama kamu, Bestie! ❤️"
        ],
        quoteAuthor: "— Sahabatmu yang paling beruntung memilikimu ✨"
    },

    // 6. Konten Bab 4: Ritual Tiup Lilin 3D
    slide4: {
        badge: "BAB 4 DARI 12 • TIUP LILIN VIRTUAL 🎂",
        title: "Make a Wish & Tiup Lilin 🕯️",
        instruction: "Drag kue ke kiri/kanan untuk putar 360°. Pejamkan mata, sebutkan doa terbaikmu, lalu klik tombol tiup lilin:",
        wishSuccessText: "✨ Doamu telah meluncur ke langit! Semoga semua impianmu terkabul satu per satu ya bidadari baik hati! 🕊️"
    },

    // 7. Konten Bab 5: Harapan & Wordcloud Interaktif
    slide5: {
        badge: "BAB 5 DARI 12 • POHON HARAPAN ✍️",
        title: "Tuliskan Harapan Terbesarmu 🌟",
        subtitle: "Ketik harapan atau impianmu untuk usiamu yang baru ini. Kata-katamu akan diterbangkan membentuk Wordcloud impian yang indah:",
        placeholder: "Contoh: Sehat selalu, makin sukses, banyak duit, gak gampang overthinking, liburan bareng bestie...",
        btnSubmit: "✨ Terbangkan & Bentuk Wordcloud",
        btnSkip: "Lewati / Skip Dulu ⏩"
    },

    // 8. Konten Bab 6: Story Frame Estetik ("Perjalanan Kamu Bertumbuh")
    // Dilengkapi FOTO + TULISAN KETERANGAN DARI FOTO
    // Foto bisa ditaruh di folder: assets/photos/story1.jpg s/d story4.jpg
    slide6: {
        badge: "BAB 6 DARI 12 • JEJAK PERJALANANMU 📖",
        title: "Kamu yang Tumbuh Begitu Hebat 🌸",
        subtitle: "Kilas balik perjalananmu hingga menjadi wanita yang begitu luar biasa hari ini:",
        frames: [
            {
                chapter: "BAB 1: LANGKAH AWAL",
                icon: "🌱",
                photo: "assets/photos/story1.jpg",
                title: "Gadis Ceria Penuh Tawa",
                text: "Mengingat kembali saat pertama kita kenal. Kamu yang selalu ceria, penuh mimpi sederhana, dan tawa polosmu yang selalu bisa mencairkan suasana di mana pun kita berada."
            },
            {
                chapter: "BAB 2: TITIK TERBERAT",
                icon: "🌧️",
                photo: "assets/photos/story2.jpg",
                title: "Melewati Badai yang Sunyi",
                text: "Ada hari-hari di mana dunia terasa begitu berat padamu. Kamu yang pernah menangis diam-diam, lelah dengan ekspektasi, tapi esok paginya kamu tetap memilih tersenyum dan bangkit lagi."
            },
            {
                chapter: "BAB 3: PROSES MEKAR",
                icon: "🌷",
                photo: "assets/photos/story3.jpg",
                title: "Belajar Mencintai Dirimu",
                text: "Perlahan kamu belajar melepaskan hal-hal yang menyakitkan. Kamu mulai mengenal nilaimu, memeluk kekuranganmu, dan menjadi versi terbaik yang jauh lebih tenang dan anggun."
            },
            {
                chapter: "BAB 4: HARI INI & SETERUSNYA",
                icon: "👑",
                photo: "assets/photos/story4.jpg",
                title: "Bangga Banget Punya Sahabat Sepertimu!",
                text: "Lihatlah dirimu hari ini di cermin. Kamu jauh lebih kuat, lebih mandiri, dan lebih bersinar dari yang pernah kamu duga. Tetaplah melangkah, aku akan selalu ada di sampingmu!"
            }
        ]
    },

    // 9. Konten Bab 7: Galeri Foto Kenangan TANPA KETERANGAN di Grid
    // Bersih, estetik, dan bisa diklik untuk dilihat satu per satu di Lightbox Modal
    // Foto bisa ditaruh di folder: assets/photos/foto1.jpg s/d foto8.jpg
    slide7: {
        badge: "BAB 7 DARI 12 • FOTO MEMORI 📸",
        title: "Galeri Foto Estetik Kita 🎞️",
        subtitle: "Ketuk foto mana pun untuk memperbesar dan melihat satu per satu secara detail:",
        photos: [
            {
                id: 1,
                img: "assets/photos/foto1.jpg",
                title: "Foto Momen 1",
                desc: "Momen ngobrol santai berdua sampai kafe tutup."
            },
            {
                id: 2,
                img: "assets/photos/foto2.jpg",
                title: "Foto Momen 2",
                desc: "Senyum manismu yang selalu menghangatkan suasana."
            },
            {
                id: 3,
                img: "assets/photos/foto3.jpg",
                title: "Foto Momen 3",
                desc: "Trip liburan impulsif penuh kenangan lucu."
            },
            {
                id: 4,
                img: "assets/photos/foto4.jpg",
                title: "Foto Momen 4",
                desc: "Golden hour selfie yang super estetik."
            },
            {
                id: 5,
                img: "assets/photos/foto5.jpg",
                title: "Foto Momen 5",
                desc: "Momen ketawa lepas tanpa jaim."
            },
            {
                id: 6,
                img: "assets/photos/foto6.jpg",
                title: "Foto Momen 6",
                desc: "Persahabatan manis yang tak lekang waktu."
            },
            {
                id: 7,
                img: "assets/photos/foto7.jpg",
                title: "Foto Momen 7",
                desc: "Gaya candid paling favorit berdua."
            },
            {
                id: 8,
                img: "assets/photos/foto8.jpg",
                title: "Foto Momen 8",
                desc: "Selalu ada tawa saat kita melangkah bersama."
            }
        ]
    },

    // 10. Konten Bab 8: Video Kenangan Sahabat
    // Disediakan contoh link embed yang siap diganti kapan saja
    slide8: {
        badge: "BAB 8 DARI 12 • LAGU KHUSUS UNTUKMU 🎬",
        title: "Boleh minta waktunya untuk putar video ini? 🎥",
        subtitle: "Klik dan kamu akan diarahkan ke YouTube:",
        // CONTOH LINK VIDEO: Ganti URL di bawah dengan link YouTube embed apa saja
        videoEmbedUrl: "https://www.youtube.com/embed/DaILQ2Eswcc",
        videoCaption: "“Sahabat terbaik adalah mereka yang bisa membuatmu tertawa saat kamu bahkan tidak ingin tersenyum.” ✨"
    },

    // 11. Konten Bab 9: Bestie Love Meter (Kalkulator Sayang Sahabat)
    slide9: {
        badge: "BAB 9 DARI 12 • BESTIE LOVE METER 📈",
        title: "Kalkulator Sayang Sahabat 💘",
        subtitle: "Banyak yang nanya seberapa sayang sih aku ke kamu? Ketuk tombol di bawah berkali-kali untuk membuktikannya:",
        btnBoostText: "👆 Tambah Rasa Sayang!",
        overflowMessage: "💥 ERROR 9999%+++ !! KADAR SAYANG TERLALU BESAR MELAMPAUI BATAS SEMESTA!! 💖✨"
    },

    // 12. Konten Bab 10: Buku Kupon Sahabat Resmi (Bisa Di-Klaim!)
    // Disediakan 6 DUMMY KUPON LENGKAP & KREATIF
    slide10: {
        badge: "BAB 10 DARI 12 • KUPON SAHABAT RESMI 🎫",
        title: "Buku Kupon Persahabatan Seumur Hidup ✨",
        subtitle: "Ketuk kupon di bawah ini untuk mengklaimnya! Berlaku seumur hidup tanpa masa kedaluwarsa:",
        coupons: [
            {
                id: 1,
                icon: "☕",
                title: "Kupon Traktir Kopi & Jajan Favorit",
                desc: "Bisa ditukar kapan saja saat kamu lagi BM jajan, lapar tengah malam, atau butuh kafein. 100% aku yang bayar!"
            },
            {
                id: 2,
                icon: "🗣️",
                title: "Kupon Curhat & Deep Talk 24 Jam",
                desc: "Bebas telepon atau chat jam berapa pun tanpa takut ganggu. Telinga dan pundakku selalu siap dengerin unek-unekmu."
            },
            {
                id: 3,
                icon: "🫂",
                title: "Kupon Peluk Hangat & Anti-Overthinking",
                desc: "Klaim saat harimu berat. Peluk erat gratis, dengerin nangis tanpa dihakimi, plus afirmasi bahwa kamu berharga."
            },
            {
                id: 4,
                icon: "🎬",
                title: "Kupon Bebas Pilih Tempat Hangout / Nonton",
                desc: "Kamu yang berhak tentukan kafe mana, bioskop mana, atau destinasi liburan tanpa ada protes sama sekali!"
            },
            {
                id: 5,
                icon: "🍕",
                title: "Kupon Teman Mukbang Tanpa Takut Gendut",
                desc: "Teman makan seblak, mie pedas, atau martabak tengah malam tanpa rasa bersalah. Diet mulai besok!"
            },
            {
                id: 6,
                icon: "👑",
                title: "Kupon Ratu Sehari (Bebas Minta Foto)",
                desc: "Seharian penuh kamu jadi ratu! Boleh minta tolong difotoin 100 angle berbeda sampai dapet foto paling estetik."
            }
        ]
    },

    // 13. Konten Bab 11: Sebuket Doa & Peluk Hangat (Menggunakan 6 Bunga User!)
    slide11: {
        badge: "BAB 11 DARI 12 • BUKET DOA ABADI 💐",
        title: "Sebuket Doa & Peluk Hangat 🌸",
        subtitle: "Bunga-bunga abadi pilihan ini dipersembahkan khusus untuk mewarnai harimu:",
        bouquetTag: "SPECIAL BLOSSOM BOUQUET FOR BESTIE",
        romanticText: "Kuberikan buket bunga abadi ini untukmu. Seperti kelopak bunga yang selalu mekar harum, semoga hari-harimu selalu dikelilingi kebahagiaan, dijauhkan dari hal-hal yang bikin sedih, dan selalu dicintai oleh orang-orang di sekitarmu.",
        quoteAuthor: "“A sweet friendship refreshes the soul.” — Amsal 27:9 💖",
        btnRainFlowers: "💖 Tabur Ribuan Bunga & Peluk Hangat"
    },

    // 14. Konten Bab 12: Kado Spesial & Surat Penutup + Tombol WhatsApp
    slide12: {
        badge: "BAB 12 DARI 12 • KADO & SURAT PENUTUP 🎁",
        title: "Kado Spesial & Surat Dari Hatiku 💌",
        subtitle: "Ada kado kejutan yang tersimpan di dalam kotak ini untukmu:",
        voucherBadge: "VOUCHER SAHABAT SPESIAL 🎫",
        voucherTitle: "Tiket Hangout Bareng & Kado Rahasia 🎁✨",
        voucherDesc: "Voucher ini resmi berlaku untuk kita berdua refreshing santai! Ditambah paket kado fisik yang sudah kukirimkan khusus ke alamatmu 📦🌸",
        closingLetter: "Selamat ulang tahun sekali lagi ya sahabatku tersayang. Terima kasih sudah bertahan sampai sejauh ini, terima kasih sudah menjadi manusia yang luar biasa baik. Ingat selalu, kamu berharga dan kamu sangat disayangi. I love you so much, Bestie! ❤️",
        btnWhatsAppText: "💬 Balas WhatsApp ke Sahabat"
    }
};

// URL Parameters Parser
(function parseBestieUrlParams() {
    const params = new URLSearchParams(window.location.search);
    if (params.has('to')) {
        BESTIE_CONFIG.recipient.name = decodeURIComponent(params.get('to'));
        BESTIE_CONFIG.recipient.nickname = BESTIE_CONFIG.recipient.name;
    }
    if (params.has('from')) {
        BESTIE_CONFIG.sender.name = decodeURIComponent(params.get('from'));
        BESTIE_CONFIG.sender.nickname = BESTIE_CONFIG.sender.name;
    }
    if (params.has('age')) {
        BESTIE_CONFIG.recipient.age = parseInt(params.get('age'), 10) || 21;
    }
    if (params.has('wa')) {
        BESTIE_CONFIG.sender.whatsapp = params.get('wa').replace(/[^0-9]/g, '');
    }
})();
