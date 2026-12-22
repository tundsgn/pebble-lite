import type { ComponentType } from 'react';
import type { PageProps } from './types';
import OverviewPage from './OverviewPage';
import OrdersPage from './OrdersPage';
import ProductsPage from './ProductsPage';
import CustomersPage from './CustomersPage';
import SettingsPage from './SettingsPage';
import ProPage from './ProPage';

/** Map "section/page" to a component. Pages that are not in Lite show the Pro preview. */
const PAGES: Record<string, ComponentType<PageProps>> = {
  'overview/dashboard': OverviewPage,
  'orders/all': OrdersPage,
  'orders/customers': CustomersPage,
  'products/list': ProductsPage,
  'settings/general': SettingsPage,
};

export function resolvePage(section: string, page: string): ComponentType<PageProps> {
  return PAGES[`${section}/${page}`] ?? ProPage;
}
