# PLUITS Jelajah — Transportation Discovery and Scheduled Booking

- Tanggal: 2026-12-10
- Topik: Halaman Transportasi di Jelajah dengan lima penyedia contoh dan alur pemesanan terjadwal.
- Model/aplikasi terkait: PLUITS utama → Jelajah → Transportasi.
- Status: UNDER-REVIEW

## Catatan sharing
Founder meminta halaman Transportasi dibangun sekarang dengan filter profesional, kategori layanan seperti antar-jemput bandara, sewa mobil, rental mobil/motor, dan contoh lima penyedia sampai alur checkout/pemesanan. Founder menegaskan layanan seperti rental mobil harus terjadwal.

## Masalah/kebutuhan yang muncul
- Kategori Transportasi di Jelajah sebelumnya masih mengarah ke pencarian generik.
- Pelanggan perlu membandingkan penyedia, kendaraan, harga, lokasi, rating, kapasitas, dan fasilitas.
- Rental memerlukan tanggal/jam mulai serta tanggal/jam selesai/kembali; transfer dan shuttle mempunyai logika jadwal berbeda.
- Detail dan checkout perlu mempertahankan penyedia dan jadwal yang dipilih.

## Ide atau opsi yang dibahas
- Halaman transportasi terisolasi dengan route khusus.
- Lima fixture penyedia untuk memperlihatkan pengalaman end-to-end.
- Filter kategori dan pengurutan; detail layanan; checkout dengan ringkasan tarif dan kontak.
- Backend PLUITS Go/PostgreSQL akan menjadi sumber data dan ketersediaan pada tahap integrasi.

## Keputusan eksplisit
- Scope hanya PLUITS utama, bukan PLUITS Partner/Transport.
- Lima penyedia saat ini adalah data contoh untuk prototipe, bukan penyedia nyata/terverifikasi.
- Prototipe tidak boleh mengklaim reservasi, pengiriman permintaan, atau pembayaran nyata sebelum backend pemesanan terhubung.
- Harga ditampilkan dengan satuan tarif yang jelas.

## Pertanyaan terbuka / konflik
- Kebijakan konfirmasi otomatis atau persetujuan penyedia per layanan.
- Pembayaran di muka/deposit/bayar ke penyedia.
- Dokumen verifikasi penyedia, asuransi, deposit, pembatalan, overtime, BBM/tol/parkir.
- Inventaris operator ferry/shuttle dan aturan jadwal.

## Hasil penyortiran
- Product Design: 02-PRODUCT-DESIGN/05-LOGISTICS-AND-TRANSPORTATION/README.md.
- Application Modularization: 03-APPLICATION-MODULARIZATION/05-LOGISTICS-AND-TRANSPORTATION/README.md.
- Runtime: src/features/transportation/, route registry, Jelajah category link.
- Tests: route and transportation feature tests.

## Tindak lanjut
- Jalankan test dan production build.
- Verifikasi GitHub Pages workflow.
- UAT ponsel; backend booking dan verifikasi penyedia belum termasuk prototipe.

## Status akhir
UNDER-REVIEW