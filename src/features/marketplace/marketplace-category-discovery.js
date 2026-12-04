const visibleCategories=[
  {name:'Fashion',interest:'Fashion',image:'photo-1483985988355-763728e1935b',alt:'Koleksi pakaian dan gaya fashion'},
  {name:'Beauty & Personal Care',interest:'Beauty',image:'photo-1556229010-6c3f2c9ca5f8',alt:'Produk perawatan dan kecantikan'},
  {name:'Rumah Tangga',interest:'Rumah & Living',image:'photo-1556911220-e15b29be8c8f',alt:'Interior dan perlengkapan rumah'},
  {name:'Elektronik',interest:'Elektronik',image:'photo-1498049794561-7780e7231661',alt:'Perangkat elektronik'},
  {name:'Gadget & Aksesori',interest:'Gadget',image:'photo-1511707171634-5f897ff02aa9',alt:'Ponsel dan aksesori gadget'},
  {name:'Konstruksi & Material',interest:'Konstruksi',image:'photo-1504307651254-35680f356dfd',alt:'Peralatan konstruksi dan material bangunan'},
  {name:'Otomotif',interest:'Otomotif',image:'photo-1486262715619-67b85e0b08d3',alt:'Perlengkapan dan aksesori otomotif'},
  {name:'Olahraga & Hobi',interest:'Olahraga',image:'photo-1517836357463-d25dfeac3438',alt:'Perlengkapan olahraga dan aktivitas'}
];
const moreCategories=[
  {name:'Food & Minuman',interest:'Food',image:'photo-1546069901-ba9599a7e63c',alt:'Makanan dan minuman'},
  {name:'Kesehatan',interest:'Kesehatan',image:'photo-1576091160399-112ba8d25d1d',alt:'Produk kesehatan'},
  {name:'Ibu & Anak',interest:'Ibu & Anak',image:'photo-1519689680058-324335c77eba',alt:'Perlengkapan ibu dan anak'},
  {name:'Buku & Alat Tulis',interest:'Buku',image:'photo-1455390582262-044c consultar',alt:'Buku dan alat tulis'},
  {name:'Hewan Peliharaan',interest:'Hewan',image:'photo-1548199973-03cce0bbc87b',alt:'Perlengkapan hewan peliharaan'},
  {name:'Perlengkapan Kantor',interest:'Kantor',image:'photo-1497366754035-f200968a6e72',alt:'Perlengkapan kantor'},
  {name:'Peralatan Usaha',interest:'Usaha',image:'photo-1581092160562-40aa08e78837',alt:'Peralatan untuk usaha'},
  {name:'Pertanian & Perkebunan',interest:'Pertanian',image:'photo-1500382017468-9049fed747ef',alt:'Perlengkapan pertanian dan perkebunan'}
];
const subcategories=[
  ['Fashion Pria','Fashion'],['Fashion Wanita','Fashion'],['Anak-anak','Fashion'],['Sepatu & Tas','Fashion'],
  ['Skincare','Beauty'],['Makeup','Beauty'],['Perawatan Tubuh','Beauty'],
  ['Dapur','Rumah & Living'],['Perabot','Rumah & Living'],['Dekorasi','Rumah & Living'],
  ['Elektronik Rumah','Elektronik'],['Gadget','Gadget'],['Komputer','Gadget'],
  ['Tools','Konstruksi'],['Material Bangunan','Konstruksi'],['Otomotif','Otomotif']
];
const photo=id=>'https://images.unsplash.com/'+id+'?w=900&fit=crop&fm=jpg&q=88';
const card=(item,extra=false)=>'<button class="mp-category-visual" type="button" data-category-card="'+item.interest+'" aria-label="Jelajahi kategori '+item.name+'"><img src="'+photo(item.image)+'" alt="'+item.alt+'" loading="lazy" decoding="async"><span>'+item.name+'</span></button>';
export function renderMarketplaceCategoryDiscovery(){
 return '<section class="mp-category-discovery" id="category-discovery" aria-labelledby="mp-category-title"><div class="mp-category-heading"><div><small>JELAJAHI PLUITS</small><h2 id="mp-category-title">Jelajah Lebih Jauh</h2><p>Temukan kategori sesuai kebutuhan Anda.</p></div><button class="mp-category-expand" type="button" data-category-expand aria-expanded="false">Lihat Semua Kategori</button></div><div class="mp-subcategory-rail" aria-label="Jelajahi subkategori">'+subcategories.map(([label,interest])=>'<button type="button" data-category-interest="'+interest+'" data-category="'+interest+'">'+label+'</button>').join('')+'</div><div class="mp-category-visual-grid">'+visibleCategories.map(item=>card(item)).join('')+moreCategories.map(item=>'<div data-category-extra hidden>'+card(item,true)+'</div>').join('')+'</div></section>';
}
