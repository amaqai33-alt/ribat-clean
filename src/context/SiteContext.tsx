import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

export interface SiteSettings {
  // Visibility toggles
  showHero: boolean;
  showBanners: boolean;
  showServices: boolean;
  showPartners: boolean;
  showFeaturedStores: boolean;
  showHowItWorks: boolean;
  showStats: boolean;
  showTestimonials: boolean;
  showCTA: boolean;
  // Hero content
  heroTitle: string;
  heroSubtitle: string;
  // Banner 1
  banner1Title: string;
  banner1Subtitle: string;
  banner1Image: string;
  banner1Link: string;
  // Banner 2
  banner2Title: string;
  banner2Subtitle: string;
  banner2Image: string;
  banner2Link: string;
  // CTA section
  ctaTitle: string;
  ctaSubtitle: string;
  // Colors
  brandColor: string;
  goldColor: string;
  bgColor: string;
  surfaceColor: string;
  textColor: string;
}

const defaultSettings: SiteSettings = {
  showHero: true,
  showBanners: true,
  showServices: true,
  showPartners: true,
  showFeaturedStores: true,
  showHowItWorks: true,
  showStats: true,
  showTestimonials: true,
  showCTA: true,
  heroTitle: 'رباط الخيل',
  heroSubtitle: 'منصة شاملة لخدمات الفروسية في المملكة',
  banner1Title: 'عروض رمضان المبارك',
  banner1Subtitle: 'خصومات تصل إلى 30% على جميع المستلزمات',
  banner2Title: 'خدمة نقل الخيل',
  banner2Subtitle: 'نقل آمن ومريح بين جميع مدن المملكة',
  banner1Image: '/images/hero-horse.jpg',
  banner2Image: '/images/horse-transport.jpg',
  banner1Link: '/stores',
  banner2Link: '/transport',
  ctaTitle: 'انضم لرباط الخيل اليوم',
  ctaSubtitle: 'سجل مجاناً واحصل على خصم 15% على أول طلب',
  brandColor: '#7B1A1A',
  goldColor: '#C9A96E',
  bgColor: '#FAF8F5',
  surfaceColor: '#FFFFFF',
  textColor: '#1F1F1F',
};

interface SiteContextType {
  settings: SiteSettings;
  updateSetting: <K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) => void;
  toggleSetting: (key: keyof SiteSettings) => void;
  resetSettings: () => void;
  applyColors: () => void;
}

const SiteContext = createContext<SiteContextType | undefined>(undefined);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('siteSettings');
    return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings;
  });

  useEffect(() => {
    localStorage.setItem('siteSettings', JSON.stringify(settings));
    applyColors();
  }, [settings]);

  const applyColors = useCallback(() => {
    const root = document.documentElement;
    root.style.setProperty('--brand', settings.brandColor);
    root.style.setProperty('--gold', settings.goldColor);
    root.style.setProperty('--bg', settings.bgColor);
    root.style.setProperty('--surface', settings.surfaceColor);
    root.style.setProperty('--text', settings.textColor);
    root.style.setProperty('--brand-light', settings.brandColor + '15');
    root.style.setProperty('--brand-dark', adjustBrightness(settings.brandColor, -20));
  }, [settings]);

  useEffect(() => {
    applyColors();
  }, []);

  const updateSetting = useCallback(<K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  }, []);

  const toggleSetting = useCallback((key: keyof SiteSettings) => {
    setSettings((prev) => {
      const current = prev[key];
      return { ...prev, [key]: typeof current === 'boolean' ? !current : current };
    });
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(defaultSettings);
  }, []);

  return (
    <SiteContext.Provider value={{ settings, updateSetting, toggleSetting, resetSettings, applyColors }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used within SiteProvider');
  return ctx;
}

// Helper: darken/lighten hex color
function adjustBrightness(hex: string, amount: number): string {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, Math.max(0, (num >> 16) + amount));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + amount));
  const b = Math.min(255, Math.max(0, (num & 0x0000FF) + amount));
  return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
}
