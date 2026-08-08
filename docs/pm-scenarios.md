# Skenario Nyata IT Project Manager vs Developer

Dalam pekerjaan sehari-hari, seorang Project Manager (PM) seringkali dihadapkan pada istilah-istilah dari developer. Memahami konsep di balik istilah tersebut sangat krusial untuk kesuksesan project.

Berikut adalah **6 skenario percakapan nyata** dan penjelasan konsepnya.

---

### Skenario 1: "API Endpoint Sedang Down"
* **Percakapan:**
  * *Developer:* "Pak/Bu PM, endpoint `/api/products` sedang return status code 500. Frontend kita tidak bisa render data produk."
* **Apa artinya bagimu:**
  * File frontend (HTML, CSS, JS) berhasil dimuat dengan baik di browser pengguna.
  * Namun, saat browser mencoba meminta data produk melalui API (CSR fetch), server backend mengalami crash/error internal (500) saat mengambil data ke database.
  * Ini masalah **server/backend**, bukan masalah tampilan. Halaman tampilannya mungkin utuh, tapi isi datanya kosong.
* **Solusi/Tindakan PM:**
  * Minta tim backend memeriksa **log error** di server backend untuk mendeteksi baris kode yang menyebabkan crash.
  * Siapkan komunikasi ke stakeholder: "halaman terlihat normal, tetapi data belum bisa dimuat; sedang diperbaiki tim backend".
  * Cek apakah database masih hidup — sering kali 500 berakar dari database yang gagal diakses.

---

### Skenario 2: "Koneksi Database Timeout"
* **Percakapan:**
  * *Developer:* "Koneksi database kita timeout. Halaman produk SSR tidak bisa terbuka sama sekali."
* **Apa artinya bagimu:**
  * Server backend aktif, tetapi gagal terhubung ke database server dalam batas waktu tertentu (timeout).
  * Karena memakai pola **SSR**, jika server gagal terhubung ke database, server tidak bisa merakit HTML produk — akibatnya **halaman tampil putih kosong / error total**, bukan hanya data kosong.
  * Ini perbedaan gejala kunci dengan Situasi 1: SSR yang gagal akses DB = halaman mati total; CSR yang gagal akses DB = halaman tampil tapi kosong.
* **Solusi/Tindakan PM:**
  * Pastikan server database menyala dan dapat diakses.
  * Alokasikan waktu/budget jika infrastruktur database memerlukan upgrade spesifikasi.
  * Pertimbangkan menambah mekanisme *retry* atau *fallback* agar kegagalan tidak langsung mematikan seluruh halaman.

---

### Skenario 3: "Query Database Lambat"
* **Percakapan:**
  * *Developer:* "Website kita lambat saat dimuat karena query SQL di tabel produk belum di-index."
* **Apa artinya bagimu:**
  * Database berjalan normal, tetapi sistem pencarian datanya lambat karena tidak memiliki **indeks pencarian** (seperti indeks buku di perpustakaan).
  * Tanpa indeks, database harus membaca **semua baris** satu per satu untuk menemukan data. Makin banyak data, makin lambat.
* **Solusi/Tindakan PM:**
  * Berikan waktu bagi developer untuk melakukan **optimasi database (indexing)** agar pencarian data instan kembali.
  * Catat baseline performa sebelum & sesudah agar bisa menunjukkan perbaikan nyata ke stakeholder.
  * Pelajari apakah lambat di query atau di hal lain (jaringan, render). Cek bersama tim menggunakan tab **Network/Timing** di browser.

---

### Skenario 4: "Memilih SSR vs CSR untuk Fitur Baru"
* **Pertanyaan PM:** "Kita mau bikin landing page promosi dan juga dashboard internal admin. Pendekatan mana yang cocok?"
* **Rekomendasi Arsitektur:**
  1. **Landing Page Promosi (Gunakan SSR):**
     * *Alasan:* Sangat butuh **SEO** (Google Search Engine) agar promosi mudah dicari calon pembeli di Google. Halaman awal juga harus langsung tampil instan.
     * *Contoh di project ini:* `php-app/ssr/products.php` — HTML lengkap dikirim server.
  2. **Dashboard Internal Admin (Gunakan CSR):**
     * *Alasan:* Tidak butuh SEO karena halaman privat di balik login. Admin butuh interaksi sangat cepat, responsif, dan dinamis saat mengklik berbagai tab/filter **tanpa reload halaman**.
     * *Contoh di project ini:* `node-app/csr/` — data diambil via `/api/products`.
* **Catatan tambahan:** Jika butuh keduanya (SEO + interaktif), gunakan **Hybrid** — seperti `php-app/hybrid/index.php`.

---

### Skenario 5: "Perlu Bikin API untuk Aplikasi Mobile"
* **Percakapan:**
  * *PM:* "Kita mau bikin aplikasi mobile. Backend yang ada bisa dipakai?"
  * *Developer:* "Bisa, selama kita punya API. Frontend mobile tinggal memanggil endpoint yang sama dengan website."
* **Apa artinya bagimu:**
  * **API memisahkan data dari tampilan.** Website (HTML) dan aplikasi mobile sama-sama memakai API JSON yang sama — tampilan beda, data satu sumber.
  * Ini keuntungan besar: tim tidak perlu membuat backend dua kali. Satu API melayani website + mobile + integrasi pihak ketiga.
* **Solusi/Tindakan PM:**
  * Pastikan API didokumentasikan (endpoint, data yang diterima/dikirim) agar developer mobile mandiri.
  * Jadwalkan kerja backend untuk menyelesaikan API **lebih dulu** (sebelum frontend mobile) — banyak tim memakai API sebagai "kontrak" yang disepakati di awal.

---

### Skenario 6: "Perlu Pindah Hosting / Server"
* **Percakapan:**
  * *PM:* "Kita mau pindah server biar lebih cepat. Pengguna akan downtime lama?"
  * *Developer:* "Tidak perlu lama. Domain tetap sama, kita tinggal pindahkan project dan update DNS."
* **Apa artinya bagimu:**
  * **DNS** memisahkan nama domain dari lokasi fisik server. Selama domain tetap, pindah IP server cukup dilakukan dengan mengganti *record* DNS.
  * Proses DNS baru tersebar ke seluruh dunia butuh waktu (propagasi) — biasanya beberapa jam, kadang ada jeda akses singkat.
  * Pindah server adalah pekerjaan rutin, bukan perubahan besar bagi pengguna — **asal persiapan data & backup rapi**.
* **Solusi/Tindakan PM:**
  * Minta developer menyiapkan **backup database dan file** sebelum pindah.
  * Atur jadwal pindah di waktu sepi (malam / hari libur) untuk meminimalkan dampak.
  * Beri tahu stakeholder bahwa downtime maksimal beberapa jam, dan sediakan halaman "maintenance" agar tidak terlihat error.

---

## Tips Menguasai Bahasa Developer

1. **Jangan malu bertanya** — tanyakan arti istilah yang belum kamu kenal (gunakan kamus di `docs/glossary.md`).
2. **Minta developer "menerjemahkan"** — minta penjelasan dalam istilah bisnis, bukan jargon teknis.
3. **Kaitkan dengan dampak** — tanyakan: "Jadi dampaknya ke pengguna apa?" setiap kali developer melaporkan masalah.
4. **Gunakan angka** — minta estimasi dampak (berapa lama, berapa pengguna terdampak) agar laporan ke stakeholder lebih jelas.
5. **Selalu minta bukti** — screenshot error, log, atau data performa — sehingga diskusi berbasis fakta, bukan asumsi.
