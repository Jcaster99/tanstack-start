import { createStart } from "@tanstack/react-start";
import { i18nMiddleware } from "./i18n/middleware";

export const startInstance = createStart(() => {
	return {
		requestMiddleware: [i18nMiddleware],
	};
});
