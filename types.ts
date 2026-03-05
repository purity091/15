
export interface SlideContent {
  id: string;
  badgeText: string;
  headerTitle: string;
  mainTitle: string;
  subTitle: string;
  benefitsHeader: string;
  benefits: string[];
  requirementsHeader: string;
  requirements: string[];
  qrLabel: string;
}

export interface DesignConfig {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  textColor: string;
  logoUrl?: string;
  showQr: boolean;
  qrUrl: string;
  customCss: string;
}

export type TabType = 'content' | 'design' | 'ai' | 'customize';

export interface ThemePreset {
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  text: string;
}
