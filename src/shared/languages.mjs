// Every language the site speaks. English stands at the top of the site, every other language in a folder of its own.
// A page appears in a language as soon as src/<page>/text/<language>.mjs exists. Until then links lead to the English page.
//
// fonts: only for letters that the site's own fonts don't have. They come after Bagel Fat One (titles) and Atkinson
// Hyperlegible Next (text), so "Rattle" looks the same in every language. google is the part of the address that loads them.
export const LANGUAGES = {
  en: { name: 'English', dir: 'ltr' },
  nl: { name: 'Nederlands', dir: 'ltr' },
  fr: { name: 'Français', dir: 'ltr' },
  es: { name: 'Español', dir: 'ltr' },
  pt: { name: 'Português', dir: 'ltr' },
  ru: {
    name: 'Русский',
    dir: 'ltr',
    fonts: { title: ['Rubik'], text: ['Noto Sans'], google: 'family=Noto+Sans:wght@400;600;800&family=Rubik:wght@900' },
  },
  ar: {
    name: 'العربية',
    dir: 'rtl',
    fonts: {
      title: ['Baloo Bhaijaan 2'],
      text: ['Noto Sans Arabic'],
      google: 'family=Baloo+Bhaijaan+2:wght@800&family=Noto+Sans+Arabic:wght@400;600;800',
    },
  },
  fa: {
    name: 'فارسی',
    dir: 'rtl',
    fonts: { title: ['Lalezar'], text: ['Vazirmatn'], google: 'family=Lalezar&family=Vazirmatn:wght@400;600;800' },
  },
  ko: {
    name: '한국어',
    dir: 'ltr',
    // Bagel Fat One is a Korean font, so titles need nothing else
    fonts: { title: [], text: ['Noto Sans KR'], google: 'family=Noto+Sans+KR:wght@400;600;800' },
  },
  ja: {
    name: '日本語',
    dir: 'ltr',
    fonts: {
      title: ['Mochiy Pop One'],
      text: ['Noto Sans JP'],
      google: 'family=Mochiy+Pop+One&family=Noto+Sans+JP:wght@400;600;800',
    },
  },
  de: { name: 'Deutsch', dir: 'ltr' },
  it: { name: 'Italiano', dir: 'ltr' },
  id: { name: 'Bahasa Indonesia', dir: 'ltr' },
  tr: {
    name: 'Türkçe',
    dir: 'ltr',
    fonts: {
      title: ['Baloo 2'],
      text: ['Noto Sans'],
      google: 'family=Baloo+2:wght@800&family=Noto+Sans:wght@400;600;800',
    },
  },
  pl: {
    name: 'Polski',
    dir: 'ltr',
    fonts: {
      title: ['Baloo 2'],
      text: ['Noto Sans'],
      google: 'family=Baloo+2:wght@800&family=Noto+Sans:wght@400;600;800',
    },
  },
  vi: {
    name: 'Tiếng Việt',
    dir: 'ltr',
    fonts: {
      title: ['Baloo 2'],
      text: ['Noto Sans'],
      google: 'family=Baloo+2:wght@800&family=Noto+Sans:wght@400;600;800',
    },
  },
  ur: {
    name: 'اردو',
    dir: 'rtl',
    fonts: {
      title: ['Baloo Bhaijaan 2', 'Noto Sans Arabic'],
      text: ['Noto Sans Arabic'],
      google: 'family=Baloo+Bhaijaan+2:wght@800&family=Noto+Sans+Arabic:wght@400;600;800',
    },
  },
  hi: {
    name: 'हिन्दी',
    dir: 'ltr',
    fonts: {
      title: ['Baloo 2'],
      text: ['Noto Sans Devanagari'],
      google: 'family=Baloo+2:wght@800&family=Noto+Sans+Devanagari:wght@400;600;800',
    },
  },
  bn: {
    name: 'বাংলা',
    dir: 'ltr',
    fonts: {
      title: ['Baloo Da 2'],
      text: ['Noto Sans Bengali'],
      google: 'family=Baloo+Da+2:wght@800&family=Noto+Sans+Bengali:wght@400;600;800',
    },
  },
  th: {
    name: 'ไทย',
    dir: 'ltr',
    fonts: {
      title: ['Prompt'],
      text: ['Noto Sans Thai'],
      google: 'family=Prompt:wght@800&family=Noto+Sans+Thai:wght@400;600;800',
    },
  },
  uk: {
    name: 'Українська',
    dir: 'ltr',
    fonts: { title: ['Rubik'], text: ['Noto Sans'], google: 'family=Noto+Sans:wght@400;600;800&family=Rubik:wght@900' },
  },
  el: {
    name: 'Ελληνικά',
    dir: 'ltr',
    fonts: {
      title: ['Comfortaa', 'Noto Sans'],
      text: ['Noto Sans'],
      google: 'family=Comfortaa:wght@700&family=Noto+Sans:wght@400;600;800',
    },
  },
  he: {
    name: 'עברית',
    dir: 'rtl',
    fonts: {
      title: ['Rubik'],
      text: ['Noto Sans Hebrew'],
      google: 'family=Noto+Sans+Hebrew:wght@400;600;800&family=Rubik:wght@900',
    },
  },
  ms: { name: 'Bahasa Melayu', dir: 'ltr' },
  fil: { name: 'Filipino', dir: 'ltr' },
  sw: { name: 'Kiswahili', dir: 'ltr' },
  mr: {
    name: 'मराठी',
    dir: 'ltr',
    fonts: {
      title: ['Baloo 2'],
      text: ['Noto Sans Devanagari'],
      google: 'family=Baloo+2:wght@800&family=Noto+Sans+Devanagari:wght@400;600;800',
    },
  },
  ta: {
    name: 'தமிழ்',
    dir: 'ltr',
    fonts: {
      title: ['Baloo Thambi 2'],
      text: ['Noto Sans Tamil'],
      google: 'family=Baloo+Thambi+2:wght@800&family=Noto+Sans+Tamil:wght@400;600;800',
    },
  },
  te: {
    name: 'తెలుగు',
    dir: 'ltr',
    fonts: {
      title: ['Baloo Tammudu 2'],
      text: ['Noto Sans Telugu'],
      google: 'family=Baloo+Tammudu+2:wght@800&family=Noto+Sans+Telugu:wght@400;600;800',
    },
  },
  zh: {
    name: '简体中文',
    tag: 'zh-Hans',
    dir: 'ltr',
    // the second one has the few characters that the first one lacks
    fonts: {
      title: ['ZCOOL KuaiLe', 'Noto Sans SC'],
      text: ['Noto Sans SC'],
      google: 'family=Noto+Sans+SC:wght@400;600;800&family=ZCOOL+KuaiLe',
    },
  },
};
