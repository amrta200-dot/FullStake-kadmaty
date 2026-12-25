/**
 * DEMO DATA ONLY — copied from the original design preview.
 * Delete this folder once every service reads from the real backend.
 */
import { Category, Market, Person } from '../../models/market.models';

export const DEMO_PASSWORD = 'Demo1234';

export const DEMO_ACCOUNTS: Person[] = [
  { id: 'demo@khadamaty.example', name: 'ريم العتيبي', role: 'customer', city: 'الرياض، السعودية' },
  { id: 'provider@khadamaty.example', name: 'نورة الحربي', role: 'provider', city: 'الرياض، السعودية', bio: 'أصمم مساحات داخلية عملية تعكس أسلوب أصحابها، من المخطط الأول إلى اختيار الخامات.' },
  { id: 'admin@khadamaty.example', name: 'سارة الهاشمي', role: 'admin', permissions: ['users', 'projects', 'catalog', 'reviews', 'settings'] },
  { id: 'owner@khadamaty.example', name: 'عمر الخالد', role: 'owner' },
];

const CATEGORIES: Category[] = [
  { id: 'home', name: 'الخدمات المنزلية', icon: 'fa-house', jobs: ['كهرباء', 'سباكة', 'نجارة', 'صيانة منزلية'] },
  { id: 'architecture', name: 'الهندسة', icon: 'fa-compass-drafting', jobs: ['تصميم داخلي', 'هندسة معمارية', 'إشراف هندسي'] },
  { id: 'tech', name: 'التقنية والتصميم', icon: 'fa-laptop-code', jobs: ['تصميم وتطوير مواقع', 'تطبيقات', 'تصميم جرافيك'] },
  { id: 'learning', name: 'التعليم والتدريب', icon: 'fa-graduation-cap', jobs: ['تدريس خصوصي', 'تدريب مهني'] },
  { id: 'legal', name: 'القانون والاستشارات', icon: 'fa-scale-balanced', jobs: ['استشارات قانونية', 'صياغة عقود'] },
  { id: 'health', name: 'الصحة والعافية', icon: 'fa-heart-pulse', jobs: ['تغذية', 'علاج طبيعي'] },
  { id: 'business', name: 'الأعمال والتسويق', icon: 'fa-chart-line', jobs: ['تسويق رقمي', 'استشارات أعمال'] },
];

export function createDemoMarket(): Market {
  const customer = DEMO_ACCOUNTS[0].id;
  const provider = DEMO_ACCOUNTS[1].id;
  const faisal = 'faisal@khadamaty.example';
  const mariam = 'mariam@khadamaty.example';
  const khaled = 'khaled@khadamaty.example';
  const daysAgo = (days: number) => Date.now() - days * 86400000;

  return {
    people: [
      ...DEMO_ACCOUNTS,
      { id: faisal, name: 'فيصل العمري', role: 'provider', city: 'جدة، السعودية', bio: 'فني صيانة منزلية أركّز على تشخيص الأعطال قبل اقتراح الإصلاح.' },
      { id: mariam, name: 'مريم منصور', role: 'provider', city: 'عمّان، الأردن', bio: 'أصمم واجهات ومتاجر عربية سهلة الاستخدام، من التخطيط حتى التسليم.' },
      { id: khaled, name: 'خالد سالم', role: 'customer', city: 'جدة، السعودية' },
    ],
    categories: CATEGORIES,
    providers: [
      { id: provider, category: 'architecture', title: 'مهندسة تصميم داخلي', price: 450, experience: 7, active: true, skills: 'تخطيط المساحات، اختيار الخامات، نمذجة ثلاثية الأبعاد', works: ['تجديد مجلس عائلي في الرياض', 'تصميم مساحة عمل منزلية'] },
      { id: faisal, category: 'home', title: 'فني صيانة منزلية', price: 180, experience: 9, active: true, skills: 'فحص الأعطال، الكهرباء المنزلية، الصيانة الوقائية', works: ['صيانة إنارة منزلية في جدة'] },
      { id: mariam, category: 'tech', title: 'مصممة واجهات وتجربة مستخدم', price: 550, experience: 5, active: true, skills: 'تصميم واجهات عربية، التجارة الإلكترونية، النماذج التفاعلية', works: ['تصميم واجهة متجر حرفي'] },
    ],
    projects: [
      { id: 'living', owner: customer, title: 'إعادة تصميم مساحة معيشة عائلية', text: 'أبحث عن تصميم عملي لغرفة معيشة بمساحة ٣٦ مترًا مربعًا، مع اقتراح توزيع الأثاث، لوحة ألوان، وقائمة مشتريات تناسب الميزانية. لدي مخطط مبدئي ويمكن ترتيب زيارة للموقع.', category: 'architecture', specialty: 'تصميم داخلي', amount: 4200, currency: 'ر.س', days: 14, location: 'الرياض، السعودية', at: daysAgo(1), status: 'open', attachments: [] },
      { id: 'shop', owner: khaled, title: 'تصميم واجهة متجر منتجات محلية', text: 'نحتاج إلى واجهة عربية لمتجر صغير تعرض المنتجات بوضوح، وتشمل الصفحة الرئيسية، صفحة المنتج، ونموذجًا تفاعليًا للجوال.', category: 'tech', specialty: 'تصميم وتطوير مواقع', amount: 6800, currency: 'ر.س', days: 21, location: 'عن بُعد', at: daysAgo(3), status: 'open', attachments: [] },
      { id: 'lighting', owner: customer, title: 'صيانة إنارة الشرفة وتبديل المفاتيح', text: 'فحص أعطال الإنارة الخارجية واستبدال مفتاحين بمفاتيح مناسبة للاستخدام الخارجي.', category: 'home', specialty: 'كهرباء', amount: 650, currency: 'ر.س', days: 2, location: 'الرياض، السعودية', at: daysAgo(14), status: 'completed', accepted: 'lighting-offer', attachments: [] },
    ],
    offers: [
      { id: 'living-offer', project: 'living', provider, amount: 3900, days: 12, text: 'أقترح تصميمًا بألوان هادئة ومساحات تخزين مدمجة.', details: 'مخطط توزيع، تصور ثلاثي الأبعاد، قائمة مشتريات، وجولة مراجعة واحدة.' },
      { id: 'lighting-offer', project: 'lighting', provider: faisal, amount: 620, days: 2, text: 'أستطيع فحص التوصيلات خلال الزيارة الأولى.', details: 'يشمل الفحص والتركيب، ولا يشمل تكلفة القطع.' },
    ],
    threads: [
      {
        id: 'welcome-thread',
        members: [customer, provider],
        seen: {},
        messages: [
          { id: 'a', from: customer, text: 'أهلًا نورة، هل يمكن أن نراعي وجود ركن للقراءة ضمن التصميم؟', at: daysAgo(0.09) },
          { id: 'b', from: provider, text: 'أكيد يا ريم. سأقترح لك خيارين لتوزيع الجلسة مع ركن قراءة قريب من النافذة.', at: daysAgo(0.08) },
        ],
      },
    ],
    favorites: { [customer]: [provider] },
    reviews: [
      { id: 'r1', from: customer, to: faisal, project: 'lighting', stars: 5, text: 'شرح سبب العطل قبل الإصلاح، وأنهى العمل في الموعد.' },
      { id: 'r2', from: khaled, to: provider, project: 'past', stars: 5, text: 'فهمت احتياجنا من أول جلسة، وقدّمت بدائل مناسبة للميزانية.' },
    ],
    requests: [{ id: 'q1', from: customer, to: provider, text: 'أرغب في استشارة قصيرة لاختيار الألوان والخامات.', state: 'pending' }],
    settings: { name: 'خدماتي', contact: 'help@khadamaty.example', accepting: true },
  };
}
