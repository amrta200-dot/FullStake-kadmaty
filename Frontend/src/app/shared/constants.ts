import { Permission, ProjectStatus, RequestState, Role } from '../models/market.models';

export const ROLE_LABELS: Record<Role, string> = {
  customer: 'عميل',
  provider: 'مقدم خدمة',
  admin: 'مدير المنصة',
  owner: 'مالك المنصة',
};

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  open: 'مفتوح للعروض',
  selected: 'تم اختيار عرض',
  active: 'قيد التنفيذ',
  completed: 'مكتمل',
  cancelled: 'ملغي',
};

export const REQUEST_LABELS: Record<RequestState, string> = {
  pending: 'بانتظار الرد',
  accepted: 'مقبول',
  declined: 'مرفوض',
};

export const PERMISSION_LABELS: Record<Permission, string> = {
  users: 'إدارة المستخدمين',
  projects: 'إدارة المشاريع والعروض',
  catalog: 'إدارة الخدمات والتصنيفات',
  reviews: 'مراجعة التقييمات والبلاغات',
  settings: 'إعدادات المنصة',
};

export const ALL_PERMISSIONS = Object.keys(PERMISSION_LABELS) as Permission[];

export const CURRENCIES = ['ر.س', 'د.إ', 'ج.م', 'د.أ', 'دولار أمريكي'];

/** Icon given to categories created by an admin. */
export const DEFAULT_CATEGORY_ICON = 'fa-wand-magic-sparkles';
