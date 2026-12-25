/**
 * Options shown in the registration form.
 * `categoryId` links each choice to a category in the marketplace.
 */
export const CAREERS: Record<string, { categoryId: string; jobs: string[]; extra: string; hint: string }> = {
  'الخدمات المنزلية': { categoryId: 'home', jobs: ['فني كهرباء', 'سباك', 'نجار', 'فني صيانة'], extra: 'نطاق التنقل', hint: 'مثال: داخل مدينة الرياض' },
  'الهندسة': { categoryId: 'architecture', jobs: ['مهندس معماري', 'مهندس مدني', 'مهندس كهربائي'], extra: 'برامج التصميم والإشراف', hint: 'مثال: أوتوكاد، ريفيت' },
  'التقنية': { categoryId: 'tech', jobs: ['مطور مواقع', 'مطور تطبيقات', 'مصمم جرافيك'], extra: 'الأدوات والتقنيات', hint: 'مثال: فيغما أو رياكت' },
  'التعليم والتدريب': { categoryId: 'learning', jobs: ['مدرّس خصوصي', 'مدرب مهني'], extra: 'الفئة التي تدرّبها', hint: 'مثال: طلاب المرحلة الثانوية' },
  'الخدمات القانونية والاستشارية': { categoryId: 'legal', jobs: ['محامٍ', 'مستشار قانوني'], extra: 'مجال الممارسة', hint: 'مثال: العقود التجارية' },
  'الخدمات الطبية والصحية': { categoryId: 'health', jobs: ['أخصائي تغذية', 'أخصائي علاج طبيعي'], extra: 'مجال الممارسة', hint: 'مثال: التغذية الرياضية' },
  'الأعمال والتسويق': { categoryId: 'business', jobs: ['مسوّق رقمي', 'مستشار أعمال'], extra: 'مجالات العمل', hint: 'مثال: الشركات الناشئة' },
};

export const COUNTRIES: Record<string, string[]> = {
  'السعودية': ['الرياض', 'جدة', 'الدمام', 'مكة المكرمة', 'المدينة المنورة', 'مدينة أخرى'],
  'الإمارات': ['دبي', 'أبوظبي', 'الشارقة', 'مدينة أخرى'],
  'مصر': ['القاهرة', 'الإسكندرية', 'الجيزة', 'مدينة أخرى'],
  'الأردن': ['عمّان', 'إربد', 'الزرقاء', 'مدينة أخرى'],
  'المغرب': ['الرباط', 'الدار البيضاء', 'مراكش', 'مدينة أخرى'],
};

export const OTHER_COUNTRY = 'دولة أخرى';
export const OTHER_CITY = 'مدينة أخرى';
export const DELIVERY_OPTIONS = ['عن بُعد', 'حضوريًا', 'عن بُعد وحضوريًا'];
