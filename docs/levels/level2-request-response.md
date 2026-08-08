# Level 2 — Request & Response

Bagaimana browser dan server berkomunikasi? Mereka menggunakan protokol khusus bernama **HTTP** (HyperText Transfer Protocol).

---

## 1. HTTP (HyperText Transfer Protocol)

* **Aturan main:** HTTP adalah seperangkat aturan standar yang digunakan browser (disebut **client**) dan server untuk saling bertukar pesan di internet. Layaknya bahasa resmi yang sama-sama dimengerti kedua pihak.
* **Setiap percakapan HTTP selalu punya 2 bagian:**
  1. **HTTP Request** — pesan yang dikirim browser ke server.
  2. **HTTP Response** — balasan dari server ke browser.
* **Sifat penting:** HTTP adalah protokol *stateless* (tanpa ingatan) — server tidak mengingat percakapan sebelumnya; setiap request dianggap baru. Ibaratnya setiap kali kamu masuk toko, penjaga bertanya lagi "mau beli apa?" meskipun kamu baru saja membeli. Untuk tetap mengingat pengguna, website memakai mekanisme tambahan:
  * **Cookie:** "stiker" kecil yang disimpan browser dan ikut dikirim setiap request (menandai siapa kamu).
  * **Session:** "file catatan" di server yang dihubungkan dengan cookie — tempat server menaruh data login sementara.

## 2. HTTP Request (Permintaan)

Pesan yang dikirimkan browser ke server saat kamu mengetik URL, menekan tombol, atau mengirim formulir.

### Bagian-bagian Request
* **Method (Metode):** Menyatakan *maksud* permintaan.
  * `GET`: Meminta / *mengambil* data atau halaman (contoh: membuka halaman produk).
  * `POST`: Mengirim data baru ke server (contoh: form tambah produk di `php-app/ssr/add-product.php`).
* **URL (Uniform Resource Locator):** Alamat tujuan. Contoh: `http://localhost:8000/ssr/products.php`.
* **Headers:** Informasi tambahan tentang request (browser apa, format data yang bisa diterima, dll).
* **Body (opsional):** Data yang ikut dikirim, biasanya pada `POST`. Karena berupa pesan teks yang dibaca komputer, body berisi "isi surat" yang dikirim browser.

### Contoh Request Nyata di Project Ini
```text
GET /ssr/products.php HTTP/1.1
Host: localhost:8000
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64)
Accept: text/html,application/xhtml+xml
```

## 3. HTTP Response (Jawaban Server)

Balasan yang dikirim server kembali ke browser. Server punya hak menentukan isi balasan — bisa berupa **halaman HTML utuh**, **data JSON**, atau **pesan error**.

### Bagian-bagian Response
* **Status Code:** Angka tiga digit yang menunjukkan hasil proses di server.
* **Headers:** Info tambahan, termasuk `Content-Type` yang menyatakan jenis isi balasan.
* **Body:** Isi sebenarnya (HTML, JSON, atau teks).

### Status Code yang Wajib Dikenal
| Kode | Arti | Contoh Kasus |
|------|------|--------------|
| `200 OK` | Sukses! Halaman/data ditemukan. | Buka `/ssr/products.php` yang normal. |
| `201 Created` | Data baru berhasil dibuat. | `POST` produk baru lewat `/api/products.php`. |
| `400 Bad Request` | Permintaan salah / data tidak lengkap. | `POST` produk tanpa nama di `/api/products.php` (lihat baris `http_response_code(400)`). |
| `401 / 403` | Belum login / tidak punya izin. | Halaman admin saat belum login. |
| `404 Not Found` | Halaman tidak ditemukan (salah ketik URL). | Buka `/ssr/tidak-ada.php`. |
| `500 Internal Server Error` | Server error (bug di kode backend / DB bermasalah). | Database rusak sehingga query gagal. |

> **Tips:** Di Chrome tekan **F12 → Network**, reload halaman, lalu klik request mana pun — kolom **Status** menampilkan status code langsung.

### Contoh Response Nyata di Project Ini
```text
HTTP/1.1 200 OK
Content-Type: text/html; charset=UTF-8

<!DOCTYPE html>
<html>
<body>
    <h1>Daftar Produk</h1>
    ...
</body>
</html>
```
Atau untuk endpoint JSON (`/api/products`):
```text
HTTP/1.1 200 OK
Content-Type: application/json; charset=UTF-8

[
  { "id": 1, "name": "Laptop ASUS VivoBook", "price": 8500000, "stock": 15 }
]
```

## 4. Coba Lihat Sendiri (Real Network)

1. Pastikan PHP Stack (port 8000) dan Node.js Stack (port 3000) berjalan.
2. Buka **http://localhost:3000** → klik tombol **"Simulasikan Request"** di halaman home.
3. Perhatikan simulasi 8 langkah — itu meniru persis alur request yang sebenarnya terjadi.
4. Untuk bukti nyata, buka **F12 → Network**, reload, dan amati request `/simulate-api?wait=12`:
   * Tab **Headers**: lihat request line, method `GET`, dan response status `200`.
   * Tab **Response**: lihat data JSON produk yang dikirim server.
   * Tab **Timing**: lihat waktu tunggu simulasi yang dibuat oleh parameter `wait`.

---

## Ringkasan Alur

```text
Browser ──(HTTP Request)──> Internet ──> Server ──> (proses) ──> Browser <──(HTTP Response)── Server
```

1. Browser menyusun HTTP Request (method + URL + headers).
2. Request dikirim lewat internet.
3. Server menerima, membaca maksud request, lalu memproses (ambil data / simpan data).
4. Server menyusun HTTP Response (status code + headers + body).
5. Browser menerima response dan menampilkannya.

## Pesan untuk PM

Status code adalah "bahasa kesepakatan" antara browser dan server. Ketika developer bilang "error 500" atau "404", kamu langsung tahu:
- **4xx** = masalah di sisi pengguna/permintaan (salah URL, salah data).
- **5xx** = masalah di sisi server (kode rusak, database down).

Ini keterampilan diagnostik pertama sebelum menyalahkan siapa pun.
