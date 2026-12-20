# Prediksi SAS Genap Biologi XII – Pendamping Akademik

Aplikasi ringan untuk **GitHub Pages**. Berisi 1.000 soal (800 pilihan ganda, 200 isian), 157 gambar JPG, pengacakan soal, timer, skor otomatis, kunci, dan pembahasan. HTML tidak lagi mengandung data/gambar base64 berukuran besar.

## Status
Berkas disiapkan untuk GitHub Pages, **belum dipublikasikan** karena akun GitHub yang tersambung (`jasatesisjogja-cell`) saat pemeriksaan belum memiliki repositori yang bisa ditulis.

## Cara paling sederhana
1. Masuk GitHub menggunakan akun `jasatesisjogja-cell`.
2. Buat repositori **PUBLIC** bernama `sas-genap-biologi-xii` (jangan menyalin ZIP sebagai satu file).
3. Ekstrak ZIP ini di komputer; unggah file `index.html`, `.nojekyll`, `assets/`, `data/`, dan `gambar/` ke ROOT repositori. Jaga struktur folder. File `README.md` dan kode Blogger opsional.
4. Jika Git for Windows tersedia dan repositori masih kosong, alternatif yang lebih praktis adalah menjalankan `UPLOAD_DARI_WINDOWS.bat` dari folder hasil ekstraksi, sehingga 157 gambar tidak perlu diunggah satu per satu. Git mungkin meminta login. Jangan jalankan skrip ini bila repositori target sudah berisi pekerjaan lain.
5. Di repositori, buka `Settings > Pages > Build and deployment`, pilih `Deploy from a branch`, `main` dan `/(root)` lalu Save.
6. Setelah GitHub Pages menerbitkan situs, buka https://jasatesisjogja-cell.github.io/sas-genap-biologi-xii/ dan uji beberapa soal bergambar serta tombol Selesai & Nilai.
7. Salin kode dari `BLOGGER_TOMBOL_SAJA.html` atau `BLOGGER_SEMATAN_RINGAN.html` pada mode HTML halaman Blogger. Jika URL terbit berbeda, ganti semua alamat calon URL tersebut.

**Penting:** kode HTML lama ukuran ~5 MB tidak perlu diunggah ke Blogger lagi. Simpan hanya widget kecil pengarah ke GitHub Pages.

## Isi paket
- `index.html`: halaman utama (kecil)
- `assets/style.css`: desain hijau-emas
- `assets/app.js`: pengacakan, timer, autosave jawaban, penilaian, pembahasan
- `data/bank.json`: 1.000 soal dan seluruh jawabannya
- `gambar/*.jpg`: 157 gambar, diunduh saat soal terkait muncul
- `.nojekyll`: menonaktifkan Jekyll untuk publikasi statis
- `BLOGGER_TOMBOL_SAJA.html`: opsi paling stabil
- `BLOGGER_SEMATAN_RINGAN.html`: opsi iframe dengan alternatif buka layar penuh

## Pengujian lokal
Buka terminal dari folder berisi `index.html`, jalankan `python -m http.server 8000` atau `py -m http.server 8000`, lalu buka `http://localhost:8000/` di browser. Jangan buka `index.html` secara langsung melalui `file://` karena `fetch` akan diblokir oleh keamanan browser.

## Pembatasan
- Soal prediksi adalah latihan orisinal, bukan naskah SAS resmi pemerintah.
- Hanya pemakaian latihan; kunci soal berada di file data sisi-klien, tidak aman untuk ujian resmi dengan kerahasiaan soal.
- Jawaban isian dinilai dengan pencocokan istilah/angka; jawaban bermakna sama yang tidak ada dalam daftar alternatif bisa keliru dinilai.
- Gambar AI realistis dan data grafik simulasi harus ditinjau pendidik sebelum dipakai asesmen resmi.

**Batas unggahan per batch:** GitHub web mendukung hingga 100 file setiap unggahan. Untuk 157 JPG gunakan dua batch atau jalankan skrip Git/GitHub Desktop.
