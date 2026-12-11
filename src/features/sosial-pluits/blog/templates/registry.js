import { mountDiaryFluidsTemplate } from './diary-fluids/index.js';

export const BLOG_TEMPLATE_ID = 'DIARY_FLUIDS';
export const BLOG_TEMPLATE_NAME = 'Diary Fluids';

export function mountBlogTemplate({ ...context }) {
  return mountDiaryFluidsTemplate(context);
}
