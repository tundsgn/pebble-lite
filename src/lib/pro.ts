/** Pebble Lite: the free edition. Everything not listed here lives in Pebble Pro. */
export const PRO_URL = 'https://7tdesign.gumroad.com/l/pebble?utm_source=pebble-lite';
export const LITE_PAGES = new Set([
  'overview/dashboard',
  'orders/all',
  'orders/customers',
  'products/list',
  'settings/general',
]);
export const isPro = (section: string, page: string) => !LITE_PAGES.has(`${section}/${page}`);
