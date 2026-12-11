# Aturan Pembuatan dan Pemasangan Tema Blog PLUITS

Dokumen ini adalah kontrak wajib antara repository tema, Blog Studio, dan halaman blog terbitan. Setiap tema baru maupun revisi tema yang ada harus mengikuti aturan ini.

## 1. Satu sumber implementasi
- Setiap tema memiliki satu renderer utama di `themes/<theme-slug>/index.js`.
- Preview tema dan blog terbitan wajib memanggil renderer yang sama melalui `themes/registry.js`.
- Jangan membuat markup/renderer kedua khusus preview atau khusus publikasi.
- Perubahan desain tema di repository harus otomatis berlaku pada semua blog yang memakai ID tema tersebut setelah aplikasi diperbarui.

## 2. Registrasi tema
Setiap tema didaftarkan di `themes/registry.js` dengan ID stabil, nama tampilan, deskripsi, gambar preview, renderer, dan schema pengaturan tema.
- ID tema adalah identitas penyimpanan; jangan mengganti ID hanya karena nama folder atau nama tampilannya berubah.
- Nama tampilan adalah nama yang terlihat pengguna. Untuk tema ini gunakan **PLUITS Diary**.
- Slug folder lama `diary-fluids` dipertahankan untuk kompatibilitas internal; jangan tampilkan kata “Fluids” di UI.

## 3. Kontrak renderer
Renderer tema menerima konteks bersama:
- `root`: elemen target.
- `blogProfile`: identitas blog dan pemilik.
- `published`: artikel yang sudah dipublikasikan.
- `layoutConfig`: pengaturan tampilan khusus tema untuk akun blog tersebut.
- helper bersama seperti `escapeHtml`, `formatDate`, `routeHref`, dan `renderArticleBody`.

Renderer harus membaca `layoutConfig` untuk bagian yang memang dapat dikustomisasi dan menyediakan nilai default yang aman jika belum ada pengaturan. Semua teks dinamis harus di-escape; URL gambar harus divalidasi/di-escape sebelum dimasukkan ke markup.

## 4. Kontrak Tata Letak
Tata Letak bukan pilihan Grid/Daftar universal. Registry/schema tema menentukan bagian dan kontrol yang ditampilkan.
Untuk PLUITS Diary, panel Tata Letak sekurang-kurangnya mengatur:
- Profil: nama tampilan, foto profil, deskripsi.
- Hero/latar: gambar utama.
- Unggulan: pilihan artikel yang tampil di carousel.
- Footer: deskripsi dan konten footer.
- Bagian lain hanya ditambahkan jika renderer PLUITS Diary benar-benar mendukungnya.

Kontrol harus mengedit konfigurasi yang dikonsumsi renderer yang sama, bukan menyimpan pengaturan dekoratif yang tidak berpengaruh pada halaman terbitan.

## 5. Penyimpanan dan isolasi
- Simpan konfigurasi berdasarkan pasangan `blog.id + templateId`, bukan hanya nama tema.
- Format key lokal saat ini: `pluits:blog-theme-settings:<blogId>:<templateId>`.
- Simpan juga salinan konfigurasi di objek blog pada `pluits:blogs:v1` agar data blog dan publikasi membaca konfigurasi yang sama.
- Saat tema diganti, jangan menimpa konfigurasi tema sebelumnya. Saat kembali ke tema lama, pengaturannya harus dipulihkan.
- Konten artikel, profil pemilik, dan konfigurasi desain tema adalah data berbeda; jangan mencampurnya.

## 6. Sinkronisasi alur
- Blog Studio mengedit konfigurasi tema aktif.
- Preview tema menggunakan renderer yang sama dengan konfigurasi contoh.
- Blog terbitan membaca `templateId`, konfigurasi tema untuk blog tersebut, profil, dan artikel publikasi, lalu meneruskannya ke renderer.
- Setiap kontrol Tata Letak harus punya efek nyata pada halaman terbitan.
- Uji simpan, muat ulang, buka blog publik, dan kembali ke Studio sebelum menyatakan fitur selesai.

## 7. Checklist wajib sebelum tema dipasang
1. Tema terdaftar dengan ID stabil dan nama tampilan yang benar.
2. Preview dan publikasi memakai renderer yang sama.
3. Schema/daftar kontrol sesuai kemampuan renderer.
4. Konfigurasi tersimpan per blog dan per ID tema.
5. Ganti tema tidak menghapus konfigurasi tema lain.
6. Semua kontrol diuji pada tampilan mobile dan desktop.
7. Tidak ada teks teknis, nama slug internal, atau label demo yang bocor ke UI.
8. Build dan GitHub Pages deployment berhasil diverifikasi.
