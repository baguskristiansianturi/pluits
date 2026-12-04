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
const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const readDrafts = () => { try { const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); return Array.isArray(value) ? value : []; } catch { return []; } };
const formatDate = (value) => new Intl.DateTimeFormat('id-ID', { dateStyle:'long', timeStyle:'short', timeZone:'Asia/Makassar' }).format(new Date(value)) + ' WITA';
const makeId = () => 'blog-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2,8);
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
  overlay.innerHTML = '<section class="sm-blog-template-dialog" role="dialog" aria-modal="true" aria-label="Pustaka template Blog"><header><div><span class="sm-blog-eyebrow">PUSTAKA DESAIN</span><h2>Pilih tampilan Blog</h2><p>Lihat contoh blog lengkap sebelum menggunakan desainnya.</p></div><button type="button" data-template-close aria-label="Tutup">×</button></header><div class="sm-blog-template-option"><div><strong>Personal Natural</strong><span>Hero foto lebar · cerita bergambar · halaman artikel</span></div><button type="button" data-template-preview>Pratinjau</button></div><div class="sm-blog-template-preview" data-template-preview-stage hidden><div class="sm-blog-template-preview-toolbar"><span>Pratinjau template · 6 artikel contoh</span><button type="button" data-template-back>← Kembali</button></div><div data-template-preview-content></div><div class="sm-blog-template-use"><p>Gunakan desain ini untuk Blog Anda. Konten contoh hanya untuk pratinjau.</p><button type="button" data-template-use>Gunakan template ini</button></div></div></section>';
  root.append(overlay);
  const stage=overlay.querySelector('[data-template-preview-stage]');
  overlay.addEventListener('click',event=>{
    if(event.target===overlay||event.target.closest('[data-template-close]')){overlay.remove();return;}
    if(event.target.closest('[data-template-preview]')){
      overlay.querySelector('.sm-blog-template-option').hidden=true;stage.hidden=false;
      mountBlogTemplate({root:stage.querySelector('[data-template-preview-content]'),templateId:'WIX_PERSONAL_NATURAL',blogProfile:{id:'template-preview',name:'Cerita di Sela Hari',username:'ceritadisela',description:'Kumpulan cerita kecil, perjalanan, keluarga, dan hal-hal yang ingin dikenang.',template:'WIX_PERSONAL_NATURAL',identityDisplay:'logo-name'},published:BLOG_TEMPLATE_SAMPLES,author:'Nama Penulis',escapeHtml,formatDate,routeHref});
      return;
    }
    if(event.target.closest('[data-template-back]')){stage.hidden=true;overlay.querySelector('.sm-blog-template-option').hidden=false;return;}
    if(event.target.closest('[data-template-use]')){onChoose?.('WIX_PERSONAL_NATURAL');overlay.remove();}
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
  const blogProfile = readBlogProfile();
  if (blogProfile && new URLSearchParams(window.location.search).get('preview') === '1') {
    const published = readDrafts().filter(article => Boolean(article.publishedAt)).sort((a,b)=>String(b.publishedAt).localeCompare(String(a.publishedAt)));
    return mountBlogTemplate({
      root,
      templateId: templateIdFor(blogProfile),
      blogProfile,
      published,
      author: AUTHOR,
      escapeHtml,
      formatDate,
      routeHref
    });
  }
  if (!blogProfile) {
    root.innerHTML = '<div class="pl-page-shell pl-page-shell--surface pl-page-shell--standard-content sm-blog-page sm-blog-setup-page">'
      + renderPageHeader({ brandHref: routeHref('dashboard'), label: 'PLUITS — Create Blog', rightContent: '', className: 'sm-blog-header' })
      + '<main class="pl-page-main sm-blog-main"><a class="sm-blog-back" href="' + routeHref('dashboard') + '">' + renderIcon('arrow') + '<span>Kembali ke Create</span></a>'
      + '<section class="sm-blog-hero"><span class="sm-blog-eyebrow">CREATE · IDENTITAS BLOG</span><h1>Buat Blog Anda</h1><p>Sebelum menulis artikel, siapkan nama dan identitas Blog yang akan menjadi bagian dari profil PLUITS Anda.</p></section>'
      + '<section class="sm-blog-setup-card"><form data-blog-setup-form class="sm-blog-editor-form">'
      + '<input type="hidden" name="template" value="WIX_PERSONAL_NATURAL">'
      + '<div class="sm-blog-template-selected"><div><strong>Template yang dipilih</strong><span data-selected-template-name>Personal Natural</span></div><button type="button" data-open-template-library>Lihat &amp; pilih template</button></div>'
      + '<label>Nama pengguna Blog<div class="sm-blog-username-field"><span>@</span><input name="blogUsername" maxlength="30" minlength="3" pattern="[a-zA-Z0-9._]+" required placeholder="namablog"></div><small>Alamat Blog Anda: pluits.com/blog/namablog</small></label>'
      + '<label>Nama Blog<input name="blogName" maxlength="70" required placeholder="Contoh: Catatan Bagus"></label>'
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
      const username = String(data.get('blogUsername') || '').trim().toLowerCase();
      if (!name || !/^[a-z0-9._]{3,30}$/.test(username)) { form.reportValidity(); return; }
      const now = new Date().toISOString();
      const profile = { id: makeId(), ownerId: 'pluits-first-user-bagus', name, username, description: String(data.get('description') || '').trim(), template: String(data.get('template') || BLOG_TEMPLATE), createdAt: now, updatedAt: now };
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
    drafts = drafts.filter(article => {
      if (!article.deletedAt) return true;
      const deletedAt = new Date(article.deletedAt).getTime();
      return !Number.isFinite(deletedAt) || now - deletedAt < BLOG_TRASH_RETENTION_MS;
    });
    if (drafts.length !== before) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts)); } catch {} }
  };
  purgeExpiredBlogTrash();
  let editingId = null;
  let activeTab = 'published';
  let query = '';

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
      + '<label>URL Blog<div class="sm-blog-username-field"><span>pluits.com/blog/</span><input name="blogUsername" maxlength="30" minlength="3" pattern="[a-zA-Z0-9._]+" required value="'+escapeHtml(blogProfile.username||'')+'"></div><small>Gunakan 3–30 karakter: huruf, angka, titik, atau garis bawah.</small></label>'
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
    const statusOf = article => article.deletedAt ? 'deleted' : article.scheduledAt && !article.publishedAt ? 'scheduled' : article.publishedAt ? 'published' : 'draft';
    const filtered = drafts.filter(article => {
      const haystack = (article.title + ' ' + article.excerpt + ' ' + article.category).toLocaleLowerCase('id-ID');
      return statusOf(article) === activeTab && haystack.includes(query.toLocaleLowerCase('id-ID'));
    }).sort((a,b)=>String(b.updatedAt||b.createdAt).localeCompare(String(a.updatedAt||a.createdAt)));
    const labels = {published:'Dipublikasikan',draft:'Draf',scheduled:'Terjadwal',deleted:'Dihapus'};
    const card = article => {
      const status = statusOf(article);
      const trashDaysLeft = status === 'deleted' ? Math.max(0, 30 - Math.floor((Date.now() - new Date(article.deletedAt).getTime()) / 86400000)) : null;
      const meta = status === 'published' ? 'Terbit ' + formatDate(article.publishedAt) : status === 'scheduled' ? 'Jadwal ' + formatDate(article.scheduledAt) : status === 'deleted' ? 'Dihapus ' + formatDate(article.deletedAt) + ' · ' + trashDaysLeft + ' hari tersisa' : 'Diubah ' + formatDate(article.updatedAt);
      const actions = status === 'deleted'
        ? '<button type="button" class="sm-blog-edit-action" data-restore-article="' + escapeHtml(article.id) + '">Pulihkan</button><button type="button" class="sm-blog-edit-action" data-delete-forever="' + escapeHtml(article.id) + '">Hapus permanen</button>'
        : '<button type="button" class="sm-blog-edit-action" data-edit-draft="' + escapeHtml(article.id) + '">Edit</button>' + (status === 'scheduled' ? '<button type="button" class="sm-blog-edit-action" data-publish-now="' + escapeHtml(article.id) + '">Terbitkan sekarang</button>' : '') + '<button type="button" class="sm-blog-edit-action" data-trash-article="' + escapeHtml(article.id) + '">Pindahkan ke Dihapus</button>';
      return '<article class="sm-blog-card sm-blog-card--' + status + ' sm-blog-card--template-' + templateIdFor(blogProfile).toLowerCase() + '">' + (article.coverImage ? '<div class="sm-blog-card-art sm-blog-card-art--uploaded"><img src="' + article.coverImage + '" alt="' + escapeHtml(article.title) + '"></div>' : '<div class="sm-blog-card-art sm-blog-card-art--journal"><span>' + escapeHtml(article.category || 'Blog') + '</span></div>') + '<div class="sm-blog-card-copy"><div class="sm-blog-card-meta"><span>' + escapeHtml(article.category || 'Tanpa subkategori') + '</span><span>' + labels[status] + '</span></div><h2>' + escapeHtml(article.title || 'Tulisan tanpa judul') + '</h2><p>' + escapeHtml(article.excerpt || 'Belum ada ringkasan.') + '</p><div class="sm-blog-card-byline"><span>' + escapeHtml(AUTHOR) + '</span><span>' + escapeHtml(meta) + '</span></div><div class="sm-blog-card-actions">' + actions + '</div></div></article>';
    };
    const list = root.querySelector('[data-sm-blog-article-list]');
    if (list) list.innerHTML = (activeTab === 'deleted' ? '<div class="sm-blog-trash-notice" role="note">' + renderIcon('info') + '<p>Artikel di folder Dihapus disimpan selama <strong>30 hari</strong> sejak tanggal dihapus. Setelah itu, artikel akan dihapus permanen secara otomatis dan tidak dapat dipulihkan. Anda masih bisa memulihkannya sebelum batas waktu tersebut.</p></div>' : '') + (filtered.length ? filtered.map(card).join('') : '<div class="sm-blog-empty" role="status"><strong>' + (activeTab === 'published' ? 'Belum ada artikel yang dipublikasikan.' : activeTab === 'draft' ? 'Belum ada draf.' : activeTab === 'scheduled' ? 'Belum ada artikel terjadwal.' : 'Tempat sampah masih kosong.') + '</strong><p>' + (activeTab === 'published' ? 'Artikel yang diterbitkan akan tampil di sini.' : activeTab === 'draft' ? 'Tulisan yang disimpan sebagai draf akan tampil di sini.' : activeTab === 'scheduled' ? 'Artikel dengan waktu terbit mendatang akan tampil di sini.' : 'Artikel yang Anda hapus akan muncul di sini selama 30 hari. Setelah itu, artikel terhapus permanen secara otomatis.') + '</p></div>');
    root.querySelectorAll('[data-blog-status-tab]').forEach(button => {
      const selected = button.dataset.blogStatusTab === activeTab;
      button.classList.toggle('is-active',selected);
      button.setAttribute('aria-selected',String(selected));
    });
    const heading = root.querySelector('[data-blog-list-title]');
    if (heading) heading.textContent = ({published:'Artikel dipublikasikan',draft:'Draf',scheduled:'Artikel terjadwal',deleted:'Artikel dihapus'})[activeTab];
    const count = root.querySelector('[data-sm-blog-count]');
    if (count) count.textContent = filtered.length + (activeTab === 'published' ? ' artikel' : ' tulisan');
  };

  const renderEditor = (article = null) => {
    editingId = article?.id || null;
    const item = article || { title:'', category:'', excerpt:'', body:'' };
    const editor = root.querySelector('[data-sm-blog-editor]');
    if (!editor) return;
    editor.hidden = false;
    editor.innerHTML = '<form class="sm-blog-editor-form" data-blog-editor-form><div class="sm-blog-editor-heading"><div><span class="sm-blog-eyebrow">BLOG STUDIO · RUANG TULIS BAGUS</span><h2>' + (article ? 'Lanjutkan tulisan' : 'Tulisan pertama Anda') + '</h2></div><button type="button" class="sm-blog-editor-close" data-close-editor aria-label="Tutup editor">×</button></div>'
      + '<label>Judul artikel<input name="title" maxlength="140" required value="' + escapeHtml(item.title) + '" placeholder="Tulis judul artikel Anda"></label>'
      + '<label>Subkategori (opsional)<input name="category" maxlength="40" value="' + escapeHtml(item.category || '') + '" placeholder="Buat subkategori sendiri"></label>'
      + '<label>Ringkasan<textarea name="excerpt" rows="2" maxlength="260" placeholder="Gambaran singkat tulisan untuk pembaca">' + escapeHtml(item.excerpt) + '</textarea></label>'
      + '<label>Jadwalkan terbit (opsional)<input type="datetime-local" name="scheduledAt" value="' + (item.scheduledAt ? escapeHtml(new Date(item.scheduledAt).toISOString().slice(0,16)) : '') + '"></label>'
      + '<label>Gambar sampul<input type="file" name="coverImageFile" accept="image/*"><small>Unggah foto dari perangkat. Gambar akan diperkecil agar lebih ringan.</small></label>'
      + '<div class="sm-blog-cover-preview" data-blog-cover-preview>' + (item.coverImage ? '<img src="' + item.coverImage + '" alt="Pratinjau gambar sampul">' : '<span>Pratinjau gambar sampul</span>') + '</div>'
      + '<label class="sm-blog-body-label">Isi tulisan<textarea name="body" rows="14" required placeholder="Mulai menulis dari sini…">' + escapeHtml(item.body) + '</textarea></label>'
      + '<div class="sm-blog-editor-actions"><button type="submit" class="sm-blog-save-draft">Simpan draf</button><button type="button" class="sm-blog-export" data-schedule-article>Jadwalkan</button><button type="button" class="sm-blog-save-draft" data-publish-article>' + (item.publishedAt ? 'Perbarui publikasi' : 'Terbitkan artikel') + '</button><button type="button" class="sm-blog-export" data-export-draft>Ekspor Markdown</button></div>'
      + '<p class="sm-blog-editor-status" data-editor-status role="status">Draf tersimpan hanya di browser/perangkat ini. Belum diterbitkan untuk umum.</p></form>';
    editor.scrollIntoView({ behavior:'smooth', block:'start' });
    editor.querySelector('[name="title"]')?.focus();
  };

  const blogUrl = 'https://pluits.com/blog/' + encodeURIComponent(blogProfile.username || '');
  root.innerHTML = '<div class="pl-page-shell pl-page-shell--surface pl-page-shell--standard-content sm-blog-page sm-blog-dashboard">'
    + renderPageHeader({ brandHref: routeHref('social'), label: 'PLUITS Blog', rightContent: '', className: 'sm-blog-header' })
    + '<main class="pl-page-main sm-blog-main"><section class="sm-blog-dashboard-heading"><span class="sm-blog-eyebrow">DASHBOARD</span><h1>Dasbor</h1></section>'
    + '<section class="sm-blog-identity-card"><div class="sm-blog-avatar">' + (blogProfile.logoImage ? '<img src="' + blogProfile.logoImage + '" alt="Logo ' + escapeHtml(blogProfile.name) + '">' : '<span>' + escapeHtml((blogProfile.name || 'B').trim().slice(0,1).toUpperCase()) + '</span>') + '</div><div class="sm-blog-identity-copy"><h2>' + escapeHtml(blogProfile.name || 'Blog saya') + '</h2><a class="sm-blog-url" href="' + blogUrl + '" target="_blank" rel="noopener">' + escapeHtml(blogUrl.replace('https://','')) + '</a><div class="sm-blog-identity-actions"><button type="button" data-copy-blog-url>Salin URL</button><button type="button" data-share-blog>Bagikan Blog</button></div></div></section>'
    + '<section class="sm-blog-control-panel" aria-label="Kelola Blog"><a class="sm-blog-control-card sm-blog-control-card--preview" href="' + routeHref('blog') + '?preview=1">' + renderIcon('eye') + '<span><strong>Pratinjau Blog</strong></span></a><button type="button" class="sm-blog-control-card" data-open-blog-settings>' + renderIcon('settings') + '<span><strong>Pengaturan</strong></span></button></section>'
    + '<div class="sm-blog-workspace-create"><button type="button" class="sm-blog-create-button" data-new-article>' + renderIcon('plus') + '<span>' + (drafts.length === 0 ? 'Buat artikel pertama Anda' : 'Buat artikel baru') + '</span></button></div>'
    + '<section class="sm-blog-library" aria-label="Kelola artikel"><div class="sm-blog-status-tabs" role="tablist" aria-label="Status artikel"><button type="button" role="tab" aria-selected="true" data-blog-status-tab="published" class="is-active">' + renderIcon('check-circle') + '<span>Dipublikasikan</span></button><button type="button" role="tab" aria-selected="false" data-blog-status-tab="draft">' + renderIcon('file-pen-line') + '<span>Draf</span></button><button type="button" role="tab" aria-selected="false" data-blog-status-tab="scheduled">' + renderIcon('calendar-clock') + '<span>Terjadwal</span></button><button type="button" role="tab" aria-selected="false" data-blog-status-tab="deleted">' + renderIcon('trash-2') + '<span>Dihapus</span></button></div>'
    + '<div class="sm-blog-tools sm-blog-tools--search"><label class="sm-blog-search"><span class="sr-only">Cari tulisan</span><input type="search" data-sm-blog-search placeholder="Cari tulisan…" autocomplete="off">' + renderIcon('search') + '</label></div>'
    + '<div class="sm-blog-editor" data-sm-blog-editor hidden></div><div class="sm-blog-list-heading"><h2 data-blog-list-title>Artikel dipublikasikan</h2><span data-sm-blog-count>0 artikel</span></div><div class="sm-blog-grid" data-sm-blog-article-list></div>'
    + '<p class="sm-blog-preview-note">Draf dan status artikel tersimpan di browser ini.</p></section></main></div>'
    + '';

  root.querySelector('[data-new-article]')?.addEventListener('click', () => renderEditor());
  root.querySelector('[data-open-blog-settings]')?.addEventListener('click', () => renderBlogSettings());
  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-back-blog-workspace]')) { mountBlogPage({root,user}); window.scrollTo({ top: 0, behavior: 'instant' }); return; }
    if (event.target.closest('[data-copy-blog-url]')) { const url = 'https://pluits.com/blog/' + encodeURIComponent(blogProfile.username || ''); navigator.clipboard?.writeText(url).then(() => { const b=root.querySelector('[data-copy-blog-url]'); if(b)b.textContent='URL tersalin'; }).catch(() => { const b=root.querySelector('[data-copy-blog-url]'); if(b)b.textContent=url; }); return; }
    if (event.target.closest('[data-share-blog]')) { const url='https://pluits.com/blog/'+encodeURIComponent(blogProfile.username||''); if(navigator.share) navigator.share({title:blogProfile.name||'PLUITS Blog',url}).catch(()=>{}); else navigator.clipboard?.writeText(url); return; }
    const trash = event.target.closest('[data-trash-article]'); if(trash){ const item=drafts.find(a=>a.id===trash.dataset.trashArticle); if(item){item.deletedAt=new Date().toISOString();item.updatedAt=item.deletedAt;saveDrafts();renderCards();}return; }
    const restore = event.target.closest('[data-restore-article]'); if(restore){ const item=drafts.find(a=>a.id===restore.dataset.restoreArticle); if(item){delete item.deletedAt;item.updatedAt=new Date().toISOString();saveDrafts();renderCards();}return; }
    const forever = event.target.closest('[data-delete-forever]'); if(forever){ drafts=drafts.filter(a=>a.id!==forever.dataset.deleteForever);saveDrafts();renderCards();return; }
    const publishNow = event.target.closest('[data-publish-now]'); if(publishNow){ const item=drafts.find(a=>a.id===publishNow.dataset.publishNow); if(item){item.publishedAt=new Date().toISOString();delete item.scheduledAt;item.updatedAt=item.publishedAt;saveDrafts();activeTab='published';renderCards();}return; }
    if (event.target.closest('[data-open-template-library]')) { openBlogTemplateLibrary(root,{selected:templateIdFor(blogProfile),onChoose:id=>{const next={...blogProfile,template:id,updatedAt:new Date().toISOString()};try{localStorage.setItem(BLOG_PROFILE_KEY,JSON.stringify(next));Object.assign(blogProfile,next);const status=root.querySelector('[data-blog-settings-status]');if(status)status.textContent='Template Personal Natural berhasil diterapkan.';}catch{}}}); return; }
  });
  root.addEventListener('submit', async (event) => {
    const form=event.target.closest('[data-blog-settings-form]');
    if(!form)return;
    event.preventDefault();
    const data=new FormData(form);
    const name=String(data.get('blogName')||'').trim();
    const username=String(data.get('blogUsername')||'').trim().toLowerCase();
    if(!name||!/^[a-z0-9._]{3,30}$/.test(username)){form.reportValidity();return;}
    const next={...blogProfile,name,username,description:String(data.get('description')||'').trim(),identityDisplay:String(data.get('identityDisplay')||'logo-name'),template:templateIdFor(blogProfile),updatedAt:new Date().toISOString()}; const logoFile=data.get('blogLogoFile'); const heroFile=data.get('blogHeroFile'); if(logoFile?.size)next.logoImage=await compressBlogImage(logoFile); if(heroFile?.size)next.heroImage=await compressBlogImage(heroFile);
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
  root.querySelectorAll('[data-blog-status-tab]').forEach(button => button.addEventListener('click', () => { activeTab = button.dataset.blogStatusTab; const title = root.querySelector('[data-blog-list-title]'); if (title) title.textContent = ({published:'Artikel dipublikasikan',draft:'Draf',scheduled:'Artikel terjadwal',deleted:'Artikel dihapus'})[activeTab]; renderCards(); }));
  root.querySelector('[data-sm-blog-search]')?.addEventListener('input', (event) => { query = event.target.value.trim(); renderCards(); });
  root.addEventListener('click', (event) => {
    const edit = event.target.closest('[data-edit-draft]');
    if (edit) { renderEditor(drafts.find((item) => item.id === edit.dataset.editDraft)); return; }
    if (event.target.closest('[data-close-editor]')) { const editor = root.querySelector('[data-sm-blog-editor]'); if (editor) editor.hidden = true; }
    if (event.target.closest('[data-schedule-article]')) {
      const form=root.querySelector('[data-blog-editor-form]'); if(!form)return;
      const values=new FormData(form), title=String(values.get('title')||'').trim(), body=String(values.get('body')||'').trim(), when=String(values.get('scheduledAt')||'');
      const scheduledAt=when ? new Date(when).toISOString() : '';
      const dateInput=form.querySelector('[name="scheduledAt"]');dateInput?.setCustomValidity('');if(!title||!body||!when||!Number.isFinite(new Date(when).getTime())||new Date(when)<=new Date()){dateInput?.setCustomValidity('Pilih waktu terbit di masa mendatang.');form.reportValidity();return;}
      const previous=drafts.find(item=>item.id===editingId), now=new Date().toISOString(), status=root.querySelector('[data-editor-status]');
      const scheduleArticle=async()=>{try{const file=form.querySelector('[name="coverImageFile"]')?.files?.[0];const coverImage=file?await compressBlogImage(file):(previous?.coverImage||null);const article={id:previous?.id||makeId(),title,category:String(values.get('category')||'').trim(),template:templateIdFor(blogProfile),excerpt:String(values.get('excerpt')||'').trim(),body,coverImage,createdAt:previous?.createdAt||now,updatedAt:now,publishedAt:null,scheduledAt,deletedAt:null,authorId:'pluits-first-user-bagus'};drafts=previous?drafts.map(item=>item.id===editingId?article:item):[article,...drafts];if(!saveDrafts()){if(status)status.textContent='Penyimpanan browser penuh.';return;}activeTab='scheduled';const titleNode=root.querySelector('[data-blog-list-title]');if(titleNode)titleNode.textContent='Artikel terjadwal';renderCards();if(status)status.textContent='Jadwal artikel tersimpan di browser ini.';}catch(error){if(status)status.textContent=error.message||'Jadwal gagal disimpan.';}};scheduleArticle();return;
    }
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
          const article = { id: previous?.id || makeId(), title, category:String(values.get('category') || '').trim(), template:templateIdFor(blogProfile), excerpt:String(values.get('excerpt') || '').trim(), body, coverImage, createdAt:previous?.createdAt || now, updatedAt:now, publishedAt:previous?.publishedAt || now, scheduledAt:null, deletedAt:null, authorId:'pluits-first-user-bagus' };
          drafts = previous ? drafts.map((item) => item.id === editingId ? article : item) : [article, ...drafts];
          if (!saveDrafts()) { if (status) status.textContent = 'Penyimpanan browser penuh. Gunakan gambar lebih kecil atau ekspor tulisan.'; return; }
          if (status) status.textContent = 'Artikel berhasil diterbitkan dan masuk ke daftar Tulisan Terbit di browser ini.';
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
        const article = { id: previous?.id || makeId(), title, category: String(values.get('category') || '').trim(), template: templateIdFor(blogProfile), excerpt: String(values.get('excerpt') || '').trim(), body, coverImage, createdAt: previous?.createdAt || now, updatedAt: now, publishedAt: previous?.publishedAt || null, scheduledAt:null, deletedAt:null, authorId:'pluits-first-user-bagus' };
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
