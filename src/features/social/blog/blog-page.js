import { routeHref } from '../../../config/paths.js';
import '../../../design-system/page-shell.css';
import { renderPageHeader } from '../../../design-system/page-shell.js';
import { renderIcon } from '../../../design-system/icons.js';
import './blog-page.css';

const STORAGE_KEY = 'pluits:bagus-blog-drafts:v1';
const BLOG_PROFILE_KEY = 'pluits:bagus-blog-profile:v1';
const readBlogProfile = () => { try { const value = JSON.parse(localStorage.getItem(BLOG_PROFILE_KEY) || 'null'); return value && typeof value === 'object' ? value : null; } catch { return null; } };
const AUTHOR = 'Bagus Kristian Sianturi';
const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const readDrafts = () => { try { const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); return Array.isArray(value) ? value : []; } catch { return []; } };
const formatDate = (value) => new Intl.DateTimeFormat('id-ID', { dateStyle:'long', timeStyle:'short', timeZone:'Asia/Makassar' }).format(new Date(value)) + ' WITA';
const makeId = () => 'blog-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2,8);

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
  const blogProfile = readBlogProfile();
  if (!blogProfile) {
    root.innerHTML = '<div class="pl-page-shell pl-page-shell--surface pl-page-shell--standard-content sm-blog-page sm-blog-setup-page">'
      + renderPageHeader({ brandHref: routeHref('dashboard'), label: 'PLUITS — Create Blog', rightContent: '<a class="sm-blog-account" href="' + routeHref('profile') + '">' + renderIcon('user') + '<span>Profil Saya</span></a>', className: 'sm-blog-header' })
      + '<main class="pl-page-main sm-blog-main"><a class="sm-blog-back" href="' + routeHref('dashboard') + '">' + renderIcon('arrow') + '<span>Kembali ke Create</span></a>'
      + '<section class="sm-blog-hero"><span class="sm-blog-eyebrow">CREATE · IDENTITAS BLOG</span><h1>Buat Blog Anda</h1><p>Sebelum menulis artikel, siapkan nama dan identitas Blog yang akan menjadi bagian dari profil PLUITS Anda.</p></section>'
      + '<section class="sm-blog-setup-card"><form data-blog-setup-form class="sm-blog-editor-form">'
      + '<label>Nama Blog<input name="blogName" maxlength="70" required placeholder="Contoh: Catatan Bagus"></label>'
      + '<label>Nama pengguna Blog<div class="sm-blog-username-field"><span>@</span><input name="blogUsername" maxlength="30" minlength="3" pattern="[a-zA-Z0-9._]+" required placeholder="namablog"></div><small>Identitas alamat Blog Anda. Gunakan huruf, angka, titik, atau garis bawah.</small></label>'
      + '<label>Deskripsi Blog<textarea name="description" rows="3" maxlength="240" placeholder="Ceritakan tema dan hal yang akan dibagikan melalui Blog ini."></textarea></label>'
      + '<label>Tampilan Blog<select name="template"><option value="AURELIA">AURELIA</option><option value="STAVERO">STAVERO</option><option value="BREWNOX">BREWNOX</option><option value="ROVANTA">ROVANTA</option><option value="LUNELLE">LUNELLE</option></select></label>'
      + '<p class="sm-blog-editor-status" data-blog-setup-status>Blog ini terhubung ke profil PLUITS Bagus Kristian Sianturi. Pengaturan disimpan di browser ini untuk tahap awal.</p>'
      + '<div class="sm-blog-editor-actions"><button type="submit" class="sm-blog-save-draft">Buat Blog</button></div></form></section></main></div>';
    root.querySelector('[data-blog-setup-form]')?.addEventListener('submit', (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const data = new FormData(form);
      const name = String(data.get('blogName') || '').trim();
      const username = String(data.get('blogUsername') || '').trim().toLowerCase();
      if (!name || !/^[a-z0-9._]{3,30}$/.test(username)) { form.reportValidity(); return; }
      const now = new Date().toISOString();
      const profile = { id: makeId(), ownerId: 'pluits-first-user-bagus', name, username, description: String(data.get('description') || '').trim(), template: String(data.get('template') || 'AURELIA'), createdAt: now, updatedAt: now };
      try { localStorage.setItem(BLOG_PROFILE_KEY, JSON.stringify(profile)); }
      catch { const status = root.querySelector('[data-blog-setup-status]'); if (status) status.textContent = 'Penyimpanan browser tidak tersedia. Periksa ruang penyimpanan perangkat lalu coba lagi.'; return; }
      mountBlogPage({ root, user });
    });
    return () => {};
  }
  let drafts = readDrafts();
  let editingId = null;
  let activeCategory = 'Semua';
  let query = '';

  const saveDrafts = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts)); return true; }
    catch { return false; }
  };

  const renderCards = () => {
    const filtered = drafts.filter((article) => {
      const matchesCategory = activeCategory === 'Semua' || article.category === activeCategory;
      const haystack = (article.title + ' ' + article.excerpt + ' ' + article.category).toLocaleLowerCase('id-ID');
      return matchesCategory && haystack.includes(query.toLocaleLowerCase('id-ID'));
    });
    const list = root.querySelector('[data-sm-blog-list]');
    if (!list) return;
    list.innerHTML = filtered.length
      ? filtered.map((article) => '<article class="sm-blog-card">' + (article.coverImage ? '<div class="sm-blog-card-art sm-blog-card-art--uploaded"><img src="' + article.coverImage + '" alt="' + escapeHtml(article.title) + '"></div>' : '<div class="sm-blog-card-art sm-blog-card-art--journal"><span>' + escapeHtml(article.category) + '</span></div>') + '<div class="sm-blog-card-copy"><div class="sm-blog-card-meta"><span>' + escapeHtml(article.category) + '</span><span>' + (article.publishedAt ? 'Terbit · lokal' : 'Draf pribadi') + '</span></div><h2>' + escapeHtml(article.title || 'Tulisan tanpa judul') + '</h2><p>' + escapeHtml(article.excerpt || 'Belum ada ringkasan.') + '</p><div class="sm-blog-card-byline"><span>' + escapeHtml(AUTHOR) + '</span><span>Diubah ' + escapeHtml(formatDate(article.updatedAt)) + '</span></div><button type="button" class="sm-blog-edit-action" data-edit-draft="' + escapeHtml(article.id) + '">Lanjutkan menulis</button></div></article>').join('')
      : '<div class="sm-blog-empty" role="status"><strong>' + (drafts.length ? 'Tidak ada tulisan yang cocok.' : 'Belum ada tulisan di sini.') + '</strong><p>Mulai artikel pertama Mas Bagus dari tombol Tulis artikel.</p></div>';
    const count = root.querySelector('[data-sm-blog-count]');
    if (count) count.textContent = filtered.filter(article => !article.publishedAt).length + ' draf · ' + filtered.filter(article => article.publishedAt).length + ' terbit';
  };

  const renderEditor = (article = null) => {
    editingId = article?.id || null;
    const item = article || { title:'', category:'Cerita', excerpt:'', body:'' };
    const editor = root.querySelector('[data-sm-blog-editor]');
    if (!editor) return;
    editor.hidden = false;
    editor.innerHTML = '<form class="sm-blog-editor-form" data-blog-editor-form><div class="sm-blog-editor-heading"><div><span class="sm-blog-eyebrow">BLOG STUDIO · RUANG TULIS BAGUS</span><h2>' + (article ? 'Lanjutkan tulisan' : 'Tulisan pertama Anda') + '</h2></div><button type="button" class="sm-blog-editor-close" data-close-editor aria-label="Tutup editor">×</button></div>'
      + '<label>Judul artikel<input name="title" maxlength="140" required value="' + escapeHtml(item.title) + '" placeholder="Tulis judul artikel Anda"></label>'
      + '<label>Kategori<select name="category"><option ' + (item.category==='Cerita'?'selected':'') + '>Cerita</option><option ' + (item.category==='Perjalanan'?'selected':'') + '>Perjalanan</option><option ' + (item.category==='Pengalaman'?'selected':'') + '>Pengalaman</option><option ' + (item.category==='Pemikiran'?'selected':'') + '>Pemikiran</option></select></label>'
      + '<label>Ringkasan<textarea name="excerpt" rows="2" maxlength="260" placeholder="Gambaran singkat tulisan untuk pembaca">' + escapeHtml(item.excerpt) + '</textarea></label>'
      + '<label>Gambar sampul<input type="file" name="coverImageFile" accept="image/*"><small>Unggah foto dari perangkat. Gambar akan diperkecil agar lebih ringan.</small></label>'
      + '<div class="sm-blog-cover-preview" data-blog-cover-preview>' + (item.coverImage ? '<img src="' + item.coverImage + '" alt="Pratinjau gambar sampul">' : '<span>Pratinjau gambar sampul</span>') + '</div>'
      + '<label class="sm-blog-body-label">Isi tulisan<textarea name="body" rows="14" required placeholder="Mulai menulis dari sini…">' + escapeHtml(item.body) + '</textarea></label>'
      + '<div class="sm-blog-editor-actions"><button type="submit" class="sm-blog-save-draft">Simpan draf</button><button type="button" class="sm-blog-save-draft" data-publish-article>' + (item.publishedAt ? 'Perbarui publikasi' : 'Terbitkan artikel') + '</button><button type="button" class="sm-blog-export" data-export-draft>Ekspor Markdown</button></div>'
      + '<p class="sm-blog-editor-status" data-editor-status role="status">Draf tersimpan hanya di browser/perangkat ini. Belum diterbitkan untuk umum.</p></form>';
    editor.scrollIntoView({ behavior:'smooth', block:'start' });
    editor.querySelector('[name="title"]')?.focus();
  };

  root.innerHTML = '<div class="pl-page-shell pl-page-shell--surface pl-page-shell--standard-content sm-blog-page">'
    + renderPageHeader({ brandHref: routeHref('social'), label: 'PLUITS — Blog', rightContent: '<a class="sm-blog-account" href="' + routeHref('profile') + '">' + renderIcon('user') + '<span>' + escapeHtml(blogProfile.name) + '</span></a>', className: 'sm-blog-header' })
    + '<main class="pl-page-main sm-blog-main"><a class="sm-blog-back" href="' + routeHref('dashboard') + '">' + renderIcon('arrow') + '<span>Kembali ke Create</span></a>'
    + '<section class="sm-blog-hero"><span class="sm-blog-eyebrow">BLOG STUDIO · RUANG CREATE</span><h1>' + escapeHtml(blogProfile.name) + '</h1><p>' + escapeHtml(blogProfile.description || 'Ruang untuk cerita, pengalaman, dan pemikiran yang ingin dibagikan.') + '</p><button type="button" class="sm-blog-create-button" data-new-article>' + renderIcon('plus') + '<span>Tulis artikel</span></button></section>'
    + '<section class="sm-blog-library" aria-label="Tulisan Bagus"><div class="sm-blog-tools"><div class="sm-blog-categories" role="group" aria-label="Filter kategori">' + ['Semua','Cerita','Perjalanan','Pengalaman','Pemikiran'].map((category) => '<button type="button" data-sm-blog-category="' + category + '" class="' + (category === activeCategory ? 'is-active' : '') + '" aria-pressed="' + String(category === activeCategory) + '">' + category + '</button>').join('') + '</div><label class="sm-blog-search"><span class="sr-only">Cari tulisan</span>' + renderIcon('search') + '<input type="search" data-sm-blog-search placeholder="Cari tulisan…" autocomplete="off"></label></div>'
    + '<div class="sm-blog-editor" data-sm-blog-editor hidden></div><div class="sm-blog-list-heading"><h2>Tulisan saya</h2><span data-sm-blog-count>0 draf</span></div><div class="sm-blog-grid" data-sm-blog-list></div>'
    + '<p class="sm-blog-preview-note">Draf dan publikasi lokal tersimpan di browser ini. Artikel yang diterbitkan muncul pada profil publik di browser yang sama; pengunjung dari perangkat lain belum dapat melihatnya sebelum konten dipindahkan ke hosting publik. Tanggal terbit asli dipertahankan saat artikel diperbarui.</p></section></main></div>';

  root.querySelector('[data-new-article]')?.addEventListener('click', () => renderEditor());
  root.addEventListener('change', async (event) => {
    if (!event.target.matches('[name="coverImageFile"]')) return;
    const preview = root.querySelector('[data-blog-cover-preview]');
    const file = event.target.files?.[0];
    if (!preview || !file) return;
    preview.textContent = 'Memproses gambar…';
    try { const src = await compressBlogImage(file); preview.innerHTML = '<img src="' + src + '" alt="Pratinjau gambar sampul">'; }
    catch (error) { preview.textContent = error.message || 'Gambar gagal diproses.'; }
  });
  root.querySelectorAll('[data-sm-blog-category]').forEach((button) => button.addEventListener('click', () => {
    activeCategory = button.dataset.smBlogCategory;
    root.querySelectorAll('[data-sm-blog-category]').forEach((item) => {
      const selected = item === button;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    renderCards();
  }));
  root.querySelector('[data-sm-blog-search]')?.addEventListener('input', (event) => { query = event.target.value.trim(); renderCards(); });
  root.addEventListener('click', (event) => {
    const edit = event.target.closest('[data-edit-draft]');
    if (edit) { renderEditor(drafts.find((item) => item.id === edit.dataset.editDraft)); return; }
    if (event.target.closest('[data-close-editor]')) { const editor = root.querySelector('[data-sm-blog-editor]'); if (editor) editor.hidden = true; }
    if (event.target.closest('[data-publish-article]')) {
      const form = root.querySelector('[data-blog-editor-form]');
      if (!form) return;
      const values = new FormData(form);
      const title = String(values.get('title') || '').trim();
      const body = String(values.get('body') || '').trim();
      if (!title || !body) { form.reportValidity(); return; }
      const now = new Date().toISOString();
      const previous = drafts.find((item) => item.id === editingId);
      const status = root.querySelector('[data-editor-status]');
      const publishArticle = async () => {
        try {
          const selectedFile = form.querySelector('[name="coverImageFile"]')?.files?.[0];
          const coverImage = selectedFile ? await compressBlogImage(selectedFile) : (previous?.coverImage || null);
          const article = { id: previous?.id || makeId(), title, category:String(values.get('category')), excerpt:String(values.get('excerpt') || '').trim(), body, coverImage, createdAt:previous?.createdAt || now, updatedAt:now, publishedAt:previous?.publishedAt || now, authorId:'pluits-first-user-bagus' };
          drafts = previous ? drafts.map((item) => item.id === editingId ? article : item) : [article, ...drafts];
          if (!saveDrafts()) { if (status) status.textContent = 'Penyimpanan browser penuh. Gunakan gambar lebih kecil atau ekspor tulisan.'; return; }
          if (status) status.textContent = 'Artikel diterbitkan pada perangkat ini. Artikel terlihat di profil pada browser yang sama.';
          renderCards();
        } catch (error) { if (status) status.textContent = error.message || 'Gambar gagal diunggah.'; }
      };
      publishArticle();
      return;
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
        const article = { id: previous?.id || makeId(), title, category: String(values.get('category')), excerpt: String(values.get('excerpt') || '').trim(), body, coverImage, createdAt: previous?.createdAt || now, updatedAt: now, publishedAt: previous?.publishedAt || null, authorId:'pluits-first-user-bagus' };
        drafts = previous ? drafts.map((item) => item.id === editingId ? article : item) : [article, ...drafts];
        if (!saveDrafts()) { if (status) status.textContent = 'Penyimpanan browser penuh. Gunakan gambar lebih kecil atau ekspor tulisan.'; return; }
        if (status) status.textContent = 'Draf tersimpan di browser ini pada ' + formatDate(now) + '. Perangkat lain belum dapat melihatnya.';
        renderCards();
      } catch (error) { if (status) status.textContent = error.message || 'Gambar gagal diunggah.'; }
    };
    saveArticle();
  });
  renderCards();
  return () => {};
}


/** Mounts the private Blog workspace used by the Create flow. Drafts are device-local. */
export function mountProfileBlogPanel({ root, startInEditor = false } = {}) {
  if (!root) return () => {};
  let drafts = readDrafts(), editingId = null, category = 'Semua', query = '';
  const save = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts)); return true; } catch { return false; } };
  root.innerHTML = '<div class="sm-blog-page sm-blog-profile-blog"><section class="sm-blog-hero"><span class="sm-blog-eyebrow">BLOG PERSONAL · BAGUS KRISTIAN SIANTURI</span><h1>Ruang cerita saya</h1><p>Tulis, simpan, dan kelola artikel dari ruang Create.</p><button type="button" class="sm-blog-create-button" data-profile-blog-new>' + renderIcon('plus') + '<span>Tulis artikel</span></button></section><section class="sm-blog-library" aria-label="Artikel blog"><div class="sm-blog-tools"><div class="sm-blog-categories" role="group" aria-label="Filter kategori">' + ['Semua','Cerita','Perjalanan','Pengalaman','Pemikiran'].map((v) => '<button type="button" data-profile-blog-category="' + v + '" class="' + (v === category ? 'is-active' : '') + '" aria-pressed="' + String(v === category) + '">' + v + '</button>').join('') + '</div><label class="sm-blog-search"><span class="sr-only">Cari tulisan</span>' + renderIcon('search') + '<input type="search" data-profile-blog-search placeholder="Cari tulisan…" autocomplete="off"></label></div><div class="sm-blog-editor" data-profile-blog-editor hidden></div><div class="sm-blog-list-heading"><h2>Tulisan saya</h2><span data-profile-blog-count>0 draf</span></div><div class="sm-blog-grid" data-profile-blog-list></div><p class="sm-blog-preview-note">Draf tersimpan di perangkat ini dan belum terlihat oleh pengunjung lain. Publikasi umum memerlukan layanan penyimpanan dan penerbitan yang aman.</p></section></div>';
  const list = () => {
    const filtered = drafts.filter((a) => (category === 'Semua' || a.category === category) && (a.title + ' ' + a.excerpt + ' ' + a.category).toLocaleLowerCase('id-ID').includes(query.toLocaleLowerCase('id-ID')));
    const target = root.querySelector('[data-profile-blog-list]');
    target.innerHTML = filtered.length ? filtered.map((a) => '<article class="sm-blog-card"><div class="sm-blog-card-art sm-blog-card-art--journal"><span>' + escapeHtml(a.category) + '</span></div><div class="sm-blog-card-copy"><div class="sm-blog-card-meta"><span>' + escapeHtml(a.category) + '</span><span>Draf</span></div><h2>' + escapeHtml(a.title || 'Tulisan tanpa judul') + '</h2><p>' + escapeHtml(a.excerpt || 'Belum ada ringkasan.') + '</p><div class="sm-blog-card-byline"><span>' + AUTHOR + '</span><span>Diubah ' + escapeHtml(formatDate(a.updatedAt)) + '</span></div><button type="button" class="sm-blog-edit-action" data-profile-blog-edit="' + escapeHtml(a.id) + '">Lanjutkan menulis</button></div></article>').join('') : '<div class="sm-blog-empty" role="status"><strong>' + (drafts.length ? 'Tidak ada tulisan yang cocok.' : 'Belum ada tulisan di sini.') + '</strong><p>Mulai artikel pertama dari tombol Tulis artikel.</p></div>';
    root.querySelector('[data-profile-blog-count]').textContent = filtered.length + ' draf';
  };
  const openEditor = (a = null) => {
    editingId = a?.id || null;
    const v = a || {title:'',category:'Cerita',excerpt:'',body:''};
    const target = root.querySelector('[data-profile-blog-editor]');
    target.hidden = false;
    target.innerHTML = '<form class="sm-blog-editor-form" data-profile-blog-form><div class="sm-blog-editor-heading"><div><span class="sm-blog-eyebrow">EDITOR ARTIKEL</span><h2>' + (a ? 'Lanjutkan tulisan' : 'Artikel baru') + '</h2></div><button type="button" class="sm-blog-editor-close" data-profile-blog-close aria-label="Tutup editor">×</button></div><label>Judul artikel<input name="title" maxlength="140" required value="' + escapeHtml(v.title) + '" placeholder="Tulis judul artikel"></label><label>Kategori<select name="category">' + ['Cerita','Perjalanan','Pengalaman','Pemikiran'].map((c) => '<option ' + (v.category === c ? 'selected' : '') + '>' + c + '</option>').join('') + '</select></label><label>Ringkasan<textarea name="excerpt" rows="2" maxlength="260" placeholder="Ringkasan singkat untuk pembaca">' + escapeHtml(v.excerpt) + '</textarea></label><label class="sm-blog-body-label">Isi artikel<textarea name="body" rows="12" required placeholder="Mulai menulis cerita Anda…">' + escapeHtml(v.body) + '</textarea></label><div class="sm-blog-editor-actions"><button type="submit" class="sm-blog-save-draft">Simpan draf</button><button type="button" class="sm-blog-export" data-profile-blog-export>Ekspor Markdown</button></div><p class="sm-blog-editor-status" data-profile-blog-status role="status">Draf hanya tersimpan di browser/perangkat ini.</p></form>';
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
    const article={id:previous?.id||makeId(),title,category:String(d.get('category')),excerpt:String(d.get('excerpt')||'').trim(),body,createdAt:previous?.createdAt||now,updatedAt:now,authorId:'pluits-first-user-bagus'};
    drafts=previous?drafts.map((a)=>a.id===editingId?article:a):[article,...drafts];
    if(!save()){root.querySelector('[data-profile-blog-status]').textContent='Penyimpanan perangkat tidak tersedia. Ekspor Markdown agar tulisan tidak hilang.';return;}
    root.querySelector('[data-profile-blog-status]').textContent='Draf tersimpan di perangkat ini · '+formatDate(now)+'. Belum diterbitkan untuk umum.';list();
  });
  list();
  if (startInEditor) openEditor();
  return () => root.replaceChildren();
}
