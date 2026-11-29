# WALLET-GIFT-BACKEND-FOUNDATION-001 — Kebutuhan Backend Wallet & Gift

Status: **PROPOSED / BACKEND NOT IMPLEMENTED**  
Owner: Digital Wallet Application Modularization  
Related Product Design: `WALLET-GIFT-PROFILE-PREVIEW-001.md`  
Related sharing source: `PLUITS-SHARING-INBOX/SESSIONS/2026-11-29-profile-wallet-gift-topup-preview.md`

## Batas implementasi tahap ini
Frontend preview tidak membuat akun wallet, saldo produksi, pembayaran, transfer kredit, Gift transfer, creator earning, merchant redemption, refund, settlement, atau cash-out. Angka preview bukan sumber data dan tidak boleh dimigrasikan sebagai saldo pengguna.

## Domain backend yang perlu dirancang
1. **Wallet account** — pemilik, status, unit, jenis saldo, pembatasan, dan lifecycle.
2. **Immutable ledger** — setiap perubahan saldo dicatat sebagai entri debit/kredit yang dapat diaudit; saldo tidak boleh diubah langsung oleh endpoint profil.
3. **Credit provenance** — asal kredit (pembelian, promosi, koreksi), masa berlaku bila kelak diputuskan, dan batas penggunaan.
4. **Top-up intent** — permintaan top-up, paket dan harga yang disetujui, provider reference, status pending/confirmed/failed/expired/refunded, serta rekonsiliasi.
5. **Gift transaction** — pengirim, penerima, target unggahan/komentar, katalog Gift, jumlah kredit, status, idempotency key, moderasi, dan pembatalan yang diizinkan.
6. **Recipient value** — nilai yang diterima dipisahkan dari kredit pembeli sampai aturan konversi dan penggunaannya disetujui.
7. **Merchant redemption / settlement** — kelak menghubungkan nilai Gift ke belanja merchant tanpa menyamakan saldo kreator, saldo kredit, dan kewajiban settlement.
8. **Audit, fraud, support** — jejak aktor, alasan, koreksi terkontrol, deteksi transaksi mencurigakan, dispute, dan dukungan pengguna.

## Persyaratan keamanan dan konsistensi
- Semua mutasi saldo harus melalui layanan backend PLUITS dengan autentikasi dan otorisasi server-side.
- Gunakan transaksi database atomik, penguncian/strategi konkurensi, batas saldo, dan idempotency untuk mencegah double charge/double credit.
- Jangan menerima nominal, harga, status pembayaran, saldo akhir, atau kepemilikan target dari frontend sebagai sumber kebenaran.
- Verifikasi webhook pembayaran melalui tanda tangan dan rekonsiliasi provider sebelum kredit diterbitkan.
- Ledger bersifat append-only; koreksi dilakukan dengan entri kompensasi, bukan mengedit histori lama.
- Audit akses staf/admin, rate limit, anti-abuse, enkripsi rahasia, backup, restore test, dan observability.
- Pisahkan sandbox/test ledger dari ledger produksi; data demo tidak boleh bercampur dengan uang atau saldo pengguna nyata.

## Kontrak API kandidat (belum disahkan)
- `GET /v1/wallet/summary` — ringkasan saldo dan unit per jenis saldo.
- `GET /v1/wallet/ledger` — riwayat transaksi dengan pagination dan filter.
- `GET /v1/wallet/top-ups/packages` — paket top-up yang aktif dan ditentukan server.
- `POST /v1/wallet/top-ups` — membuat intent top-up, bukan langsung menambah saldo.
- `GET /v1/wallet/top-ups/{id}` — status top-up.
- `POST /v1/gifts` — mengirim Gift secara idempotent ke target yang diizinkan.
- `GET /v1/gifts/received` — riwayat Gift diterima sesuai privasi.
Semua path di atas adalah kandidat untuk diskusi, bukan kontrak implementasi.

## Keputusan bisnis dan kepatuhan yang masih terbuka
- Apakah kredit pembelian dan nilai Gift diterima merupakan saldo berbeda.
- Rasio konversi ke manfaat merchant, harga paket, biaya platform, dan pembagian pendapatan.
- Apakah saldo dapat dipindahtangankan, refund, chargeback, atau kedaluwarsa.
- Syarat merchant, mekanisme redemption, settlement, dan kemungkinan pencairan dana.
- Kajian hukum Indonesia terkait uang elektronik/stored value, pembayaran, perlindungan konsumen, pajak, dan aktivitas penyaluran dana.
- Kebijakan usia, KYC/verification, limit, fraud, dispute, dan perlindungan kreator.
- Provider pembayaran dan biaya distribusi aplikasi belum dipilih.

## Migrasi ke server PLUITS
Gunakan PostgreSQL milik PLUITS sebagai sumber kebenaran. Provider hosting/pembayaran hanya adapter yang dapat diganti. Sediakan ekspor ledger, rekonsiliasi, backup, dan restore. Jangan membuat ketergantungan database/auth ke penyedia eksternal.
