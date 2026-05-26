import { useLingui } from "@lingui/react";
import { useRouter } from "@tanstack/react-router";
import {
	defaultLocale,
	LOCALE_COOKIE,
	type Locale,
	supportedLocales,
} from "./config";
import { dynamicActivate } from "./shared";

export const useLocale = () => {
	const router = useRouter();
	const { i18n } = useLingui();
	const currentLocale = (i18n.locale || defaultLocale) as Locale;

	const switchLocale = async (newLocale: Locale) => {
		if (newLocale === currentLocale) return;

		await cookieStore.set({
			name: LOCALE_COOKIE,
			value: newLocale,
			path: "/",
			expires: Date.now() + 365 * 24 * 60 * 60 * 1000,
			sameSite: "lax",
		});

		await dynamicActivate(newLocale);
		document.documentElement.lang = newLocale;
		const currentPath = window.location.pathname;

		let basePath = currentPath;
		for (const loc of supportedLocales) {
			if (loc === defaultLocale) continue;
			if (currentPath.startsWith(`/${loc}/`) || currentPath === `/${loc}`) {
				basePath = currentPath.slice(`/${loc}`.length) || "/";
				break;
			}
		}

		const newPath =
			newLocale === defaultLocale
				? basePath
				: `/${newLocale}${basePath === "/" ? "" : basePath}`;

		await router.navigate({ to: newPath, replace: true });
		await router.invalidate();
	};

	return { currentLocale, switchLocale };
};
