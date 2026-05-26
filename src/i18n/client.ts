import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { defaultLocale } from "./config";
import {
	extractLocaleFromPath,
	parseLocaleCookie,
	shouldIgnorePath,
} from "./shared";

export const getCurrentLocale = createIsomorphicFn()
	.server(() => {
		const request = getRequest();
		const url = new URL(request.url);

		if (shouldIgnorePath(url.pathname)) {
			return parseLocaleCookie(request.headers.get("cookie")) ?? defaultLocale;
		}

		return extractLocaleFromPath(url.pathname) ?? defaultLocale;
	})
	.client(() => {
		if (shouldIgnorePath(window.location.pathname)) {
			return parseLocaleCookie(document.cookie) ?? defaultLocale;
		}

		return extractLocaleFromPath(window.location.pathname) ?? defaultLocale;
	});
