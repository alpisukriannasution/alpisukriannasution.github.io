# Alpi Sukrian Nasution

Situs pribadi Alpi Sukrian Nasution, Digital Literacy Educator: profil, layanan administratif, Seri Literasi Dasar, tutorial teknologi.

Situs langsung: <https://alpisukriannasution.github.io/>

## Teknologi

Situs statis murni: HTML, CSS, dan JavaScript tanpa framework, tanpa proses build, dan tanpa dependensi eksternal. Font Poppins dilayani dari repositori ini. Konten halaman dirender oleh `assets/app.js`, dan navigasinya memakai hash (`#profil`, `#layanan`, dan seterusnya).

## Struktur

```text
index.html               halaman utama, metadata SEO, dan data terstruktur
404.html                 halaman galat
assets/style.css         seluruh gaya, termasuk mode terang dan gelap
assets/app.js            data dan logika (halaman, layanan)
assets/fonts/            Poppins 400, 500, 600 (latin, latin-ext)
assets/icons/            ikon halaman
assets/img/              foto profil
favicon.*, icon-*.png    ikon situs, PWA, dan layar utama iOS
site.webmanifest         manifest situs
sitemap.xml, robots.txt  berkas untuk mesin pencari
googlef*.html            berkas verifikasi Google Search Console
```

## Menjalankan secara lokal

```bash
python3 -m http.server 8000
```

Lalu buka <http://localhost:8000/>. Situs harus dilayani dari akar domain karena tautan ikon dan manifest memakai jalur absolut.

## Mengubah konten

Data katalog dan halaman ada di `assets/app.js`:

| Konstanta       | Isi                               |
| --------------- | --------------------------------- |
| `PAGES`         | Menu, ikon, dan judul halaman     |
| `DATA.services` | Kategori dan layanan              |
| `DATA.books`    | Daftar bidang pada halaman Produk |
| `DATA.topics`   | Daftar topik pada halaman Edukasi |

Setiap layanan memiliki `name`, `price`, dan `desc`. Bidang opsional: `unit` (misalnya `/hal`) dan `was` (harga normal yang dicoret). Layanan dengan beberapa harga memakai `options`, berupa daftar pasangan `[keterangan, harga]`, sebagai pengganti `price` dan `desc`.

Profil, pengalaman, pendidikan, dan keahlian ditulis langsung di `index.html`. Setelah mengubah konten, perbarui `lastmod` di `sitemap.xml`.

## Palet warna

Mode gelap memakai token berikut, yang didefinisikan sebagai variabel CSS di `assets/style.css`.

| Token      | Warna     | Fungsi          |
| ---------- | --------- | --------------- |
| `--bg`     | `#14161B` | Kanvas          |
| `--panel`  | `#1E222A` | Panel dan kartu |
| `--line`   | `#2D313B` | Garis           |
| `--ink`    | `#ECEDF1` | Teks utama      |
| `--sub`    | `#B3B6C0` | Teks sekunder   |
| `--mute`   | `#8F93A0` | Teks redup      |
| `--accent` | `#AEB5E0` | Aksen           |
| `--chip`   | `#2A2E3D` | Chip dan hover  |

## Publikasi

Situs dipublikasikan lewat GitHub Pages dari repositori `alpisukriannasution.github.io`. Setiap perubahan yang didorong ke cabang yang dipublikasikan langsung tayang.
