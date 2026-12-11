import { mountBlogTemplate, BLOG_TEMPLATE_ID } from '../registry.js';

export function mountDiaryFluidsPreview({ root } = {}) {
  if (!root) return () => {};
  const stories = [
    { id: 'preview-1', title: 'Menemukan jeda di antara kesibukan', category: 'JURNAL HARIAN', publishedAt: '2026-12-12T08:00:00.000Z', excerpt: 'Tentang memberi ruang untuk bernapas, memperhatikan hal-hal kecil, dan kembali mendengar diri sendiri.', coverImage: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1100&auto=format&fit=crop&q=85', body: 'Ada hari-hari ketika kita perlu berhenti sejenak.\n\nMemberi ruang untuk bernapas dan memperhatikan hal-hal kecil.' },
    { id: 'preview-2', title: 'Pagi yang selalu punya cerita', category: 'KESEHARIAN', publishedAt: '2026-12-08T08:00:00.000Z', excerpt: 'Secangkir kopi, cahaya yang masuk dari jendela, dan awal hari yang tidak perlu terburu-buru.', coverImage: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=900&auto=format&fit=crop&q=85', body: 'Pagi datang dengan caranya sendiri.' },
    { id: 'preview-3', title: 'Catatan kecil dari sebuah perjalanan', category: 'PERJALANAN', publishedAt: '2026-12-02T08:00:00.000Z', excerpt: 'Menyimpan potongan perjalanan yang sederhana, tetapi selalu ingin dikenang.', coverImage: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900&auto=format&fit=crop&q=85', body: 'Setiap perjalanan meninggalkan cerita.' },
    { id: 'preview-4', title: 'Merawat ruang untuk bertumbuh', category: 'REFLEKSI', publishedAt: '2026-11-26T08:00:00.000Z', excerpt: 'Belajar menerima proses dan merayakan kemajuan kecil yang sering luput dari perhatian.', coverImage: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900&auto=format&fit=crop&q=85', body: 'Bertumbuh hadir melalui kemajuan kecil.' }
  ];
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const formatDate = value => { try { return new Date(value).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }); } catch { return ''; } };
  return mountBlogTemplate({
    templateId: BLOG_TEMPLATE_ID,
    root,
    blogProfile: { id: 'pluits-diary-preview', name: 'PLUITS Diary', description: 'Ruang untuk cerita, perjalanan, dan hal-hal sederhana yang membuat hidup terasa lebih berarti.', heroImage: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=2000&auto=format&fit=crop&q=90', avatarImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&auto=format&fit=crop&q=85', identityDisplay: 'name' },
    published: stories,
    author: 'Penulis PLUITS',
    authorUsername: 'penulis',
    escapeHtml,
    formatDate,
    routeHref: () => '/pluits/',
    renderArticleBody: body => String(body || '').split(/\n{2,}/).map(paragraph => '<p>' + escapeHtml(paragraph).replace(/\n/g, '<br>') + '</p>').join('')
  });
}
