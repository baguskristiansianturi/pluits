# WALLET-GIFT-PROFILE-PREVIEW-001 — Profil Wallet & Top Up Preview

Status: **IN-DESIGN / FRONTEND INTERACTION PROTOTYPE**  
Owner: Digital Wallet Product Design, consumed by Social Media Profile  
Runtime: `src/features/social/profile-wallet-preview.js`, `src/features/social/social-pages.js`, and `src/features/social/social-pages.css`

## Tujuan
Menyiapkan area PLUITS Gift & Kredit di profil personal agar pemilik akun dapat memahami saldo kredit untuk mengirim Gift, menemukan cara top up, memilih paket, melihat konfirmasi, dan memeriksa riwayat. Tahap ini hanya memvalidasi hierarki informasi dan alur antarmuka sebelum backend tersedia.

## Komposisi profil
- Kartu **PLUITS Gift & Kredit** berada di bawah identitas profil dan sebelum tab Feed/Reels/Trips/Blog.
- Saldo ditampilkan sebagai **Kredit Gift tersisa**, bukan rupiah, uang tunai, atau saldo yang dapat dicairkan.
- Label **SIMULASI** dan penjelasan bahwa kredit bukan saldo uang harus terlihat.
- Aksi utama: **Top up kredit**. Aksi sekunder: **Riwayat**.
- Tidak menampilkan creator earnings, nilai Gift diterima, atau nilai rupiah karena pemisahan saldo, konversi, dan settlement belum diputuskan.

## Alur top up preview
1. Pengguna membuka Top up kredit.
2. Dialog menampilkan pilihan paket 1.000, 5.000, 10.000, dan 25.000 kredit simulasi.
3. Pengguna memilih paket; pilihan dan ringkasan diperbarui.
4. Metode pembayaran ditampilkan sebagai belum tersedia.
5. Tombol **Simulasikan top up** menambah kredit uji hanya pada state halaman saat ini.
6. Saldo dan riwayat simulasi diperbarui; tidak ada request jaringan, penyimpanan permanen, transaksi pembayaran, atau penagihan.
7. Riwayat dapat dibuka dan ditutup. State kembali ke nilai awal saat halaman dimuat ulang.

## Data dan status
- Saldo awal preview: 500 kredit simulasi, untuk mencoba keadaan saldo tersedia.
- Pilihan paket adalah nilai uji UX, bukan harga atau paket komersial.
- Tidak ada konversi 1 kredit = Rp1 yang diasumsikan.
- Semua interaksi hanya in-memory dan tidak disinkronkan ke akun lain.
- Pembelian, pengiriman Gift, saldo penerima, creator earnings, pembelanjaan merchant, refund, settlement, dan pencairan belum diaktifkan.

## Kriteria penerimaan
- Kartu terlihat di profil dan tidak mengubah tab konten profil.
- Dialog dapat dibuka, ditutup melalui tombol dan Escape, serta pilihan paket dapat diubah.
- Simulasi top up menambah angka kredit dan menambahkan riwayat.
- Label simulasi dan batas pembayaran terlihat jelas.
- Layout tidak menimbulkan horizontal overflow pada lebar 320–430px.
- Tidak ada API, localStorage, IndexedDB, payment SDK, atau backend dependency baru.
