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

## Pemisahan riwayat Koin dan Dompet (PROFILE-PREVIEW-006)
### Riwayat Koin
- **Top Up Koin** — pembelian Koin melalui kanal pembayaran.
- **Koin Masuk** — transfer Koin dari teman yang sudah terhubung sebagai teman PLUITS.
- **Koin Keluar** — Koin yang dikirim ke teman.
- **Konversi Koin** — proses mengubah Koin yang memenuhi syarat menjadi saldo Rupiah dan mengkreditkannya ke Dompet PLUITS.
- Riwayat Koin tidak menampilkan Withdraw/Penarikan Dana, Transfer Rupiah, atau pembayaran Dompet.

### Dompet PLUITS dan Riwayat Dompet
- Dompet PLUITS ditampilkan aktif pada profil pemilik akun sebagai rancangan front-end, dengan ringkasan Saldo Rupiah dan pintasan **Withdraw**, **Transfer**, serta **Top Up**.
- **Riwayat Dompet** mencatat aktivitas Rupiah: hasil kredit **Konversi Koin**, **Withdraw**, **Transfer**, **Top Up**, dan **Pembayaran**.
- Withdraw adalah aktivitas keluar dari saldo Dompet PLUITS menuju rekening/metode pencairan; statusnya hanya berada di Riwayat Dompet.
- Transfer adalah perpindahan saldo Rupiah ke pengguna lain; pembayaran adalah penggunaan saldo Dompet untuk transaksi PLUITS.
- Tombol dan riwayat saat ini hanya ilustrasi UX/front-end. Tidak ada saldo Rupiah produksi, transaksi, penagihan, atau penyimpanan permanen.
- Contoh riwayat pada UI merupakan data ilustrasi terpisah dari saldo awal; tidak boleh dianggap transaksi atau saldo sungguhan.

### Status dan keamanan transaksi kelak
- **Diproses**, **Berhasil**, **Gagal**, **Dibatalkan**, dan **Dikembalikan** berlaku pada transaksi di ledger yang sesuai.
- Setiap catatan memiliki jenis, arah, nominal dan satuan, waktu, status, pihak/metode terkait, serta nomor referensi unik.
- Riwayat bersumber dari ledger backend immutable; koreksi dilakukan melalui transaksi reversal/refund baru, bukan menghapus jejak lama.
- Pembaruan status pembayaran dan penarikan harus berasal dari webhook/callback tervalidasi dan pembaruan backend real-time.
- Rasio konversi Koin ke Rupiah, biaya, batas, kelayakan Koin Gift, verifikasi identitas, dan ketentuan pencairan belum ditetapkan. Kurs pembelian Koin Rp1.000/Koin tidak otomatis menjadi kurs konversi atau penarikan.
- Koin Masuk/Keluar hanya dapat ditransfer antar akun yang sudah saling berteman; wajib ada konfirmasi penerima dan pencegahan transfer ganda.

### Batas implementasi
- Dompet PLUITS diaktifkan hanya pada tampilan front-end untuk mematangkan struktur, navigasi, hierarki, status, dan responsivitas UX.
- Belum ada transfer Rupiah, konversi uang nyata, penarikan, gateway pembayaran, atau sinkronisasi real-time produksi.
- Modul Koin dan Dompet tetap hanya tampil pada profil pemilik akun; profil publik pengguna lain tidak boleh menampilkan saldo/riwayat pribadi.

## Accordion, filter transaksi, dan notifikasi (PROFILE-PREVIEW-007)
- Kartu **Koin PLUITS** dan **Dompet PLUITS** adalah dua kontainer visual yang berbeda.
- Keduanya memakai pola accordion eksklusif: saat Koin dibuka, Dompet tertutup; saat Dompet dibuka, Koin tertutup.
- Dropdown Riwayat Koin dan Riwayat Dompet otomatis ditutup ketika pengguna berpindah panel. Tidak boleh ada dua panel dan dua riwayat terbuka bersamaan.
- Riwayat menyediakan filter horizontal yang dapat digeser (bukan carousel): filter status **Semua/Berhasil/Gagal/Diproses** dan filter arah/jenis.
- Riwayat Koin: **Semua/Koin Masuk/Koin Keluar**. Riwayat Dompet: **Semua/Uang Masuk/Uang Keluar/Transfer**. Transfer dapat difilter sebagai jenis tersendiri.
- Filter hanya menyaring catatan yang ditampilkan; filter tidak mengubah status atau saldo.
- **Konversi Koin** muncul sebagai Koin Keluar pada Riwayat Koin dan sebagai kredit Uang Masuk pada Riwayat Dompet.
- Status transaksi bersifat real-time ketika backend aktif. Notifikasi profil adalah lapisan pemberitahuan terpisah dari ledger transaksi, dan dapat dibaca/diarsipkan tanpa menghapus riwayat.
- Implementasi saat ini tetap ilustrasi front-end; contoh transaksi bukan transaksi nyata.
