import { Permission, Role } from '../models/market.models';

export interface MenuItem {
  path: string;
  label: string;
  icon: string;
  /** Admin pages only: the permission needed. 'owner' means owner only. */
  permission?: Permission | 'owner';
}

const CUSTOMER_MENU: MenuItem[] = [
  { path: 'overview', label: 'نظرة عامة', icon: 'fa-chart-line' },
  { path: 'my-projects', label: 'مشاريعي', icon: 'fa-file-lines' },
  { path: 'requests', label: 'طلباتي', icon: 'fa-layer-group' },
  { path: 'received', label: 'العروض المستلمة', icon: 'fa-graduation-cap' },
  { path: 'messages', label: 'محادثاتي', icon: 'fa-message' },
  { path: 'favorites', label: 'المفضلة', icon: 'fa-heart' },
  { path: 'reviews', label: 'التقييمات', icon: 'fa-star' },
  { path: 'profile', label: 'ملفي الشخصي', icon: 'fa-shield-halved' },
  { path: 'settings', label: 'الإعدادات', icon: 'fa-bars' },
];

const PROVIDER_MENU: MenuItem[] = [
  { path: 'overview', label: 'نظرة عامة', icon: 'fa-chart-line' },
  { path: 'browse', label: 'تصفّح المشاريع', icon: 'fa-magnifying-glass' },
  { path: 'my-offers', label: 'عروضي', icon: 'fa-file-lines' },
  { path: 'active', label: 'الخدمات النشطة', icon: 'fa-layer-group' },
  { path: 'portfolio', label: 'معرض أعمالي', icon: 'fa-laptop-code' },
  { path: 'requests', label: 'طلبات الخدمة', icon: 'fa-graduation-cap' },
  { path: 'messages', label: 'محادثاتي', icon: 'fa-message' },
  { path: 'reviews', label: 'التقييمات', icon: 'fa-star' },
  { path: 'profile', label: 'ملفي الشخصي', icon: 'fa-shield-halved' },
  { path: 'settings', label: 'الإعدادات', icon: 'fa-bars' },
];

export const ADMIN_MENU: MenuItem[] = [
  { path: 'overview', label: 'نظرة عامة', icon: 'fa-chart-line' },
  { path: 'users', label: 'المستخدمون', icon: 'fa-shield-halved', permission: 'users' },
  { path: 'customers', label: 'العملاء', icon: 'fa-house', permission: 'users' },
  { path: 'providers', label: 'مقدمو الخدمات', icon: 'fa-layer-group', permission: 'users' },
  { path: 'projects', label: 'المشاريع', icon: 'fa-file-lines', permission: 'projects' },
  { path: 'offers', label: 'العروض', icon: 'fa-message', permission: 'projects' },
  { path: 'services', label: 'الخدمات المنشورة', icon: 'fa-graduation-cap', permission: 'catalog' },
  { path: 'categories', label: 'الأقسام والتخصصات', icon: 'fa-laptop-code', permission: 'catalog' },
  { path: 'reports', label: 'البلاغات والتقييمات', icon: 'fa-star', permission: 'reviews' },
  { path: 'admins', label: 'المديرون والصلاحيات', icon: 'fa-shield-halved', permission: 'owner' },
  { path: 'settings', label: 'إعدادات المنصة', icon: 'fa-bars', permission: 'settings' },
];

export const MENUS: Record<Role, MenuItem[]> = {
  customer: CUSTOMER_MENU,
  provider: PROVIDER_MENU,
  admin: ADMIN_MENU,
  owner: ADMIN_MENU,
};
