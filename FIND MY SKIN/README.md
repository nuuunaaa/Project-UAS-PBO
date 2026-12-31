# Rona — Panduan Tipe Kulit dan Skincare

Situs edukasi berbahasa Indonesia untuk mengamati tipe kulit, membaca rutinitas dasar, dan melihat contoh produk yang difilter setelah kuis. Kuis berjalan di browser; jawaban tidak dikirim atau disimpan.

## Menjalankan secara lokal
1. Letakkan folder di `C:\xampp\htdocs\arsip-dokumen\`.
2. Jalankan Apache di XAMPP.
3. Buka http://localhost/arsip-dokumen/

Situs menggunakan satu halaman `index.html`; MySQL maupun PHP tidak diperlukan.

## Deploy ke Vercel
Atur **Root Directory** proyek Vercel menjadi `.` (root repositori), lalu deploy. Halaman dan aset yang sama digunakan untuk lokal maupun Vercel.

## Cara kerja hasil rekomendasi
- Pilih kondisi kulit setelah mencuci wajah dan menunggu 30–60 menit.
- Jawab pertanyaan sensitivitas; hasil memberi rutinitas dasar dan menyaring contoh produk berdasarkan kategori/tekstur.
- Daftar produk dan nomor urut dirujuk dari [artikel My-best tentang skincare untuk kulit kusam](https://id.my-best.com/139519). Artikel sumber membahas kulit kusam; nomor urutnya bukan skor kecocokan tipe kulit. Pengelompokan Rona adalah panduan eksplorasi, bukan klaim medis atau dukungan merek.
- Hasil kuis bersifat edukasi umum, bukan diagnosis. Untuk iritasi yang menetap atau berat, konsultasikan ke dokter kulit.

## Sumber informasi
- [4 cara mengetahui tipe kulit wajah — Alodokter](https://www.alodokter.com/4-cara-mengetahui-tipe-kulit-wajah-yang-mudah-dilakukan)
- [Kenali jenis kulit wajah dan cara merawatnya — Alodokter](https://www.alodokter.com/kenali-jenis-kulit-wajah-dan-cara-merawatnya-di-sini)
- [Panduan memilih tabir surya — Alodokter](https://www.alodokter.com/tabir-surya-sahabat-kulit-putih)
- [10 rekomendasi skincare untuk kulit kusam — My-best](https://id.my-best.com/139519)

## Sintaks yang digunakan
- `<!doctype html>` memilih standar HTML; elemen seperti `<main>`, `<section>`, dan `<form>` memberi struktur dan arti pada konten.
- `const` membuat pengikatan variabel yang tidak dapat ditetapkan ulang; `function` mendefinisikan fungsi.
- `class` membuat cetak biru objek; `constructor` menginisialisasi objek; `new` membuat instans.
- `#nama` adalah properti privat JavaScript. `get` menyediakan akses baca melalui getter.
- `extends` menunjukkan pewarisan kelas; konstruktor induk dijalankan saat objek kelas turunan dibuat.
- `new.target` menunjukkan kelas yang dipakai untuk membuat objek; di sini dipakai agar kelas abstrak tidak dibuat langsung.
- `=>` adalah sintaks fungsi panah; `filter()` memilih anggota array berdasarkan kondisi.
- `document.createElement()` membuat elemen HTML; `textContent` memasukkan teks tanpa menafsirkan string sebagai HTML.

## Empat pilar PBO di `public/js/skin-advisor.js`

| Pilar | Implementasi | Pengertian pada aplikasi |
|---|---|---|
| Enkapsulasi | `SkinProfile` menyimpan `#skinType` dan `#sensitive`; `SkincareProduct` menyimpan `#skinTypes`. | Data internal disembunyikan dan diakses melalui getter atau method seperti `cocokUntuk()`. |
| Abstraksi | `RecommendationStrategy` menetapkan kontrak `recommend()` dan menolak pembuatan objek kelas dasar secara langsung. | Kode pemanggil cukup memakai operasi rekomendasi tanpa bergantung pada rincian strategi. |
| Pewarisan (Inheritance) | `NormalSkinStrategy`, `DrySkinStrategy`, `OilySkinStrategy`, `CombinationSkinStrategy`, dan `SensitiveSkinStrategy` menggunakan `extends RecommendationStrategy`. | Kelas khusus mewarisi kontrak dasar dan menyediakan perilaku untuk tipe kulit masing-masing. |
| Polimorfisme | `createStrategy()` memilih kelas strategi; setiap strategi menyediakan method `recommend(products)` yang sama. | Pemanggil memanggil method yang sama, tetapi objek strategi menentukan hasil sesuai tipe kulit. |

Penjelasan singkat dan penanda pilar juga ditulis sebagai komentar langsung di berkas JavaScript.
