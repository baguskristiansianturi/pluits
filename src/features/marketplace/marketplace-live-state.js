import { marketplaceStoreSlug } from '../../config/paths.js';

// Frontend preview presence. Replace this list with the live-session API when
// seller streaming is connected; only stores in this set show LIVE to visitors.
const LIVE_STORE_SLUGS = new Set(['kedai-kopi-sudut']);

export function isMarketplaceStoreLive(storeName) {
  return LIVE_STORE_SLUGS.has(marketplaceStoreSlug(storeName));
}
