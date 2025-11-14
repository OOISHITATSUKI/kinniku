export type Language = 'ja' | 'en';

const translations = {
  ja: {
    common: {
      home: 'ホーム',
      diet: '食事管理',
      timeline: 'タイムライン',
      coach: 'フォームコーチ',
      pricing: '料金',
      logout: 'ログアウト',
    },
  },
  en: {
    common: {
      home: 'Home',
      diet: 'Diet',
      timeline: 'Timeline',
      coach: 'Coach',
      pricing: 'Pricing',
      logout: 'Logout',
    },
  },
};

export function getTranslation(lang: Language, key: string) {
  const keys = key.split('.');
  let value: any = translations[lang];
  for (const k of keys) {
    value = value?.[k];
  }
  return value || key;
}
