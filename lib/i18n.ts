export const SUPPORTED_LOCALES = ["en"] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale =
  (process.env.NEXT_PUBLIC_DEFAULT_LOCALE as Locale) &&
  SUPPORTED_LOCALES.includes(process.env.NEXT_PUBLIC_DEFAULT_LOCALE as Locale)
    ? (process.env.NEXT_PUBLIC_DEFAULT_LOCALE as Locale)
    : "en";

type Dictionary = Record<string, string>;

const dictionaries: Record<Locale, Dictionary> = {
  en: {
    "app.title": "Dentelle Studio",
    "app.description": "Modern dental studio combining gentle care, advanced technology, and lasting results.",
  },
};

export function isValidLocale(value: string): value is Locale {
  return SUPPORTED_LOCALES.includes(value as Locale);
}

export function getDictionary(locale: Locale = DEFAULT_LOCALE): Dictionary {
  return dictionaries[locale] ?? dictionaries[DEFAULT_LOCALE];
}

export function t(
  key: string,
  params?: Record<string, string | number>,
  locale: Locale = DEFAULT_LOCALE,
): string {
  const dictionary = getDictionary(locale);
  const template = dictionary[key] ?? key;

  if (!params) {
    return template;
  }

  return Object.entries(params).reduce(
    (acc, [paramKey, paramValue]) =>
      acc.replaceAll(`{${paramKey}}`, String(paramValue)),
    template,
  );
}
