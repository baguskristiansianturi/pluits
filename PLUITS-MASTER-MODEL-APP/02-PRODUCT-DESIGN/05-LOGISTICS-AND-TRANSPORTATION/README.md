# Transportasi — Product Design

ID: TRN-DISCOVERY-BOOKING-001
Status: IN-DESIGN / FRONTEND PROTOTYPE IMPLEMENTED
Scope: PLUITS utama → Jelajah → Transportasi. Bukan PLUITS Partner/Transport driver operations.

## Tujuan dan model pengalaman

Membantu pelanggan menemukan, membandingkan, menjadwalkan, dan mengajukan pemesanan layanan transportasi. Pola discovery: pencarian terjadwal, kategori layanan, hasil penyedia yang dapat dibandingkan, detail layanan, lalu checkout. Identitas, komponen, token, dan shell tetap milik PLUITS.

## Taksonomi layanan

- Antar-jemput bandara: sekali jalan atau pulang-pergi; tanggal/jam, bandara, tujuan, nomor penerbangan pada integrasi lanjutan, bagasi, kendaraan privat/bersama.
- Sewa mobil: lepas kunci; tanggal/jam mulai dan kembali, durasi, transmisi, kelas kendaraan, kursi, deposit, asuransi, pengantaran.
- Rental motor: tanggal/jam mulai dan kembali, tipe/kapasitas mesin, transmisi, perlengkapan, pengantaran, deposit.
- Mobil dengan sopir: tanggal/jam, durasi/jam layanan, rute, kapasitas, BBM/tol/parkir yang termasuk.
- Shuttle bersama: rute dan titik naik/turun, jadwal keberangkatan, kursi, bagasi, jumlah penumpang.
- Kapal/ferry dan moda lainnya dapat ditambahkan setelah inventaris operator dan aturan tiket tersedia; tidak disamakan dengan rental kendaraan.

## Pencarian dan jadwal

Field inti: lokasi jemput, tujuan (opsional untuk rental), tanggal mulai, tanggal selesai/kembali, jam jemput, jumlah penumpang. Rental wajib memiliki tanggal mulai dan selesai dengan tanggal selesai tidak sebelum tanggal mulai. Transfer satu arah menggunakan satu tanggal/jam; tanggal kembali hanya jika pelanggan memilih pulang-pergi. Shuttle menggunakan jadwal keberangkatan operator. Ketersediaan harus diperiksa terhadap interval layanan, bukan sekadar status kendaraan.

## Lima profil penyedia contoh untuk prototipe

Data berikut merupakan fixture demonstrasi, bukan penyedia nyata, bukan ulasan nyata, dan bukan klaim verifikasi:

1. Bali Drive & Go — Made Wirawan — Toyota Avanza Veloz — sewa mobil lepas kunci — Rp425.000/hari.
2. Island Transfer — Komang Aditya — Toyota Innova Zenix — transfer bandara — Rp350.000/perjalanan.
3. Scoot Bali Rental — Putu Mahendra — Honda Vario 160 — rental motor — Rp95.000/hari.
4. Nusa Chauffeur — I Gede Surya — Toyota Innova Reborn — mobil + sopir — Rp850.000/10 jam.
5. Bali Shared Shuttle — Ni Luh Sari — Hiace Commuter — shuttle bersama — Rp125.000/orang.

Nama, avatar inisial, rating, jumlah ulasan, lokasi, harga, fasilitas, dan ketersediaan fixture wajib diganti data terverifikasi dari API sebelum fitur dibuka sebagai layanan nyata. Rating dan ulasan fixture tidak boleh diperlakukan sebagai social proof produksi.

## User journey

1. Jelajah → kategori Transportasi membuka route khusus.
2. Pelanggan memilih layanan, lokasi/rute, tanggal, jam, dan penumpang.
3. Hasil menampilkan penyedia relevan dan filter/pengurutan; harga selalu memiliki unit jelas (per perjalanan, hari, jam, atau orang).
4. Detail menunjukkan kendaraan, kapasitas, area layanan, fasilitas, syarat, biaya termasuk/tidak termasuk, profil penyedia, kebijakan pembatalan, dan ketersediaan untuk tanggal terpilih.
5. Checkout mengunci pilihan penyedia dan jadwal; pelanggan mengisi nama, nomor kontak, catatan, serta meninjau ringkasan dan estimasi total.
6. Sebelum transaksi produksi: server melakukan recheck availability dan quote, membuat booking hold dengan expiry, lalu meminta konfirmasi/pembayaran sesuai aturan penyedia.
7. Status: draft → pending provider confirmation / pending payment → confirmed → in service → completed; alternatif cancelled / expired / rejected / refunded. Jangan menyebut booking confirmed sebelum server dan penyedia mengonfirmasi.

## Harga dan checkout

- Hitung total dari unit tarif dan kuantitas durasi/penumpang sesuai jenis layanan.
- Tampilkan deposit, pajak, biaya antar, overtime, BBM/tol/parkir, biaya tambahan, dan kebijakan pembatalan secara terpisah jika berlaku.
- Jangan mengasumsikan pembayaran online; opsi bayar di penyedia hanya boleh muncul jika penyedia mengaktifkannya.
- Frontend prototype saat ini hanya menguji form dan kalkulasi ilustratif. Submit tidak mengirim permintaan, tidak membuat reservasi, dan tidak memproses pembayaran.

## Filter dan pengurutan

Umum: lokasi/radius, harga, jadwal/ketersediaan, kapasitas penumpang, rating terverifikasi, jenis kendaraan, pemesanan instan/perlu konfirmasi, kebijakan pembatalan. Spesifik: transfer (privat/bersama, bagasi, flight tracking), mobil (lepas kunci/sopir, transmisi, kelas, kursi, deposit), motor (cc, matic/manual/listrik, helm), chauffeur (durasi, rute, biaya termasuk), shuttle (rute, titik naik, jam berangkat, kursi). Filter yang tidak relevan tidak ditampilkan.

## Responsive dan aksesibilitas

Mobile-first; form tidak boleh melebar; kartu dan filter dapat di-scroll hanya pada rail yang disengaja; semua input memiliki label; validasi tanggal dan required fields; navigasi keyboard dan fokus terlihat; tidak mengandalkan warna saja. Gunakan shell, tokens, icon registry yang tersedia, serta CSS yang dibatasi .pl-transportation-page.

## Acceptance criteria

- Kategori Transportasi Jelajah menuju route khusus.
- Lima fixture penyedia tampil; filter kategori menghasilkan subset yang sesuai; sort harga/rating bekerja.
- Pencarian mempertahankan query jadwal dan lokasi pada route hasil.
- Detail dan checkout memakai penyedia serta jadwal yang dipilih.
- Validasi rentang tanggal; ringkasan harga mengikuti jadwal checkout.
- Prototipe menyatakan jelas bahwa data contoh dan submit belum terhubung ke penyedia/backend.
- Tidak mengubah tampilan atau perilaku halaman lain; build, route tests, responsive checks, dan Pages workflow harus lulus sebelum klaim deploy.