import { mountBlogTemplate } from './themes/registry.js';

const BLOGS_KEY = 'pluits:blogs:v1';
const STORY_PREFIX = 'pluits:blog-stories:';

const readJson = (key, fallback) => {
  try {
    const value = JSON.parse(localStorage.getItem(key) || 'null');
    return value == null ? fallback : value;
  } catch {
    return fallback;
  }
};

const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

const formatDate = value => {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString('id-ID', {
    day: 'numeric', month: 'long', year: 'numeric'
  });
};

const renderArticleBody = value => String(value || '').split(/\n{2,}/)
  .map(paragraph => '<p>' + escapeHtml(paragraph).replace(/\n/g, '<br>') + '</p>')
  .join('');

export function mountPublicBlogPage({ root, username } = {}) {
  if (!root) return () => {};
  const blogs = readJson(BLOGS_KEY, []);
  const blog = Array.isArray(blogs)
    ? blogs.find(item => String(item.username || '').toLowerCase() === String(username || '').toLowerCase())
    : null;

  if (!blog) {
    root.innerHTML = '<main class="pl-page-shell" style="min-height:70vh;display:grid;place-items:center;padding:28px;text-align:center"><section><h1>Blog tidak ditemukan</h1><p>Alamat blog ini belum terdaftar.</p><a href="/pluits/">Kembali ke PLUITS</a></section></main>';
    return () => root.replaceChildren();
  }

  const themeId = blog.templateId || 'DIARY_FLUIDS';
  const layoutConfig = blog.layoutSettings?.[themeId] || readJson('pluits:blog-theme-settings:' + blog.id + ':' + themeId, {});
  const rows = readJson(STORY_PREFIX + blog.id, []);
  const published = (Array.isArray(rows) ? rows : [])
    .filter(story => story.status === 'published')
    .sort((a, b) => new Date(b.publishedAt || b.updatedAt || b.createdAt || 0) - new Date(a.publishedAt || a.updatedAt || a.createdAt || 0))
    .map(story => ({
      ...story,
      publishedAt: story.publishedAt || story.updatedAt || story.createdAt || '',
      excerpt: story.shortDescription || story.description || story.excerpt || '',
      coverImage: story.coverImage || story.imageUrl || story.image || story.thumbnail || ''
    }));

  return mountBlogTemplate({
    root,
    templateId: blog.templateId || 'DIARY_FLUIDS',
    layoutConfig,
    blogProfile: {
      ...blog,
      name: layoutConfig.profileName || blog.name,
      description: layoutConfig.profileDescription || blog.description,
      avatarImage: layoutConfig.avatarImage || blog.avatarImage,
      heroImage: layoutConfig.heroImage || blog.heroImage,
      description: blog.description || blog.shortDescription || 'Cerita, pengalaman, dan hal-hal yang ingin dibagikan.',
      identityDisplay: blog.identityDisplay || 'logo-name'
    },
    published,
    author: blog.ownerName || blog.name || 'Penulis PLUITS',
    authorUsername: blog.ownerUsername || blog.username,
    escapeHtml,
    formatDate,
    routeHref,
    renderArticleBody
  });
}

import { routeHref } from '../../../config/paths.js';
