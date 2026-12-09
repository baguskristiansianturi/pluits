import { routeHref } from '../../../../config/paths.js';
import './new-people-section.css';

const people = [
  ["Ayu Pratiwi","Denpasar, Bali","Travel & budaya","photo-1534528741775-53994a69daeb","1,2 km"],
  ["Raka Mahendra","Jakarta","Fotografi","photo-1500648767791-00dcc994a43e","3,5 km"],
  ["Nadia Putri","Bandung","Kuliner & lifestyle","photo-1531123897727-8f129e1688ce","2,8 km"],
  ["Dimas Saputra","Yogyakarta","Kreatif & desain","photo-1506794778202-cad84cf45f1d","4,1 km"],
  ["Sinta Maharani","Surabaya","Komunitas & musik","photo-1544005313-94ddf0286df2","5,6 km"],
  ["Kevin Wijaya","Badung, Bali","Teknologi","photo-1507003211169-0a1dd7228f2d","2,4 km"],
  ["Maya Lestari","Gianyar, Bali","Seni & budaya","photo-1524504388940-b1c1722653e1","8,2 km"],
  ["Arif Pratama","Denpasar, Bali","Olahraga","photo-1506794778202-cad84cf45f1d","900 m"],
  ["Clara Anindya","Jakarta","Fashion","photo-1524250502761-1ac6f2e30d43","12 km"],
  ["Fajar Ramadhan","Tabanan, Bali","Alam & hiking","photo-1500648767791-00dcc994a43e","18 km"],
  ["Nina Kartika","Malang","Buku & film","photo-1534528741775-53994a69daeb","21 km"],
  ["Bima Aditya","Semarang","Bisnis lokal","photo-1507003211169-0a1dd7228f2d","35 km"],
  ["Laras Wulandari","Ubud, Bali","Fotografi","photo-1531123897727-8f129e1688ce","14 km"],
  ["Rizky Ananda","Makassar","Musik","photo-1506794778202-cad84cf45f1d","42 km"],
  ["Dewi Anggraini","Canggu, Bali","Yoga & wellness","photo-1544005313-94ddf0286df2","6,3 km"],
  ["Andi Kurniawan","Bogor","Kuliner","photo-1500648767791-00dcc994a43e","55 km"],
  ["Putri Amelia","Medan","Desain & kreatif","photo-1524504388940-b1c1722653e1","68 km"],
  ["Yoga Prasetyo","Kuta, Bali","Pantai & surfing","photo-1507003211169-0a1dd7228f2d","3,1 km"],
  ["Sarah Monica","Yogyakarta","Travel","photo-1534528741775-53994a69daeb","75 km"],
  ["Rendi Saputro","Bekasi","Otomotif","photo-1506794778202-cad84cf45f1d","81 km"],
  ["Vina Oktavia","Jimbaran, Bali","Kuliner & kopi","photo-1531123897727-8f129e1688ce","7,4 km"],
  ["Gilang Permana","Solo","Komunitas","photo-1500648767791-00dcc994a43e","96 km"],
  ["Tasya Rahma","Lombok","Seni & perjalanan","photo-1524250502761-1ac6f2e30d43","112 km"],
  ["Rafi Hidayat","Surakarta","Teknologi","photo-1507003211169-0a1dd7228f2d","128 km"],
  ["Citra Puspita","Nusa Penida, Bali","Alam & laut","photo-1544005313-94ddf0286df2","32 km"]
];
const onlineStatuses = [true,false,true,false,true,false,false,true,false,true,false,false,true,false,false,true,false,false,true,false,true,false,false,true,false];
const profileHref = (person,username) => routeHref('profile') + encodeURIComponent(username) + '/?name=' + encodeURIComponent(person[0]) + '&location=' + encodeURIComponent(person[1]) + '&avatar=' + encodeURIComponent(person[3]);

function renderPersonCard(person,index) {
  const username = person[0].toLowerCase().replace(/[^a-z0-9]+/g,'.').replace(/^\.+|\.+$/g,'');
  const imageUrl = 'https://images.unsplash.com/' + person[3] + '?auto=format&fit=crop&w=800&q=82';
  const isOnline = onlineStatuses[index] === true;
  const presence = isOnline ? 'online' : 'offline';
  return '<article class="social-people-card social-people-card--tinder" data-people-card="' + index + '"><a class="social-people-profile-link" href="' + profileHref(person,username) + '" aria-label="Lihat profil ' + person[0] + '"><img src="' + imageUrl + '" alt="Foto profil ' + person[0] + '" loading="' + (index < 4 ? 'eager' : 'lazy') + '" decoding="async"><span class="social-people-card-shade"></span><span class="social-people-status social-people-status--' + presence + '" role="img" aria-label="' + (isOnline ? 'Sedang online' : 'Sedang offline') + '" title="' + (isOnline ? 'Online' : 'Offline') + '"><i></i></span><span class="social-people-card-copy"><strong>' + person[0] + '</strong><span class="social-people-card-meta"><span class="social-people-username">@' + username + '</span><span class="social-people-card-location">' + person[4] + ' dari Anda</span></span></span></a></article>';
}

export function renderNewPeopleSection() {
  return '<section class="social-discover-people"><section class="social-home-section social-people-discovery" id="people" data-new-people-section><div class="social-section-heading"><div><h2>Kenalan Baru</h2><p>Temukan orang yang mungkin cocok dengan Anda.</p></div><span>Untuk Anda</span></div><div class="social-people-featured"><div class="social-people-tinder-grid" data-people-grid>' + people.map(renderPersonCard).join('') + '</div></div><div class="social-section-heading social-people-recommend-heading"><div><h2>Rekomendasi lainnya</h2><p>Atur jarak untuk menemukan orang di sekitar atau lebih jauh.</p></div></div><div class="social-people-distance"><label for="people-distance">Jarak pencarian</label><select id="people-distance" data-people-distance><option value="100m">100 meter</option><option value="500m">500 meter</option><option value="1km">1 kilometer</option><option value="5km">5 kilometer</option><option value="10km">10 kilometer</option><option value="25km">25 kilometer</option><option value="50km">50 kilometer</option><option value="100km">100 kilometer</option><option value="250km">250 kilometer</option><option value="500km">500 kilometer</option><option value="1000km">1.000 kilometer</option><option value="indonesia">Seluruh Indonesia</option><option value="global">Global</option></select></div><p class="social-people-distance-note" data-distance-note>Pratinjau pilihan jarak. Rekomendasi aktual memerlukan izin lokasi dan layanan pencarian pengguna.</p></section></section>';
}

export function mountNewPeopleSection(pageRoot) {
  const section = pageRoot?.querySelector('[data-new-people-section]');
  if (!section) return () => {};
  const controller = new AbortController();
  const distance = section.querySelector('[data-people-distance]');
  const note = section.querySelector('[data-distance-note]');
  distance?.addEventListener('change',() => {
    const label = distance.selectedOptions[0]?.textContent || '';
    if (note) note.textContent = 'Cakupan dipilih: ' + label + '. Hasil aktual akan mengikuti lokasi dan layanan rekomendasi setelah terhubung.';
  },{signal:controller.signal});
  return () => controller.abort();
}
