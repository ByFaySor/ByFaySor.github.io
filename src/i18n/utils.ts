import { defaultLang, ui, type Lang, type UIKey } from './ui';

/** Deriva el idioma actual a partir de la URL (por defecto: español). */
export function getLangFromUrl(url: URL): Lang {
  const [, maybeLang] = url.pathname.split('/');
  if (maybeLang in ui) return maybeLang as Lang;
  return defaultLang;
}

/** Devuelve una función `t(clave)` atada al idioma indicado. */
export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/**
 * Construye una ruta localizada.
 * El idioma por defecto vive en la raíz (`/`) y el resto bajo `/<lang>/`.
 */
export function localizePath(path: string, lang: Lang): string {
  const clean = '/' + path.replace(/^\/+/, '');
  if (lang === defaultLang) return clean === '/' ? '/' : clean;
  return clean === '/' ? `/${lang}/` : `/${lang}${clean}`;
}
