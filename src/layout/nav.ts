import {
  BarChart3, Bell, CalendarDays, Box, Boxes, CreditCard, FileText, FolderTree, Home, KeyRound, LayoutGrid, Mail,
  PackageCheck, Plug, Receipt, RotateCcw, Settings, ShieldCheck, ShoppingCart, SlidersHorizontal,
  Truck, UserRound, Users, Warehouse, History, type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
}

export interface NavSection {
  id: string;
  label: string;
  icon: LucideIcon;
  items: NavItem[];
}

/** Single source of truth for the rail, sub-nav, routes and command palette. */
export const NAV: NavSection[] = [
  {
    id: 'overview', label: 'Overview', icon: Home,
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
      { id: 'analytics', label: 'Analytics', icon: BarChart3 },
      { id: 'calendar', label: 'Calendar', icon: CalendarDays },
      { id: 'reports', label: 'Reports', icon: FileText },
    ],
  },
  {
    id: 'orders', label: 'Orders', icon: ShoppingCart,
    items: [
      { id: 'all', label: 'All Orders', icon: Receipt },
      { id: 'fulfilment', label: 'Fulfilment', icon: PackageCheck },
      { id: 'customers', label: 'Customers', icon: UserRound },
      { id: 'invoices', label: 'Invoices', icon: FileText },
      { id: 'returns', label: 'Returns', icon: RotateCcw },
    ],
  },
  {
    id: 'products', label: 'Products', icon: Box,
    items: [
      { id: 'list', label: 'Products', icon: Box },
      { id: 'categories', label: 'Categories', icon: FolderTree },
      { id: 'inventory', label: 'Inventory', icon: Boxes },
      { id: 'movements', label: 'Stock Movements', icon: History },
      { id: 'suppliers', label: 'Suppliers', icon: Truck },
      { id: 'purchase-orders', label: 'Purchase Orders', icon: Warehouse },
    ],
  },
  {
    id: 'team', label: 'Team', icon: Users,
    items: [
      { id: 'members', label: 'Team Members', icon: Users },
      { id: 'roles', label: 'Roles & Permissions', icon: ShieldCheck },
      { id: 'invitations', label: 'Invitations', icon: Mail },
      { id: 'notifications', label: 'Notifications', icon: Bell },
      { id: 'preferences', label: 'Preferences', icon: SlidersHorizontal },
      { id: 'components', label: 'UI Kit', icon: LayoutGrid },
    ],
  },
  {
    id: 'settings', label: 'Settings', icon: Settings,
    items: [
      { id: 'general', label: 'General', icon: Settings },
      { id: 'billing', label: 'Billing', icon: CreditCard },
      { id: 'integrations', label: 'Integrations', icon: Plug },
      { id: 'security', label: 'Security', icon: KeyRound },
    ],
  },
];

export function findSection(id?: string) {
  return NAV.find((s) => s.id === id);
}
