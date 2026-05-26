import { setupI18n } from "@lingui/core";
import { createMiddleware } from "@tanstack/react-start";
import { getCurrentLocale } from "./client";
import { dynamicActivate } from "./shared";

export const i18nMiddleware = createMiddleware({ type: "request" }).server(
	async ({ next }) => {
		const locale = getCurrentLocale();
		const i18n = setupI18n();
		await dynamicActivate(locale);

		const result = await next({
			context: {
				i18n,
			},
		});

		return result;
	},
);
