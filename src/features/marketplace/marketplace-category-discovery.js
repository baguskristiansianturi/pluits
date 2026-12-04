const visibleCategories=[
  {name:'Fashion',interest:'Fashion',image:'photo-1483985988355-763728e1935b',alt:'Koleksi pakaian dan gaya fashion'},
  {name:'Beauty & Personal Care',interest:'Beauty',image:'photo-1556229010-6c3f2c9ca5f8',alt:'Produk perawatan dan kecantikan'},
  {name:'Rumah & Living',interest:'Rumah & Living',image:'photo-1616486338812-3dadae4b4ace',alt:'Perlengkapan dan dekorasi rumah'},
  {name:'Elektronik',interest:'Elektronik',image:'photo-1498049794561-7780e7231661',alt:'Perangkat elektronik rumah'},
  {name:'Gadget & Aksesori',interest:'Gadget',image:'photo-1511707171634-5f897ff02aa9',alt:'Perangkat gadget dan aksesori digital'},
  {name:'Konstruksi & Material',interest:'Konstruksi',image:'photo-1504307651254-35680f356dfd',alt:'Perkakas dan material bangunan'},
  {name:'Otomotif',interest:'Otomotif',image:'photo-1486262715619-67b85e0b08d3',alt:'Perlengkapan otomotif'},
  {name:'Olahraga & Hobi',interest:'Olahraga & Hobi',image:'photo-1517836357463-d25dfeac3438',alt:'Perlengkapan olahraga dan hobi'}
];
const moreCategories=[
  {name:'Food & Minuman',interest:'Food',image:'photo-1546069901-ba9599a7e63c',alt:'Makanan dan minuman termasuk produk kemasan'},
  {name:'Kesehatan',interest:'Kesehatan',image:'photo-1576091160399-112ba8d25d1d',alt:'Perlengkapan kesehatan'},
  {name:'Ibu & Anak',interest:'Ibu & Anak',image:'photo-1519689680058-324335c77eba',alt:'Perlengkapan ibu dan anak'},
  {name:'Buku & Alat Tulis',interest:'Buku & Alat Tulis',image:'photo-1544947950-fa07a98d237f',alt:'Buku dan alat tulis'},
  {name:'Hewan Peliharaan',interest:'Hewan Peliharaan',image:'photo-1548199973-03cce0bbc87b',alt:'Perlengkapan hewan peliharaan'},
  {name:'Perlengkapan Kantor',interest:'Perlengkapan Kantor',image:'photo-1497366754035-f200968a6e72',alt:'Perlengkapan kantor'},
  {name:'Peralatan Usaha',interest:'Peralatan Usaha',image:'photo-1556742049-0cfed4f6a45d',alt:'Peralatan operasional usaha'},
  {name:'Pertanian & Perkebunan',interest:'Pertanian & Perkebunan',image:'photo-1416879595882-3373a0480b5b',alt:'Perlengkapan pertanian dan perkebunan'}
];
const subcategories=[
  ['Fashion Pria','Fashion'],['Fashion Wanita','Fashion'],['Anak-anak','Fashion'],['Sepatu & Tas','Fashion'],
  ['Skincare','Beauty'],['Makeup','Beauty'],['Perawatan Tubuh','Beauty'],
  ['Dapur','Rumah & Living'],['Perabot','Rumah & Living'],['Dekorasi','Rumah & Living'],
  ['Elektronik Rumah','Elektronik'],['Gadget','Gadget'],['Komputer','Gadget'],
  ['Tools','Konstruksi'],['Material Bangunan','Konstruksi'],['Aksesori Kendaraan','Otomotif'],
  ['Perlengkapan Gym','Olahraga & Hobi'],['Buku','Buku & Alat Tulis'],['Peralatan Toko','Peralatan Usaha']
];
const photo=id=>'https://images.unsplash.com/'+id+'?w=900&fit=crop&fm=jpg&q=88';
const card=item=>'<button class="mp-category-visual" type="button" data-category-card="'+item.interest+'" aria-label="Jelajahi kategori '+item.name+'"><img src="'+photo(item.image)+'" alt="'+item.alt+'" loading="lazy" decoding="async"><span>'+item.name+'</span></button>';
export function renderMarketplaceCategoryDiscovery(){
 return '<section class="mp-category-discovery" id="category-discovery" aria-labelledby="mp-category-title"><div class="mp-category-heading"><div><small>JELAJAHI PLUITS</small><h2 id="mp-category-title">Jelajah Lebih Jauh</h2><p>Temukan kategori sesuai kebutuhan Anda.</p></div><button class="mp-category-expand" type="button" data-category-expand aria-expanded="false">Lihat Semua Kategori</button></div><div class="mp-subcategory-rail" aria-label="Jelajahi subkategori">'+subcategories.map(([label,interest])=>'<button type="button" data-category-interest="'+interest+'">'+label+'</button>').join('')+'</div><div class="mp-category-visual-grid">'+visibleCategories.map(card).join('')+moreCategories.map(item=>'<div data-category-extra hidden>'+card(item)+'</div>').join('')+'</div></section>';
}
