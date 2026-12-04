import { routeHref } from '../../../config/paths.js';
import '../../../design-system/page-shell.css';
import { renderPageHeader } from '../../../design-system/page-shell.js';
import { renderIcon } from '../../../design-system/icons.js';
import './blog-page.css';

const STORAGE_KEY = 'pluits:bagus-blog-drafts:v1';
const AUTHOR = 'Bagus Kristian Sianturi';
const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const readDrafts = () => { try { const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); return Array.isArray(value) ? value : []; } catch { return []; } };
const formatDate = (value) => new Intl.DateTimeFormat('id-ID', { dateStyle:'long', timeStyle:'short', timeZone:'Asia/Makassar' }).format(new Date(value)) + ' WITA';
const makeId = () => 'blog-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2,8);

export function mountBlogPage({ root, user = null } = {}) {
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
      ? filtered.map((article) => '<article class="sm-blog-card"><div class="sm-blog-card-art sm-blog-card-art--journal"><span>' + escapeHtml(article.category) + '</span></div><div class="sm-blog-card-copy"><div class="sm-blog-card-meta"><span>' + escapeHtml(article.category) + '</span><span>Draf pribadi</span></div><h2>' + escapeHtml(article.title || 'Tulisan tanpa judul') + '</h2><p>' + escapeHtml(article.excerpt || 'Belum ada ringkasan.') + '</p><div class="sm-blog-card-byline"><span>' + escapeHtml(AUTHOR) + '</span><span>Diubah ' + escapeHtml(formatDate(article.updatedAt)) + '</span></div><button type="button" class="sm-blog-edit-action" data-edit-draft="' + escapeHtml(article.id) + '">Lanjutkan menulis</button></div></article>').join('')
      : '<div class="sm-blog-empty" role="status"><strong>' + (drafts.length ? 'Tidak ada tulisan yang cocok.' : 'Belum ada tulisan di sini.') + '</strong><p>Mulai artikel pertama Mas Bagus dari tombol Tulis artikel.</p></div>';
    const count = root.querySelector('[data-sm-blog-count]');
    if (count) count.textContent = filtered.length + ' draf';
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
      + '<label class="sm-blog-body-label">Isi tulisan<textarea name="body" rows="14" required placeholder="Mulai menulis dari sini…">' + escapeHtml(item.body) + '</textarea></label>'
      + '<div class="sm-blog-editor-actions"><button type="submit" class="sm-blog-save-draft">Simpan draf</button><button type="button" class="sm-blog-export" data-export-draft>Ekspor Markdown</button></div>'
      + '<p class="sm-blog-editor-status" data-editor-status role="status">Draf tersimpan hanya di browser/perangkat ini. Belum diterbitkan untuk umum.</p></form>';
    editor.scrollIntoView({ behavior:'smooth', block:'start' });
    editor.querySelector('[name="title"]')?.focus();
  };

  root.innerHTML = '<div class="pl-page-shell pl-page-shell--surface pl-page-shell--standard-content sm-blog-page">'
    + renderPageHeader({ brandHref: routeHref('social'), label: 'PLUITS — Blog', rightContent: '<a class="sm-blog-account" href="' + routeHref('profile') + '">' + renderIcon('user') + '<span>Bagus Kristian Sianturi</span></a>', className: 'sm-blog-header' })
    + '<main class="pl-page-main sm-blog-main"><a class="sm-blog-back" href="' + routeHref('social') + '">' + renderIcon('arrow') + '<span>Kembali ke Beranda</span></a>'
    + '<section class="sm-blog-hero"><span class="sm-blog-eyebrow">BLOG PERSONAL · BAGUS KRISTIAN SIANTURI</span><h1>Ruang untuk cerita yang lebih panjang.</h1><p>Catatan perjalanan, pengalaman, dan proses membangun PLUITS. Ditulis apa adanya, selangkah demi selangkah.</p><button type="button" class="sm-blog-create-button" data-new-article>' + renderIcon('plus') + '<span>Tulis artikel</span></button></section>'
    + '<section class="sm-blog-library" aria-label="Tulisan Bagus"><div class="sm-blog-tools"><div class="sm-blog-categories" role="group" aria-label="Filter kategori">' + ['Semua','Cerita','Perjalanan','Pengalaman','Pemikiran'].map((category) => '<button type="button" data-sm-blog-category="' + category + '" class="' + (category === activeCategory ? 'is-active' : '') + '" aria-pressed="' + String(category === activeCategory) + '">' + category + '</button>').join('') + '</div><label class="sm-blog-search"><span class="sr-only">Cari tulisan</span>' + renderIcon('search') + '<input type="search" data-sm-blog-search placeholder="Cari tulisan…" autocomplete="off"></label></div>'
    + '<div class="sm-blog-editor" data-sm-blog-editor hidden></div><div class="sm-blog-list-heading"><h2>Tulisan saya</h2><span data-sm-blog-count>0 draf</span></div><div class="sm-blog-grid" data-sm-blog-list></div>'
    + '<p class="sm-blog-preview-note">Draf disimpan di perangkat ini. Artikel belum terlihat oleh pengunjung lain sampai jalur publikasi aman PLUITS diaktifkan. Tanggal terbit pertama akan ditetapkan saat artikel benar-benar diterbitkan; pembaruan draf dicatat terpisah.</p></section></main></div>';

  root.querySelector('[data-new-article]')?.addEventListener('click', () => renderEditor());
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
    const article = { id: previous?.id || makeId(), title, category: String(values.get('category')), excerpt: String(values.get('excerpt') || '').trim(), body, createdAt: previous?.createdAt || now, updatedAt: now, authorId:'pluits-first-user-bagus' };
    drafts = previous ? drafts.map((item) => item.id === editingId ? article : item) : [article, ...drafts];
    const status = root.querySelector('[data-editor-status]');
    if (!saveDrafts()) { if (status) status.textContent = 'Penyimpanan perangkat tidak tersedia. Salin tulisan atau ekspor Markdown agar tidak hilang.'; return; }
    if (status) status.textContent = 'Draf tersimpan di perangkat ini pada ' + formatDate(now) + '. Belum diterbitkan untuk umum.';
    renderCards();
  });
  renderCards();
  return () => {};
}
