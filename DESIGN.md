# Design Direction: Arsip Karya Multimedia, Muhammad Adhitya Ramadhan

Dial: ENERGY 2 / RHYTHM 3 / MOTION 1

## Five-Line Direction (unslop)

- **Product:** Portofolio web akademik milik Muhammad Adhitya Ramadhan (NIM 2390343073, Teknologi Rekayasa Multimedia, Politeknik Negeri Media Kreatif) yang menghimpun seluruh 11 tugas praktikum dan 1 karya desain UI mata kuliah Jaringan Cerdas Multimedia bersama kesimpulan analisis kode perkuliahan.
- **Character:** Tenang, terkurasi, hangat.
- **World:** Katalog pameran cetak dan studio kerja kertas hangat dengan tinta arang, bukan dasbor neon gelap.
- **Moments:** Panggung sorotan interaktif untuk 2 karya unggulan (Catur AI dan Tetris Klasik) serta bingkai pameran 4K untuk karya Desain UI Horizontal Timeline yang bisa diperbesar langsung.
- **Signature:** Nomor indeks arsip monospace sejajar (`01` sampai `12`) yang mengikat setiap karya dari hero, katalog tugas, hingga tabel kesimpulan pertemuan.

## Color System (Warm Light, Verified WCAG AA)

- Page background (`--bg-page`): `#F7F4EE`
- Card surface (`--bg-card`): `#FDFBF7`
- Raised / active surface (`--bg-raised`): `#EFE9DF`
- Hairline divider (`--border-subtle`): `rgba(31, 27, 22, 0.12)`
- Interactive border (`--border-control`): `#857B6E` (3.78:1 against `#F7F4EE`, passes WCAG 1.4.11)
- Primary ink (`--ink-primary`): `#1F1B16` (15.60:1 on page)
- Secondary ink (`--ink-secondary`): `#564E44` (7.45:1 on page)
- Muted ink (`--ink-muted`): `#635B50` (6.09:1 on page, 6.47:1 on card)
- Single deliberate accent (`--accent`): `#B54024` (5.14:1 ink on page, 5.64:1 white text on accent fill)
- Accent hover (`--accent-hover`): `#96341C`
- Semantic positive (`--status-ok`): `#166534` (6.50:1 on page)
- Semantic negative (`--status-err`): `#B91C1C` (5.89:1 on page)

## Typography

- Display headlines (`h1`, `h2`): `Newsreader`, Georgia, serif (weight 400 to 500, sentence case, no italics for emphasis, tight tracking `-0.02em` only at 40px+).
- Interface & body text: `Instrument Sans`, system-ui, sans-serif (weight 400 to 500, 600 only on active tab or table headers).
- Catalog numbers, dates, code excerpts, and stack metadata: `IBM Plex Mono`, Consolas, monospace (`font-variant-numeric: tabular-nums`, weight 400).
- Reason: Pairing an editorial book serif for large titles with a clean humanist sans and tabular mono evokes a printed museum catalog while remaining legible on desktop and mobile screens for long reading.

## Layout & Section Rhythm (RHYTHM 3)

1. **Header:** Quiet single-row navigation bar (wordmark `M. Adhitya R.`, 4 real anchor links, 1 GitHub link, collapsing to a labeled `Menu` button on mobile).
2. **Hero (Asymmetric Split):** Left column holds student identity, plain headline, concise human bio, and two actions (primary `Buka daftar tugas` + quiet secondary `Baca kesimpulan materi`). Right column holds a structured live index preview panel of the 12 course works with direct quick-launch links.
3. **Karya Unggulan (2-Column Asymmetric Spotlight):** Larger primary spotlight for Catur AI (Negamax) alongside Tetris Klasik (7-Bag), breaking the uniformity before the main catalog.
4. **Katalog 11 Tugas Praktikum (Filterable Editorial Index):** Real category filters (`Semua`, `Game & AI`, `Multimedia & Audio`, `Jaringan & Database`) reflowing cleanly across 3 states (1 column on phone, 2 columns on tablet, 3 columns on desktop).
5. **Pameran Desain UI (Full-Width Exhibition Frame):** Dedicated band for the 4K `UI Horizontal Timeline Sejarah Komputer & AI` image with click-to-zoom lightbox (Escape-closable) and download link.
6. **Kesimpulan Materi & Bedah Kode (2-Part Academic Section):** Chronological overview table of Meetings 1 to 11, interactive tabbed code-architecture breakdown across 5 technical pillars using real code from the assignments, and natural closing synthesis.
7. **Footer:** Compact 2-column academic credit and real GitHub link.

## Radii, Elevation & Motion (MOTION 1)

- Radii: small tags/keycaps `4px`, buttons/inputs `8px`, cards `12px`, modal/stage panels `16px`. Nested radius strictly obeys `inner = outer - padding`.
- Elevation: flat hairline borders on resting cards; subtle neutral shadow (`0 8px 24px rgba(31, 27, 22, 0.08)`) reserved solely for floating modal/lightbox and mobile drawer.
- Motion: single curve `cubic-bezier(0.22, 1, 0.36, 1)`, durations `140ms` for hover/press/tab feedback and `220ms` for dialog open. No looping animations, no `transition-all`, full `prefers-reduced-motion` support.
