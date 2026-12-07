# PLUITS Social — Top 10 Popularity and Fair Ranking Algorithm

- Tanggal: 2026-12-07
- Topik: Fondasi algoritma popularitas dan keadilan peringkat Top 10
- Model/aplikasi terkait: PLUITS utama — Social Media / Jelajah / Top 10
- Status: RAW

## Catatan sharing

Pemilik produk ingin menyusun algoritma yang adil untuk menentukan peringkat pengguna pada fitur Top 10 PLUITS.

Struktur pengalaman yang sedang dibahas:
- Sepuluh kartu besar mewakili sepuluh pengguna dengan peringkat tertinggi.
- Kartu-kartu kecil menjadi anak tangga bagi pengguna lain untuk naik menuju posisi yang lebih tinggi.
- Urutan dan posisi kartu menyampaikan hierarki secara alami. Tidak diperlukan ornamen kartu Remi, bola biliar, atau lencana angka tambahan.
- Susunan visual zigzag yang telah disepakati tidak termasuk ruang lingkup perubahan algoritma ini.

Tujuan algoritma adalah memberi kesempatan bersaing yang adil, bukan sekadar memenangkan akun dengan jumlah pengikut atau jangkauan terbesar.

## Masalah/kebutuhan yang muncul

- Menentukan indikator popularitas yang adil dan tidak mudah dimanipulasi.
- Memperhitungkan perbedaan jumlah pengikut dan jangkauan antar akun.
- Menentukan periode penilaian dan pengaruh aktivitas terbaru.
- Mencegah viewer, like, komentar, dan bagikan palsu atau berulang.
- Memastikan pengguna yang mengunggah sedikit konten berkualitas tetap memiliki kesempatan bersaing dengan pengguna yang sering mengunggah.
- Memisahkan peringkat saat ini dari catatan prestasi sepanjang waktu.

## Ide atau opsi yang dibahas

### A. Empat indikator awal

Bobot berikut adalah usulan awal untuk bahan diskusi, BUKAN keputusan final:
- Viewer berkualitas: 20%.
- Like: 25%.
- Komentar: 25%.
- Bagikan: 30%.

Angka mentah tidak langsung dijumlahkan. Penilaian perlu memperhatikan akun unik, kualitas interaksi, jangkauan, serta indikasi manipulasi.

### B. Kualitas indikator

- Viewer: utamakan akun unik dan paparan/tontonan yang memenuhi kriteria; pemutaran berulang tanpa batas tidak boleh terus menambah skor.
- Like: satu akun hanya memberi satu like per konten.
- Komentar: spam, duplikasi, dan aktivitas tidak autentik tidak diberi nilai yang sama dengan percakapan bermakna.
- Bagikan: perlu membedakan tindakan berbagi yang valid dari klik berulang atau manipulasi.

### C. Keadilan jangkauan

Gabungkan jumlah interaksi nyata dengan rasio interaksi terhadap jangkauan dan konsistensi. Pertimbangkan normalisasi atau smoothing agar akun dengan sampel kecil tidak langsung melonjak, sementara akun besar tidak otomatis menang hanya karena memiliki audiens lebih banyak.

### D. Lapisan waktu yang diusulkan

- 7 hari terakhir: aktivitas dan pertumbuhan terbaru.
- 30 hari terakhir: konsistensi.
- 90 hari terakhir: stabilitas.

Pembobotan antarperiode belum ditentukan. Riwayat prestasi sepanjang waktu sebaiknya disimpan terpisah dari peringkat kompetitif saat ini. Pembaruan skor berkala (contoh: setiap jam) dapat dipertimbangkan agar posisi tidak berkedip setiap detik.

### E. Anti-manipulasi

Perlu mekanisme untuk mendeteksi akun bot, interaksi palsu, spam, pengulangan yang tidak wajar, dan pola berbagi yang dimanipulasi. Aktivitas mencurigakan dapat ditahan dari perhitungan sampai lolos pemeriksaan.

### F. Alur peringkat konseptual

1. Setiap konten mengumpulkan metrik interaksi yang valid.
2. Metrik konten diagregasikan menjadi skor akun.
3. Skor akun disesuaikan dengan jangkauan, kualitas interaksi, dan periode waktu.
4. Akun diurutkan berdasarkan skor.
5. Sepuluh akun teratas menempati sepuluh kartu besar; kandidat berikutnya mengisi anak tangga sesuai aturan tampilan yang sudah disepakati.

## Keputusan eksplisit

- Belum ada rumus final yang disetujui.
- Bobot 20% viewer, 25% like, 25% komentar, dan 30% bagikan masih usulan awal.
- Periode 7, 30, dan 90 hari masih opsi yang dibahas, belum ditetapkan.
- Belum diputuskan apakah Foto, Video Feed, Reel, dan Blog memiliki bobot kontribusi yang sama.
- Belum diputuskan bagaimana membatasi kontribusi banyak unggahan agar frekuensi unggah tidak otomatis mengalahkan kualitas.
- Belum diputuskan interval pembaruan peringkat.
- Tidak ada implementasi kode atau perubahan UI yang diminta dalam sesi ini.

## Pertanyaan terbuka / konflik

1. Apakah Foto, Video Feed, Reel, dan Blog memiliki kesempatan/bobot yang sama untuk meningkatkan popularitas akun?
2. Bagaimana agregasi skor dari banyak konten agar jumlah unggahan tidak otomatis mendominasi?
3. Bagaimana definisi viewer berkualitas untuk setiap jenis konten?
4. Bagaimana komentar bermakna dinilai tanpa membuat sistem bias atau mudah disalahgunakan?
5. Bagaimana membuktikan share yang valid dengan tetap menghormati privasi pengguna?
6. Berapa proporsi periode 7, 30, dan 90 hari, dan seberapa sering peringkat dipublikasikan?
7. Apakah peringkat Top 10 sepenuhnya berbasis performa periode berjalan dengan catatan prestasi historis terpisah?

## Hasil penyortiran

- Ecosystem Model: belum disortir.
- Product Design: belum disortir.
- Application Modularization: belum disortir.
- Shared Platform Services: belum disortir.
- Platform Wrapper: tidak terkait.

## Tindak lanjut

Lanjutkan diskusi dengan memutuskan perlakuan yang adil untuk Foto, Video Feed, Reel, dan Blog. Setelah seluruh pertanyaan terbuka dibahas dan disetujui, sortir catatan ini ke dokumen Product Design dan/atau Application Modularization yang tepat. Jangan mengimplementasikan algoritma sebelum aturan final disetujui dan kebutuhan data serta anti-manipulasi dirancang.

## Status akhir

RAW
