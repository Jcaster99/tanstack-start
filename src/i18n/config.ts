export type Languages = { name: string; code: string; flag: string };

export const locales: Languages[] = [
	{
		code: "en",
		flag: "🇺🇸",
		name: "English",
	},
	{
		code: "vi",
		flag: "🇻🇳",
		name: "Vietnamese",
	},
] as const;

export const defaultLocale = "en" as const;
export const LOCALE_COOKIE = "locale";
export const ignoredPathsRegex = /^\/(?:api|rpc|dashboard)(?:\/|$)/;

export const supportedLocales = locales.map((locale) => locale.code);
export type Locale = (typeof supportedLocales)[number];
