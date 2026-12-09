import { routeHref } from '../../../config/paths.js';
import '../../../design-system/page-shell.css';
import { renderPageHeader } from '../../../design-system/page-shell.js';
import { renderIcon } from '../../../design-system/icons.js';
import './blog-page.css';
import { mountBlogTemplate, BLOG_TEMPLATE_SAMPLES } from './templates/registry.js';

const STORAGE_KEY = 'pluits:bagus-blog-drafts:v1';
const BLOG_PROFILE_KEY = 'pluits:bagus-blog-profile:v1';
const readBlogProfile = () => { try { const value = JSON.parse(localStorage.getItem(BLOG_PROFILE_KEY) || 'null'); return value && typeof value === 'object' ? value : null; } catch { return null; } };
const AUTHOR = 'Bagus Kristian Sianturi';
const readBlogOwner = user => {
  let settings = {};
  try { settings = JSON.parse(localStorage.getItem('pluits:account-settings:v1') || '{}') || {}; } catch {}
  const metadata = user?.user_metadata || {};
  const displayName = String(settings.displayName || metadata.display_name || metadata.full_name || metadata.name || AUTHOR).trim();
  const username = String(settings.username || metadata.username || 'baguskristian').trim().replace(/^@/, '');
  return {
    name: displayName.toLocaleLowerCase('id-ID') === 'bagus' ? AUTHOR : displayName,
    username: username || 'baguskristian'
  };
};
const BLOG_EDITOR_FONTS = [
  ['Inter','Inter'],['Poppins','Poppins'],['Roboto','Roboto'],['Open Sans','Open Sans'],['Lato','Lato'],['Montserrat','Montserrat'],['Nunito','Nunito'],['Nunito Sans','Nunito Sans'],['Raleway','Raleway'],['Work Sans','Work Sans'],
  ['DM Sans','DM Sans'],['Manrope','Manrope'],['Plus Jakarta Sans','Plus Jakarta Sans'],['Outfit','Outfit'],['Rubik','Rubik'],['Urbanist','Urbanist'],['Karla','Karla'],['Mulish','Mulish'],['Figtree','Figtree'],['Source Sans 3','Source Sans 3'],
  ['Playfair Display','Playfair Display'],['Lora','Lora'],['Merriweather','Merriweather'],['Libre Baskerville','Libre Baskerville'],['Cormorant Garamond','Cormorant Garamond'],['EB Garamond','EB Garamond'],['Bodoni Moda','Bodoni Moda'],['DM Serif Display','DM Serif Display'],['Prata','Prata'],['Gloock','Gloock'],
  ['Georgia','Georgia'],['Times New Roman','Times New Roman'],['Crimson Pro','Crimson Pro'],['Spectral','Spectral'],['Bitter','Bitter'],['Alegreya','Alegreya'],['Fraunces','Fraunces'],['Literata','Literata'],['Newsreader','Newsreader'],['PT Serif','PT Serif'],
  ['Oswald','Oswald'],['Bebas Neue','Bebas Neue'],['Anton','Anton'],['Barlow Condensed','Barlow Condensed'],['Archivo Black','Archivo Black'],['Space Grotesk','Space Grotesk'],['Space Mono','Space Mono'],['JetBrains Mono','JetBrains Mono'],['Fira Code','Fira Code'],['IBM Plex Mono','IBM Plex Mono']
];
const BLOG_EDITOR_FONT_MAP = new Map(BLOG_EDITOR_FONTS.map(([label,family])=>[label,family]));
const loadBlogEditorFont = family => {
  if (!BLOG_EDITOR_FONT_MAP.has(family)) return;
  const id = 'sm-blog-font-' + family.toLowerCase().replace(/[^a-z0-9]+/g,'-');
  if (document.getElementById(id)) return;
  const link = document.createElement('link'); link.id=id; link.rel='stylesheet';
  link.href='https://fonts.googleapis.com/css2?family='+encodeURIComponent(family).replace(/%20/g,'+')+':wght@400;500;600;700&display=swap';
  document.head.append(link);
};
const loadBlogFontCatalog = () => {
  if(document.getElementById('sm-blog-font-catalog')) return;
  const families=BLOG_EDITOR_FONTS.map(([label])=>'family='+encodeURIComponent(label).replace(/%20/g,'+')+':wght@400').join('&');
  const link=document.createElement('link');link.id='sm-blog-font-catalog';link.rel='stylesheet';
  link.href='https://fonts.googleapis.com/css2?'+families+'&display=swap';document.head.append(link);
};

const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const BAGUSIN_MIGRATION_KEY = 'pluits:bagusin-article-migration:v1';
const BAGUSIN_PERMANENT_DELETE_KEY = 'pluits:bagusin-article-permanent-deletes:v1';
const readPermanentBlogDeletes = () => {
  try {
    const value = JSON.parse(localStorage.getItem(BAGUSIN_PERMANENT_DELETE_KEY) || '[]');
    return Array.isArray(value) ? value.filter(id => typeof id === 'string') : [];
  } catch { return []; }
};
const markPermanentBlogDelete = (id) => {
  try {
    const deleted = new Set(readPermanentBlogDeletes());
    deleted.add(String(id));
    localStorage.setItem(BAGUSIN_PERMANENT_DELETE_KEY, JSON.stringify([...deleted]));
  } catch {}
};
const BAGUSIN_MIGRATED_ARTICLE = {
  "id": "bagusin-pantai-kuta-bali-2026-10-07",
  "title": "Pantai Kuta Bali, Tempat Terbaik untuk Melamun di Keramaian",
  "category": "Perjalanan · Bali",
  "excerpt": "Sebuah catatan tentang Kuta, kenangan pertama kali sampai di Bali pada 2011, dan bagaimana sebuah tempat yang ramai bisa menyimpan bagian dari hidup kita sendiri.",
  "publishedAt": "2026-10-07T00:00:00+07:00",
  "createdAt": "2026-10-07T00:00:00+07:00",
  "updatedAt": "2026-10-07T00:00:00+07:00",
  "coverImage": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85",
  "body": "Saya kadang berpikir, mungkin saya datang ke Pantai Kuta bukan untuk melihat pantainya lagi. Entahlah. Sudah terlalu sering.\n\nKuta yang dulu hanya saya kenal dari jauh\n\nDulu, melihat tempat ini rasanya berbeda.\n\nJauh sebelum saya sampai di Bali, Kuta sudah lebih dulu ada di kepala saya. Saya mengenalnya dari televisi, dari koran, dari radio. Waktu itu Bali terasa seperti tempat yang begitu jauh. Sesuatu yang mungkin bagus untuk dilihat, tetapi belum tentu pernah saya datangi.\n\nKuta salah satu nama yang paling sering terdengar.\n\nDan seperti banyak hal yang hanya kita kenal dari cerita orang lain, saya membayangkannya dengan cara saya sendiri.\n\nSampai tahun 2011 saya benar-benar sampai di Bali.\n\nSaya masih ingat rasanya ketika pertama kali melihat Kuta.\n\nTidak ada teriakan. Tidak ada lari ke pantai. Tidak ada sesuatu yang berlebihan.\n\nSaya hanya melihat.\n\nTernyata begini tempatnya.\n\nMungkin bagi orang lain biasa saja. Tetapi bagi saya waktu itu, ada rasa kagum yang cukup dalam. Bukan semata-mata karena pantainya.\n\nLebih karena saya sedang melihat sesuatu yang selama bertahun-tahun hanya saya kenal dari jauh.\n\nAda perasaan seperti ketika sesuatu yang selama ini hanya ada dalam bayangan akhirnya berdiri tepat di depan mata.\n\nSaya sudah sampai.\n\nItu saja sebenarnya sudah cukup membuat saya kagum.\n\nKuta masih layak dikunjungi?\n\nLalu sekarang, setelah bertahun-tahun tinggal di Bali, kalau ada yang bertanya kepada saya:\n\n“Kuta masih worth it dikunjungi?”\n\nJawaban saya mungkin tidak akan sesederhana iya atau tidak.\n\nKalau yang dicari adalah pantai yang sepi, air yang terasa sangat jernih, atau tempat yang jauh dari keramaian, mungkin saya tidak akan menyuruh datang ke Kuta.\n\nKuta tetap Kuta.\n\nRamai. Aktivitasnya banyak. Orang datang dan pergi.\n\nSore hari semakin ramai karena orang menunggu matahari turun.\n\nBahkan sekarang pun, Kuta masih menjadi salah satu tempat yang paling mudah untuk memperkenalkan seseorang kepada suasana Bali. Pantainya masih terbuka untuk siapa saja, sunset masih menjadi bagian dari daya tariknya, dan ombaknya masih membuat kawasan ini dikenal sebagai tempat belajar surfing.\n\nTetapi kalau pertanyaannya sedikit berbeda...\n\n“Kalau pertama kali ke Bali, Kuta masih perlu didatangi?”\n\nSaya akan bilang, mungkin iya.\n\nBukan karena Kuta pantai terbaik\n\nBukan karena Kuta adalah pantai terbaik.\n\nBahkan saya sendiri punya pantai yang lebih saya sukai.\n\nSaya lebih suka Dreamland.\n\nAda pantai-pantai lain yang menurut saya lebih menarik kalau tujuan kita memang hanya mencari pemandangan.\n\nTapi ada sesuatu dari Kuta yang tidak bisa digantikan begitu saja oleh pantai yang lebih indah.\n\nKuta punya cerita yang berbeda.\n\nBagi saya, dan mungkin bagi sebagian orang dari generasi tertentu, nama Kuta sudah dikenal bahkan sebelum kami tahu seperti apa Bali sebenarnya.\n\nKami mengenalnya dari layar televisi. Dari koran. Dari radio. Dari cerita orang.\n\nJadi ketika akhirnya sampai di sana, yang dilihat bukan cuma pantainya.\n\n“Oh... ternyata ini tempat yang selama ini saya dengar.”\n\nDan mungkin itu alasan saya masih bisa mengatakan Kuta layak dikunjungi, terutama kalau itu adalah pertama kalinya seseorang datang ke Bali.\n\nDatang saja, tanpa terlalu banyak berharap\n\nDatang saja.\n\nTidak perlu berharap terlalu banyak.\n\nTidak perlu memaksanya menjadi pantai terindah yang pernah dilihat.\n\nLihat saja seperti apa Kuta sekarang.\n\nRasakan keramaiannya.\n\nBiarkan tempat itu berbicara dengan caranya sendiri.\n\nKarena mungkin Kuta tidak akan memberikan perasaan yang sama kepada semua orang.\n\nDan memang tidak harus.\n\nYang sebenarnya saya cari\n\nSaya sendiri pernah mendapatkan perasaan yang berbeda dari tempat ini.\n\nBukan sekali.\n\nDan mungkin justru itu masalahnya.\n\nSetelah saya mengenal Kuta, tempat ini menjadi biasa.\n\nSaya datang lagi.\n\nTidak ada apa-apa.\n\nDatang lagi.\n\nTetap biasa.\n\nSampai akhirnya saya sadar, mungkin selama ini saya bukan sedang mencari sesuatu dari Kuta.\n\nSaya sedang mencari sesuatu yang pernah saya rasakan di sana.\n\nDan itu dua hal yang berbeda.\n\nBukan Kuta yang saya rindukan\n\nAda seseorang yang pernah datang bersama saya.\n\nBukan seseorang yang hanya tinggal sebagai cerita lama.\n\nOrangnya masih ada.\n\nHanya saja waktu tidak pernah benar-benar mau mengembalikan kita ke keadaan yang sama.\n\nDulu kami pernah berada di tempat ini.\n\nDan ketika saya datang lagi sendiri, mungkin tanpa sadar saya berharap tempat ini bisa mengembalikan sedikit saja perasaan yang pernah ada.\n\nSaya mencoba.\n\nTernyata tidak bisa.\n\nPantainya masih sama-sama ada.\n\nKeramaiannya masih ada.\n\nLangit masih berubah ketika sore datang.\n\nTetapi perasaan itu tidak ikut kembali.\n\nMungkin karena yang saya rindukan bukan Kuta. Saya merindukan bagaimana rasanya berada di Kuta bersamanya.\n\nTempat dan manusia\n\nDan baru setelah itu saya mengerti sesuatu yang sebelumnya tidak pernah saya pikirkan.\n\nMungkin memang bukan tempat yang membuat sebuah tempat menjadi istimewa.\n\nMungkin manusialah yang membuatnya demikian.\n\nSebab ada tempat yang secara objektif biasa saja, tetapi ketika mengingatnya kita bisa merasakan sesuatu yang begitu dalam.\n\nDan ada tempat yang menurut banyak orang luar biasa, tetapi ketika kita datang, rasanya tidak ada apa-apa.\n\nKarena tempat hanya menyediakan ruang. Kita yang mengisinya dengan kehidupan.\n\nDengan orang. Dengan percakapan. Dengan kebahagiaan. Dengan sesuatu yang pada saat itu mungkin kita anggap biasa saja.\n\nSampai suatu hari kita kehilangan keadaan itu.\n\nBaru kemudian kita sadar...\n\nternyata waktu itu sangat berarti.\n\nMelihat orang lain datang untuk pertama kali\n\nSaya pernah melihat sekelompok orang yang baru masuk ke area pantai.\n\nSaya tidak mengenal mereka.\n\nTetapi saya sempat memperhatikan mereka.\n\nDan saya tahu perasaan itu.\n\nMereka sedang melihat sesuatu untuk pertama kalinya.\n\nAda rasa kagum yang tidak perlu diteriakkan.\n\nSaya pernah berada di posisi itu.\n\nSaya pernah menjadi orang yang datang ke Kuta dan berpikir bahwa akhirnya saya benar-benar sampai di tempat yang selama ini hanya saya lihat dari jauh.\n\nDan mungkin mereka juga sedang memulai sesuatu.\n\nMungkin suatu hari Kuta hanya menjadi satu tempat yang pernah mereka datangi.\n\nMungkin juga tidak.\n\nMungkin bertahun-tahun lagi, salah satu dari mereka akan kembali dan menemukan bahwa tempat ini ternyata menyimpan sesuatu yang jauh lebih besar daripada pantai.\n\nKarena kita tidak pernah tahu kenangan mana yang sedang kita buat ketika sedang menjalaninya.\n\nKita baru mengetahuinya ketika semuanya sudah lewat.\n\nMengapa saya melamun di Kuta\n\nDan mungkin itu yang membuat saya sekarang lebih sering melamun ketika berada di Kuta.\n\nBukan karena saya tidak punya apa-apa untuk dilakukan.\n\nBukan juga karena Kuta begitu indah sampai saya tidak bisa berpaling.\n\nSaya hanya sedang mengingat.\n\nTentang pertama kali sampai di Bali.\n\nTentang rasa kagum yang dulu pernah saya punya.\n\nTentang seseorang yang pernah membuat tempat ini terasa berbeda.\n\nDan tentang diri saya sendiri yang ternyata sudah berjalan cukup jauh dari orang yang pertama kali berdiri di pantai ini pada 2011.\n\nDulu saya datang untuk melihat Kuta\n\nMungkin itu sebabnya saya tidak pernah benar-benar bisa mengatakan Kuta itu bagus atau tidak bagus.\n\nKarena bagi saya, pertanyaannya sudah berubah.\n\nDulu saya datang untuk melihat Kuta.\n\nSekarang saya datang dan justru melihat kembali sebagian dari hidup saya sendiri.\n\nDulu saya datang untuk melihat Kuta. Sekarang saya datang dan justru melihat kembali sebagian dari hidup saya sendiri.\n\nDan mungkin...\n\nitu yang membuat sebuah tempat menjadi berharga.\n\nBukan karena tempat tersebut selalu indah.\n\nTetapi karena pernah ada bagian dari hidup kita yang tertinggal di sana.\n\nEnd note\n\nSebuah tempat bisa menjadi berharga bukan karena selalu indah, tetapi karena pernah ada bagian dari hidup kita yang tertinggal di sana."
};
const readDrafts = () => {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    const articles = Array.isArray(value) ? value : [];
    const alreadyMigrated = localStorage.getItem(BAGUSIN_MIGRATION_KEY) === '1';
    const permanentlyDeleted = readPermanentBlogDeletes().includes(BAGUSIN_MIGRATED_ARTICLE.id);
    if (!articles.some(article => article.id === BAGUSIN_MIGRATED_ARTICLE.id) && !permanentlyDeleted) {
      const restored = [...articles, BAGUSIN_MIGRATED_ARTICLE];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(restored));
      localStorage.setItem(BAGUSIN_MIGRATION_KEY, '1');
      return restored;
    }
    if (!alreadyMigrated) localStorage.setItem(BAGUSIN_MIGRATION_KEY, '1');
    return articles;
  } catch {
    return readPermanentBlogDeletes().includes(BAGUSIN_MIGRATED_ARTICLE.id) ? [] : [BAGUSIN_MIGRATED_ARTICLE];
  }
};
const formatDate = (value) => {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return '';
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone:'Asia/Makassar', day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit', hour12:true }).formatToParts(date);
  const get = (type) => parts.find((part) => part.type === type)?.value || '';
  return get('day') + '/' + get('month') + '/' + get('year') + ' . ' + get('hour') + '.' + get('minute') + ' ' + get('dayPeriod').toLowerCase();
};
const makeId = () => 'blog-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2,8);
const renderSafeArticleBody = (value) => {
  const raw = String(value || '');
  if (!/<\/?(p|h[1-6]|strong|b|em|i|u|blockquote|ul|ol|li|table|thead|tbody|tr|th|td|a|img|br)\b/i.test(raw)) {
    return raw.split(/\n\s*\n/).map(part => '<p>' + escapeHtml(part).replace(/\n/g,'<br>') + '</p>').join('');
  }
  const parsed = new DOMParser().parseFromString(raw, 'text/html');
  const allowed = new Set(['P','H2','H3','H4','STRONG','B','EM','I','U','BLOCKQUOTE','UL','OL','LI','DIV','TABLE','THEAD','TBODY','TR','TH','TD','A','IMG','BR']);
  const clean = node => {
    [...node.childNodes].forEach(child => {
      if (child.nodeType === 1) {
        if (!allowed.has(child.tagName)) { child.replaceWith(document.createTextNode(child.textContent || '')); return; }
        [...child.attributes].forEach(attr => {
          const name=attr.name.toLowerCase(), val=attr.value.trim();
          const safeUrl=/^(https?:|mailto:|data:image\/(png|jpeg|webp);base64,)/i.test(val);
          const safeInternalHref=child.tagName==='A' && name==='href' && val.startsWith('/') && !val.startsWith('//');
          if ((child.tagName==='UL' && name==='class' && val==='sm-blog-list-arrow') || (child.tagName==='OL' && name==='type' && ['1','A'].includes(val)) || safeInternalHref || (child.tagName==='IMG' && ['src','alt'].includes(name) && (name==='alt'||safeUrl)) || (['TD','TH'].includes(child.tagName)&&['colspan','rowspan'].includes(name)) || (child.tagName==='DIV' && name==='class' && val==='sm-blog-table-scroll')) return;
          child.removeAttribute(attr.name);
        });
        clean(child);
      } else if (child.nodeType !== 3) child.remove();
    });
  };
  clean(parsed.body);
  return parsed.body.innerHTML;
};

// Legacy vocabulary retained for compatibility; the UI only shows categories entered on user articles.
const BLOG_CATEGORIES = ['Cerita','Perjalanan','Keluarga','Pemikiran','Informasi'];
const BLOG_TEMPLATE = 'WIX_PERSONAL_NATURAL';
const templateIdFor = (profile) => profile?.template || BLOG_TEMPLATE;

function openBlogTemplateLibrary(root, { onChoose, selected = BLOG_TEMPLATE } = {}) {
  const existing = root.querySelector('[data-blog-template-library]');
  if (existing) existing.remove();
  const overlay = document.createElement('div');
  overlay.className = 'sm-blog-template-overlay';
  overlay.dataset.blogTemplateLibrary = 'true';
  overlay.innerHTML = '<section class="sm-blog-template-dialog" role="dialog" aria-modal="true" aria-label="Pustaka template Blog">'
    + '<header><div><span class="sm-blog-eyebrow">PUSTAKA TEMPLATE</span><h2>Pilih tampilan Blog</h2><p>Kenali tampilan blog sebelum menggunakannya.</p></div><button type="button" data-template-close aria-label="Tutup">×</button></header>'
    + '<div class="sm-blog-template-option"><div><strong>Personal Natural</strong><span>Tampilan blog personal yang hangat dan editorial</span></div><button type="button" data-template-preview>Preview</button></div>'
    + '<div class="sm-blog-template-preview" data-template-preview-stage hidden>'
    + '<div class="sm-blog-template-preview-toolbar"><button type="button" data-template-back aria-label="Kembali ke pustaka">‹</button><strong>Preview</strong><span></span></div>'
    + '<div class="sm-blog-phone-wrap"><div class="sm-blog-phone" aria-label="Preview blog dalam iPhone">'
    + '<div class="sm-blog-phone-status"><span>9:41</span><span class="sm-blog-phone-status-icons"><i></i><i></i><b></b></span></div>'
    + '<div class="sm-blog-phone-screen" data-phone-scroll><div class="sm-blog-phone-content" data-template-preview-content></div></div>'
    + '<div class="sm-blog-phone-home"><span></span></div></div></div>'
    + '<div class="sm-blog-template-use"><button type="button" data-template-use>Gunakan template ini</button></div></div></section>';
  root.append(overlay);
  const stage = overlay.querySelector('[data-template-preview-stage]');
  const previewContent = stage.querySelector('[data-template-preview-content]');
  let unmountPreview = null;
  const close = () => { if (typeof unmountPreview === 'function') unmountPreview(); overlay.remove(); };
  overlay.addEventListener('click', event => {
    if (event.target === overlay || event.target.closest('[data-template-close]')) { close(); return; }
    if (event.target.closest('[data-template-preview]')) {
      overlay.classList.add('is-template-preview');
      overlay.querySelector('header').hidden = true;
      overlay.querySelector('.sm-blog-template-option').hidden = true;
      stage.hidden = false;
      unmountPreview = mountBlogTemplate({
        root: previewContent,
        templateId: 'WIX_PERSONAL_NATURAL',
        blogProfile: { id:'template-preview', name:'Cerita di Sela Hari', username:'ceritadisela', description:'Kumpulan cerita kecil, perjalanan, keluarga, dan hal-hal yang ingin dikenang.', template:'WIX_PERSONAL_NATURAL', identityDisplay:'logo-name' },
        published: BLOG_TEMPLATE_SAMPLES,
        author: 'Nama Penulis',
        escapeHtml,
        formatDate,
        routeHref
      });
      return;
    }
    if (event.target.closest('[data-template-back]')) {
      if (typeof unmountPreview === 'function') unmountPreview();
      unmountPreview = null;
      stage.hidden = true;
      overlay.classList.remove('is-template-preview');
      overlay.querySelector('header').hidden = false;
      overlay.querySelector('.sm-blog-template-option').hidden = false;
      return;
    }
    if (event.target.closest('[data-template-use]')) {
      onChoose?.('WIX_PERSONAL_NATURAL');
      close();
    }
  });
}

const compressBlogImage = (file) => new Promise((resolve, reject) => {
  if (!file || !file.type?.startsWith('image/')) { reject(new Error('Pilih file gambar yang valid.')); return; }
  const reader = new FileReader();
  reader.onerror = () => reject(new Error('Gambar tidak dapat dibaca.'));
  reader.onload = () => {
    const image = new Image();
    image.onerror = () => reject(new Error('Format gambar tidak dapat dibuka.'));
    image.onload = () => {
      const maxSide = 1440;
      const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(image.width * scale));
      canvas.height = Math.max(1, Math.round(image.height * scale));
      const context = canvas.getContext('2d');
      if (!context) { reject(new Error('Perangkat tidak dapat memproses gambar.')); return; }
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/webp', 0.76));
    };
    image.src = String(reader.result);
  };
  reader.readAsDataURL(file);
});

export function mountBlogPage({ root, user = null } = {}) {
  if (!root) return () => {};
  let blogProfile = readBlogProfile();
  const routeQuery = new URLSearchParams(window.location.search);
  const isEditorRoute = /\/blog\/editor\/?$/.test(window.location.pathname);
  const requestedArticleId = isEditorRoute ? null : routeQuery.get('article');
  if (requestedArticleId) {
    const ownerPreview = routeQuery.get('owner') === '1';
    const article = readDrafts().find(item => String(item?.id || '') === requestedArticleId && !item.deletedAt && (ownerPreview || (item.publishedAt && !item.privateAt && !item.scheduledAt)));
    if (!article) {
      root.innerHTML = '<div class="pl-page-shell pl-page-shell--surface pl-page-shell--standard-content sm-blog-page sm-blog-article-page"><main class="pl-page-main sm-blog-article-main"><a class="sm-blog-article-back" href="' + routeHref('blog') + '?preview=1">← Kembali ke Blog</a><section class="sm-blog-article-not-found"><h1>Artikel tidak ditemukan</h1><p>Artikel ini mungkin sudah tidak dipublikasikan atau tautannya sudah tidak berlaku.</p><a href="' + routeHref('profile') + '">Kembali ke profil</a></section></main></div>';
      return () => {};
    }
    const profile = blogProfile || { name: 'Blog PLUITS' };
    const owner = readBlogOwner(user);
    if (ownerPreview) {
      return mountBlogTemplate({
        root,
        templateId: templateIdFor(profile),
        blogProfile: profile,
        published: [article],
        author: owner.name,
        authorUsername: owner.username,
        escapeHtml,
        formatDate,
        routeHref,
        renderArticleBody: renderSafeArticleBody
      });
    }
    const articleAuthor = escapeHtml(owner.name);
    const articleUsername = escapeHtml(owner.username);
    const publicationName = escapeHtml(profile.name || 'Blog PLUITS');
    const paragraphs = renderSafeArticleBody(article.body || article.content || article.excerpt || '');
    const publishedDate = (article.firstPublishedAt || article.publishedAt || article.feedPostedAt) ? formatDate(article.firstPublishedAt || article.publishedAt || article.feedPostedAt) : '';
    const cover = article.coverImage ? '<img class="sm-blog-article-cover" src="' + escapeHtml(article.coverImage) + '" alt="' + escapeHtml(article.title || 'Sampul artikel') + '">' : '';
    root.innerHTML = '<div class="pl-page-shell pl-page-shell--surface pl-page-shell--standard-content sm-blog-page sm-blog-article-page">'
      + renderPageHeader({ brandHref: routeHref('home'), label: 'PLUITS · Artikel', rightContent: '<a class="sm-blog-article-account-link" href="' + routeHref('blog') + '?preview=1">Blog · ' + publicationName + '</a>', className: 'sm-blog-header' })
      + '<main class="pl-page-main sm-blog-article-main"><a class="sm-blog-article-back" href="' + routeHref('blog') + '?preview=1">← Semua artikel Blog</a>'
      + '<article class="sm-blog-article"><header class="sm-blog-article-heading"><span class="sm-blog-article-category">' + escapeHtml(article.category || 'BLOG') + '</span><h1>' + escapeHtml(article.title || 'Artikel Blog') + '</h1><p class="sm-blog-article-excerpt">' + escapeHtml(article.excerpt || '') + '</p><div class="sm-blog-article-byline"><span class="sm-blog-article-avatar">' + articleAuthor.slice(0,1) + '</span><span><strong>' + articleAuthor + '</strong><small>@' + articleUsername + (publishedDate ? ' · ' + escapeHtml(publishedDate) : '') + '</small></span></div></header>'
      + cover + '<div class="sm-blog-article-content">' + paragraphs + '</div>'
      + '<footer class="sm-blog-article-footer"><a href="' + routeHref('blog') + '?preview=1">Kunjungi ' + publicationName + ' →</a><a href="' + routeHref('profile') + '?tab=blog">Lihat profil penulis</a></footer></article></main></div>';
    const shareButton = root.querySelector('[data-blog-article-share]');
    shareButton?.addEventListener('click', () => {
      const shareData = { title: article.title || 'Artikel PLUITS', text: article.excerpt || '', url: window.location.href };
      if (navigator.share) navigator.share(shareData).catch(() => {});
      else if (navigator.clipboard?.writeText) navigator.clipboard.writeText(window.location.href).catch(() => {});
    });
    return () => {};
  }
  if (blogProfile && routeQuery.get('preview') === '1') {
    const renderPublicBlog = () => {
      const currentProfile = readBlogProfile() || blogProfile;
      const published = readDrafts().filter(article => Boolean(article.publishedAt) && !article.privateAt && !article.deletedAt && !article.scheduledAt).sort((a,b)=>String(b.publishedAt).localeCompare(String(a.publishedAt)));
      const owner = readBlogOwner(user);
      return mountBlogTemplate({ root, templateId: templateIdFor(currentProfile), blogProfile: currentProfile, published, author: owner.name, authorUsername: owner.username, escapeHtml, formatDate, routeHref });
    };
    let unmountPublicBlog = renderPublicBlog();
    const refreshPublicBlog = event => {
      if (event.key !== null && event.key !== STORAGE_KEY && event.key !== BLOG_PROFILE_KEY) return;
      unmountPublicBlog?.();
      blogProfile = readBlogProfile() || blogProfile;
      unmountPublicBlog = renderPublicBlog();
    };
    window.addEventListener('storage', refreshPublicBlog);
    return () => { window.removeEventListener('storage', refreshPublicBlog); unmountPublicBlog?.(); };
  }
  if (!blogProfile) {
    root.innerHTML = '<div class="pl-page-shell pl-page-shell--surface pl-page-shell--standard-content sm-blog-page sm-blog-setup-page">'
      + renderPageHeader({ brandHref: routeHref('dashboard'), label: 'PLUITS — Create Blog', rightContent: '', className: 'sm-blog-header' })
      + '<main class="pl-page-main sm-blog-main"><a class="sm-blog-back" href="' + routeHref('dashboard') + '">' + renderIcon('arrow') + '<span>Kembali ke Create</span></a>'
      + '<section class="sm-blog-hero"><span class="sm-blog-eyebrow">CREATE · IDENTITAS BLOG</span><h1>Buat Blog Anda</h1><p>Sebelum menulis artikel, siapkan nama dan identitas Blog yang akan menjadi bagian dari profil PLUITS Anda.</p></section>'
      + '<section class="sm-blog-setup-card"><form data-blog-setup-form class="sm-blog-editor-form">'
      + '<input type="hidden" name="template" value="WIX_PERSONAL_NATURAL">'
      + '<div class="sm-blog-template-selected"><div><strong>Template yang dipilih</strong><span data-selected-template-name>Personal Natural</span></div><button type="button" data-open-template-library>Lihat &amp; pilih template</button></div>'
      + '<label>Nama Blog<input name="blogName" maxlength="70" required placeholder="Contoh: Bagus Stories"></label>'
      + '<label>Deskripsi Blog<textarea name="description" rows="3" maxlength="240" placeholder="Ceritakan tema dan hal yang akan dibagikan melalui Blog ini."></textarea></label>'
      + '<p class="sm-blog-editor-status" data-blog-setup-status>Blog ini terhubung ke profil PLUITS Bagus Kristian Sianturi. Pengaturan disimpan di browser ini untuk tahap awal.</p>'
      + '<div class="sm-blog-editor-actions"><button type="submit" class="sm-blog-save-draft">Buat Blog</button></div></form></section></main></div>'
      + '</div>';
    root.querySelector('[data-open-template-library]')?.addEventListener('click',()=>openBlogTemplateLibrary(root,{onChoose:id=>{const input=root.querySelector('[name="template"]');if(input)input.value=id;const label=root.querySelector('[data-selected-template-name]');if(label)label.textContent=id==='WIX_PERSONAL_NATURAL'?'Personal Natural':'Template Blog';}}));
    root.querySelector('[data-blog-setup-form]')?.addEventListener('submit', (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const data = new FormData(form);
      const name = String(data.get('blogName') || '').trim();
      if (!name) { form.reportValidity(); return; }
      const now = new Date().toISOString();
      const profile = { id: makeId(), ownerId: 'pluits-first-user-bagus', name, description: String(data.get('description') || '').trim(), template: String(data.get('template') || BLOG_TEMPLATE), createdAt: now, updatedAt: now };
      try { localStorage.setItem(BLOG_PROFILE_KEY, JSON.stringify(profile)); }
      catch { const status = root.querySelector('[data-blog-setup-status]'); if (status) status.textContent = 'Penyimpanan browser tidak tersedia. Periksa ruang penyimpanan perangkat lalu coba lagi.'; return; }
      mountBlogPage({ root, user });
    });
    return () => {};
  }
  let drafts = readDrafts();
  // Artikel di folder Dihapus akan dihapus permanen setelah 30 hari.
  const BLOG_TRASH_RETENTION_MS = 30 * 24 * 60 * 60 * 1000;
  const purgeExpiredBlogTrash = () => {
    const now = Date.now();
    const before = drafts.length;
    const expiredIds = [];
    drafts = drafts.filter(article => {
      if (!article.deletedAt) return true;
      const deletedAt = new Date(article.deletedAt).getTime();
      const keep = !Number.isFinite(deletedAt) || now - deletedAt < BLOG_TRASH_RETENTION_MS;
      if (!keep) expiredIds.push(article.id);
      return keep;
    });
    expiredIds.forEach(markPermanentBlogDelete);
    if (drafts.length !== before) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts)); } catch {} }
  };
  purgeExpiredBlogTrash();
  let editingId = null;
  let activeTab = 'published';
  let query = '';
  const navigateToBlogEditor = (articleId = null) => {
    const href = routeHref('blog') + 'editor/' + (articleId ? '?article=' + encodeURIComponent(articleId) : '');
    window.history.pushState({}, '', href);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };
  const navigateToBlogDashboard = () => {
    window.history.pushState({}, '', routeHref('blog'));
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  const saveDrafts = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts)); return true; }
    catch { return false; }
  };
  const renderBlogSettings = () => {
    root.innerHTML = '<div class="pl-page-shell pl-page-shell--surface pl-page-shell--standard-content sm-blog-page sm-blog-settings-screen">'
      + renderPageHeader({ brandHref: routeHref('social'), label: 'PLUITS — Pengaturan Blog', rightContent: '', className: 'sm-blog-header' })
      + '<main class="pl-page-main sm-blog-main"><button type="button" class="sm-blog-back" data-back-blog-workspace>' + renderIcon('arrow') + '<span>Kembali ke Blog</span></button>'
      + '<section class="sm-blog-hero"><span class="sm-blog-eyebrow">PENGATURAN BLOG</span><h1>Pengaturan Blog</h1><p>Atur identitas, tampilan, dan blok yang membentuk halaman Blog Anda.</p></section>'
      + '<section class="sm-blog-settings-panel sm-blog-settings-panel--page"><form class="sm-blog-editor-form sm-blog-settings-form" data-blog-settings-form>'
      + '<div class="sm-blog-editor-heading"><div><span class="sm-blog-eyebrow">IDENTITAS BLOG</span><h2>Identitas dan tampilan Blog</h2></div></div>'
      + '<label>Nama Blog<input name="blogName" maxlength="70" required value="'+escapeHtml(blogProfile.name||'')+'"></label>'
      + '<label>Deskripsi Blog<textarea name="description" rows="3" maxlength="240">'+escapeHtml(blogProfile.description||'')+'</textarea></label>'
      + '<fieldset class="sm-blog-settings-fieldset"><legend>Identitas di bagian atas Blog</legend><div class="sm-blog-identity-options">'
      + '<label><input type="radio" name="identityDisplay" value="logo-name" '+((blogProfile.identityDisplay||'logo-name')==='logo-name'?'checked':'')+'> Logo dan nama</label>'
      + '<label><input type="radio" name="identityDisplay" value="logo" '+(blogProfile.identityDisplay==='logo'?'checked':'')+'> Logo saja</label>'
      + '<label><input type="radio" name="identityDisplay" value="name" '+(blogProfile.identityDisplay==='name'?'checked':'')+'> Nama saja</label></div>'
      + '<label>Logo Blog<input type="file" name="blogLogoFile" accept="image/*"><small>Unggah logo dari perangkat.</small></label>'
      + '<div class="sm-blog-settings-image-preview" data-blog-logo-preview>'+(blogProfile.logoImage?'<img src="'+blogProfile.logoImage+'" alt="Logo Blog">':'<span>Pratinjau logo</span>')+'</div>'
      + '<label>Gambar Hero<input type="file" name="blogHeroFile" accept="image/*"><small>Gambar utama di bagian atas halaman Blog.</small></label>'
      + '<div class="sm-blog-settings-image-preview sm-blog-settings-image-preview--hero" data-blog-hero-preview>'+(blogProfile.heroImage?'<img src="'+blogProfile.heroImage+'" alt="Gambar Hero Blog">':'<span>Pratinjau gambar Hero</span>')+'</div></fieldset>'
      + '<fieldset class="sm-blog-settings-fieldset sm-blog-block-settings"><legend>Pengaturan Blok</legend><div class="sm-blog-template-setting"><div><strong>Template Blog</strong><small>Pilih desain dan tinjau tampilan lengkap sebelum menerapkannya.</small></div><button type="button" class="sm-blog-settings-template-button" data-open-template-library>Jelajahi Pustaka Template</button></div></fieldset>'
      + '<div class="sm-blog-editor-actions"><button type="submit" class="sm-blog-save-draft">Simpan pengaturan</button><a class="sm-blog-export" href="'+routeHref('blog')+'?preview=1">'+renderIcon('eye')+' Pratinjau Blog</a></div>'
      + '<p class="sm-blog-editor-status" data-blog-settings-status role="status">Logo, Hero, dan identitas akan diterapkan pada pratinjau setelah disimpan.</p></form></section></main></div>';
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const renderCards = () => {
    const statusOf = article => article.deletedAt ? 'deleted' : article.privateAt ? 'private' : article.scheduledAt && !article.publishedAt ? 'scheduled' : article.publishedAt ? 'published' : 'draft';
    const filtered = drafts.filter(article => {
      const haystack = (article.title + ' ' + article.excerpt + ' ' + article.category).toLocaleLowerCase('id-ID');
      return statusOf(article) === activeTab && haystack.includes(query.toLocaleLowerCase('id-ID'));
    }).sort((a,b)=>String(b.updatedAt||b.createdAt).localeCompare(String(a.updatedAt||a.createdAt)));
    const labels = {published:'Dipublikasikan',draft:'Draf',scheduled:'Terjadwal',private:'Privat',deleted:'Dihapus'};
    const card = article => {
      const status = statusOf(article);
      const trashDaysLeft = status === 'deleted' ? Math.max(0, 30 - Math.floor((Date.now() - new Date(article.deletedAt).getTime()) / 86400000)) : null;
      const dateMeta = status === 'deleted'
        ? 'Dihapus ' + formatDate(article.deletedAt)
        : status === 'scheduled'
          ? 'Dijadwalkan ' + formatDate(article.scheduledAt)
          : status === 'published'
            ? 'Dipublikasikan ' + formatDate(article.publishedAt)
            : status === 'private'
              ? 'Disimpan privat ' + formatDate(article.privateAt)
              : 'Disimpan ' + formatDate(article.updatedAt || article.createdAt);
      const menuActions = status === 'deleted'
        ? '<button type="button" data-restore-article="' + escapeHtml(article.id) + '">Pulihkan ke draf</button>'
        : (status === 'published'
          ? '<button type="button" data-make-private="' + escapeHtml(article.id) + '">Jadikan privat</button><button type="button" data-make-draft="' + escapeHtml(article.id) + '">Simpan sebagai draf</button>'
          : status === 'private'
            ? '<button type="button" data-make-public="' + escapeHtml(article.id) + '">Publikasikan</button><button type="button" data-make-draft="' + escapeHtml(article.id) + '">Simpan sebagai draf</button>'
            : status === 'draft'
              ? '<button type="button" data-publish-now="' + escapeHtml(article.id) + '">Publikasikan</button><button type="button" data-make-private="' + escapeHtml(article.id) + '">Simpan sebagai privat</button>'
              : '<button type="button" data-publish-now="' + escapeHtml(article.id) + '">Terbitkan sekarang</button>')
          + (status === 'deleted' ? '' : '<button type="button" data-edit-draft="' + escapeHtml(article.id) + '">Edit</button>');
      const articleHref = status === 'deleted' ? '' : routeHref('blog') + '?article=' + encodeURIComponent(article.id) + '&owner=1';
      const imageContent = article.coverImage
        ? '<div class="sm-blog-card-art sm-blog-card-art--uploaded"><img src="' + escapeHtml(article.coverImage) + '" alt="' + escapeHtml(article.title || 'Sampul artikel') + '"><span class="sm-blog-card-category">' + escapeHtml(article.category || 'Artikel') + '</span></div>'
        : '<div class="sm-blog-card-art sm-blog-card-art--journal"><span class="sm-blog-card-category">' + escapeHtml(article.category || 'Artikel') + '</span></div>';
      const image = articleHref ? '<a class="sm-blog-card-open sm-blog-card-open--image" href="' + articleHref + '">' + imageContent + '</a>' : imageContent;
      const title = escapeHtml(article.title || 'Tulisan tanpa judul');
      const titleContent = articleHref ? '<a class="sm-blog-card-open sm-blog-card-title-link" href="' + articleHref + '"><h2>' + title + '</h2></a>' : '<h2>' + title + '</h2>';
      return '<article class="sm-blog-card sm-blog-card--' + status + ' sm-blog-card--template-' + templateIdFor(blogProfile).toLowerCase() + '">' + image
        + '<div class="sm-blog-card-copy"><div class="sm-blog-card-title-row">'
        + titleContent
        + '<div class="sm-blog-card-menu"><button type="button" class="sm-blog-card-menu-trigger" data-article-menu aria-label="Opsi artikel" aria-expanded="false">⋮</button><div class="sm-blog-card-menu-popover" data-article-menu-popover hidden>' + menuActions + '</div></div></div><p>' + escapeHtml(article.excerpt || 'Belum ada ringkasan.') + '</p>'
        + '<div class="sm-blog-card-details"><span>' + escapeHtml(dateMeta) + '</span>' + (status === 'deleted' ? '<span>' + trashDaysLeft + ' hari tersisa</span>' : status === 'scheduled' ? '<span>Waktu terbit terjadwal</span>' : '') + '<button type="button" class="sm-blog-card-trash" ' + (status === 'deleted' ? 'data-delete-forever="' + escapeHtml(article.id) + '" aria-label="Hapus permanen"' : 'data-trash-article="' + escapeHtml(article.id) + '" aria-label="Pindahkan ke tempat sampah"') + ' title="' + (status === 'deleted' ? 'Hapus permanen' : 'Pindahkan ke tempat sampah') + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="sm-trash-lid" d="M3 6h18M9 6V4h6v2M5 6l1 15h12l1-15"/></svg></button></div></div></article>';
    };
    const list = root.querySelector('[data-sm-blog-article-list]');
    if (list) list.innerHTML = (activeTab === 'deleted' ? '<div class="sm-blog-trash-notice" role="note">' + renderIcon('info') + '<p>Artikel di folder Dihapus disimpan selama <strong>30 hari</strong> sejak tanggal dihapus. Setelah itu, artikel akan dihapus permanen secara otomatis dan tidak dapat dipulihkan. Anda masih bisa memulihkannya sebelum batas waktu tersebut.</p></div>' : '') + (filtered.length ? filtered.map(card).join('') : '<div class="sm-blog-empty" role="status"><strong>' + (activeTab === 'published' ? 'Belum ada artikel yang dipublikasikan.' : activeTab === 'draft' ? 'Belum ada draf.' : activeTab === 'scheduled' ? 'Belum ada artikel terjadwal.' : activeTab === 'private' ? 'Belum ada artikel privat.' : 'Tempat sampah masih kosong.') + '</strong><p>' + (activeTab === 'published' ? 'Artikel yang diterbitkan akan tampil di sini.' : activeTab === 'draft' ? 'Tulisan yang disimpan sebagai draf akan tampil di sini.' : activeTab === 'scheduled' ? 'Artikel dengan waktu terbit mendatang akan tampil di sini.' : activeTab === 'private' ? 'Artikel privat hanya terlihat di dashboard pemilik.' : 'Artikel yang Anda hapus akan muncul di sini selama 30 hari. Setelah itu, artikel terhapus permanen secara otomatis.') + '</p></div>');
    root.querySelectorAll('[data-blog-status-tab]').forEach(button => {
      const selected = button.dataset.blogStatusTab === activeTab;
      button.classList.toggle('is-active',selected);
      button.setAttribute('aria-selected',String(selected));
    });
    const heading = root.querySelector('[data-blog-list-title]');
    if (heading) heading.textContent = ({published:'Artikel dipublikasikan',draft:'Draf',scheduled:'Artikel terjadwal',private:'Artikel privat',deleted:'Artikel dihapus'})[activeTab];
    const count = root.querySelector('[data-sm-blog-count]');
    if (count) count.textContent = filtered.length + (activeTab === 'published' ? ' artikel' : ' tulisan');
  };

  const renderEditor = (article = null) => {
    editingId = article?.id || null;
    const item = article || { title:'', category:'', excerpt:'', body:'', metaDescription:'', slug:'', location:'', editorMode:'visual' };
    root.innerHTML = '<div class="pl-page-shell pl-page-shell--surface pl-page-shell--standard-content sm-blog-page sm-blog-editor-screen">'
      + renderPageHeader({ brandHref: routeHref('social'), label: 'PLUITS Blog', rightContent: '', className: 'sm-blog-header' })
      + '<main class="pl-page-main sm-blog-main sm-blog-editor-screen-main"><div class="sm-blog-editor-topbar"><button type="button" class="sm-blog-back" data-close-editor><span aria-hidden="true">←</span><span>Kembali ke dashboard Blog</span></button></div><div class="sm-blog-editor-screen-content" data-sm-blog-editor></div></main></div>';
    const editor = root.querySelector('[data-sm-blog-editor]');
    if (!editor) return;
    const categories = [...new Set(drafts.map(entry => String(entry.category || '').trim()).filter(Boolean))];
    const categoryOptions = [...new Set([...categories, String(item.category || '').trim()].filter(Boolean))];
    const initialBody = String(item.body || '');
    const initialIsHtml = /<\/?(p|h[1-6]|strong|b|em|i|blockquote|ul|ol|li|table|a|img|br)\b/i.test(initialBody);
    const initialVisual = initialIsHtml ? initialBody : initialBody.split(/\n\s*\n/).map(part => '<p>' + escapeHtml(part).replace(/\n/g,'<br>') + '</p>').join('');
    editor.hidden = false;
    editor.innerHTML = '<form class="sm-blog-editor-form sm-blog-composer" data-blog-editor-form>'
      + '<div class="sm-blog-editor-heading"><div><span class="sm-blog-eyebrow">BLOG STUDIO · RUANG TULIS BAGUS</span><h2>' + (article ? 'Edit artikel' : 'Artikel baru') + '</h2><p>Ruang menulis yang nyaman di semua perangkat.</p></div><button type="button" class="sm-blog-editor-close sm-blog-editor-preview" data-editor-header-preview aria-label="Preview artikel">' + renderIcon('eye') + '<span>Preview</span></button></div>'
      + '<label class="sm-blog-field">Judul<input name="title" maxlength="140" required value="' + escapeHtml(item.title) + '" placeholder="Tulis judul artikel Anda"></label>'
      + '<section class="sm-blog-writing-surface" aria-label="Editor artikel"><div class="sm-blog-mode-row"><label class="sm-blog-mode-select-label"><span>Mode tulisan</span><select name="editorMode" data-editor-mode aria-label="Mode tulisan"><option value="visual" ' + (item.editorMode !== 'html' ? 'selected' : '') + '>Tulisan biasa</option><option value="html" ' + (item.editorMode === 'html' ? 'selected' : '') + '>HTML</option></select></label><label class="sm-blog-font-select-label"><span>Font</span><div class="sm-blog-font-picker" data-font-picker><select name="fontFamily" data-font-family aria-label="Pilih font" tabindex="-1">' + BLOG_EDITOR_FONTS.map(([label]) => '<option value="' + escapeHtml(label) + '" ' + ((item.fontFamily || 'Inter') === label ? 'selected' : '') + '>' + escapeHtml(label) + '</option>').join('') + '</select><button type="button" class="sm-blog-font-trigger" data-font-trigger aria-haspopup="listbox" aria-expanded="false"><span data-font-current style="font-family:&quot;' + escapeHtml(item.fontFamily || 'Inter') + '&quot;,sans-serif">' + escapeHtml(item.fontFamily || 'Inter') + '</span><span aria-hidden="true">⌄</span></button><div class="sm-blog-font-menu" data-font-menu role="listbox" aria-label="Pilihan font" hidden>' + BLOG_EDITOR_FONTS.map(([label]) => '<button type="button" role="option" data-font-option="' + escapeHtml(label) + '" aria-selected="' + String((item.fontFamily || 'Inter') === label) + '" style="font-family:&quot;' + escapeHtml(label) + '&quot;,sans-serif">' + escapeHtml(label) + '</button>').join('') + '</div></div></label><div class="sm-blog-action-menu" data-editor-action-menu><button type="button" class="sm-blog-preview-button sm-blog-action-trigger" data-editor-action-trigger aria-haspopup="menu" aria-expanded="false"><span>Opsi</span><span aria-hidden="true">⌄</span></button><div class="sm-blog-action-popover" data-editor-action-popover role="menu" hidden><button type="button" data-editor-action="save" role="menuitem">Simpan</button><button type="button" data-editor-action="publish" role="menuitem">Publish</button><button type="button" data-editor-action="preview" role="menuitem">' + renderIcon('eye') + '<span>Preview</span></button></div></div></div><div class="sm-blog-format-toolbar" role="toolbar" aria-label="Format tulisan">'
      + '<button type="button" data-format="bold" aria-label="Tebal" aria-pressed="false"><strong>B</strong></button><button type="button" data-format="italic" aria-label="Miring" aria-pressed="false"><em>I</em></button><button type="button" data-format="underline" aria-label="Garis bawah" aria-pressed="false"><u>U</u></button><button type="button" data-format="strikeThrough" aria-label="Coret" aria-pressed="false"><s>S</s></button><span class="sm-blog-toolbar-divider"></span>'
      + '<button type="button" data-format="blockquote" aria-label="Petikan">❞</button><div class="sm-blog-list-control"><button type="button" data-format="list" aria-label="Jenis daftar" aria-expanded="false" title="Jenis daftar">☷</button><div class="sm-blog-list-menu" data-list-menu hidden><button type="button" data-list-type="bullet">• <span>Titik</span></button><button type="button" data-list-type="arrow">➤ <span>Panah</span></button><button type="button" data-list-type="number">1. <span>Angka</span></button><button type="button" data-list-type="alpha">A. <span>Huruf</span></button></div></div><button type="button" data-format="table" aria-label="Buat tabel">▦</button><button type="button" data-format="image" aria-label="Sisipkan gambar" title="Sisipkan gambar">' + renderIcon('image') + '</button><input type="file" accept="image/*" data-inline-image hidden></div>'
      + '<div class="sm-blog-visual-editor" data-visual-editor contenteditable="true" role="textbox" aria-multiline="true" aria-label="Isi artikel" ' + (item.editorMode === 'html' ? 'hidden' : '') + '>' + initialVisual + '</div>'
      + '<textarea class="sm-blog-html-editor" data-html-editor aria-label="Kode HTML artikel" spellcheck="false" ' + (item.editorMode !== 'html' ? 'hidden' : '') + '>' + escapeHtml(initialIsHtml ? initialBody : initialVisual) + '</textarea>'
      + '<textarea name="body" data-blog-body-value hidden required>' + escapeHtml(initialBody || initialVisual) + '</textarea>'
      + '<div class="sm-blog-editor-meter"><span data-word-count>0 / 1.000 kata</span><span data-word-limit-note>Maksimal 1.000 kata</span></div></section>'
      + '<section class="sm-blog-editor-details"><h3>Detail artikel</h3>'
      + '<label class="sm-blog-field">Meta deskripsi<textarea name="metaDescription" rows="3" maxlength="160" placeholder="Ringkasan untuk hasil pencarian (maksimal 160 karakter)">' + escapeHtml(item.metaDescription || item.excerpt || '') + '</textarea><small>Disarankan singkat dan jelas, maksimal 160 karakter.</small></label>'
      + '<label class="sm-blog-field">URL artikel<div class="sm-blog-url-input"><span>Bagian alamat artikel</span><input name="slug" data-slug-customized="' + String(Boolean(item.slugCustomized)) + '" maxlength="100" value="' + escapeHtml(item.slug || String(item.title || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')) + '" placeholder="judul-artikel"></div><small>Otomatis mengikuti judul. Anda bisa mengubah URL ini sendiri.</small></label>'
      + '<div class="sm-blog-detail-grid"><label class="sm-blog-field">Kategori<select name="category"><option value="">Pilih kategori</option>' + categoryOptions.map(value => '<option value="' + escapeHtml(value) + '" ' + (value === item.category ? 'selected' : '') + '>' + escapeHtml(value) + '</option>').join('') + '<option value="__new__">＋ Buat kategori baru</option></select></label><label class="sm-blog-field" data-new-category-wrap hidden>Kategori baru<input name="newCategory" maxlength="40" placeholder="Nama kategori baru"></label></div>'
      + '<label class="sm-blog-field">Lokasi<input name="location" maxlength="100" value="' + escapeHtml(item.location || '') + '" placeholder="Contoh: Ubud, Bali"></label>'
      + '<fieldset class="sm-blog-publish-options"><legend>Waktu publikasi</legend><div class="sm-blog-publish-choice"><label class="' + (!item.scheduledAt ? 'is-active' : '') + '"><input type="radio" name="publishMode" value="now" ' + (!item.scheduledAt ? 'checked' : '') + '> <span class="sm-blog-choice-dot"></span> Langsung</label><label class="' + (item.scheduledAt ? 'is-active' : '') + '"><input type="radio" name="publishMode" value="schedule" ' + (item.scheduledAt ? 'checked' : '') + '> <span class="sm-blog-choice-dot"></span> Terjadwal</label></div><label class="sm-blog-schedule-field" data-schedule-field ' + (!item.scheduledAt ? 'hidden' : '') + '>Tanggal dan waktu<input type="datetime-local" name="scheduledAt" value="' + (item.scheduledAt ? escapeHtml(new Date(item.scheduledAt).toISOString().slice(0,16)) : '') + '"></label></fieldset>'
      + '<fieldset class="sm-blog-visibility-options"><legend>Visibilitas artikel</legend><label><input type="checkbox" name="privateArticle" ' + (item.privateAt ? 'checked' : '') + '> <span><strong>Jadikan artikel privat</strong><small>Hanya Anda yang dapat melihat artikel ini. Pengaturan ini bisa diubah kapan saja.</small></span></label></fieldset>'
      + '<div class="sm-blog-cover-control"><span>Gambar sampul</span><button type="button" data-cover-trigger aria-label="Tambah gambar sampul" title="Tambah gambar sampul">' + renderIcon('image') + '</button><input type="file" name="coverImageFile" accept="image/*" hidden></div><small class="sm-blog-cover-guidance">Rekomendasi untuk beranda: 16:9 · 1200 × 675 px.</small>'
      + '<label class="sm-blog-feed-option"><input type="checkbox" name="publishToFeed" ' + (item.publishToFeed ? 'checked' : '') + '> <span><strong>Pengaturan tambahan</strong><small>Otomatis unggah ke beranda setelah artikel dipublikasikan.</small></span></label>'
      + '<div class="sm-blog-cover-preview" data-blog-cover-preview>' + (item.coverImage ? '<img src="' + item.coverImage + '" alt="Pratinjau gambar sampul">' : '<span>Pratinjau gambar sampul</span>') + '</div></section>'
      + '<div class="sm-blog-editor-actions"><button type="submit" class="sm-blog-save-draft">Simpan draf</button><button type="button" class="sm-blog-save-draft" data-publish-article">' + (item.publishedAt ? 'Perbarui publikasi' : 'Terbitkan artikel') + '</button><button type="button" class="sm-blog-export" data-export-draft>Ekspor Markdown</button></div>'
      + '<p class="sm-blog-editor-status" data-editor-status role="status">Draf tersimpan hanya di browser/perangkat ini.</p></form>';
    const form = editor.querySelector('[data-blog-editor-form]');
    const actionMenu = form.querySelector('[data-editor-action-menu]');
    const actionTrigger = form.querySelector('[data-editor-action-trigger]');
    const actionPopover = form.querySelector('[data-editor-action-popover]');
    actionTrigger?.addEventListener('click', () => {
      const opening = actionPopover.hidden;
      actionPopover.hidden = !opening;
      actionTrigger.setAttribute('aria-expanded', String(opening));
    });
    actionMenu?.addEventListener('click', event => {
      const action = event.target.closest('[data-editor-action]')?.dataset.editorAction;
      if (!action) return;
      actionPopover.hidden = true;
      actionTrigger?.setAttribute('aria-expanded', 'false');
      if (action === 'save') form.requestSubmit();
      if (action === 'publish') form.querySelector('[data-publish-article]')?.click();
      if (action === 'preview') showArticlePreview();
    });
    form.querySelector('[data-editor-header-preview]')?.addEventListener('click', () => showArticlePreview());
    const requestEditorExit = () => {
      if (editor.querySelector('[data-blog-exit-dialog]')) return;
      const dialog = document.createElement('div');
      dialog.className = 'sm-blog-exit-overlay';
      dialog.dataset.blogExitDialog = 'true';
      dialog.innerHTML = '<section class="sm-blog-exit-dialog" role="dialog" aria-modal="true" aria-labelledby="sm-blog-exit-title"><span class="sm-blog-eyebrow">KELUAR DARI EDITOR</span><h3 id="sm-blog-exit-title">Apa yang ingin Anda lakukan?</h3><p>Simpan tulisan sebagai draf sebelum keluar, atau hapus tulisan ini.</p><div class="sm-blog-exit-actions"><button type="button" data-exit-cancel class="sm-blog-exit-cancel">Kembali menulis</button><button type="button" data-exit-delete class="sm-blog-exit-delete">Hapus</button><button type="button" data-exit-save class="sm-blog-exit-save">Simpan</button></div></section>';
      editor.append(dialog);
      dialog.querySelector('[data-exit-cancel]')?.focus();
      dialog.addEventListener('click', event => {
        if (event.target === dialog || event.target.closest('[data-exit-cancel]')) { dialog.remove(); return; }
        if (event.target.closest('[data-exit-save]')) { dialog.remove(); form.requestSubmit(); return; }
        if (event.target.closest('[data-exit-delete]')) {
          dialog.remove();
          const existing = drafts.find(entry => entry.id === editingId);
          if (existing) { existing.deletedAt = new Date().toISOString(); existing.updatedAt = existing.deletedAt; saveDrafts(); }
          navigateToBlogDashboard();
        }
      });
    };
    root.querySelectorAll('[data-close-editor]').forEach(button => button.addEventListener('click', requestEditorExit));
    const visual = form.querySelector('[data-visual-editor]');
    const source = form.querySelector('[data-html-editor]');
    const bodyField = form.querySelector('[data-blog-body-value]');
    const countWords = value => (String(value || '').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').trim().match(/\S+/g) || []).length;
    const currentContent = () => form.querySelector('[data-editor-mode]').value === 'html' ? source.value : visual.innerHTML;
    const syncBody = () => { bodyField.value = currentContent(); const count = countWords(bodyField.value); const meter=form.querySelector('[data-word-count]'); if(meter) meter.textContent=count.toLocaleString('id-ID')+' / 1.000 kata'; meter?.classList.toggle('is-over-limit',count>1000); };
    const setMode = mode => { if(mode==='html'){source.value=visual.innerHTML;visual.hidden=true;source.hidden=false;} else {visual.innerHTML=source.value;source.hidden=true;visual.hidden=false;} syncBody(); };
    const modeField=form.querySelector('[data-editor-mode]');
    modeField.addEventListener('change',()=>setMode(modeField.value));
    const fontField=form.querySelector('[data-font-family]');
    const applyEditorFont=()=>{
      const family=fontField?.value||'Inter';loadBlogEditorFont(family);
      visual.style.fontFamily='"'+family.replace(/"/g,'')+'",sans-serif';
      source.style.fontFamily='"'+family.replace(/"/g,'')+'",sans-serif';
    };
    if(fontField){
      const picker=form.querySelector('[data-font-picker]'),trigger=picker?.querySelector('[data-font-trigger]'),menu=picker?.querySelector('[data-font-menu]'),current=picker?.querySelector('[data-font-current]');
      const chosen=BLOG_EDITOR_FONT_MAP.has(item.fontFamily)?item.fontFamily:'Inter';fontField.value=chosen;
      const closeFontMenu=()=>{menu.hidden=true;trigger?.setAttribute('aria-expanded','false');};
      trigger?.addEventListener('click',()=>{const opening=menu.hidden;if(opening)loadBlogFontCatalog();menu.hidden=!opening;trigger.setAttribute('aria-expanded',String(opening));});
      menu?.querySelectorAll('[data-font-option]').forEach(option=>option.addEventListener('click',()=>{
        fontField.value=option.dataset.fontOption;current.textContent=fontField.value;current.style.fontFamily='"'+fontField.value+'",sans-serif';
        menu.querySelectorAll('[data-font-option]').forEach(row=>row.setAttribute('aria-selected',String(row===option)));
        fontField.dispatchEvent(new Event('change',{bubbles:true}));closeFontMenu();
      }));
      document.addEventListener('click',event=>{if(picker&&!picker.contains(event.target))closeFontMenu();});
      fontField.addEventListener('change',applyEditorFont);
    }
    applyEditorFont();
    form.querySelector('[data-cover-trigger]')?.addEventListener('click',()=>form.querySelector('[name="coverImageFile"]')?.click());
    visual.addEventListener('input',syncBody); source.addEventListener('input',syncBody);
    const makeArticleSlug=value=>String(value||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,100);
    const slugInput=form.querySelector('[name="slug"]');
    form.querySelector('[name="slug"]').addEventListener('input',event=>{slugInput.dataset.slugCustomized='true';event.target.value=makeArticleSlug(event.target.value);});
    form.querySelector('[name="title"]').addEventListener('input',event=>{
      if(slugInput.dataset.slugCustomized==='true')return;
      form.querySelector('[name="slug"]').value=makeArticleSlug(event.target.value);
    });
    form.querySelector('[name="category"]').addEventListener('change',event=>{const wrap=form.querySelector('[data-new-category-wrap]');wrap.hidden=event.target.value!=='__new__';if(wrap.hidden)form.querySelector('[name="newCategory"]').value='';});
    form.querySelectorAll('[name="publishMode"]').forEach(input=>input.addEventListener('change',()=>{const scheduled=form.querySelector('[name="publishMode"]:checked').value==='schedule';form.querySelector('[data-schedule-field]').hidden=!scheduled;form.querySelectorAll('.sm-blog-publish-choice label').forEach(label=>label.classList.toggle('is-active',label.querySelector('input')?.checked));const action=form.querySelector('[data-publish-article]');if(action)action.textContent=scheduled?'Jadwalkan artikel':(article?.publishedAt?'Perbarui publikasi':'Terbitkan artikel');}));
    let inlineSelection=null;
    const formatButtons=[...form.querySelectorAll('[data-format]')];
    const refreshFormatState=()=>{
      if(form.querySelector('[data-editor-mode]').value!=='visual')return;
      formatButtons.forEach(button=>{
        const command=button.dataset.format;
        if(['bold','italic','underline','strikeThrough'].includes(command)){
          let active=false;try{active=document.queryCommandState(command);}catch{}
          button.classList.toggle('is-format-active',active);button.setAttribute('aria-pressed',String(active));
        }
      });
    };
    visual.addEventListener('keyup',refreshFormatState);visual.addEventListener('mouseup',refreshFormatState);visual.addEventListener('input',refreshFormatState);
    document.addEventListener('selectionchange',()=>{if(visual.contains(document.activeElement)||visual.contains(window.getSelection()?.anchorNode))refreshFormatState();});
    const insertTable=(target)=>{
      const rows=Math.max(1,Math.min(12,Number(window.prompt('Jumlah baris tabel (1–12)','3'))||0));
      if(!rows)return;
      const cols=Math.max(1,Math.min(8,Number(window.prompt('Jumlah kolom tabel (1–8)','3'))||0));
      if(!cols)return;
      const html='<div class="sm-blog-table-scroll"><table><tbody>'+Array.from({length:rows},()=>'<tr>'+Array.from({length:cols},()=>'<td>Isi</td>').join('')+'</tr>').join('')+'</tbody></table></div><p></p>';
      if(target===visual){visual.focus();document.execCommand('insertHTML',false,html);}
      else {const start=target.selectionStart,end=target.selectionEnd;target.setRangeText(html,start,end,'end');}
    };
    const showArticlePreview=()=>{
      syncBody();
      const values=new FormData(form);
      const title=String(values.get('title')||'').trim()||'Artikel tanpa judul';
      const excerpt=String(values.get('metaDescription')||'').trim();
      const coverFile=form.querySelector('[name="coverImageFile"]')?.files?.[0];
      const existingArticle=drafts.find(entry=>entry.id===editingId);
      const coverImage=coverFile?URL.createObjectURL(coverFile):(existingArticle?.coverImage||null);
      const previewArticle={
        id:'blog-editor-live-preview',title,category:String(values.get('category')==='__new__'?values.get('newCategory'):values.get('category')||'').trim(),
        excerpt,body:currentContent(),coverImage,fontFamily:fontField?.value||'Inter',publishedAt:new Date().toISOString()
      };
      const profile=readBlogProfile()||{
        id:'bagus-blog-preview',name:'Ruang cerita saya',username:'bagus',description:'Cerita, pengalaman, dan hal-hal kecil yang ingin dibagikan.',
        template:templateIdFor(null),identityDisplay:'logo-name'
      };
      const layer=document.createElement('div');
      layer.className='sm-blog-preview-layer sm-blog-preview-template-layer';
      layer.innerHTML='<div class="sm-blog-preview-template-toolbar"><strong>Pratinjau</strong><button type="button" data-preview-close aria-label="Tutup pratinjau">×</button></div><div class="sm-blog-preview-template-stage" data-preview-template></div>';
      const stage=layer.querySelector('[data-preview-template]');
      const unmount=mountBlogTemplate({
        root:stage,templateId:templateIdFor(profile),blogProfile:profile,published:[previewArticle],
        author:AUTHOR,escapeHtml,formatDate,routeHref,renderArticleBody:renderSafeArticleBody
      });
      document.body.append(layer);
      stage.querySelector('[data-natural-open="0"]')?.click();
      layer.addEventListener('click',event=>{
        if(event.target===layer||event.target.closest('[data-preview-close]')){
          if(typeof unmount==='function')unmount();
          if(coverFile&&coverImage)URL.revokeObjectURL(coverImage);
          layer.remove();
        }
      });
    };
    formatButtons.forEach(button=>button.addEventListener('click',()=>{
      const format=button.dataset.format, target=form.querySelector('[data-editor-mode]').value==='html'?source:visual;
      if(format==='list'){const menu=form.querySelector('[data-list-menu]');menu.hidden=!menu.hidden;button.setAttribute('aria-expanded',String(!menu.hidden));return;}
      if(format==='preview'){showArticlePreview();return;}
      if(format==='image'){
        if(target===visual){const selection=window.getSelection();inlineSelection={mode:'visual',range:selection&&selection.rangeCount&&visual.contains(selection.anchorNode)?selection.getRangeAt(0).cloneRange():null};}
        else inlineSelection={mode:'html',start:source.selectionStart,end:source.selectionEnd};
        form.querySelector('[data-inline-image]').click();return;
      }
      if(format==='table'){insertTable(target);syncBody();return;}
      if(target===visual){
        visual.focus();
        if(['bold','italic','underline','strikeThrough'].includes(format))document.execCommand(format,false,null);
        else if(format==='h2')document.execCommand('formatBlock',false,'h2');
        else if(format==='blockquote')document.execCommand('formatBlock',false,'blockquote');
        else if(format==='ul')document.execCommand('insertUnorderedList',false,null);
        
      } else {
        const tags={bold:['<strong>','</strong>'],italic:['<em>','</em>'],underline:['<u>','</u>'],strikeThrough:['<s>','</s>'],h2:['<h2>','</h2>'],blockquote:['<blockquote>','</blockquote>'],ul:['<ul><li>','</li></ul>']};
        if(tags[format]){const start=target.selectionStart,end=target.selectionEnd,selected=target.value.slice(start,end)||'Teks';target.setRangeText(tags[format][0]+selected+tags[format][1],start,end,'select');}

      }
      syncBody();refreshFormatState();
    }));
    const listMenu=form.querySelector('[data-list-menu]');
    listMenu?.querySelectorAll('[data-list-type]').forEach(option=>option.addEventListener('click',()=>{
      const kind=option.dataset.listType,target=form.querySelector('[data-editor-mode]').value==='html'?source:visual;
      if(target===visual){
        const selection=window.getSelection(),range=selection&&selection.rangeCount&&visual.contains(selection.anchorNode)?selection.getRangeAt(0).cloneRange():null;
        visual.focus();if(range){selection.removeAllRanges();selection.addRange(range);}
        document.execCommand(kind==='bullet'||kind==='arrow'?'insertUnorderedList':'insertOrderedList',false,null);
        const active=window.getSelection()?.anchorNode?.parentElement?.closest('ul,ol');
        if(active){active.classList.remove('sm-blog-list-arrow');active.removeAttribute('type');if(kind==='arrow')active.classList.add('sm-blog-list-arrow');if(kind==='number')active.setAttribute('type','1');if(kind==='alpha')active.setAttribute('type','A');}
      }else{
        const start=target.selectionStart,end=target.selectionEnd,selected=target.value.slice(start,end)||'Teks';
        const tag=kind==='arrow'?'<ul class="sm-blog-list-arrow"><li>'+selected+'</li></ul>':kind==='bullet'?'<ul><li>'+selected+'</li></ul>':kind==='alpha'?'<ol type="A"><li>'+selected+'</li></ol>':'<ol type="1"><li>'+selected+'</li></ol>';
        target.setRangeText(tag,start,end,'select');
      }
      listMenu.hidden=true;form.querySelector('[data-format="list"]')?.setAttribute('aria-expanded','false');syncBody();refreshFormatState();
    }));
    form.querySelector('[data-inline-image]').addEventListener('change',async event=>{const file=event.target.files?.[0];if(!file)return;try{const src=await compressBlogImage(file);if(inlineSelection?.mode==='html'){const start=inlineSelection.start??source.selectionStart,end=inlineSelection.end??source.selectionEnd,tag='<img src="'+src+'" alt="Gambar artikel">';source.focus();source.setRangeText(tag,start,end,'end');}else{visual.focus();const selection=window.getSelection();if(inlineSelection?.range){selection.removeAllRanges();selection.addRange(inlineSelection.range);}if(!inlineSelection?.range){document.execCommand('insertHTML',false,'<img src="'+src+'" alt="Gambar artikel">');}else{const image=document.createElement('img');image.src=src;image.alt='Gambar artikel';inlineSelection.range.deleteContents();inlineSelection.range.insertNode(image);inlineSelection.range.setStartAfter(image);inlineSelection.range.collapse(true);selection.removeAllRanges();selection.addRange(inlineSelection.range);}}inlineSelection=null;syncBody();}catch(error){const status=form.querySelector('[data-editor-status]');if(status)status.textContent=error.message||'Gambar gagal dimasukkan.';}event.target.value='';});
    syncBody();
    window.scrollTo({ top: 0, behavior: 'instant' });
    editor.querySelector('[name="title"]')?.focus();
  };

  const blogUrl = window.location.origin + routeHref('blog') + '?preview=1';
  root.innerHTML = '<div class="pl-page-shell pl-page-shell--surface pl-page-shell--standard-content sm-blog-page sm-blog-dashboard">'
    + renderPageHeader({ brandHref: routeHref('social'), label: 'PLUITS Blog', rightContent: '', className: 'sm-blog-header' })
    + '<main class="pl-page-main sm-blog-main"><section class="sm-blog-dashboard-heading"><span class="sm-blog-eyebrow">DASHBOARD</span><h1>Dasbor</h1></section>'
    + '<section class="sm-blog-identity-card"><div class="sm-blog-avatar">' + (blogProfile.logoImage ? '<img src="' + blogProfile.logoImage + '" alt="Logo ' + escapeHtml(blogProfile.name) + '">' : '<span>' + escapeHtml((blogProfile.name || 'B').trim().slice(0,1).toUpperCase()) + '</span>') + '</div><div class="sm-blog-identity-copy"><h2>' + escapeHtml(blogProfile.name || 'Blog saya') + '</h2><a class="sm-blog-url" href="' + blogUrl + '" target="_blank" rel="noopener">' + escapeHtml(blogUrl.replace('https://','')) + '</a><div class="sm-blog-identity-actions"><button type="button" data-copy-blog-url>Salin URL</button><button type="button" data-share-blog>Bagikan Blog</button></div></div></section>'
    + '<section class="sm-blog-control-panel" aria-label="Kelola Blog"><a class="sm-blog-control-card sm-blog-control-card--preview" href="' + routeHref('blog') + '?preview=1">' + renderIcon('eye') + '<span><strong>Pratinjau Blog</strong></span></a><button type="button" class="sm-blog-control-card" data-open-blog-settings>' + renderIcon('settings') + '<span><strong>Pengaturan</strong></span></button></section>'
    + '<div class="sm-blog-workspace-create"><button type="button" class="sm-blog-create-button" data-new-article>' + renderIcon('plus') + '<span>' + (drafts.length === 0 ? 'Buat artikel pertama Anda' : 'Buat artikel baru') + '</span></button></div>'
    + '<section class="sm-blog-library" aria-label="Kelola artikel"><div class="sm-blog-status-tabs" role="tablist" aria-label="Status artikel"><button type="button" role="tab" aria-selected="true" data-blog-status-tab="published" class="is-active">' + renderIcon('checkCircle') + '<span>Dipublikasikan</span></button><button type="button" role="tab" aria-selected="false" data-blog-status-tab="draft">' + renderIcon('filePenLine') + '<span>Draf</span></button><button type="button" role="tab" aria-selected="false" data-blog-status-tab="scheduled">' + renderIcon('calendarClock') + '<span>Terjadwal</span></button><button type="button" role="tab" aria-selected="false" data-blog-status-tab="private">' + renderIcon('lock') + '<span>Privat</span></button><button type="button" role="tab" aria-selected="false" data-blog-status-tab="deleted">' + renderIcon('trash2') + '<span>Dihapus</span></button></div>'
    + '<div class="sm-blog-tools sm-blog-tools--search"><label class="sm-blog-search"><input type="search" aria-label="Cari tulisan" data-sm-blog-search placeholder="Cari tulisan…" autocomplete="off">' + renderIcon('search') + '</label></div>'
    + '<div class="sm-blog-editor" data-sm-blog-editor hidden></div><div class="sm-blog-list-heading"><h2 data-blog-list-title>Artikel dipublikasikan</h2><span data-sm-blog-count>0 artikel</span></div><div class="sm-blog-grid" data-sm-blog-article-list></div>'
    + '<p class="sm-blog-preview-note">Draf dan status artikel tersimpan di browser ini.</p></section></main></div>'
    + '';

  root.querySelector('[data-new-article]')?.addEventListener('click', () => navigateToBlogEditor());
  root.querySelector('[data-open-blog-settings]')?.addEventListener('click', () => renderBlogSettings());
  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-back-blog-workspace]')) { navigateToBlogDashboard(); window.scrollTo({ top: 0, behavior: 'instant' }); return; }
    if (event.target.closest('[data-copy-blog-url]')) { const url = window.location.origin + routeHref('blog') + '?preview=1'; navigator.clipboard?.writeText(url).then(() => { const b=root.querySelector('[data-copy-blog-url]'); if(b)b.textContent='URL tersalin'; }).catch(() => { const b=root.querySelector('[data-copy-blog-url]'); if(b)b.textContent=url; }); return; }
    if (event.target.closest('[data-share-blog]')) { const url=window.location.origin+routeHref('blog')+'?preview=1'; if(navigator.share) navigator.share({title:blogProfile.name||'PLUITS Blog',url}).catch(()=>{}); else navigator.clipboard?.writeText(url); return; }
    const menuTrigger = event.target.closest('[data-article-menu]'); if(menuTrigger){ const menu=menuTrigger.parentElement.querySelector('[data-article-menu-popover]'); const open=menuTrigger.getAttribute('aria-expanded')==='true'; root.querySelectorAll('[data-article-menu-popover]').forEach(node=>node.hidden=true); root.querySelectorAll('[data-article-menu]').forEach(node=>node.setAttribute('aria-expanded','false')); if(menu){menu.hidden=open;menuTrigger.setAttribute('aria-expanded',String(!open));} return; }
    if(!event.target.closest('.sm-blog-card-menu')){root.querySelectorAll('[data-article-menu-popover]').forEach(node=>node.hidden=true);root.querySelectorAll('[data-article-menu]').forEach(node=>node.setAttribute('aria-expanded','false'));}
    const makeDraft = event.target.closest('[data-make-draft]'); if(makeDraft){const item=drafts.find(a=>a.id===makeDraft.dataset.makeDraft);if(item){item.firstPublishedAt=item.firstPublishedAt||item.publishedAt||item.feedPostedAt||null;item.publishedAt=null;item.scheduledAt=null;delete item.privateAt;item.updatedAt=new Date().toISOString();saveDrafts();activeTab='draft';renderCards();}return;}
    const makePrivate = event.target.closest('[data-make-private]'); if(makePrivate){const item=drafts.find(a=>a.id===makePrivate.dataset.makePrivate);if(item){item.firstPublishedAt=item.firstPublishedAt||item.publishedAt||item.feedPostedAt||null;item.privateAt=new Date().toISOString();item.updatedAt=item.privateAt;saveDrafts();activeTab='private';renderCards();}return;}
    const makePublic = event.target.closest('[data-make-public]'); if(makePublic){const item=drafts.find(a=>a.id===makePublic.dataset.makePublic);if(item){const now=new Date().toISOString();item.firstPublishedAt=item.firstPublishedAt||item.publishedAt||item.feedPostedAt||now;item.publishedAt=item.firstPublishedAt;delete item.privateAt;item.updatedAt=now;saveDrafts();activeTab='published';renderCards();}return;}
    const trash = event.target.closest('[data-trash-article]'); if(trash){ if(trash.classList.contains('is-closing'))return; trash.classList.add('is-closing');trash.disabled=true;const id=trash.dataset.trashArticle;window.setTimeout(()=>{const item=drafts.find(a=>a.id===id);if(item){item.deletedAt=new Date().toISOString();item.updatedAt=item.deletedAt;saveDrafts();renderCards();}},190);return; }
    const restore = event.target.closest('[data-restore-article]'); if(restore){ const item=drafts.find(a=>a.id===restore.dataset.restoreArticle); if(item){item.firstPublishedAt=item.firstPublishedAt||item.publishedAt||item.feedPostedAt||null;delete item.deletedAt;item.publishedAt=null;delete item.privateAt;delete item.scheduledAt;item.updatedAt=new Date().toISOString();saveDrafts();activeTab='draft';renderCards();}return; }
    const forever = event.target.closest('[data-delete-forever]'); if(forever){ const id=forever.dataset.deleteForever; const item=drafts.find(a=>a.id===id); if(!item)return; const overlay=document.createElement('div');overlay.className='sm-blog-delete-confirm';overlay.innerHTML='<div class="sm-blog-delete-confirm-panel" role="dialog" aria-modal="true" aria-labelledby="sm-blog-delete-confirm-title"><h2 id="sm-blog-delete-confirm-title">Hapus permanen?</h2><p>Artikel ini akan dihapus selamanya dan tidak dapat dipulihkan.</p><div class="sm-blog-delete-confirm-actions"><button type="button" data-cancel-permanent-delete>Batal</button><button type="button" class="is-danger" data-confirm-permanent-delete>Hapus permanen</button></div></div>';root.appendChild(overlay);overlay.querySelector('[data-cancel-permanent-delete]')?.focus();overlay.addEventListener('click',e=>{if(e.target===overlay||e.target.closest('[data-cancel-permanent-delete]')){overlay.remove();return;}if(e.target.closest('[data-confirm-permanent-delete]')){const button=e.target.closest('[data-confirm-permanent-delete]');button.disabled=true;button.textContent='Menghapus…';const trashIcon=Array.from(root.querySelectorAll('[data-delete-forever]')).find(node=>node.dataset.deleteForever===id);trashIcon?.classList.add('is-closing');window.setTimeout(()=>{markPermanentBlogDelete(id);drafts=drafts.filter(a=>a.id!==id);saveDrafts();overlay.remove();renderCards();},190);}});return; }
    const publishNow = event.target.closest('[data-publish-now]'); if(publishNow){ const item=drafts.find(a=>a.id===publishNow.dataset.publishNow); if(item){const now=new Date().toISOString();item.firstPublishedAt=item.firstPublishedAt||item.publishedAt||item.feedPostedAt||now;item.publishedAt=item.firstPublishedAt;delete item.scheduledAt;delete item.privateAt;item.updatedAt=now;saveDrafts();activeTab='published';renderCards();}return; }
    if (event.target.closest('[data-open-template-library]')) { openBlogTemplateLibrary(root,{selected:templateIdFor(blogProfile),onChoose:id=>{const next={...blogProfile,template:id,updatedAt:new Date().toISOString()};try{localStorage.setItem(BLOG_PROFILE_KEY,JSON.stringify(next));Object.assign(blogProfile,next);const status=root.querySelector('[data-blog-settings-status]');if(status)status.textContent='Template Personal Natural berhasil diterapkan.';}catch{}}}); return; }
  });
  root.addEventListener('submit', async (event) => {
    const form=event.target.closest('[data-blog-settings-form]');
    if(!form)return;
    event.preventDefault();
    const data=new FormData(form);
    const name=String(data.get('blogName')||'').trim();
    if(!name){form.reportValidity();return;}
    const next={...blogProfile,name,description:String(data.get('description')||'').trim(),identityDisplay:String(data.get('identityDisplay')||'logo-name'),template:templateIdFor(blogProfile),updatedAt:new Date().toISOString()}; const logoFile=data.get('blogLogoFile'); const heroFile=data.get('blogHeroFile'); if(logoFile?.size)next.logoImage=await compressBlogImage(logoFile); if(heroFile?.size)next.heroImage=await compressBlogImage(heroFile);
    try{localStorage.setItem(BLOG_PROFILE_KEY,JSON.stringify(next));Object.assign(blogProfile,next);const status=form.querySelector('[data-blog-settings-status]');if(status)status.textContent='Pengaturan Blog berhasil disimpan di browser ini.';const heading=root.querySelector('.sm-blog-hero h1');if(heading)heading.textContent=name;renderCards();}
    catch{const status=form.querySelector('[data-blog-settings-status]');if(status)status.textContent='Pengaturan tidak dapat disimpan. Periksa ruang penyimpanan browser.';}
  });
  root.addEventListener('change', async (event) => {
    if (event.target.matches('[name="category"]')) {
      return;
    }
    const input=event.target; const file=input.files?.[0]; if(!file)return;
    const selector=input.name==='blogLogoFile'?'[data-blog-logo-preview]':input.name==='blogHeroFile'?'[data-blog-hero-preview]':'[data-blog-cover-preview]';
    if(!['blogLogoFile','blogHeroFile','coverImageFile'].includes(input.name))return;
    const preview=root.querySelector(selector);if(!preview)return;preview.textContent='Memproses gambar…';
    try{const src=await compressBlogImage(file);preview.innerHTML='<img src="'+src+'" alt="Pratinjau gambar">';}
    catch(error){preview.textContent=error.message||'Gambar gagal diproses.';}
  });
  root.querySelectorAll('[data-blog-status-tab]').forEach(button => button.addEventListener('click', () => { activeTab = button.dataset.blogStatusTab; const title = root.querySelector('[data-blog-list-title]'); if (title) title.textContent = ({published:'Artikel dipublikasikan',draft:'Draf',scheduled:'Artikel terjadwal',private:'Artikel privat',deleted:'Artikel dihapus'})[activeTab]; renderCards(); }));
  root.querySelector('[data-sm-blog-search]')?.addEventListener('input', (event) => { query = event.target.value.trim(); renderCards(); });
  root.addEventListener('click', (event) => {
    const edit = event.target.closest('[data-edit-draft]');
    if (edit) { navigateToBlogEditor(edit.dataset.editDraft); return; }
    if (event.target.closest('[data-close-editor]')) { return; }
    if (event.target.closest('[data-schedule-article]')) {
      const form=root.querySelector('[data-blog-editor-form]'); if(!form)return;
      const values=new FormData(form), title=String(values.get('title')||'').trim(), body=String(values.get('body')||'').trim(), when=String(values.get('scheduledAt')||'');
      const scheduledAt=when ? new Date(when).toISOString() : '';
      const dateInput=form.querySelector('[name="scheduledAt"]');dateInput?.setCustomValidity('');if(!title||!body||!when||!Number.isFinite(new Date(when).getTime())||new Date(when)<=new Date()){dateInput?.setCustomValidity('Pilih waktu terbit di masa mendatang.');form.reportValidity();return;}
      const previous=drafts.find(item=>item.id===editingId), now=new Date().toISOString(), status=root.querySelector('[data-editor-status]');
      const scheduleArticle=async()=>{try{const file=form.querySelector('[name="coverImageFile"]')?.files?.[0];const coverImage=file?await compressBlogImage(file):(previous?.coverImage||null);const article={id:previous?.id||makeId(),title,category:String(values.get('category')||'').trim(),template:templateIdFor(blogProfile),excerpt:String(values.get('excerpt')||'').trim(),body,coverImage,createdAt:previous?.createdAt||now,updatedAt:now,editCount:previous?Number(previous.editCount||0)+1:0,firstPublishedAt:previous?.firstPublishedAt||previous?.publishedAt||previous?.feedPostedAt||null,publishedAt:null,privateAt:null,scheduledAt,deletedAt:null,authorId:'pluits-first-user-bagus'};drafts=previous?drafts.map(item=>item.id===editingId?article:item):[article,...drafts];if(!saveDrafts()){if(status)status.textContent='Penyimpanan browser penuh.';return;}activeTab='scheduled';const titleNode=root.querySelector('[data-blog-list-title]');if(titleNode)titleNode.textContent='Artikel terjadwal';renderCards();if(status)status.textContent='Jadwal artikel tersimpan di browser ini.';navigateToBlogDashboard();}catch(error){if(status)status.textContent=error.message||'Jadwal gagal disimpan.';}};scheduleArticle();return;
    }
    if (event.target.closest('[data-publish-article]')) {
      const form=root.querySelector('[data-blog-editor-form]'); if(!form)return;
      const values=new FormData(form), title=String(values.get('title')||'').trim(), body=String(values.get('body')||'').trim();
      const wordCount=(body.replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').trim().match(/\S+/g)||[]).length;
      if(!title||!body||wordCount>1000){if(wordCount>1000){const status=root.querySelector('[data-editor-status]');if(status)status.textContent='Artikel melebihi batas 1.000 kata. Ringkas tulisan sebelum menerbitkan.';}form.reportValidity();return;}
      const now=new Date().toISOString(), previous=drafts.find(item=>item.id===editingId), status=root.querySelector('[data-editor-status]');
      const category=String(values.get('category')==='__new__'?values.get('newCategory'):values.get('category')||'').trim();
      const mode=String(values.get('publishMode')||'now'), scheduledInput=String(values.get('scheduledAt')||'');
      let scheduledAt=null, publishedAt=now;
      if(mode==='schedule'){const date=new Date(scheduledInput);if(!scheduledInput||!Number.isFinite(date.getTime())||date<=new Date()){form.querySelector('[name="scheduledAt"]')?.setCustomValidity('Pilih waktu publikasi di masa mendatang.');form.reportValidity();return;}scheduledAt=date.toISOString();publishedAt=null;}
      const publishArticle=async()=>{try{
        const file=form.querySelector('[name="coverImageFile"]')?.files?.[0], coverImage=file?await compressBlogImage(file):(previous?.coverImage||null);
        const article={id:previous?.id||makeId(),title,category,metaDescription:String(values.get('metaDescription')||'').trim(),slug:String(values.get('slug')||'').trim(),slugCustomized:form.querySelector('[name="slug"]').dataset.slugCustomized==='true',location:String(values.get('location')||'').trim(),editorMode:String(values.get('editorMode')||'visual'),template:templateIdFor(blogProfile),excerpt:String(values.get('metaDescription')||'').trim(),body,coverImage,createdAt:previous?.createdAt||now,updatedAt:now,editCount:previous?Number(previous.editCount||0)+1:0,firstPublishedAt:previous?.firstPublishedAt||previous?.publishedAt||previous?.feedPostedAt||(publishedAt?publishedAt:null),publishedAt,feedPostedAt:publishedAt,publishToFeed:values.get('publishToFeed')==='on',privateAt:values.get('privateArticle')==='on'?now:null,scheduledAt,deletedAt:null,authorId:'pluits-first-user-bagus'};
        article.firstPublishedAt=previous?.firstPublishedAt||previous?.publishedAt||previous?.feedPostedAt||(publishedAt?publishedAt:null);if(publishedAt&&article.firstPublishedAt)article.publishedAt=article.firstPublishedAt;
        article.feedPostedAt=article.publishToFeed&&publishedAt?publishedAt:null;
        drafts=previous?drafts.map(item=>item.id===editingId?article:item):[article,...drafts];if(!saveDrafts()){if(status)status.textContent='Penyimpanan browser penuh. Gunakan gambar lebih kecil atau ekspor tulisan.';return;}
        if(scheduledAt){activeTab='scheduled';if(status)status.textContent='Artikel berhasil dijadwalkan. Artikel akan masuk publikasi pada waktu yang dipilih.';}else{activeTab='published';if(status)status.textContent='Artikel berhasil diterbitkan.';}
        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();return;
    }
    if (event.target.closest('[data-export-draft]')) {
      const form = root.querySelector('[data-blog-editor-form]');
      if (!form) return;
      const values = new FormData(form);
      const markdown = '# ' + values.get('title') + '\n\n' + values.get('excerpt') + '\n\n' + values.get('body');
      const blob = new Blob([markdown], { type:'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a'); link.href = url; link.download = (String(values.get('title') || 'tulisan').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'') || 'tulisan') + '.md'; link.click();
      URL.revokeObjectURL(url);
    }
  });
  root.addEventListener('submit', (event) => {
    const form = event.target.closest('[data-blog-editor-form]');
    if (!form) return;
    event.preventDefault();
    const values = new FormData(form);
    const title = String(values.get('title') || '').trim();
    const body = String(values.get('body') || '').trim();
    if (!title || !body) return;
    const now = new Date().toISOString();
    const previous = drafts.find((item) => item.id === editingId);
    const status = root.querySelector('[data-editor-status]');
    const saveArticle = async () => {
      try {
        const selectedFile = form.querySelector('[name="coverImageFile"]')?.files?.[0];
        const coverImage = selectedFile ? await compressBlogImage(selectedFile) : (previous?.coverImage || null);
        const wordCount=(body.replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').trim().match(/\S+/g)||[]).length;
        if(wordCount>1000){if(status)status.textContent='Artikel melebihi batas 1.000 kata.';return;}
        const category=String(values.get('category')==='__new__'?values.get('newCategory'):values.get('category')||'').trim();
        const article = { id: previous?.id || makeId(), title, category, metaDescription:String(values.get('metaDescription')||'').trim(), slug:String(values.get('slug')||'').trim(), slugCustomized:form.querySelector('[name="slug"]').dataset.slugCustomized==='true', location:String(values.get('location')||'').trim(), editorMode:String(values.get('editorMode')||'visual'), fontFamily:BLOG_EDITOR_FONT_MAP.has(String(values.get('fontFamily')||''))?String(values.get('fontFamily')):'Inter', template: templateIdFor(blogProfile), excerpt: String(values.get('metaDescription') || '').trim(), body, coverImage, createdAt: previous?.createdAt || now, updatedAt: now, editCount:previous?Number(previous.editCount||0)+1:0, firstPublishedAt:previous?.firstPublishedAt||previous?.publishedAt||previous?.feedPostedAt||null, publishedAt:null, privateAt:null, scheduledAt:null, deletedAt:null, authorId:'pluits-first-user-bagus' };
        drafts = previous ? drafts.map((item) => item.id === editingId ? article : item) : [article, ...drafts];
        if (!saveDrafts()) { if (status) status.textContent = 'Penyimpanan browser penuh. Gunakan gambar lebih kecil atau ekspor tulisan.'; return; }
        if (status) status.textContent = 'Draf tersimpan di browser ini pada ' + formatDate(now) + '. Perangkat lain belum dapat melihatnya.';
        navigateToBlogDashboard();
      } catch (error) { if (status) status.textContent = error.message || 'Gambar gagal diunggah.'; }
    };
    saveArticle();
  });
  if (isEditorRoute) {
    const articleId = routeQuery.get('article');
    const article = articleId ? drafts.find(item => String(item.id) === articleId && !item.deletedAt) : null;
    if (articleId && !article) { navigateToBlogDashboard(); return () => {}; }
    renderEditor(article);
  } else {
    renderCards();
  }
  return () => {};
}


/** Mounts the private Blog workspace used by the Create flow. Drafts are device-local. */
export function mountProfileBlogPanel({ root, startInEditor = false } = {}) {
  if (!root) return () => {};
  let drafts = readDrafts(), editingId = null, category = 'Semua', query = '';
  const save = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts)); return true; } catch { return false; } };
  root.innerHTML = '<div class="sm-blog-page sm-blog-profile-blog"><section class="sm-blog-hero"><span class="sm-blog-eyebrow">BLOG PERSONAL · BAGUS KRISTIAN SIANTURI</span><h1>Ruang cerita saya</h1><p>Tulis, simpan, dan kelola artikel dari ruang Create.</p><button type="button" class="sm-blog-create-button" data-profile-blog-new>' + renderIcon('plus') + '<span>Tulis artikel</span></button></section><section class="sm-blog-library" aria-label="Artikel blog"><div class="sm-blog-tools"><div class="sm-blog-categories" role="group" aria-label="Filter kategori">' + ['Semua', ...new Set(drafts.map(article => String(article.category || '').trim()).filter(Boolean))].map((v) => '<button type="button" data-profile-blog-category="' + v + '" class="' + (v === category ? 'is-active' : '') + '" aria-pressed="' + String(v === category) + '">' + v + '</button>').join('') + '</div><label class="sm-blog-search"><span class="sr-only">Cari tulisan</span>' + renderIcon('search') + '<input type="search" data-profile-blog-search placeholder="Cari tulisan…" autocomplete="off"></label></div><div class="sm-blog-editor" data-profile-blog-editor hidden></div><div class="sm-blog-list-heading"><h2>Tulisan saya</h2><span data-profile-blog-count>0 draf</span></div><div class="sm-blog-grid" data-profile-blog-list></div><p class="sm-blog-preview-note">Draf tersimpan di perangkat ini dan belum terlihat oleh pengunjung lain. Publikasi umum memerlukan layanan penyimpanan dan penerbitan yang aman.</p></section></div>';
  const list = () => {
    const filtered = drafts.filter((a) => (category === 'Semua' || a.category === category) && (a.title + ' ' + a.excerpt + ' ' + a.category).toLocaleLowerCase('id-ID').includes(query.toLocaleLowerCase('id-ID')));
    const target = root.querySelector('[data-profile-blog-list]');
    target.innerHTML = filtered.length ? filtered.map((a) => '<article class="sm-blog-card"><div class="sm-blog-card-art sm-blog-card-art--journal"><span>' + escapeHtml(a.category) + '</span></div><div class="sm-blog-card-copy"><div class="sm-blog-card-meta"><span>' + escapeHtml(a.category) + '</span><span>Draf</span></div><h2>' + escapeHtml(a.title || 'Tulisan tanpa judul') + '</h2><p>' + escapeHtml(a.excerpt || 'Belum ada ringkasan.') + '</p><div class="sm-blog-card-byline"><span>' + AUTHOR + '</span><span>Diubah ' + escapeHtml(formatDate(a.updatedAt)) + '</span></div><button type="button" class="sm-blog-edit-action" data-profile-blog-edit="' + escapeHtml(a.id) + '">Lanjutkan menulis</button></div></article>').join('') : '<div class="sm-blog-empty" role="status"><strong>' + (drafts.length ? 'Tidak ada tulisan yang cocok.' : 'Belum ada tulisan di sini.') + '</strong><p>Mulai artikel pertama dari tombol Tulis artikel.</p></div>';
    root.querySelector('[data-profile-blog-count]').textContent = filtered.length + ' draf';
  };
  const openEditor = (a = null) => {
    editingId = a?.id || null;
    const v = a || {title:'',category:'',excerpt:'',body:''};
    const target = root.querySelector('[data-profile-blog-editor]');
    target.hidden = false;
    target.innerHTML = '<form class="sm-blog-editor-form" data-profile-blog-form><div class="sm-blog-editor-heading"><div><span class="sm-blog-eyebrow">EDITOR ARTIKEL</span><h2>' + (a ? 'Lanjutkan tulisan' : 'Artikel baru') + '</h2></div><button type="button" class="sm-blog-editor-close" data-profile-blog-close aria-label="Tutup editor">×</button></div><label>Judul artikel<input name="title" maxlength="140" required value="' + escapeHtml(v.title) + '" placeholder="Tulis judul artikel"></label><label>Subkategori (opsional)<input name="category" maxlength="40" value="' + escapeHtml(v.category || '') + '" placeholder="Buat subkategori sendiri"></label><label>Ringkasan<textarea name="excerpt" rows="2" maxlength="260" placeholder="Ringkasan singkat untuk pembaca">' + escapeHtml(v.excerpt) + '</textarea></label><label class="sm-blog-body-label">Isi artikel<textarea name="body" rows="12" required placeholder="Mulai menulis cerita Anda…">' + escapeHtml(v.body) + '</textarea></label><div class="sm-blog-editor-actions"><button type="submit" class="sm-blog-save-draft">Simpan draf</button><button type="button" class="sm-blog-export" data-profile-blog-export>Ekspor Markdown</button></div><p class="sm-blog-editor-status" data-profile-blog-status role="status">Draf hanya tersimpan di browser/perangkat ini.</p></form>';
    target.scrollIntoView({behavior:'smooth',block:'start'});
  };
  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-profile-blog-new]')) { openEditor(); return; }
    const f = event.target.closest('[data-profile-blog-category]');
    if (f) { category=f.dataset.profileBlogCategory; root.querySelectorAll('[data-profile-blog-category]').forEach((b)=>{const on=b===f;b.classList.toggle('is-active',on);b.setAttribute('aria-pressed',String(on));});list();return; }
    const e = event.target.closest('[data-profile-blog-edit]');
    if (e) { openEditor(drafts.find((a)=>a.id===e.dataset.profileBlogEdit));return; }
    if (event.target.closest('[data-profile-blog-close]')) { root.querySelector('[data-profile-blog-editor]').hidden=true;return; }
    if (event.target.closest('[data-profile-blog-export]')) { const form=root.querySelector('[data-profile-blog-form]');if(!form)return;const d=new FormData(form);const md='# '+d.get('title')+'\n\n'+d.get('excerpt')+'\n\n'+d.get('body');const url=URL.createObjectURL(new Blob([md],{type:'text/markdown;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download=(String(d.get('title')||'artikel').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'artikel')+'.md';link.click();URL.revokeObjectURL(url); }
  });
  root.addEventListener('input',(event)=>{if(event.target.matches('[data-profile-blog-search]')){query=event.target.value.trim();list();}});
  root.addEventListener('submit',(event)=>{
    const form=event.target.closest('[data-profile-blog-form]');if(!form)return;event.preventDefault();
    const d=new FormData(form),title=String(d.get('title')||'').trim(),body=String(d.get('body')||'').trim();if(!title||!body)return;
    const now=new Date().toISOString(),previous=drafts.find((a)=>a.id===editingId);
    const article={id:previous?.id||makeId(),title,category:String(d.get('category') || '').trim(),excerpt:String(d.get('excerpt')||'').trim(),body,createdAt:previous?.createdAt||now,updatedAt:now,authorId:'pluits-first-user-bagus'};
    drafts=previous?drafts.map((a)=>a.id===editingId?article:a):[article,...drafts];
    if(!save()){root.querySelector('[data-profile-blog-status]').textContent='Penyimpanan perangkat tidak tersedia. Ekspor Markdown agar tulisan tidak hilang.';return;}
    root.querySelector('[data-profile-blog-status]').textContent='Draf tersimpan di perangkat ini · '+formatDate(now)+'. Belum diterbitkan untuk umum.';list();
  });
  list();
  if (startInEditor) openEditor();
  return () => root.replaceChildren();
}
