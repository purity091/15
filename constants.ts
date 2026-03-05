
import { SlideContent, DesignConfig, ThemePreset } from './types';

export const COLORS = {
  SAUDI_GREEN: '#006747',
  SAUDI_GOLD: '#C4953B',
  LIGHT_GREEN: '#E6F0EB',
  WHITE: '#FFFFFF',
  DARK: '#101827',
  TEXT_DARK: '#111827'
};

export const THEMES: ThemePreset[] = [
  { name: 'كحلي المستثمر', primary: '#101827', secondary: '#0EA5E9', accent: '#F0F9FF', text: '#101827' },
  { name: 'الأحمر الصيني', primary: '#DC2626', secondary: '#F59E0B', accent: '#FFFBEB', text: '#111827' },
  { name: 'سيان الابتكار', primary: '#0891B2', secondary: '#101827', accent: '#ECFEFF', text: '#101827' },
  { name: 'فوشيا التحليل', primary: '#D946EF', secondary: '#4F46E5', accent: '#FDF4FF', text: '#111827' },
  { name: 'برتقالي الحركة', primary: '#EA580C', secondary: '#F97316', accent: '#FFF7ED', text: '#111827' },
  { name: 'لايم النمو', primary: '#65A30D', secondary: '#0369A1', accent: '#F7FEE7', text: '#111827' },
  { name: 'بنفسجي العمق', primary: '#7C3AED', secondary: '#3B82F6', accent: '#F5F3FF', text: '#111827' },
  { name: 'الوضع الداكن', primary: '#2DD4BF', secondary: '#101827', accent: '#1F2937', text: '#FFFFFF' }
];

export const PREDEFINED_LOGOS = [
  { id: 'logo1', name: 'شعار سماوي', url: '/logos/logo1.png' },
  { id: 'logo2', name: 'شعار كحلي', url: '/logos/logo2.png' },
  { id: 'logo3', name: 'شعار أبيض', url: '/logos/logo3.png' },
  { id: 'logo4', name: 'شعار مختلط', url: '/logos/logo4.png' }
];

export const INITIAL_SLIDES: SlideContent[] = [
  {
    id: '1',
    badgeText: 'دبلوم / بكالوريوس',
    headerTitle: 'برنامج تطوير',
    mainTitle: 'حديثي التخرج',
    subTitle: 'مستقبل واعد في قطاع البيئة والمياه والزراعة',
    benefitsHeader: 'مزايا البرنامج',
    benefits: [
      'تهيئه الخريجين بالخبرة العملية والمهنية',
      'الحصول على دورات تدريبية وشهادة معتمدة',
      'توفير تجارب عملية عالية الجودة',
      'مكافأة مالية مقدمة من صندوق تنمية الموارد'
    ],
    requirementsHeader: 'التخصصات المطلوبة',
    requirements: [
      'مجالات التخصصات الزراعية والبيئية',
      'مجالات التخصصات الهندسية والقانونية',
      'التخصصات المالية والمحاسبية',
      'مجال الموارد البشرية والإدارية'
    ],
    qrLabel: 'للتفاصيل'
  }
];

export const INITIAL_DESIGN: DesignConfig = {
  primaryColor: COLORS.SAUDI_GREEN,
  secondaryColor: COLORS.SAUDI_GOLD,
  accentColor: COLORS.LIGHT_GREEN,
  textColor: COLORS.TEXT_DARK,
  logoUrl: '/logos/logo4.png',
  showQr: true,
  qrUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://mewa.gov.sa',
  customCss: ''
};
