import { mountWixNaturalTemplate } from './wix-natural/index.js';

export const BLOG_TEMPLATE_SAMPLES = Object.freeze([
  {id:'sample-1',title:'Pagi yang Tidak Direncanakan',category:'Cerita',excerpt:'Kadang hari terbaik justru dimulai tanpa daftar rencana.',publishedAt:'2026-11-18T01:00:00.000Z',coverImage:'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1200&q=80',body:'Pagi itu saya bangun lebih awal dari biasanya. Tidak ada agenda khusus, tidak ada tujuan yang harus dikejar.\n\nSaya berjalan sebentar, menikmati udara yang masih sejuk, lalu menemukan kedai kecil yang belum pernah saya kunjungi. Percakapan sederhana dengan pemiliknya membuat pagi itu terasa berbeda.\n\nTernyata, memberi ruang untuk hal-hal spontan bisa menghadirkan cerita yang paling ingin kita ingat.'},
  {id:'sample-2',title:'Menyusuri Jalan Kecil di Ubud',category:'Perjalanan',excerpt:'Sebuah perjalanan singkat yang mengajarkan saya untuk berjalan lebih pelan.',publishedAt:'2026-11-14T03:00:00.000Z',coverImage:'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=1200&q=80',body:'Kami memilih jalan kecil yang jauh dari keramaian. Di kiri kanan, pepohonan menaungi jalan dan suara alam terdengar lebih jelas daripada kendaraan.\n\nTidak banyak foto yang diambil hari itu. Sebagian momen terasa lebih baik disimpan sebagai kenangan.'},
  {id:'sample-3',title:'Makan Malam dan Cerita Keluarga',category:'Keluarga',excerpt:'Meja makan sederhana selalu punya cara untuk mempertemukan banyak cerita.',publishedAt:'2026-11-10T11:00:00.000Z',coverImage:'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200&q=80',body:'Malam itu kami berkumpul tanpa acara istimewa. Ada makanan rumahan, tawa yang sesekali meledak, dan cerita lama yang kembali diulang.\n\nSaya sadar, hal-hal kecil seperti ini sering menjadi bagian paling berharga dari keseharian.'},
  {id:'sample-4',title:'Belajar Menikmati Proses',category:'Pemikiran',excerpt:'Tidak semua hal harus selesai hari ini untuk tetap berarti.',publishedAt:'2026-11-06T02:00:00.000Z',coverImage:'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=1200&q=80',body:'Ada masa ketika saya ingin semua berjalan cepat. Setiap langkah harus menghasilkan sesuatu dan setiap rencana harus segera terlihat hasilnya.\n\nBelakangan saya belajar bahwa proses juga layak dinikmati. Sedikit kemajuan tetaplah kemajuan.'},
  {id:'sample-5',title:'Sudut Kota Setelah Hujan',category:'Cerita',excerpt:'Pantulan lampu di jalan basah membuat kota terasa seperti tempat yang baru.',publishedAt:'2026-11-02T12:00:00.000Z',coverImage:'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1200&q=80',body:'Hujan baru saja reda ketika saya keluar. Udara terasa lebih bersih dan jalanan memantulkan cahaya dari toko-toko yang mulai tutup.\n\nSaya berjalan tanpa terburu-buru, memperhatikan suasana yang biasanya terlewat ketika sedang sibuk.'},
  {id:'sample-6',title:'Hal Kecil yang Ingin Saya Ingat',category:'Pengalaman',excerpt:'Beberapa kenangan tidak besar, tetapi selalu berhasil membuat tersenyum.',publishedAt:'2026-10-28T04:00:00.000Z',coverImage:'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&q=80',body:'Sebuah pesan singkat, perjalanan pulang yang tenang, dan secangkir minuman hangat. Tidak ada yang luar biasa, tetapi semuanya terasa pas.\n\nSaya menuliskannya di sini supaya suatu hari nanti bisa kembali mengingat perasaan sederhana itu.'}
]);

export const BLOG_TEMPLATE_REGISTRY = Object.freeze({
  WIX_PERSONAL_NATURAL: mountWixNaturalTemplate
});

export function mountBlogTemplate({ templateId, ...context }) {
  const mount = BLOG_TEMPLATE_REGISTRY[templateId] || BLOG_TEMPLATE_REGISTRY.WIX_PERSONAL_NATURAL;
  return mount(context);
}
