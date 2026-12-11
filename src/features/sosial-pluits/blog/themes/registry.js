import { mountDiaryFluidsTemplate } from './diary-fluids/index.js';

export const BLOG_THEMES = Object.freeze([
  Object.freeze({
    id: 'DIARY_FLUIDS',
    name: 'PLUITS Diary',
    description: 'Tema blog resmi PLUITS dengan header, profil penulis, carousel cerita, artikel, dan footer.',
    preview: '/pluits/assets/blog-themes/diary-fluids-preview.svg',
    entry: mountDiaryFluidsTemplate
  })
]);

export const BLOG_TEMPLATE_ID = 'DIARY_FLUIDS';
export const BLOG_TEMPLATE_NAME = 'PLUITS Diary';

export function getBlogTheme(themeId) {
  return BLOG_THEMES.find(theme => theme.id === themeId) || BLOG_THEMES[0];
}

export function mountBlogTemplate({ templateId = BLOG_TEMPLATE_ID, ...context }) {
  return getBlogTheme(templateId).entry(context);
}
