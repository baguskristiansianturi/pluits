import { mountWixNaturalTemplate } from './wix-natural/index.js';

export const BLOG_TEMPLATE_REGISTRY = Object.freeze({
  WIX_PERSONAL_NATURAL: mountWixNaturalTemplate
});

export function mountBlogTemplate({ templateId, ...context }) {
  const mount = BLOG_TEMPLATE_REGISTRY[templateId] || BLOG_TEMPLATE_REGISTRY.WIX_PERSONAL_NATURAL;
  return mount(context);
}
