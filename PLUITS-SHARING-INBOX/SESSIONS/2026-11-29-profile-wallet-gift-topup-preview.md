# PLUITS Profile — Gift & Credit Top-up Preview

- Tanggal: 2026-11-29
- Topik: Mockup saldo Gift/Kredit dan alur top-up pada profil pengguna
- Model/aplikasi terkait: Social Media Profile; Digital Wallet; backend Go/PostgreSQL
- Status: UNDER-REVIEW

## Catatan sharing
Pengguna meminta mockup atau contoh penerapan Gift/Kredit pada profil pengguna. Area profil perlu memperlihatkan sisa Gift/kredit, saldo, tombol top-up, serta cara mengisi/top-up. Backend belum tersedia, sehingga frontend disiapkan terlebih dahulu. Kebutuhan backend yang kelak harus dibangun juga harus dicatat.

## Masalah/kebutuhan yang muncul
- Pengguna membutuhkan gambaran nyata bagaimana ekonomi Gift tampil di profil personal.
- Alur top-up perlu dapat dievaluasi sebelum payment gateway/backend tersedia.
- Tampilan simulasi tidak boleh menyesatkan seolah saldo atau pembayaran sudah nyata.

## Ide atau opsi yang dibahas
- Kartu PLUITS Gift & Kredit pada profil.
- Saldo kredit simulasi untuk mengirim Gift.
- Pilihan paket kredit, dialog top-up, status metode pembayaran belum tersedia, dan riwayat simulasi.
- Backend nantinya mengelola wallet, ledger, top-up intent, Gift transaction, saldo penerima, merchant redemption, settlement, audit, dan keamanan.

## Keputusan eksplisit
- Frontend mockup boleh disiapkan sekarang walaupun backend belum tersedia.
- Nilai demo harus diberi label simulasi dan tidak boleh menjadi saldo produksi.
- Struktur kebutuhan backend harus didokumentasikan.
- Harga, konversi kredit, pembagian pendapatan, payout, dan cash-out belum diputuskan.

## Pertanyaan terbuka / konflik
- Apakah kredit yang dibeli dan nilai Gift yang diterima merupakan saldo berbeda.
- Bagaimana nilai kredit dikonversi untuk merchant.
- Bagaimana biaya platform, refund, settlement, dan pencairan.
- Apa aturan hukum dan kepatuhan Indonesia yang berlaku.

## Hasil penyortiran
- Ecosystem Model: `PLUITS-MASTER-MODEL-APP/01-ECOSYSTEM-MODELS/06-DIGITAL-WALLET/README.md`
- Product Design: `PLUITS-MASTER-MODEL-APP/02-PRODUCT-DESIGN/06-DIGITAL-WALLET/WALLET-GIFT-PROFILE-PREVIEW-001.md`
- Application Modularization: `PLUITS-MASTER-MODEL-APP/03-APPLICATION-MODULARIZATION/06-DIGITAL-WALLET/WALLET-GIFT-BACKEND-FOUNDATION-001.md`
- Shared Platform Services: Belum diubah.
- Platform Wrapper: Belum diubah.

## Tindak lanjut
- Implementasi frontend preview pada profil personal.
- Uji alur top-up simulasi dan responsif mobile.
- Setelah aturan ekonomi dan kepatuhan disepakati, desain schema PostgreSQL, API, ledger, dan payment adapters.

## Status akhir
UNDER-REVIEW
