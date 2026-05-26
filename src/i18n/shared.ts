import { i18n } from "@lingui/core";
import {
	defaultLocale,
	ignoredPathsRegex,
	type Locale,
	supportedLocales,
} from "./config";

export const isValidLocale = (locale: string | undefined): locale is Locale => {
	return supportedLocales.includes(locale as Locale);
};

export const shouldIgnorePath = (pathname: string): boolean => {
	return ignoredPathsRegex.test(pathname);
};

export const extractLocaleFromPath = (pathname: string): Locale | null => {
	const match = /^\/([a-z]{2})(?:\/|$)/.exec(pathname);
	const locale = match?.[1];
	return locale && isValidLocale(locale) && locale !== defaultLocale
		? locale
		: null;
};

export const parseLocaleCookie = (
	cookieHeader: string | null,
): Locale | null => {
	if (!cookieHeader) return null;
	const match = cookieHeader.match(/locale=([^;]+)/);
	const val = match?.[1] as Locale;
	return isValidLocale(val) ? val : null;
};

export async function dynamicActivate(locale: Locale) {
	if (i18n.locale === locale) return;

	const { messages } = await import(`../locales/${locale}.json?lingui`);

	i18n.load(locale, messages);
	i18n.activate(locale);
}
