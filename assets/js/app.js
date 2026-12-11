const CODE_NOTES = {
  "01": {
    title: "Tugas 01 · Manajemen Aset Multimedia (PHP PDO)",
    summary: "Memvalidasi ekstensi gambar/audio yang diizinkan, membatasi ukuran file maksimal 5 MB, membuat nama file unik dengan uniqid(), lalu menyimpan metadata ke MySQL memakai PDO Prepared Statement.",
    code: `$allowed = ['jpg','jpeg','png','gif','webp','mp3','wav','ogg'];\nif (in_array($fileExt, $allowed) && $fileSize <= 5 * 1024 * 1024) {\n    $newFileName = uniqid('media_', true) . '.' . $fileExt;\n    move_uploaded_file($fileTmpName, 'uploads/' . $newFileName);\n    $stmt = $pdo->prepare("INSERT INTO assets (title, file_name, file_type, file_size) VALUES (?, ?, ?, ?)");\n    $stmt->execute([$title, $newFileName, $fileExt, $fileSize]);\n}`
  },
  "02": {
    title: "Tugas 02 · Network Latency & Server Fingerprinting",
    summary: "Meresolusi IP domain, mengukur round-trip TCP port 80/443 (fsockopen di PHP atau net.createConnection di Node Serverless), dan mengekstrak header Server melalui HTTP HEAD.",
    code: `$startTime = microtime(true);\n$connection = @fsockopen($domain, $port, $errno, $errstr, 2);\n$latency = $connection ? round((microtime(true) - $startTime) * 1000, 2) : -1;\n// Versi Vercel menggunakan /api/scan.js dengan net.createConnection + fetch HEAD`
  },
  "03": {
    title: "Tugas 03 · Random AI Interactive Quiz",
    summary: "Mengambil 10 soal pilihan ganda secara asinkron dari Open Trivia DB API dengan Fetch API, mengacak opsi jawaban dengan Fisher-Yates, dan menyediakan bank soal lokal otomatis saat API rate-limit.",
    code: `const response = await fetch('https://opentdb.com/api.php?amount=10&type=multiple');\nconst data = await response.json();\nconst options = shuffle([...q.incorrect_answers, q.correct_answer]);`
  },
  "04": {
    title: "Tugas 04 · Vision AI Multi-Target Game",
    summary: "Menjalankan model klasifikasi citra MobileNet (TensorFlow.js) langsung di browser, lalu membandingkan label prediksi terhadap target misi aktif yang dikelola state session.",
    code: `model = await mobilenet.load();\nconst predictions = await model.classify(previewImage);\nconst matched = predictions.some(p => p.className.toLowerCase().includes(targetKey));`
  },
  "05": {
    title: "Tugas 05 · AI Voice Flashcard & TTS Generator",
    summary: "Mengambil data biner MP3 dari endpoint Google Translate TTS di sisi server, melakukan encoding Base64 Data URI agar langsung diputar tag <audio> tanpa menulis file disk.",
    code: `$audio_binary = curl_exec($ch);\n$audio_base64 = 'data:audio/mp3;base64,' . base64_encode($audio_binary);\n// Versi Vercel menggunakan /api/tts.js dengan fallback Web Speech API (id-ID)`
  },
  "06": {
    title: "Tugas 06 · Mesin Catur AI (Negamax + Alpha-Beta)",
    summary: "Mesin catur vanilla JavaScript lengkap dengan pembangkitan langkah legal FIDE (rokade, en passant, promosi), evaluasi papan, move ordering, dan pencarian Negamax Alpha-Beta hingga kedalaman 3.",
    code: `function nega(s, d, a, b) {\n  const ms = legal(s);\n  if (!ms.length) return inCheck(s) ? -99999 - d : 0;\n  if (d === 0) return (s.turn === 'w' ? 1 : -1) * evalS(s);\n  for (const m of order(s, ms)) {\n    const v = -nega(apply(s, m), d - 1, -b, -a);\n    if (v >= b) return b; if (v > a) a = v;\n  }\n  return a;\n}`
  },
  "07": {
    title: "Tugas 07 · WebAmp Audio Player & 10-Band Equalizer",
    summary: "Membangun rantai DSP Web Audio API: MediaElementAudioSourceNode dihubungkan ke 10 BiquadFilterNode (60Hz hingga 16kHz), lalu AnalyserNode FFT dirender sebagai spektrum Canvas 2D.",
    code: `const filters = [60,170,310,600,1000,3000,6000,12000,14000,16000].map(freq => {\n  const f = ctx.createBiquadFilter();\n  f.type = 'peaking'; f.frequency.value = freq; f.Q.value = 1.4;\n  return f;\n});`
  },
  "08": {
    title: "Tugas 08 · Snake Neon Arcade (Canvas & Synth)",
    summary: "Permainan Snake berbasis HTML5 Canvas 2D dengan efek partikel, buah bonus berwaktu, D-pad sentuh mobile, dan efek suara prosedural menggunakan OscillatorNode tanpa file MP3 eksternal.",
    code: `const osc = audioCtx.createOscillator();\nconst gain = audioCtx.createGain();\nosc.frequency.setValueAtTime(520, audioCtx.currentTime);\ngain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);`
  },
  "09": {
    title: "Tugas 09 · Teka-Teki Silang (TTS) 25x25 Generator",
    summary: "Algoritma penempatan silang heuristik 25 percobaan yang mencari titik potong huruf valid pada matriks 25x25, mempertahankan konfigurasi dengan jumlah kata terbanyak, dan mendukung navigasi panah/Tab.",
    code: `function can(g, w, r, c, d) {\n  const dr = d, dc = 1 - d, n = w.length;\n  if (r < 0 || c < 0 || r + dr * n > N || c + dc * n > N) return 0;\n  // Memastikan huruf persimpangan cocok dan tidak menempel ilegal di sisi\n}`
  },
  "10": {
    title: "Tugas 10 · Tetris Klasik (7-Bag & Wall-Kick)",
    summary: "Implementasi Tetris Canvas 2D menggunakan 7-Bag Fisher-Yates randomizer, rotasi matriks 90 derajat dengan daftar wall-kick offset, proyeksi Ghost Piece, dan animasi line-clear berbasis deltaTime.",
    code: `function rotateMatrix(matrix) {\n  const N = matrix.length;\n  const rotated = Array.from({ length: N }, () => Array(N).fill(0));\n  for (let r = 0; r < N; r++)\n    for (let c = 0; c < N; c++) rotated[c][N - 1 - r] = matrix[r][c];\n  return rotated;\n}`
  },
  "11": {
    title: "Tugas 11 · CRUD Database & Upload Multimedia (MySQLi)",
    summary: "8 file PHP terpisah (db, upload, upload_process, list, edit, edit_process, delete, Kode Database.txt) untuk mengelola gambar, video, dan audio beserta sinkronisasi unlink() file fisik saat edit/hapus.",
    code: `if (move_uploaded_file($_FILES["file"]["tmp_name"], $targetFilePath)) {\n  if (file_exists($oldFile)) unlink($oldFile);\n  $sql = "UPDATE multimedia SET title='$title', description='$description', file_path='$targetFilePath', file_type='$fileType' WHERE id=$id";\n}`
  }
};

const menuBtn = document.getElementById("menu-toggle");
const drawer = document.getElementById("nav-drawer");

if (menuBtn && drawer) {
  menuBtn.addEventListener("click", () => {
    const isOpen = drawer.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      drawer.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// Category Filter
const filterBtns = document.querySelectorAll(".filter-btn");
const workCards = document.querySelectorAll(".work-card");
const filterStatus = document.getElementById("filter-status");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const cat = btn.dataset.filter;
    filterBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });

    let visibleCount = 0;
    workCards.forEach((card) => {
      const match = cat === "all" || card.dataset.category === cat;
      card.classList.toggle("hidden", !match);
      if (match) visibleCount++;
    });

    if (filterStatus) {
      filterStatus.textContent = "Menampilkan " + visibleCount + " dari 11 tugas praktikum.";
    }
  });
});

// Pillar Tabs in Course Summary
const pillarTabs = document.querySelectorAll(".pillar-tab");
const pillarPanels = document.querySelectorAll(".pillar-panel");

pillarTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const targetId = tab.dataset.pillar;
    pillarTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    pillarPanels.forEach((panel) => {
      panel.classList.toggle("hidden", panel.id !== targetId);
    });
  });
});

// Accessible Modal Helpers (Code Note & UI Lightbox)
const codeModal = document.getElementById("code-modal");
const codeModalTitle = document.getElementById("code-modal-title");
const codeModalSummary = document.getElementById("code-modal-summary");
const codeModalPre = document.getElementById("code-modal-pre");
const codeModalClose = document.getElementById("code-modal-close");

const lightboxModal = document.getElementById("lightbox-modal");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = document.getElementById("lightbox-close");
const openLightboxTriggers = document.querySelectorAll("[data-open-lightbox]");

const UI_SCREENS = {
  timeline: {
    src: "assets/img/ui-timeline-komputer-ai.png",
    download: "UI_Timeline_Sejarah_Komputer_AI.png",
    title: "Layar 1 · UI Horizontal Timeline: Sejarah Komputer & Kecerdasan Buatan (4K)",
    alt: "Desain UI Horizontal Timeline Sejarah Perkembangan Komputer dan Kecerdasan Buatan bergaya editorial museum terang dari tahun 1837 hingga 2024",
    caption: "Layar 1 dari 3 (3840 x 2160 PNG). Halaman utama dengan jalur kronologi berkelok dari kiri ke kanan, 6 kartu arsip vektor, tombol geser kanan, dan scrubber era di bagian bawah."
  },
  galeri: {
    src: "assets/img/ui-timeline-galeri.png",
    download: "UI_Timeline_Halaman_Galeri_Era.png",
    title: "Layar 2 · Halaman Galeri & Eksplorasi Era (4K)",
    alt: "Desain UI halaman Galeri Arsip dan Eksplorasi Era menampilkan 8 kartu tonggak sejarah komputasi, filter era, pencarian, dan grafik distribusi koleksi",
    caption: "Layar 2 dari 3 (3840 x 2160 PNG). Halaman Galeri dengan filter 4 era, kolom pencarian tokoh/penemuan, grid pameran 8 arsip lengkap (termasuk Mesin Turing 1936 dan IBM PC 1981), serta bar distribusi koleksi."
  },
  detail: {
    src: "assets/img/ui-timeline-detail.png",
    download: "UI_Timeline_Halaman_Detail_Arsip.png",
    title: "Layar 3 · Halaman Detail Arsip: Deep Learning & AI Generatif (4K)",
    alt: "Desain UI halaman Detail Arsip Deep Learning dan AI Generatif dengan diagram aliran Transformer, metadata kurasi, sub-linimasa mikro 2012 hingga 2024, dan navigasi antar arsip",
    caption: "Layar 3 dari 3 (3840 x 2160 PNG). Halaman baca mendalam saat kartu arsip diklik, memuat diagram arsitektur Transformer, metadata kurasi, sub-linimasa mikro 2012 hingga 2024, dan navigasi arsip sebelumnya/berikutnya."
  }
};

const exhibitionImg = document.getElementById("exhibition-img");
const exhibitionCaption = document.getElementById("exhibition-caption-text");
const exhibitionDownload = document.getElementById("exhibition-download");
const uiScreenTabs = document.querySelectorAll(".ui-screen-tab");

uiScreenTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const key = tab.dataset.uiScreen;
    const item = UI_SCREENS[key];
    if (!item) return;

    uiScreenTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });

    if (exhibitionImg) {
      exhibitionImg.src = item.src;
      exhibitionImg.alt = item.alt;
    }
    if (exhibitionCaption) exhibitionCaption.textContent = item.caption;
    if (exhibitionDownload) {
      exhibitionDownload.href = item.src;
      exhibitionDownload.setAttribute("download", item.download);
    }
    if (lightboxImg) {
      lightboxImg.src = item.src;
      lightboxImg.alt = item.alt;
    }
    if (lightboxTitle) lightboxTitle.textContent = item.title;
  });
});

let lastFocusedTrigger = null;

function openDialog(backdropEl, focusEl, triggerEl) {
  lastFocusedTrigger = triggerEl || document.activeElement;
  backdropEl.classList.add("open");
  backdropEl.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  if (focusEl) focusEl.focus();
}

function closeAllDialogs() {
  [codeModal, lightboxModal].forEach((el) => {
    if (el && el.classList.contains("open")) {
      el.classList.remove("open");
      el.setAttribute("aria-hidden", "true");
    }
  });
  document.body.style.overflow = "";
  if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
    lastFocusedTrigger.focus();
    lastFocusedTrigger = null;
  }
}

document.querySelectorAll("[data-code-id]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const note = CODE_NOTES[btn.dataset.codeId];
    if (!note || !codeModal) return;
    codeModalTitle.textContent = note.title;
    codeModalSummary.textContent = note.summary;
    codeModalPre.textContent = note.code;
    openDialog(codeModal, codeModalClose, btn);
  });
});

openLightboxTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    if (lightboxModal) openDialog(lightboxModal, lightboxClose, trigger);
  });
});

if (codeModalClose) codeModalClose.addEventListener("click", closeAllDialogs);
if (lightboxClose) lightboxClose.addEventListener("click", closeAllDialogs);

[codeModal, lightboxModal].forEach((backdrop) => {
  if (!backdrop) return;
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeAllDialogs();
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (drawer && drawer.classList.contains("open")) {
      drawer.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.focus();
    }
    closeAllDialogs();
  }
});
