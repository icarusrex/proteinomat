import { pt } from './pt';
import { en } from './en';

export const translations = { pt, en };

export type Lang = 'pt' | 'en';

export function getT(lang: Lang) {
  return translations[lang];
}

export function getOtherLang(lang: Lang): Lang {
  return lang === 'pt' ? 'en' : 'pt';
}

// Map between PT and EN URLs so the language toggle preserves context
const pathMap: Record<string, string> = {
  '/': '/en/',
  '/parcerias': '/en/partnerships',
  '/parcerias/': '/en/partnerships/',
  '/como-funciona': '/en/how-it-works',
  '/como-funciona/': '/en/how-it-works/',
  '/contacto': '/en/contact',
  '/contacto/': '/en/contact/',
  '/faq': '/en/faq',
  '/faq/': '/en/faq/',
};

const reversePathMap: Record<string, string> = Object.fromEntries(
  Object.entries(pathMap).map(([k, v]) => [v, k])
);

export function getPathForLang(currentPath: string, targetLang: Lang): string {
  const normalized = currentPath.endsWith('/') && currentPath !== '/' ? currentPath.slice(0, -1) : currentPath;

  if (targetLang === 'en') {
    if (normalized.startsWith('/en')) return normalized;
    return pathMap[normalized] || pathMap[normalized + '/'] || '/en/';
  } else {
    if (!normalized.startsWith('/en')) return normalized;
    return reversePathMap[normalized] || reversePathMap[normalized + '/'] || '/';
  }
}
