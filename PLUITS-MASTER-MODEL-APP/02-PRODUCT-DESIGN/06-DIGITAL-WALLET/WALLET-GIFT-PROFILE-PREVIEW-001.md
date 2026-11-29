# WALLET-GIFT-PROFILE-PREVIEW-001 — Profil Koin, Gift & Dompet Digital

Status: **IN-DESIGN / FRONTEND INTERACTION PROTOTYPE**
Owner: Digital Wallet Product Design, consumed by Social Media Profile
Runtime: `src/features/social/profile-wallet-preview.js`, `src/features/social/social-pages.js`, and `src/features/social/social-pages.css`

## Tujuan
Menampilkan modul Koin pada profil pemilik akun, tepat setelah identitas profil dan sebelum tab Feed/Reels/Trips/Blog. Tahap ini memvalidasi hierarki informasi dan alur Top Up sebelum backend dan pembayaran tersedia.

## Aturan visibilitas profil
- Modul Koin dan pintasan Dompet Digital hanya tampil pada halaman profil pribadi (termasuk mode penyiapan profil pribadi saat backend belum terhubung).
- Saat profil dilihat pengguna lain, modul saldo Koin, riwayat transaksi, dan Dompet Digital tidak ditampilkan.
- Profil pengguna lain hanya menampilkan identitas/foto profil dan tab konten yang memang publik; pemanggil halaman profil pengguna lain wajib mengirim `isOwnProfile: false`.
- Frontend visibility bukan pengganti otorisasi backend. Endpoint saldo dan ledger kelak wajib memverifikasi pemilik akun di server.

## Komposisi modul profil pribadi
- Kartu **Koin PLUITS** berada di bawah identitas profil dan sebelum tab Feed/Reels/Trips/Blog.
- Saldo ditampilkan sebagai **Saldo Koin**.
- Kurs pratinjau mengikuti arahan founder: **1 Koin = Rp1.000** (contoh: Rp100.000 = 100 Koin).
- Aksi: **Top Up Koin** dan **Riwayat**.
- Kartu **Dompet Digital** ditampilkan terpisah sebagai akses terkunci dengan ikon gembok dan keterangan bahwa fitur belum dibuka.
- Tidak menampilkan saldo Dompet Digital, transfer, atau pembayaran karena fitur belum aktif.

## Alur Top Up pratinjau
1. Pengguna membuka Top Up Koin.
2. Dialog menampilkan paket 10, 25, 50, 100, dan 500 Koin.
3. Harga pratinjau dihitung konsisten Rp1.000 per Koin.
4. Pengguna memilih paket; ringkasan rupiah berubah.
5. Metode pembayaran ditampilkan sebagai belum tersedia.
6. Tombol simulasi menambahkan Koin uji hanya pada state halaman saat ini.
7. Saldo dan riwayat simulasi diperbarui; tidak ada request jaringan, penyimpanan permanen, transaksi pembayaran, atau penagihan.
8. Saldo awal pratinjau adalah 0 Koin; tidak ada saldo pengguna yang direkayasa atau diimpor.

## Batas Gift dan Dompet Digital
- Koin adalah unit virtual untuk membeli/mengirim Gift; harga katalog Gift dan formula Diamond/Reward kreator ditetapkan pada spesifikasi Gift terpisah.
- Modul profil ini belum mengirim Gift, membagikan Diamond, atau menjanjikan pencairan.
- Dompet Digital adalah modul terpisah dan tetap terkunci pada tahap ini; jangan menyamakan Koin dengan saldo dompet digital.
- Paket dan kurs ini adalah acuan pratinjau UI berdasarkan arahan founder, bukan integrasi pembayaran aktif atau pernyataan status legal stored value.

## Kriteria penerimaan
- Modul Koin hanya tampil pada profil pemilik akun.
- Profil yang dilihat pengguna lain tidak membocorkan saldo/riwayat atau pintasan Dompet Digital.
- Kartu Koin berada tepat sebelum tab konten.
- Dialog dapat dibuka, ditutup melalui tombol dan Escape, serta pilihan paket dapat diubah.
- Simulasi Top Up memperbarui saldo dan riwayat in-memory.
- Dompet Digital terlihat terkunci dengan ikon gembok.
- Layout tidak menimbulkan horizontal overflow pada lebar 320–430px.
- Tidak ada API, localStorage, IndexedDB, payment SDK, atau backend dependency baru.

## Pembaruan visual & metode pembayaran (PROFILE-PREVIEW-003)
- Ikon Koin kecil pada tombol Top Up berputar otomatis secara halus saat profil terbuka; animasi dinonaktifkan untuk preferensi reduced motion.
- Setiap pilihan paket menampilkan ikon Koin proporsional di samping jumlahnya.
- Dialog menampilkan pilihan metode pembayaran sebagai pratinjau terkunci: Virtual Account/transfer bank, QRIS, DANA, GoPay, OVO, dan ShopeePay.
- Metode pembayaran adalah elemen non-interaktif berstatus terkunci; tidak ada deep link, checkout, atau klaim bahwa kanal sudah terintegrasi.
- Profil pribadi menampilkan pintasan Dompet Digital dan Dompet Rupiah dengan ikon gembok; keduanya masih dalam pengembangan dan terpisah dari saldo Koin.

## Pembaruan visual & metode pembayaran (PROFILE-PREVIEW-003)
- Ikon Koin kecil pada tombol Top Up berputar otomatis secara halus saat profil terbuka; animasi dinonaktifkan untuk preferensi reduced motion.
- Setiap pilihan paket menampilkan ikon Koin proporsional di samping jumlahnya.
- Dialog menampilkan pilihan metode pembayaran sebagai pratinjau terkunci: Virtual Account/transfer bank, QRIS, DANA, GoPay, OVO, dan ShopeePay.
- Metode pembayaran adalah elemen non-interaktif berstatus terkunci; tidak ada deep link, checkout, atau klaim bahwa kanal sudah terintegrasi.
- Profil pribadi menampilkan pintasan Dompet Digital dan Dompet Rupiah dengan ikon gembok; keduanya masih dalam pengembangan dan terpisah dari saldo Koin.

## Pembaruan Top Up ringkas & jumlah kustom (PROFILE-PREVIEW-004)
- Tampilan metode pembayaran utama hanya dua kartu sejajar: Virtual Account di kiri dan QRIS di kanan.
- Setelah kedua kartu terdapat garis pemisah tipis dan baris “Metode pembayaran lainnya” yang dapat dibuka/tutup dengan transisi lembut.
- DANA, GoPay, OVO, dan ShopeePay berada di panel tambahan; seluruh metode tetap terkunci pada prototipe ini.
- Pengguna dapat memilih paket Koin yang tersedia atau mengetik jumlah Koin sendiri.
- Jumlah kustom menerima bilangan bulat 1–1.000.000 Koin; ringkasan Rupiah dihitung otomatis pada kurs pratinjau Rp1.000/Koin.
- Saldo dan tombol Top Up tetap menjadi elemen yang langsung terlihat pada kartu profil; rincian metode dan jumlah kustom muncul setelah dialog Top Up dibuka.
- Semua perubahan tetap simulasi lokal sementara; tidak ada pembayaran, penagihan, atau penyimpanan saldo produksi.

## Riwayat transaksi dan alur Dompet Rupiah (PROFILE-PREVIEW-005)
### Kategori riwayat
- **Top Up** — pembelian Koin melalui kanal pembayaran.
- **Koin Masuk** — transfer Koin dari teman yang sudah terhubung sebagai teman PLUITS.
- **Koin Keluar** — Koin yang dikirim ke teman.
- **Konversi Koin** — penukaran Koin menjadi saldo Rupiah di Dompet Rupiah.
- **Penarikan Dana** — penarikan saldo Rupiah dari Dompet Rupiah ke rekening/metode pencairan yang didukung.
### Status transaksi
- **Diproses** — menunggu konfirmasi pembayaran, transfer, konversi, atau penarikan.
- **Berhasil** — transaksi terkonfirmasi dan perubahan saldo sudah dibukukan.
- **Gagal** — transaksi gagal; saldo tidak boleh berkurang permanen.
- **Dibatalkan** — transaksi dihentikan sebelum selesai.
- **Dikembalikan** — dana/Koin yang sebelumnya terdebit telah dikreditkan kembali.
### Detail dan pencatatan
- Setiap catatan memiliki jenis, ikon arah, nominal dan satuan, waktu, status, pihak terkait/metode, serta nomor referensi unik.
- Riwayat bersumber dari ledger backend yang immutable; koreksi dilakukan melalui transaksi reversal/refund baru, bukan menghapus atau mengubah jejak transaksi lama.
- Pembaruan status pembayaran dan penarikan harus berasal dari webhook/callback tervalidasi dan pembaruan backend real-time; UI tidak boleh menyimpulkan status hanya dari redirect aplikasi pembayaran.
- Koin Masuk/Keluar hanya dapat ditransfer antar akun yang sudah saling berteman; wajib ada konfirmasi penerima dan pencegahan transfer ganda.
### Alur Koin ke Rupiah
- **Konversi Koin** memindahkan nilai yang memenuhi syarat dari saldo Koin ke **Saldo Rupiah** di **Dompet Rupiah**.
- Pengguna kemudian mengajukan **Penarikan Dana** dari Dompet Rupiah ke rekening/metode pencairan terverifikasi.
- Konversi dan penarikan adalah dua transaksi berbeda, masing-masing memiliki biaya, batas, status, dan nomor referensi tersendiri jika kelak diberlakukan.
- Rasio konversi, biaya, minimum/maksimum, kelayakan Koin Gift, verifikasi identitas, dan ketentuan pencairan harus ditetapkan sebelum fitur uang nyata diaktifkan.
### Status implementasi
- UI saat ini hanya menampilkan contoh data simulasi untuk memperlihatkan kategori dan status; contoh tersebut tidak mengubah saldo.
- Belum ada transfer antar teman, konversi uang nyata, penarikan, gateway pembayaran, atau sinkronisasi real-time produksi.
