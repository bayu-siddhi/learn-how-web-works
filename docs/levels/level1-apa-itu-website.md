# Level 1 — Apa itu Website?

Pelajaran pertama ini membahas komponen dasar yang membuat internet dan website bekerja, dimulai dari yang paling kamu kenal: browser.

---

## 1. Browser

* **Apa itu:** Browser adalah program aplikasi di komputer atau HP milikmu (Google Chrome, Mozilla Firefox, Safari, Microsoft Edge).
* **Perannya:** Browser adalah "penonton" dan "penyampai pesan" di sisi kamu. Tugasnya:
  1. **Meminta** halaman web ke server ketika kamu mengetik URL.
  2. **Menerima** kode HTML, CSS, dan JavaScript dari server.
  3. **Menerjemahkan** kode tersebut menjadi tampilan yang nyaman dibaca dan diklik.
* **Dalam project ini:** Browser menerima tampilan dari server PHP (port 8000) maupun Node.js (port 3000). **Port** adalah "pintu masuk" bernomor pada komputer — port berbeda membuat dua server bisa berjalan bersamaan di satu komputer tanpa saling tabrakan. Buka `http://localhost:3000` dan buka *Developer Tools* (F12) — kamu bisa melihat semua request yang dikirim browser lewat tab **Network**.

## 2. Website (Web Page)

* **Apa itu:** Kumpulan halaman digital berisi teks, gambar, video, dan tombol interaktif yang disimpan di server.
* **Tiga bahan penyusun website:**
  * **HTML (HyperText Markup Language):** Kerangka/struktur halaman (judul, paragraf, tombol). Contohnya bisa kamu lihat di `php-app/ssr/products.php` dan `node-app/home/index.html`.
  * **CSS (Cascading Style Sheets):** Hiasan — warna, ukuran, tata letak agar tampilan cantik. Perhatikan blok `<style>` di `node-app/csr/index.html`.
  * **JavaScript:** "Otak" di sisi browser — membuat halaman interaktif (klik, animasi, pengambilan data). Contoh di `php-app/csr/app.js` dan `node-app/csr/app.js`.
* **Perannya:** Sebagai media penyampai informasi dan sarana interaksi pengguna dengan layanan digital.

## 3. Server (Web Server)

* **Apa itu:** Komputer khusus yang sangat kuat, menyala terus 24 jam sehari dan 7 hari seminggu, serta terhubung ke internet.
* **Perannya:**
  * Menyimpan seluruh file website (HTML, CSS, gambar, skrip backend).
  * Mendengarkan permintaan (**request**) dari browser di seluruh dunia.
  * Menyiapkan jawaban (**response**) berupa halaman atau data.
* **Dalam project ini:**
  * PHP Stack dijalankan lewat perintah `php -S localhost:8000 -t php-app` (server PHP bawaan).
  * Node.js Stack dijalankan lewat `node node-app/server.js` (server HTTP native Node.js).

## 4. Internet

* **Apa itu:** Jaringan global raksasa yang menghubungkan miliaran komputer dan server di dunia.
* **Perannya:** Sebagai "jalan raya" atau kurir yang mengantarkan pesan/request dari browser ke server dan sebaliknya.
* **Analoginya:** Browser adalah kamu yang memesan makanan lewat telepon, internet adalah operator telepon yang menyambungkan panggilanmu, dan server adalah restoran yang menyiapkan pesanan.

---

## Bagaimana Keempatnya Bekerja Sama?

```text
    Kamu (Browser) ────> Internet ────> Server ────> Database
      │                                                 │
      └─────────────── Tampilan Website <───────────────┘
```

Saat kamu mengetik URL dan menekan Enter, perjalanan ini terjadi dalam hitungan milidetik. Bagaimana pesan itu berbentuk dan dibalas dijelaskan di **Level 2**.

---

## Latihan Praktik

1. Buka `http://localhost:3000` di Chrome.
2. Tekan **F12** → tab **Elements**. Perhatikan bahwa yang kamu lihat adalah HTML yang dikirim server.
3. Tekan **F12** → tab **Network** → reload halaman (Ctrl+R). Daftar request yang muncul adalah bukti nyata komunikasi browser ↔ server.
4. Coba matikan server (`Ctrl+C` di terminal), lalu refresh. Perhatikan halaman tidak bisa dimuat — itu menunjukkan website butuh server.

## Pesan untuk PM

Ketika pengguna lapor "website tidak bisa dibuka", cek dulu di lapisan mana masalahnya:
- **Browser:** cache bermasalah? coba buka mode incognito / browser lain.
- **Internet:** jaringan user yang bermasalah, bukan website.
- **Server:** server mati/overload, atau kode error.
- **Database:** server hidup tapi data gagal diambil.

Menentukan lapisan masalah sejak awal akan menghemat waktu tim.
